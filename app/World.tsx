'use client'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {RoundedBox,useTexture} from '@react-three/drei'
import {useEffect,useRef,useState} from 'react'
import {Group,Mesh,SRGBColorSpace,MathUtils} from 'three'
import {uri} from './art'

const maps=[0,1,2].map(uri)
type Props={ready:()=>void;fail:()=>void}
function Stack({ready,fail}:Props){
 const plates=useRef<Group>(null!), pulse=useRef<Mesh>(null!)
 const {gl,camera,size}=useThree()
 const textures=useTexture(maps)
 const progress=useRef(0)
 useEffect(()=>{
  const canvas=gl.domElement
  const frame=requestAnimationFrame(ready)
  canvas.addEventListener('webglcontextlost',fail)
  return ()=>{cancelAnimationFrame(frame);canvas.removeEventListener('webglcontextlost',fail)}
 },[gl,ready,fail])
 useEffect(()=>{camera.zoom=size.width/600;camera.updateProjectionMatrix()},[size,camera])
 useFrame(({pointer},dt)=>{
 const root=plates.current
 const distance=gl.domElement.closest('figure')!.getBoundingClientRect().top
 const range=Math.min(240,size.height*.43)
 const start=Math.max(0,scrollY+distance-innerHeight*.42)
 const p=progress.current=MathUtils.damp(progress.current,MathUtils.clamp((scrollY-start)/range,0,1),10,dt)
 root.rotation.y=MathUtils.damp(root.rotation.y,pointer.x*.09,5,dt)
 root.rotation.x=MathUtils.damp(root.rotation.x,-pointer.y*.05,5,dt)
 const gap=130+p*33
 root.children.slice(0,3).forEach((panel,i)=>{
 panel.position.set((1-i)*(8+p*10),(1-i)*gap,0)
 panel.children.slice(1).forEach(wire=>{wire.scale.y=gap-6;wire.rotation.z=-Math.atan((8+p*10)/gap);wire.children[0].scale.x=.45+p*.8})
 })
 pulse.current.visible=p>.01&&p<.99
 pulse.current.position.set(111+(1-2*p)*(8+p*10),gap*(1-2*p)-46,85)
 })
 return <group position={[-64,0,0]} ref={plates}>
 {textures.map((map,i)=>{
 map.colorSpace=SRGBColorSpace;map.anisotropy=4
 return <group key={i} position={[(1-i)*8,(1-i)*130,0]}>
 <group rotation={[.537,-Math.PI/4,0]}>
 <RoundedBox args={[248,20,248]} radius={9} smoothness={3} position={[0,-10,0]}><meshStandardMaterial color="#444852" roughness={.69} metalness={.34}/></RoundedBox>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,.2,0]}><planeGeometry args={[248,248]}/><meshBasicMaterial transparent map={map}/></mesh>
 {[0,1,2,3].map(j=><group key={j} rotation={[0,j*Math.PI/2,0]}>
 <mesh position={[0,-15,123.1]}><boxGeometry args={[225,1.7,1]}/><meshBasicMaterial color={i===1?'#ff7263':'#17191f'}/></mesh>
 {[-81,-68,-55,68].map((x,k)=><mesh key={x} position={[x,-9,124]}><boxGeometry args={[k===3?32:6,3.6,1]}/><meshBasicMaterial color="#ff7969"/></mesh>)}
 </group>)}</group>
 {i<2&&[-111,111].map(x=><group key={x} position={[x,-46,85]}>
 <mesh position={[0,-.5,0]}><cylinderGeometry args={[1,1,1,6]}/><meshBasicMaterial color="#ff7363"/></mesh></group>)}
 </group>})}
 <mesh ref={pulse}><sphereGeometry args={[5,12,10]}/><meshBasicMaterial color="#fff0db"/><pointLight color="#ff5844" intensity={3200} distance={70}/></mesh>
 </group>
}
export default function World(props:Props){
 const ref=useRef<HTMLDivElement>(null)
 const [active,set]=useState(true)
 useEffect(()=>{
 const observer=new IntersectionObserver(([entry])=>set(entry.isIntersecting))
 observer.observe(ref.current!)
 return ()=>observer.disconnect()
 },[])
 return <div ref={ref} className="world"><Canvas orthographic camera={{position:[0,0,800],far:1600}} dpr={[1,1.6]} frameloop={active?'always':'never'} gl={{alpha:true,antialias:true}}>
 <ambientLight intensity={.65}/><directionalLight position={[-400,500,200]} intensity={2.6}/><directionalLight position={[300,100,200]} intensity={.75}/>
 <Stack {...props}/></Canvas></div>
}
