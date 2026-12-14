import {previews} from "./previews"
export const person = {
  name:'Rahul Kumar',
  github:'https://github.com/iamrhl18',
  linkedin:'https://www.linkedin.com/in/iamrhl18/',
  email:'iamrhl18@gmail.com', phone:'+91 83828 62747', location:'Lucknow, India', resume:'',
  intro:'I’m a final-year B.Tech Computer Science student focused on Java backend development. I build Spring Boot APIs, PostgreSQL-backed applications, and React interfaces.',
  about:'I like taking a feature from database design through API integration. Building the React views helps me see what the backend needs to return.',
  skills:{
    Backend:['Java','Spring Boot','Spring MVC','Spring Data JPA','Hibernate','REST APIs'],
    Frontend:['React','JavaScript','HTML','CSS'],
    'Databases and tools':['PostgreSQL','MySQL','Git','Maven','Docker']
  }
}
export const career = {
  title:'CareerConnect', summary:'A job and internship portal with paginated listings, keyword search, and filters for opportunity type.',
  stack:['Spring Boot','React','PostgreSQL'], live:'https://www.careerconnects.cv/', source:'', screenshot:'',
  flow:['React','Spring Boot REST API','PostgreSQL'],
  study:[
    ['The problem','Students looking for internships and graduates looking for jobs need different results from the same collection of listings. A keyword alone can match both.'],
    ['Project scope','I built separate Jobs and Internships pages in React. Both use the Spring Boot API to browse PostgreSQL-backed listings a page at a time.'],
    ['Architecture','React sends the search criteria and requested page to the REST API. Spring Boot handles listing requests and reads from PostgreSQL. The client renders the returned slice of matching opportunities.'],
    ['Filtering and pagination','The opportunity type narrows the search to jobs or internships. A keyword narrows that set further. Pagination applies to the matching set. Filtering only the rows already visible in React could hide a relevant listing on a later page.'],
    ['From request to results','For example, a search for “Java” on the Internships page asks for a page of internships matching Java. Moving to the next page keeps both criteria and changes the requested page. The same search on Jobs changes the opportunity type.']
  ]
}
export const others = [
  {title:'SplitMyCab',summary:'Find someone going your way, share a cab journey, and agree on each rider’s share of the fare.',live:'https://splitmyfare.vercel.app',source:'',stack:[],screenshot:previews[0],flow:['Cab fare','Split','Individual shares']},
  {title:'Realtime Chat',summary:'Socket.IO carries live messages and typing indicators between connected clients. The REST API uses a request and response model for data such as message history.',stack:['Node.js','Express','Socket.IO','MongoDB'],live:'https://realtime-chat-six-gamma.vercel.app',source:'https://github.com/iamrhl18/Realtime-Chat',screenshot:previews[1],flow:['Client','Socket.IO','Connected clients']}
]
