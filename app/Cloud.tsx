'use client'
import { Canvas,useFrame,useThree } from '@react-three/fiber'
import { useEffect,useMemo,useRef,useState } from 'react'
import { ShaderMaterial,Vector2,MathUtils } from 'three'

type Props={levels:string;ready:()=>void,fail:()=>void}
// Each photo sample is a separate square suspended above a depth surface.
const vertex = `
uniform vec2 viewportSize,hover;
uniform float time,scatter,density;
attribute float seed;
attribute float intensity;
varying vec3 tone;
void main(){
  float lum=max(intensity,0.);
  float side=min(viewportSize.y*(viewportSize.x<768.?.60:.91),viewportSize.x*(viewportSize.x<768.?1.32:1.05));
  float base=viewportSize.x<768.? -viewportSize.y*.5+side*.5 : -viewportSize.y*.045;
  vec3 p=position*side;
  p.y+=base;
  vec2 d=p.xy-hover;
  float proximity=exp(-dot(d,d)/(.011*side*side));
  p.xy+=d*proximity*.48;
  p.z+=proximity*side*.05;
  float a=seed*628.3;
  float t=smoothstep(.23+seed*.48,1.,scatter);
  // Break up the grid locally before the particles leave the silhouette.
  vec2 grain=vec2(sin(a),cos(a*13.));
  p.xy+=grain*side*(.00055+scatter*scatter*.104);
  p.z+=scatter*side*(seed-.5)*.3;
  vec3 cloud=vec3((fract(seed*243.17)-.5)*viewportSize.x*1.48+sin(a+time*.22)*18.,(fract(seed*171.91)-.5)*viewportSize.y*1.44+cos(a+time*.18)*26.,side*(seed-.5));
  p=mix(p,cloud,t);
  p.xy+=clamp(hover,-600.,600.)*.002*p.z/side*60.;
  float depth=1./(1.-p.z/side*(.05+.55*t));
  gl_Position=vec4(p.xy*depth*2./viewportSize,-p.z/side,1.);
  float pixel=side/200.;
  float sparkle=fract(seed*417.);
  float light=pow(lum,1.32)*(.6+sparkle*.94);
  gl_PointSize=density*max(.62,mix(pixel*clamp(.18+light*1.76,.18,1.14),.6+seed*1.1,t)*depth);
  vec3 silver=mix(vec3(.41,.56,.96),vec3(1.,.98,.91),fract(seed*141.));
  tone=silver*mix(clamp(light*1.62+.018,0.,1.15),.18+seed*.6,t);
  if(intensity<0.){
    gl_Position=vec4(cloud.xy*2./viewportSize,.8,1.);
    gl_PointSize=density*(.6+seed);
    tone=silver*(.06+.14*seed);
  }
}`
const fragment=`varying vec3 tone;
void main(){
  vec2 uv=gl_PointCoord-.5;
  gl_FragColor=vec4(tone*(1.15-dot(uv,uv)*1.3),1.);
}`
function Face({levels,ready,fail}:Props){
 const {gl,size}=useThree()
 const material=useRef<ShaderMaterial>(null!)
 const start=useRef(-1)
 const uniforms=useMemo(()=>({viewportSize:{value:new Vector2()},hover:{value:new Vector2(-3000,-3000)},density:{value:1},scatter:{value:1},time:{value:0}}),[])
 const data=useMemo(()=>{
  const points=[],lights=[],seeds=[]
  for(let i=0;i<40000;i++){
   const l=parseInt(levels[i],16)/15
   if(l<.023 && i%9!==0)continue
   const x=(i%200-99.5)/200,y=(99.5-Math.floor(i/200))/200
   const surface=Math.max(0,1-x*x*16-(y-.21)**2*11)
   points.push(x,y,.09*surface+l*.024)
   lights.push(l||-1)
   seeds.push((Math.sin(i*18.82)*41111%1+1)%1)
  }
  return [points,lights,seeds].map(a=>new Float32Array(a))
 },[levels])
 useEffect(()=>{
  const el=gl.domElement
  const frame=requestAnimationFrame(ready)
  el.addEventListener('webglcontextlost',fail)
  return ()=>{cancelAnimationFrame(frame);el.removeEventListener('webglcontextlost',fail)}
 },[gl,ready,fail])
 useFrame(({clock,pointer},dt)=>{
  if(!material.current)return
  const uniforms=material.current.uniforms
  const t=clock.elapsedTime
  if(start.current<0)start.current=t
  uniforms.time.value=t
  uniforms.viewportSize.value.set(size.width,size.height)
  uniforms.density.value=gl.getPixelRatio()
  const h=uniforms.hover.value
  if(pointer.x||pointer.y){
   h.x=MathUtils.damp(h.x,pointer.x*size.width/2,9,dt)
   h.y=MathUtils.damp(h.y,pointer.y*size.height/2,9,dt)
  }
  const scroll=MathUtils.clamp(scrollY/size.height/.55,0,1)
  uniforms.scatter.value=Math.max(1-MathUtils.smootherstep(t-start.current,0,1.45),MathUtils.damp(uniforms.scatter.value,scroll,18,dt))
 })
 return <points frustumCulled={false}><bufferGeometry>
 {['position','intensity','seed'].map((name,i)=><bufferAttribute key={name} attach={'attributes-'+name} args={[data[i],i===0?3:1]}/>)}
 </bufferGeometry><shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment}/></points>
}
export default function Cloud(props:Props){
 const ref=useRef<HTMLDivElement>(null)
 const [active,set]=useState(true)
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>set(entry.isIntersecting))
  observer.observe(ref.current!)
  return ()=>observer.disconnect()
 },[])
 return <div ref={ref} className="world"><Canvas frameloop={active?'always':'never'} dpr={[1,1.65]} gl={{alpha:true,antialias:false}}><Face {...props}/></Canvas></div>
}
