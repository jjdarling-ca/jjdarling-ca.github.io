import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import './style.css'

const groups = [
  {name:'Screen', items:[
    ['Frankenstein','Feature film','2025'],
    ['8-Bit Christmas','Feature film','2021'],
    ['Self Made: Inspired by the Life of Madam C.J. Walker','Limited series','2020']
  ]},
  {name:'Fashion', items:[
    ['Western Canada Fashion Week','Emerging Designer winner','2015'],
    ['Shoe Series','Summer collection','2013'],
    ['Fall Collection','Runway archive','2012'],
    ['Wearable Art & Costume','Studio archive',''],
    ['Costume and Fashion Sketches','Drawing archive','']
  ]},
  {name:'Research', items:[
    ['Threads of Wellness: Exploring the Mental Health Benefits of Clothing','Scotia Scholars Master’s Award · Research Nova Scotia',''],
    ['Healing Art for Homeless Indigenous Populations','Canada Graduate Scholarship','']
  ]}
]
function Silk({phase}:{phase:number}){
  return <svg aria-hidden="true" viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="silk" x2="90%" y2="40%">
      {['#230812','#a1243f','#ffb194','#80102e','#330316','#d34351','#ffc0a2','#8a112b','#300915'].map((color,i)=>
        <stop key={i} offset={i/8} stopColor={color}/>)}
    </linearGradient></defs>
    {[0,1,2].map(k=><g key={k} transform={'rotate('+(phase*24+k*104)+' 400 450)'} fill="none" stroke="url(#silk)">
      {Array.from({length:320},(_,i)=>{
        const t=i/319, y=160*k+170*t, bend=450*Math.sin(t*3.14+phase*.5)
        return <path key={i} strokeWidth={1.45} d={`M-400 ${y-400} C350 ${y+900-bend} 390 ${bend-350} 490 ${y+160} S${800-bend} ${1100-y} 1300 ${y+450}`}/>
      })}
    </g>)}
  </svg>
}
function App(){
  const [index,select]=useState(0)
  return <>
    <header id="top"><a className="brand" href="#top">JJ Darling</a>
      <nav><a href="#work">Work</a><a href="#about">About</a><a href="https://www.jjdarling.ca/">Original site ↗</a></nav>
    </header>
    <main>
      <section className="hero">
        <div className="intro"><small>Janelle Ledua · MFA</small>
          <h1>JJ <i>Darling</i></h1>
          <p>Costume for screen, wearable art and research into how clothing makes us feel.</p>
          <a className="cta" href="#work">Explore selected work ↓</a>
        </div>
        <div className="fabric"><Silk phase={index}/></div>
      </section>
      <section id="work">
        <small>01 / Portfolio</small><h2>Selected work</h2>
        <div className="filters">{groups.map(({name},i)=>
          <button key={name} aria-pressed={index===i} onClick={()=>select(i)}>{name}</button>)}</div>
        <div aria-live="polite">{groups[index].items.map(([title,type,year])=>
          <article key={title}><div><small>{type}</small><h3>{title}</h3></div><span>{year}</span></article>)}
          {index===2&&<a className="cta" href="https://nscad.ca/wp-content/uploads/2026/03/NSCAD-Annual-Report-2025-final-spreads.pdf#page=12">Read NSCAD’s award announcement ↗</a>}
        </div>
      </section>
      <section id="about"><small>02 / About the artist</small><h2>Janelle <i>Ledua</i></h2>
        <p>Janelle Ledua works under the name JJ Darling. Her practice spans fashion, wearable art and costume for film and television.</p>
        <p>At NSCAD University in Halifax, she completed a Master of Fine Arts in Craft. Her research there explored two questions. How can clothing support mental well-being? What role can art play in healing for Indigenous people experiencing homelessness?</p>
        <a className="cta" href="#work" onClick={()=>select(2)}>View research awards ↑</a>
      </section>
    </main>
    <footer>© {new Date().getFullYear()} JJ Darling <a href="#top">Back to top ↑</a></footer>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
