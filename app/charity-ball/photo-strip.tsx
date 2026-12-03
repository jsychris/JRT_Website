'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,X} from 'lucide-react';

export type BallPhoto={src:string;w:number;h:number;alt:string};
const base='/assets/photos/cb26/';

export function PhotoStrip({photos}:{photos:BallPhoto[]}){
  const strip=useRef<HTMLDivElement>(null);
  const [open,setOpen]=useState<number|null>(null);
  const scroll=(dir:number)=>{const el=strip.current;if(el)el.scrollBy({left:dir*Math.max(el.clientWidth*.8,280),behavior:'smooth'});};
  const step=useCallback((dir:number)=>setOpen(i=>i===null?i:(i+dir+photos.length)%photos.length),[photos.length]);
  useEffect(()=>{
    if(open===null)return;
    const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(null);if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);};
    document.addEventListener('keydown',onKey);
    const overflow=document.body.style.overflow;document.body.style.overflow='hidden';
    return()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=overflow;};
  },[open,step]);
  const current=open===null?null:photos[open];
  return <>
    <div className="ball-strip" ref={strip} tabIndex={0} aria-label="Photos from the 2026 Charity Ball. Scroll sideways for more.">
      {photos.map((p,i)=><button key={p.src} type="button" className={`ball-strip-item${p.w>p.h*1.5?' wide':p.h>p.w?' tall':''}`} onClick={()=>setOpen(i)} aria-label={`View larger: ${p.alt}`}>
        {/* Images are served unoptimised (next.config), so a plain img keeps lazy loading simple. */}
        <img src={base+p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async"/>
      </button>)}
    </div>
    <div className="wrap ball-strip-controls"><span>{photos.length} photos · tap one to see it full size</span><div><button type="button" onClick={()=>scroll(-1)} aria-label="Scroll photos left"><ChevronLeft aria-hidden="true"/></button><button type="button" onClick={()=>scroll(1)} aria-label="Scroll photos right"><ChevronRight aria-hidden="true"/></button></div></div>
    {current&&<div className="ball-lightbox" role="dialog" aria-modal="true" aria-label={current.alt} onClick={e=>{if(e.target===e.currentTarget)setOpen(null);}}>
      <button type="button" className="ball-lightbox-close" onClick={()=>setOpen(null)} aria-label="Close" autoFocus><X aria-hidden="true"/></button>
      <button type="button" className="ball-lightbox-nav prev" onClick={()=>step(-1)} aria-label="Previous photo"><ChevronLeft aria-hidden="true"/></button>
      <figure><img src={base+current.src} alt={current.alt} width={current.w} height={current.h}/><figcaption>{current.alt}<span>{(open??0)+1} / {photos.length}</span></figcaption></figure>
      <button type="button" className="ball-lightbox-nav next" onClick={()=>step(1)} aria-label="Next photo"><ChevronRight aria-hidden="true"/></button>
    </div>}
  </>;
}
