'use client'
import {useEffect,useState,useRef} from 'react'
import {Menu,X} from 'lucide-react'
import {animate,inView} from 'motion'
import {person} from './content'
export function Header(){
 const [open,toggle]=useState(false),[active,set]=useState('')
 const button=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  const sections=Array.from(document.querySelectorAll('section[id]'))
  function update(){
   document.documentElement.style.setProperty('--progress',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%');const current=sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.4).pop()
   set(innerHeight+scrollY>=document.documentElement.scrollHeight-3?sections.at(-1)?.id||'':current?.id||'')
  }
  const home=document.getElementById('home')
  function skip(){home?.classList.add('entered')}
  if(location.hash||scrollY||matchMedia('(prefers-reduced-motion: reduce)').matches)skip()
  window.addEventListener('scroll',skip,{once:true})
  window.addEventListener('keydown',skip,{once:true})
  window.addEventListener('pointerdown',skip,{once:true})
  update()
  window.addEventListener('scroll',update)
  const stop=inView('[data-reveal]',el=>{
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)animate(el,{opacity:[0.2,1],y:[12,0]},{duration:.34})
  },{margin:'0px 0px 50px 0px'})
  return ()=>{
   stop()
   window.removeEventListener('scroll',update)
   window.removeEventListener('scroll',skip)
   window.removeEventListener('keydown',skip)
   window.removeEventListener('pointerdown',skip)
  }
 },[])
 return <header onKeyDown={e=>{if(e.key==='Escape'){toggle(false);button.current?.focus()}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))toggle(false)}}>
 <div className="wrap flex items-center justify-between"><a className="brand" href="/" onClick={()=>toggle(false)}>{person.name}</a>
 <button ref={button} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 <nav id="navigation" className={open?'open':''} onClick={()=>toggle(false)}>{['Home','About','Skills','Projects','Components','Contact'].map(t=><a key={t} href={'/#'+(t==='Projects'?'work':t.toLowerCase())} aria-current={active===(t==='Projects'?'work':t.toLowerCase())?'location':undefined}>{t}</a>)}{person.resume&&<a href={person.resume}>Résumé</a>}</nav></div></header>
}
