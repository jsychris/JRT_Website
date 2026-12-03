'use client';
import {useState,type FormEvent} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {HEARD_OPTIONS,INTEREST_OPTIONS} from '@/lib/interest';

const to='charityball@jerseyroundtable.com';

// Sends the expression of interest to the website, where club administrators can see it.
export function InterestForm(){
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [sent,setSent]=useState(false);
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const form=e.currentTarget;const d=new FormData(form);
    const payload={name:String(d.get('name')||'').trim(),email:String(d.get('email')||'').trim(),phone:String(d.get('phone')||'').trim(),heard:String(d.get('heard')||''),interests:d.getAll('interest').map(String),message:String(d.get('message')||'').trim(),website:String(d.get('website')||'')};
    const missing=[!payload.name&&'your name',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)&&'a valid email address',!payload.interests.length&&'at least one thing you’re interested in'].filter(Boolean);
    if(missing.length){setError(`Please add ${missing.join(', ')}.`);return;}
    setBusy(true);setError('');
    try{
      const r=await fetch('/api/interest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const body:any=await r.json().catch(()=>({}));
      if(!r.ok)throw new Error(body.error||'Your details could not be sent.');
      form.reset();setSent(true);
    }catch(err:any){setError(`${err.message||'Your details could not be sent.'} You can also email ${to}.`);}
    finally{setBusy(false);}
  }
  if(sent)return <div className="ball-interest-done" role="status"><h3>Thank you. We’ve got your details.</h3><p>The Ball Committee will be in touch about the 2027 Ball.</p><p>Questions in the meantime? Email <a href={`mailto:${to}`}>{to}</a>.</p><button type="button" className="textlink" onClick={()=>setSent(false)}>Send another response</button></div>;
  return <form className="ball-interest-form" onSubmit={submit} noValidate>
    <label className="field"><span>Name *</span><input name="name" type="text" autoComplete="name" maxLength={100} required/></label>
    <label className="field"><span>Email *</span><input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
    <label className="field"><span>Phone</span><input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
    <label className="field"><span>How did you hear about us?</span><select name="heard" defaultValue=""><option value="">Choose one</option>{HEARD_OPTIONS.map(o=><option key={o}>{o}</option>)}</select></label>
    <fieldset className="field ball-interest-checks"><legend>I’m interested in *</legend>{INTEREST_OPTIONS.map(o=><label key={o}><input type="checkbox" name="interest" value={o}/><span>{o}</span></label>)}</fieldset>
    <label className="field"><span>Anything else?</span><textarea name="message" rows={3} maxLength={2000}/></label>
    {/* Left empty by people; spam bots fill it in. */}
    <label className="ball-interest-trap" aria-hidden="true">Website<input name="website" type="text" tabIndex={-1} autoComplete="off"/></label>
    {error&&<p className="ball-interest-error" role="alert">{error}</p>}
    <p className="ball-interest-privacy">We’ll only use your details to contact you about the Charity Ball. Club administrators can see what you send, and we delete it after two years. See our <a href="/privacy">privacy notice</a>.</p>
    <button type="submit" className="btn ball-button" disabled={busy}>{busy?'Sending…':'Register my interest'}<ArrowUpRight size={19} aria-hidden="true"/></button>
  </form>;
}
