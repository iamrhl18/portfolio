'use client'
import {Component,lazy,Suspense,useEffect,useState} from 'react'
const Cloud=lazy(()=>import('./Cloud'))
class Boundary extends Component<{children:React.ReactNode;fail:()=>void}>{
 state={bad:false}
 static getDerivedStateFromError(){return {bad:true}}
 componentDidCatch(){this.props.fail()}
 render(){return this.state.bad?null:this.props.children}
}
export default function PortraitScene({levels}:{levels:string}){
 const [enabled,set]=useState(false),[ready,show]=useState(false)
 useEffect(()=>{
  const query=matchMedia('(prefers-reduced-motion: reduce)')
  function check(){
   show(false)
   try{set(!query.matches&&!!document.createElement('canvas').getContext('webgl2'))}catch{set(false)}
  }
  check();query.addEventListener('change',check)
  return ()=>query.removeEventListener('change',check)
 },[])
 function fail(){set(false);show(false)}
 return <div className="portrait" aria-hidden>
 {!ready&&<StaticFace levels={levels}/>}
 {enabled&&<Boundary fail={fail}><Suspense fallback={null}><Cloud levels={levels} ready={()=>show(true)} fail={fail}/></Suspense></Boundary>}
 </div>
}
function StaticFace({levels}:{levels:string}){
 const paths=Array<string>(16).fill('')
 for(let i=0;i<levels.length;i++){
  const level=parseInt(levels[i],16)
  if(level)paths[level]+='M'+(i%200)+' '+Math.floor(i/200)+'h.8'
 }
 return <svg className="staticFace" viewBox="0 0 200 200">{paths.map((d,i)=><path key={i} d={d} stroke="#d5e2ff" strokeOpacity={Math.min(1,i/9)} strokeWidth={Math.min(.84,.3+i*.075)}/>)}</svg>
}
