'use client';
import {useCallback,useEffect,useMemo,useState} from 'react';
import {INTEREST_OPTIONS} from '@/lib/interest';

type Entry={id:string,created:string,name:string,email:string,phone:string,heard:string,interests:string[],message:string,contacted_at:string|null};
const when=(v:string)=>new Date(v).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Jersey'});

export default function InterestList(){
  const[entries,setEntries]=useState<Entry[]|null>(null);const[error,setError]=useState('');const[busy,setBusy]=useState('');const[filter,setFilter]=useState('');const[show,setShow]=useState<'all'|'new'>('all');
  const load=useCallback(async()=>{try{const r=await fetch('/api/interest',{cache:'no-store'});const d:any=await r.json();if(!r.ok)throw new Error(d.error);setEntries(d.entries);setError('');}catch(e:any){setError(e.message||'Could not load submissions.');}},[]);
  useEffect(()=>{load();},[load]);
  async function act(payload:any){setBusy(payload.id);setError('');try{const r=await fetch('/api/interest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const d:any=await r.json();if(!r.ok)throw new Error(d.error);await load();}catch(e:any){setError(e.message||'Your change could not be saved.');}finally{setBusy('');}}
  const shown=useMemo(()=>(entries||[]).filter(e=>(!filter||e.interests.includes(filter))&&(show==='all'||!e.contacted_at)),[entries,filter,show]);
  const counts=useMemo(()=>Object.fromEntries(INTEREST_OPTIONS.map(o=>[o,(entries||[]).filter(e=>e.interests.includes(o)).length])),[entries]);
  if(!entries)return error?<div className="error">{error} <button className="textlink" onClick={load}>Try again</button></div>:<p role="status">Loading…</p>;
  return <div className="interest-admin">
    <div className="actions" style={{justifyContent:'space-between',flexWrap:'wrap',gap:12,marginBottom:20}}>
      <div style={{display:'flex',gap:10,flexWrap:'wrap',alignItems:'center'}}>
        <label className="field" style={{margin:0}}><span>Interested in</span><select value={filter} onChange={e=>setFilter(e.target.value)} style={{padding:'10px 12px',border:'1px solid #c9cfd1',borderRadius:3,font:'inherit'}}><option value="">Everything ({entries.length})</option>{INTEREST_OPTIONS.map(o=><option key={o} value={o}>{o} ({counts[o]})</option>)}</select></label>
        <label className="field" style={{margin:0}}><span>Show</span><select value={show} onChange={e=>setShow(e.target.value as any)} style={{padding:'10px 12px',border:'1px solid #c9cfd1',borderRadius:3,font:'inherit'}}><option value="all">Everyone</option><option value="new">Not yet contacted</option></select></label>
      </div>
      <a className="btn small" href="/api/interest?format=csv" download>Download spreadsheet (CSV)</a>
    </div>
    {error&&<div className="error" role="alert">{error}</div>}
    {!shown.length?<p className="subtle">{entries.length?'No submissions match these filters.':'No submissions yet.'}</p>:
    <div style={{display:'grid',gap:14}}>{shown.map(e=><article key={e.id} className="panel" style={{opacity:e.contacted_at?.7:1}}>
      <div style={{display:'flex',justifyContent:'space-between',gap:16,flexWrap:'wrap'}}><h3 style={{margin:0}}>{e.name}</h3><span className="subtle">{when(e.created)}</span></div>
      <p style={{margin:'8px 0'}}><a className="textlink" href={`mailto:${e.email}?subject=${encodeURIComponent('Jersey Round Table Charity Ball')}`}>{e.email}</a>{e.phone&&<> · <a href={`tel:${e.phone.replace(/[^+\d]/g,'')}`}>{e.phone}</a></>}</p>
      <p style={{margin:'8px 0'}}><strong>Interested in:</strong> {e.interests.join(', ')}</p>
      {e.heard&&<p className="subtle" style={{margin:'4px 0'}}>Heard about us: {e.heard}</p>}
      {e.message&&<p style={{margin:'10px 0',whiteSpace:'pre-wrap'}}>{e.message}</p>}
      <div className="actions" style={{gap:16,marginTop:12,alignItems:'center'}}>
        <label style={{display:'flex',gap:8,alignItems:'center'}}><input type="checkbox" style={{width:18,minWidth:18}} checked={!!e.contacted_at} disabled={busy===e.id} onChange={x=>act({action:'contacted',id:e.id,contacted:x.target.checked})}/>{e.contacted_at?`Contacted ${when(e.contacted_at)}`:'Mark as contacted'}</label>
        <button className="textlink" disabled={busy===e.id} onClick={()=>{if(confirm(`Delete ${e.name}’s details? This can’t be undone.`))act({action:'delete',id:e.id});}}>Delete</button>
      </div>
    </article>)}</div>}
  </div>;
}
