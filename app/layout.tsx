import '@fontsource-variable/space-grotesk/index.css'
import '@fontsource-variable/inter/index.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './style.css'
import {person} from './content'
import {Header} from './ui'
import {ArrowUp} from 'lucide-react'
const title = person.name+' — Java Backend Developer'
export const metadata = {title, description:person.intro,openGraph:{title,description:person.intro,type:'website'}}
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body id="top"><a className="skip" href="#main">Skip to content</a><Header/>{children}
  <footer><div className="wrap flex items-center justify-between">{person.name}<a href="#top">Back to top <ArrowUp/></a></div></footer></body></html>
}
