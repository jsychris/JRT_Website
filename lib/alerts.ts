// Emails the Ball team when someone registers interest. Uses Resend (resend.com).
// Off unless RESEND_API_KEY and INTEREST_ALERT_FROM are set; a failed email never loses a submission.
import type {Interest} from './interest';

const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const oneLine=(s:string)=>s.replace(/[\r\n]+/g,' ').trim();

export function alertsConfigured(){return !!(process.env.RESEND_API_KEY&&process.env.INTEREST_ALERT_FROM);}

export function alertMessage(entry:Interest,adminUrl:string){
 const rows:[string,string][]=[['Name',entry.name],['Email',entry.email],['Phone',entry.phone||'-'],['Interested in',entry.interests.join(', ')],['Heard about us',entry.heard||'-']];
 const text=['New Charity Ball expression of interest','',...rows.map(([k,v])=>`${k}: ${v}`),...(entry.message?['','Message:',entry.message]:[]),'',`See every submission: ${adminUrl}`,'Reply to this email to contact them directly.'].join('\n');
 const html=`<p><strong>New Charity Ball expression of interest</strong></p><table cellpadding="4">${rows.map(([k,v])=>`<tr><td><strong>${escape(k)}</strong></td><td>${escape(v)}</td></tr>`).join('')}</table>${entry.message?`<p><strong>Message</strong><br>${escape(entry.message).replace(/\n/g,'<br>')}</p>`:''}<p><a href="${escape(adminUrl)}">See every submission in the Members’ area</a>. Reply to this email to contact them directly.</p>`;
 return {subject:oneLine(`Charity Ball interest: ${entry.name} (${entry.interests.join(', ')})`).slice(0,200),text,html};
}

export async function sendInterestAlert(entry:Interest){
 if(!alertsConfigured())return 'off';
 const to=(process.env.INTEREST_ALERT_TO||'charityball@jerseyroundtable.com').split(',').map(s=>s.trim()).filter(Boolean);
 const base=process.env.APP_URL||'https://jerseyroundtable.com';
 const {subject,text,html}=alertMessage(entry,new URL('/members/interest',base).toString());
 try{
  const r=await fetch((process.env.RESEND_API_BASE||'https://api.resend.com')+'/emails',{method:'POST',signal:AbortSignal.timeout(8000),
   headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},
   body:JSON.stringify({from:process.env.INTEREST_ALERT_FROM,to,reply_to:entry.email,subject,text,html})});
  if(!r.ok){console.error('Interest alert email failed',r.status,(await r.text()).slice(0,300));return 'failed';}
  return 'sent';
 }catch(e){console.error('Interest alert email failed',e);return 'failed';}
}
