import {gunzipSync} from 'node:zlib'
// Only the brightness of the individual particles reaches the browser.
export function particles(){
 const values=process.env.PARTICLE_LEVELS
 if(values){
   const levels=gunzipSync(Buffer.from(values,'base64')).toString()
   if(levels.length===40000)return levels
 }
 const glyphs=['11110010001','10001010010','10001010100','11110011000','10100010100','10010010010','10001010001']
 return Array.from({length:40000},(_,i)=>{
   const x=Math.floor((i%200-34)/12),y=Math.floor((Math.floor(i/200)-28)/12)
   return glyphs[y]?.[x]==='1'?'b':'0'
 }).join('')
}
