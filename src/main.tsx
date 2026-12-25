import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import './style.css'

const stills = [
  {
    "src": "https://media.vogue.de/photos/691488ceb4acc1ca753fb85d/4%3A3/w_2664%2Ch_1998%2Cc_limit/252_PF_20240917_58953_R.jpg",
    "link": "https://www.vogue.de/artikel/frankenstein-netflix-kostueme-designerin-kate-hawley-interview",
    "source": "Vogue Germany",
    "alt": "Elizabeth in a blue gown"
  },
  {
    "src": "https://fr.web.img5.acsta.net/r_1280_720/pictures/21/11/15/11/17/4062902.jpg",
    "link": "https://www.allocine.fr/personne/fichepersonne-859920/photos/detail/?cmediafile=21870984",
    "source": "AlloCiné",
    "alt": "Three boys in winter jackets on a snowy slope"
  },
  {
    "src": "https://news.iu.edu/live/image/gid/2/width/600/height/600/crop/1/src_region/0%2C0%2C2048%2C1365/3925_6308f0d3836b7_oy3ikzecff_actual.jpg",
    "link": "https://news.iu.edu/live/news/26740-binge-time-netflixs-self-made-showcases-indy-icon",
    "source": "Indiana University",
    "alt": "Octavia Spencer in period dress on a staircase"
  },
  {
    "src": "https://hips.hearstapps.com/hmg-prod/images/screen-shot-2019-10-15-at-12-08-26-pm-1571155936.jpg?crop=0.934xw%3A1.00xh%3B0.0657xw%2C0&resize=1200%3A%2A",
    "link": "https://www.menshealth.com/entertainment/a29474628/jason-momoa-blind-apple-tv-see/",
    "source": "Men’s Health",
    "alt": "Jason Momoa as Baba Voss in the forest"
  }
]

const groups = [
  {name:'Screen', items:[
    ['Frankenstein','Feature film','2025'],
    ['8-Bit Christmas','Feature film','2021'],
    ['Self Made: Inspired by the Life of Madam C.J. Walker','Limited series','2020'],
    ['See','Apple TV+ series','2019–2022']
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
        {index===0&&<p className="screen-note">These stills show the productions Janelle worked on. They don’t identify individual garments she made.</p>}
        <div aria-live="polite" className={index===0?'screen-grid':''}>{groups[index].items.map(([title,type,year],i)=>
          <article key={title}>
            {index===0&&<figure>
              <a href={stills[i].link} target="_blank" rel="noopener noreferrer">
                <img src={stills[i].src} alt={stills[i].alt} loading="lazy" referrerPolicy="no-referrer"
                  onError={e=>{e.currentTarget.style.display='none'}}/>
                <figcaption>Production still · {stills[i].source} ↗</figcaption>
              </a>
            </figure>}
            <div><small>{type}{year && ' · '+year}</small><h3>{title}</h3></div></article>)}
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
