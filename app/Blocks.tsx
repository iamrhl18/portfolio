'use client'
import {useEffect,useRef,useState} from 'react'
const alphabet:Record<string,string>={
 H:'101101111101101',E:'111100110100111',L:'100100100100111',O:'111101101101111',
 W:'101101101111101',R:'110101110101101',D:'110101101101110'
}
function bricks(){
 return ['HELLO','WORLD'].flatMap((word,row)=>word.split('').flatMap((ch,col)=>
 [...alphabet[ch]].flatMap((v,j)=>v==='1'?[{x:130+col*72+j%3*18,y:22+row*112+Math.floor(j/3)*18}]:[])))
}
export default function Blocks(){
 const canvas=useRef<HTMLCanvasElement>(null)
 const [state,set]=useState('Play')
 const paddle=useRef(300)
 const game=useRef({x:300,y:322,vx:140,vy:-210,blocks:bricks()})
 useEffect(()=>{
  const context=canvas.current!.getContext('2d')!
  const g=game.current
  let id=0,last=performance.now()
  function draw(now:number){
   const dt=Math.min(.024,(now-last)/1000)
   last=now
   if(state==='Pause'){
    g.x+=g.vx*dt;g.y+=g.vy*dt
    if(g.x<5||g.x>595)g.vx=(g.x<5?1:-1)*Math.abs(g.vx)
    if(g.y<5)g.vy=Math.abs(g.vy)
    if(g.y>=324&&g.y<338&&g.vy>0&&Math.abs(g.x-paddle.current)<55){
     g.vy=-215;g.vx=(g.x-paddle.current)*4
    }
    const index=g.blocks.findIndex(b=>Math.abs(g.x-b.x-7)<12&&Math.abs(g.y-b.y-7)<12)
    if(index>=0){g.blocks.splice(index,1);g.vy*=-1}
    if(g.y>360||!g.blocks.length)set(g.blocks.length?'Retry':'You won! Play again')
    else id=requestAnimationFrame(draw)
   }
   context.clearRect(0,0,600,360)
   context.fillStyle='#efede6'
   for(const b of g.blocks)context.fillRect(b.x,b.y,14,14)
   context.beginPath();context.arc(g.x,g.y,5,0,Math.PI*2);context.fill()
   context.beginPath();context.roundRect(paddle.current-50,330,100,7,4);context.fill()
  }
  draw(last)
  return ()=>cancelAnimationFrame(id)
 },[state])
 return <div className="game" onKeyDown={e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
 e.preventDefault()
 paddle.current=Math.max(50,Math.min(550,paddle.current+(e.key==='ArrowRight'?28:-28)))
 }
 }}>
 <canvas ref={canvas} width="600" height="360" aria-label="Brick breaker spelling Hello World" onPointerMove={e=>{
 const r=e.currentTarget.getBoundingClientRect()
 if(state==='Pause')paddle.current=Math.max(50,Math.min(550,(e.clientX-r.left)*600/r.width))
 }} style={{touchAction:state==='Pause'?'pinch-zoom':'auto'}}/>
 <div className="flex items-center justify-between gap-3"><p>Move with your pointer, touch or arrow keys.</p>
 <button onClick={()=>{
 if(state==='Pause'){set('Resume');return}
 if(state!=='Resume'){paddle.current=300;game.current={x:300,y:322,vx:140,vy:-210,blocks:bricks()}}
 set('Pause')
 }}>{state}</button></div></div>
}
