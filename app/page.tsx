import Silk from './Silk'
import {Mail,Phone} from 'lucide-react'
import {particles} from './portrait'
import {ArrowDown,ArrowUpRight,ArrowRight} from 'lucide-react'
import {person,career,others} from './content'
import Scene from './Scene'
function GitHub(){return <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.49-2.7-.94-2.7-.94-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.88 3.75-3.66 3.95.29.25.54.74.54 1.49v2.18c0 .22.15.46.55.39A8 8 0 0 0 8 0"/></svg>}
import PortraitScene from './PortraitScene'
import {ArrowDownLeft,ArrowDownRight} from 'lucide-react'
import Blocks from './Blocks'
export default function Home(){
 const digits=person.phone.replace(/\D/g,'')
 return <main id="main">
 <section id="home">
 <PortraitScene levels={particles()}/>
 <div className="landing">
 <h1 aria-label={person.name+' — Portfolio'}><span className="chrome">PORTFOLIO</span>
 <span className="morph chrome" aria-hidden="true" data-name={person.name.split(' ')[0].toUpperCase()}/></h1>
 <div className="role"><p><strong>Java Backend</strong> <i>Developer</i></p>
 <div className="flex items-center gap-4"><a className="circle" href="#about" aria-label="Explore portfolio"><ArrowDownLeft/></a><a className="pill" href="#contact"><i>Contact</i></a></div></div>
 </div>
 </section>
 <section id="about" className="wrap" data-reveal>
 <div><small>About me</small><h2 className="chrome">Intro</h2></div>
 <div className="bio"><p>Hey, I’m <strong>{person.name.split(" ")[0]}.</strong> {person.intro}</p>
 <p>{person.about}</p>
 <div className="actions"><a className="primary" href="#work">View my work <ArrowDown/></a><a className="secondary" href={person.github}><GitHub/>GitHub</a></div></div>
 </section>
 <section id="skills" data-reveal><div className="wrap"><div className="flex items-center justify-between mb-5"><small className="mb-0!">The stack</small><label className="motionToggle"><input type="checkbox"/> Pause motion</label></div>
 <div className="tags">{Object.values(person.skills).map(row=><div className="lane" key={row[0]}>{[0,1,2,3].map(n=><div key={n} aria-hidden={n!==0}>{row.map(s=><span key={s}>{s}</span>)}</div>)}</div>)}</div>
 <h2 className="chrome">WHAT I<br/>CAN DO</h2>
 {Object.entries(person.skills).map(([group,items],i)=><details key={group}><summary>0{i+1}<strong>{group}</strong><ArrowDownRight/></summary><p>{items.join('  ·  ')}</p></details>)}
 </div></section>
 <section id="work" className="wrap">
 <div className="workIntro" data-reveal><h2><span className="chrome">SELECTED</span> <i>work</i></h2>
 <p>I build software from the API up. Here’s how I’ve put that into practice, from filtering job listings to delivering messages in real time.</p>
 <a className="primary" href="#projects">View projects <ArrowDown/></a></div><div id="projects"/>
 {[career,...others].map((p,i)=><article key={p.title} data-reveal>
 <div className="stage">{!p.screenshot?<Scene/>:<div className="device"><img width="1100" height="730" src={p.screenshot} alt={p.title+' application preview'}/></div>}</div>
 <div className="details"><small>0{i+1}</small><h3>{p.title}</h3><p>{p.summary}</p>
 {!!p.stack.length&&<div className="stack">{p.stack.join(' · ')}</div>}
 <div className="actions">{i===0&&<a className="primary" href="/work/careerconnect/">Read case study <ArrowRight/></a>}
 {p.live&&<a className="primary" href={p.live}>Live Demo <ArrowUpRight/></a>}{p.source&&<a className="secondary" href={p.source}>Source <GitHub/></a>}</div>
 {i===2&&<p className="note">Live messaging depends on the chat server being online.</p>}</div></article>)}
 </section>
 <section id="components" data-reveal><div className="wrap"><p className="challenge">Break it if you can. It still ships.</p><Blocks/></div></section>
 <section id="contact" aria-labelledby="contact-title"><Silk/><div className="wrap" data-reveal>
 <div><small className="status">Available for work</small>
 <h2 id="contact-title" className="chrome">Get in touch</h2>
 <p>I’m open to Java backend and software engineering roles. Tell me about your team and what you’re building.</p>
 <div className="actions">
 <a className="primary" href={'https://wa.me/'+digits}><span>Message on WhatsApp</span>
 <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 17a10 10 0 1 1 3.3 3.8L2 22Z"/><Phone x="6.6" y="6.4" width="11" height="11" fill="currentColor"/></svg></a>
 {person.email&&<a className="secondary" href={'mailto:'+person.email}>Send an email <Mail/></a>}
 </div></div>
 <dl className="directory">
 {person.email&&<div><dt>Email</dt><dd><a href={'mailto:'+person.email}>{person.email}</a></dd></div>}
 <div><dt>Phone</dt><dd><a href={'tel:+'+digits}>{person.phone}</a></dd></div>
 <div><dt>Based in</dt><dd>{person.location}</dd></div>
 <div><dt>Elsewhere</dt><dd className="socials">
 <a href={person.linkedin} aria-label="LinkedIn" title="LinkedIn"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="4" cy="4" r="2"/><path d="M2 9h4v13H2zM10 22V9h4v2q2-3 5-2 3 1 3 6v7h-4v-7q0-3-2-3t-2 3v7z"/></svg></a>
 <a href={person.github} aria-label="GitHub" title="GitHub"><GitHub/></a>
 {person.resume&&<a href={person.resume}>Résumé <ArrowUpRight/></a>}</dd></div>
 </dl></div></section></main>
}
