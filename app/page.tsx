import {ArrowDown,ArrowUpRight,ArrowRight,Monitor,Server,Database,Car,Users,MessagesSquare,Split} from 'lucide-react'
import {person,career,others} from './content'
import Scene from './Scene'
function GitHub(){return <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.49-2.7-.94-2.7-.94-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.88 3.75-3.66 3.95.29.25.54.74.54 1.49v2.18c0 .22.15.46.55.39A8 8 0 0 0 8 0"/></svg>}
export default function Home(){
 return <main id="main">
 <div className="hero wrap">
 <div className="copy"><div className="eyebrow">{person.name}</div>
 <h1>I build software<br/>from the <em>API</em> up<span>.</span></h1>
 <p>{person.intro}</p>
 <div className="actions"><a className="primary" href="#work">View my work <ArrowDown/></a><a className="secondary" href={person.github}><GitHub/>GitHub<ArrowUpRight/></a></div></div>
 <Scene/>
 <a className="scroll" href="#work"><ArrowDown/>Scroll to explore</a>
 </div>
 <section id="work"><div className="wrap" data-reveal>
 <h2>Selected work<span>.</span></h2>
 {[career,...others].map((p,i)=>{
 const icons=[[Monitor,Server,Database],[Car,Split,Users],[MessagesSquare,Server,Users]][i]
 return <article key={p.title} className={i?'small':'lead'}>
 <div className="preview">{p.screenshot?<img src={p.screenshot} alt={p.title+' application'}/>:p.flow.map((label,j)=>{const Icon=icons[j];return <div key={label}><Icon/>{label}</div>})}</div>
 <div className="details"><h3>{p.title}</h3><p>{p.summary}</p>
 {p.stack.length>0&&<div className="stack">{p.stack.join('  ·  ')}</div>}
 <div className="flex gap-6 flex-wrap">{i===0&&<a href="/work/careerconnect/">Read case study <ArrowRight/></a>}
 {p.live&&<a href={p.live}>Live Demo <ArrowUpRight/></a>}{p.source&&<a href={p.source}>Source <ArrowUpRight/></a>}</div></div></article>
 })}
 </div></section>
 <section id="about"><div className="wrap grid md:grid-cols-2 gap-12" data-reveal>
 <div><h2>About me<span>.</span></h2><p>{person.about}</p></div>
 <dl>{Object.entries(person.skills).map(([group,skills])=><div key={group}><dt>{group}</dt><dd>{skills.join('  ·  ')}</dd></div>)}</dl>
 </div></section>
 <section id="contact"><div className="wrap" data-reveal><h2>Let’s talk<span>.</span></h2><p>I’m interested in Java backend and software engineering roles. Get in touch to discuss a position or ask about my projects.</p>
 <div className="actions">{person.email&&<a className="primary" href={'mailto:'+person.email}>Email me <ArrowUpRight/></a>}<a className="primary" href={person.linkedin}>LinkedIn <ArrowUpRight/></a><a className="secondary" href={person.github}><GitHub/>GitHub <ArrowUpRight/></a>{person.resume&&<a href={person.resume}>Résumé <ArrowUpRight/></a>}</div>
 </div></section></main>
}
