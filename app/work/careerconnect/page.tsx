import {career,person} from '../../content'
import {ArrowLeft,ArrowUpRight} from 'lucide-react'
const title=career.title+' — '+person.name
export const metadata={title,description:career.summary,openGraph:{title,description:career.summary}}
export default function Study(){
 return <main className="wrap study" id="main">
 <a href="/#work"><ArrowLeft/>Selected work</a>
 <h1>{career.title}</h1><p>{career.summary}</p><div className="stack">{career.stack.join(' · ')}</div>
 {career.live&&<a className="primary" href={career.live}>Live Demo <ArrowUpRight/></a>} {career.source&&<a href={career.source}>Source</a>}
 {career.screenshot&&<img src={career.screenshot} alt={career.title+' application'}/>}
 {career.study.map(([heading,body],index)=><section key={heading}><h2>{heading}</h2>
 {index===2&&<figure>{career.flow.join(' → ')}</figure>}
 <p>{body}</p></section>)}
 <a href="/#work"><ArrowLeft/>Back to work</a></main>
}
