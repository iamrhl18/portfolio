'use client'
import {Component,lazy,Suspense,useEffect,useState} from 'react'
import {uri} from './art'
const World=lazy(()=>import('./World'))
class Boundary extends Component<{children:React.ReactNode;fail:()=>void}>{
 state={bad:false}
 static getDerivedStateFromError(){return {bad:true}}
 componentDidCatch(){this.props.fail()}
 render(){return this.state.bad?null:this.props.children}
}
function Still(){
 return <svg className="still" viewBox="0 0 600 540" aria-hidden>
 {[2,1,0].map(i=><g key={i} transform={`translate(${244-i*8} ${132+i*130})`}>
 {[-115,115].map(x=><path key={x} stroke="#ff7969" strokeDasharray="4 5" d={`M${x} 41v${i<2?108:0}`}/>)}
 {[18,16,10,4,0].map((y,j)=><rect key={j} x="-124" y="-124" width="248" height="248" rx="15" transform={`translate(0 ${y}) matrix(.707 .362 -.707 .362 0 0)`} fill={['#666971','#16191e','#22252b','#393c43','#858993'][j]}/>)}
 <image x="-124" y="-124" width="248" height="248" transform="matrix(.707 .362 -.707 .362 0 0)" href={uri(i)}/>
 <path d="M-138 34l24 12 M-107 50l6 3 M102 53l18-9" strokeWidth="4" strokeLinecap="round" stroke="#ff7666"/>
 </g>)}</svg>
}
export default function Scene(){
 const [visible,display]=useState(false)
 const [enabled,set]=useState(false),[ready,show]=useState(false)
 useEffect(()=>{
 const observer=new IntersectionObserver(([entry])=>{display(entry.isIntersecting);if(!entry.isIntersecting)show(false)},{rootMargin:"120px"})
 observer.observe(document.querySelector(".scene")!)
 const query=matchMedia('(prefers-reduced-motion: reduce)')
 function check(){
 show(false)
 try{set(!query.matches&&!!document.createElement('canvas').getContext('webgl2'))}catch{set(false)}
 }
 check();query.addEventListener('change',check)
 return ()=>{observer.disconnect();query.removeEventListener("change",check)}
 },[])
 function fail(){set(false);show(false)}
 return <figure className="scene" aria-label="Application architecture">
 {(!ready||!visible)&&<Still/>}
 {enabled&&visible&&<Boundary fail={fail}><Suspense fallback={null}><World ready={()=>show(true)} fail={fail}/></Suspense></Boundary>}
 <ol>{['React','Spring Boot','PostgreSQL'].map((t,i)=><li key={t} style={{top:(16+i*24)+'%'}}>{t}</li>)}</ol>
 </figure>
}
