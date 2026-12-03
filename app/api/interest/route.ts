import {readJson,RequestError} from '@/lib/request.mjs';
import {trustedOrigin} from '@/lib/origin';
import {database} from '@/lib/database.mjs';
import {rateLimit,tokenHash} from '@/lib/account-core.mjs';
import {currentAccount} from '@/lib/auth';
import {audit} from '@/lib/audit.mjs';
import {normaliseInterest,toCsv,MAX_STORED,RETENTION_DAYS} from '@/lib/interest';
import {sendInterestAlert} from '@/lib/alerts';
export const dynamic='force-dynamic';
const reply=(data:any,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const fail=(error:string,status=400)=>reply({error},status);
async function admin(){const m=await currentAccount();return m&&m.role==='admin'?m:null;}
function prune(d:any){d.prepare(`DELETE FROM ball_interest WHERE created < ?`).run(new Date(Date.now()-RETENTION_DAYS*864e5).toISOString());}

// Public: record an expression of interest from the Charity Ball page.
export async function POST(request:Request){try{
 if(!trustedOrigin(request))return fail('Please use the form on this site.',403);
 const p=await readJson(request,10000);
 if(p.action){ // Administrator actions.
  const m=await admin();if(!m)return fail('Administrator access required.',403);
  const id=String(p.id||'');const d=database();
  if(p.action==='contacted'){const r=d.prepare('UPDATE ball_interest SET contacted_at=?,contacted_by=? WHERE id=? RETURNING id').get(p.contacted?new Date().toISOString():null,p.contacted?m.id:null,id);if(!r)return fail('Not found. Refresh the list.',404);audit(m.id,'interest-contacted',id);return reply({ok:true});}
  if(p.action==='delete'){const r=d.prepare('DELETE FROM ball_interest WHERE id=? RETURNING id').get(id);if(!r)return fail('Not found. Refresh the list.',404);audit(m.id,'interest-delete',id);return reply({ok:true});}
  return fail('Unknown action.');
 }
 if(String(p.website||''))return reply({ok:true}); // Hidden field only bots fill in.
 let entry;try{entry=normaliseInterest(p);}catch(e:any){return fail(e.message);}
 if(rateLimit('interest:global',60)||rateLimit('interest:'+tokenHash(entry.email),3))return fail('We’ve had a lot of submissions. Please try again later, or email charityball@jerseyroundtable.com.',429);
 const d=database();prune(d);
 const count=(d.prepare('SELECT COUNT(*) AS n FROM ball_interest').get() as any).n;
 if(count>=MAX_STORED)return fail('We can’t take more submissions online right now. Please email charityball@jerseyroundtable.com.',503);
 d.prepare('INSERT INTO ball_interest (id,created,name,email,phone,heard,interests_json,message) VALUES (?,?,?,?,?,?,?,?)').run(crypto.randomUUID(),new Date().toISOString(),entry.name,entry.email,entry.phone,entry.heard,JSON.stringify(entry.interests),entry.message);
 await sendInterestAlert(entry); // Already saved, so a failed email loses nothing.
 return reply({ok:true});
}catch(e){if(e instanceof RequestError)return fail(e.message,e.status);console.error('Interest save failed',e);return fail('Your details could not be saved. Please try again, or email charityball@jerseyroundtable.com.',503);}}

// Administrators: list as JSON, or download as a spreadsheet (?format=csv).
export async function GET(request:Request){try{
 const m=await admin();if(!m)return fail('Administrator access required.',403);
 const d=database();prune(d);
 const rows=d.prepare('SELECT * FROM ball_interest ORDER BY created DESC').all();
 if(new URL(request.url).searchParams.get('format')==='csv'){
  audit(m.id,'interest-export','csv');
  return new Response(toCsv(rows),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':`attachment; filename="charity-ball-interest-${new Date().toISOString().slice(0,10)}.csv"`,'Cache-Control':'no-store'}});
 }
 return reply({entries:rows.map((r:any)=>({...r,interests:JSON.parse(r.interests_json)}))});
}catch(e){console.error('Interest list failed',e);return fail('Could not load submissions.',503);}}
