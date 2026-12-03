// Charity Ball expressions of interest: shared options and validation.
export const HEARD_OPTIONS=['I was at the 2026 Ball','A friend or family member','A Round Table member','Social media','Through a sponsor or my work','Press or radio','Other'];
export const INTEREST_OPTIONS=['Attending the 2027 Ball','Sponsorship','Donating raffle or auction prizes','Supporting or volunteering','Making a donation','Joining Round Table','Something else'];
export const MAX_STORED=5000;
export const RETENTION_DAYS=730;

export type Interest={name:string,email:string,phone:string,heard:string,interests:string[],message:string};

export function normaliseInterest(p:any):Interest{
 const text=(v:unknown,max:number)=>String(v??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'').trim().slice(0,max);
 const name=text(p.name,100),email=text(p.email,254).toLowerCase(),phone=text(p.phone,40),message=text(p.message,2000);
 const heard=HEARD_OPTIONS.includes(p.heard)?p.heard:'';
 const interests=Array.isArray(p.interests)?[...new Set(p.interests.filter((i:unknown)=>typeof i==='string'&&INTEREST_OPTIONS.includes(i)))] as string[]:[];
 const missing=[!name&&'your name',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)&&'a valid email address',!interests.length&&'at least one thing you’re interested in'].filter(Boolean);
 if(missing.length)throw new Error(`Please add ${missing.join(', ')}.`);
 if(phone&&!/^[+()\d\s.-]{6,40}$/.test(phone))throw new Error('Please check your phone number.');
 return {name,email,phone,heard,interests,message};
}

// Stops spreadsheet apps treating a cell as a formula.
function cell(v:string){const s=/^[=+\-@\t\r]/.test(v)?"'"+v:v;return '"'+s.replace(/"/g,'""')+'"';}
export function toCsv(rows:any[]){
 const head=['Received','Name','Email','Phone','How they heard','Interested in','Message','Contacted'];
 const lines=rows.map(r=>[r.created,r.name,r.email,r.phone,r.heard,JSON.parse(r.interests_json).join('; '),r.message,r.contacted_at?`Yes (${r.contacted_at.slice(0,10)})`:'No'].map(v=>cell(String(v??''))).join(','));
 return '﻿'+[head.map(cell).join(','),...lines].join('\r\n')+'\r\n';
}
