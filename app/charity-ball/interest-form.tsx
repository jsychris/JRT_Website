'use client';
import {useState,type FormEvent} from 'react';
import {ArrowUpRight} from 'lucide-react';

const to='charityball@jerseyroundtable.com';
const heardOptions=['I was at the 2026 Ball','A friend or family member','A Round Table member','Social media','Through a sponsor or my work','Press or radio','Other'];
const interestOptions=['Attending the 2027 Ball','Sponsorship','Donating raffle or auction prizes','Supporting or volunteering','Making a donation','Joining Round Table','Something else'];

// Builds a pre-filled email to the Ball team. Nothing is sent to or stored by this website.
export function InterestForm(){
  const [error,setError]=useState('');
  const [sent,setSent]=useState(false);
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const d=new FormData(e.currentTarget);
    const name=String(d.get('name')||'').trim(),email=String(d.get('email')||'').trim(),phone=String(d.get('phone')||'').trim();
    const heard=String(d.get('heard')||''),message=String(d.get('message')||'').trim();
    const interests=d.getAll('interest').map(String);
    const missing=[!name&&'your name',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)&&'a valid email address',!interests.length&&'at least one thing you’re interested in'].filter(Boolean);
    if(missing.length){setError(`Please add ${missing.join(', ')}.`);return;}
    setError('');
    const body=['Hi Ball Committee,','',"I'd like to register my interest in the Charity Ball.",'',`Name: ${name}`,`Email: ${email}`,`Phone: ${phone||'-'}`,`How I heard about you: ${heard||'-'}`,`Interested in: ${interests.join(', ')}`,...(message?['','Message:',message]:[]),'','Thanks!'].join('\n');
    window.location.href=`mailto:${to}?subject=${encodeURIComponent(`Charity Ball 2027 expression of interest — ${name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  if(sent)return <div className="ball-interest-done" role="status"><h3>Your email app should have opened.</h3><p>Press send and the Ball Committee will be in touch about 2027.</p><p>If nothing happened, email <a href={`mailto:${to}`}>{to}</a> with your name, phone number and what you’re interested in.</p><button type="button" className="textlink" onClick={()=>setSent(false)}>Back to the form</button></div>;
  return <form className="ball-interest-form" onSubmit={submit} noValidate>
    <label className="field"><span>Name *</span><input name="name" type="text" autoComplete="name" required/></label>
    <label className="field"><span>Email *</span><input name="email" type="email" autoComplete="email" required/></label>
    <label className="field"><span>Phone</span><input name="phone" type="tel" autoComplete="tel"/></label>
    <label className="field"><span>How did you hear about us?</span><select name="heard" defaultValue=""><option value="">Choose one</option>{heardOptions.map(o=><option key={o}>{o}</option>)}</select></label>
    <fieldset className="field ball-interest-checks"><legend>I’m interested in *</legend>{interestOptions.map(o=><label key={o}><input type="checkbox" name="interest" value={o}/><span>{o}</span></label>)}</fieldset>
    <label className="field"><span>Anything else?</span><textarea name="message" rows={3}/></label>
    {error&&<p className="ball-interest-error" role="alert">{error}</p>}
    <button type="submit" className="btn ball-button">Register my interest<ArrowUpRight size={19} aria-hidden="true"/></button>
  </form>;
}
