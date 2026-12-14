'use client'
import {useEffect,useRef} from 'react'

// A smooth noise field bends narrow highlights into moving folds of black silk.
function field(x:number,y:number){
 return Math.sin(x+Math.sin(y*1.4))*.52+Math.cos(1.7*y-x*.63)*.35+Math.sin(2.2*x+1.9*y)*.13
}
export default function Silk(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const canvas=ref.current!
  const ctx=canvas.getContext('2d',{alpha:false})
  if(!ctx)return
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false,frame=0,last=0,time=0
  function paint(){
   const w=canvas.width,h=canvas.height
   const pixels=ctx!.createImageData(w,h)
   const t=time*.00021
   for(let i=0;i<w*h;i++){
    const x=(i%w)*10/w,y=Math.floor(i/w)*10/w
    const u=x+1.35*field(x*.8+t,y*.8+2)
    const v=y+1.4*field(x*.73+6,y*.81-t)
    const a=field(u+t*.36,v)+.16*field(2.4*u,2.4*v+t)
    const b=a+.04*field(6*u+t,6*v)
    const gloss=1/(1+950*b*b)+.58/(1+2700*(b-.13)**2)+.24/(1+5000*(b+.09)**2)
    const light=6+(5+24*(.5+.5*field(x*.74,y*.76+t)))*gloss+3*Math.cos(4*a)
    pixels.data.fill(light,i*4,i*4+3)
    pixels.data[i*4+3]=255
   }
   ctx!.putImageData(pixels,0,0)
  }
  function tick(now:number){
   if(now-last>=50){time+=Math.min(75,now-last);last=now;paint()}
   frame=requestAnimationFrame(tick)
  }
  function update(){
   cancelAnimationFrame(frame)
   if(!visible)return
   canvas.width=Math.min(460,Math.round(canvas.clientWidth/2))
   canvas.height=Math.max(1,Math.round(canvas.width*canvas.clientHeight/canvas.clientWidth))
   paint()
   if(!motion.matches)frame=requestAnimationFrame(tick)
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
  const resize=new ResizeObserver(update)
  observer.observe(canvas);resize.observe(canvas)
  motion.addEventListener('change',update)
  return ()=>{observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);motion.removeEventListener('change',update)}
 },[])
 return <canvas aria-hidden="true" className="silk" ref={ref}/>
}
