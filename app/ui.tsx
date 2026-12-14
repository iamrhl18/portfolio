'use client'
import {useEffect,useState,useRef} from 'react'
import {ArrowUpRight,Menu,X} from 'lucide-react'
import {animate,inView} from 'motion'
import {person} from './content'
export function Header(){
 const [open,toggle]=useState(false),[active,set]=useState('')
 const button=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  const sections=Array.from(document.querySelectorAll('section[id]'))
  function update(){
   const current=sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.4).pop()
   set(innerHeight+scrollY>=document.documentElement.scrollHeight-3?sections.at(-1)?.id||'':current?.id||'')
  }
  update()
  window.addEventListener('scroll',update)
  const stop=inView('[data-reveal]',el=>{
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)animate(el,{opacity:[0.2,1],y:[12,0]},{duration:.34})
  },{margin:'0px 0px 50px 0px'})
  return ()=>{stop();window.removeEventListener('scroll',update)}
 },[])
 return <header onKeyDown={e=>{if(e.key==='Escape'){toggle(false);button.current?.focus()}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))toggle(false)}}>
 <div className="wrap flex items-center justify-between"><a className="brand" href="/" onClick={()=>toggle(false)}><svg width="34" height="34" viewBox="0 0 34 34" fill="#ff6b5e" aria-hidden><path d="M17 1 33 10 17 19 1 10ZM1 17l4-2.3L17 21.5l12-6.8 4 2.3-16 9ZM1 24l4-2.3L17 28.5l12-6.8 4 2.3-16 9Z"/></svg>{person.name}</a>
 <button ref={button} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 <nav id="navigation" className={open?'open':''} onClick={()=>toggle(false)}>{['Work','About','Contact'].map(t=><a key={t} href={'/#'+t.toLowerCase()} aria-current={active===t.toLowerCase()?'location':undefined}>{t}{t==='Contact'&&<ArrowUpRight/>}</a>)}{person.resume&&<a href={person.resume}>Résumé</a>}</nav></div></header>
}
