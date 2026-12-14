// Shared vector artwork for the static projection and WebGL texture maps.
const marks=[
 '<g stroke="#edece7" stroke-width="6" fill="none">'+[0,60,120].map(a=>'<ellipse rx="66" ry="25" transform="rotate('+a+')"/>').join('')+'</g><circle r="10" fill="#edece7"/>',
 '<path fill="#fff3e8" d="M-47 38C-77-18-38-52 12-46Q46-44 57-64Q84 52 0 52Q-20 52-33 44Q30 18 40-21Q8 21-47 38"/><circle cx="-52" cy="52" r="6" fill="#fff3e8"/>',
 '<g stroke="#efece4" stroke-width="6" fill="none"><ellipse cy="-34" rx="44" ry="17"/><path d="M-44-34V34a44 17 0 0 0 88 0V-34M-44 0a44 17 0 0 0 88 0"/></g>'
]
export function art(i:number){
 const accent=i===1?'#ff7969':'#abb0b8'
 return `<svg xmlns="http://www.w3.org/2000/svg" width="768" height="768" viewBox="0 0 400 400">
 <defs><linearGradient id="face" x2=".95" y2=".7"><stop stop-color="#50555e"/><stop offset=".6" stop-color="#30333a"/><stop offset="1" stop-color="#21242a"/></linearGradient>
 <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1" fill="#a8afbd" opacity=".32"/></pattern></defs>
 <rect width="400" height="400" rx="24" fill="url(#face)"/><rect x="4" y="4" width="392" height="392" rx="21" fill="url(#dots)" stroke="${i===1?accent:'#848892'}" stroke-width="2"/>
 ${[0,90,180,270].map(a=>`<g transform="rotate(${a} 200 200)"><path d="M20 154H75L112 117H146 M20 168H83L119 132H136 M20 211H106L133 184H152 M20 226H114L141 199H159 M20 288H56L100 244H129 M20 306H61L104 263H123 M23 57H57L94 94H129" fill="none" stroke="#9299a6" opacity=".43" stroke-width="1.4"/>
 <path d="M20 195H87L116 166H137" stroke="${accent}" stroke-width="2" fill="none"/><circle cx="137" cy="166" r="4" fill="#ff7969"/><circle cx="146" cy="117" r="3" fill="#a7afbc"/><circle cx="129" cy="244" r="3" fill="#aaaeb6"/>
 <circle cx="26" cy="26" r="7" stroke="#818590" fill="#16191e"/><circle cx="26" cy="26" r="3" fill="#ff8273"/></g>`).join('')}
 <g transform="translate(${i?260:200} ${i?260:200}) rotate(-45) scale(${i?.88:1.23})">${marks[i]}</g></svg>`
}
export const uri=(i:number)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art(i))
