import React from 'react'
import './styles/exxxplicit.css'

export default function Exxxplicit({project, it, intro, open, Image}) {
  const chapters = [
    {title: it ? 'Marchio e stampe' : 'Wordmark and prints', start: 1, end: 3},
    {title: it ? 'T-shirt e schede tecniche' : 'T-shirts and specifications', start: 3, end: 9},
    {title: it ? 'Cappellini' : 'Caps', start: 9, end: 12}
  ]
  function showChapter(index) {
    const target = document.getElementById('exxxplicit-section-' + index)
    target.focus({preventScroll: true})
    target.scrollIntoView({block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
  }
  function plate(item, i) {
    const alt = it ? item.alt : item.altEn
    return <button className="ex-plate" key={item.src} type="button" aria-label={(it ? 'Ingrandisci ' : 'Enlarge ') + alt}
      onClick={() => open({...item, alt, lookbook: true})}>
      <Image source={item.src} alt={alt} loading={i === 0 ? 'eager' : 'lazy'} sizes="(max-width: 760px) 90vw, (max-width: 1200px) 45vw, 525px"/>
    </button>
  }
  return <article className="ex-lookbook">
    <div className="ex-intro">
      <div className="ex-cover case-gallery">{plate(project.images[0], 0)}</div>
      <div className="ex-copy">
        <div className="ex-time">STREETWEAR　 /　 2019 — 2022</div>
        <h2>{project.name}</h2>
        <p className="dialog-intro">{intro}</p>
        <nav aria-label={it ? 'Indice del progetto' : 'Project contents'}>
          {chapters.map(({title}, i) => <button key={title} type="button" onClick={() => showChapter(i)}>
            <span>0{i+1}</span>{title}<span aria-hidden="true">↓</span>
          </button>)}
        </nav>
      </div>
    </div>
    {chapters.map(({title,start,end},i) => <section key={title} id={'exxxplicit-section-'+i} aria-label={title} tabIndex={-1}>
      <h3><span>0{i+1}</span>{title}</h3>
      <div className={'case-gallery ex-plates'+(i === 2 ? ' ex-caps' : '')}>
        {project.images.slice(start,end).map((item, j) => plate(item, j+start))}
      </div>
    </section>)}
    <p className="ex-notes">{it ? 'Gli scatti del 2020 sono affiancati da nuovi mockup. Le grafiche delle schede tecniche e il disegno di Devil provengono dai file di stampa originali.' : 'The 2020 photographs appear alongside new mockups. The technical sheets and the Devil illustration use the original print artwork.'}</p>
  </article>
}

export function PrintDetail({Image, image, it}) {
  const [detail, setDetail] = React.useState(false)
  const ref = React.useRef(null)
  function zoom(e) {
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.detail ? (e.clientX-box.left)/box.width : .5
    const y = e.detail ? (e.clientY-box.top)/box.height : .5
    setDetail(!detail)
    requestAnimationFrame(() => {
      const area = ref.current
      if (area) area.scrollTo(detail ? 0 : area.scrollWidth*x-area.clientWidth/2, detail ? 0 : area.scrollHeight*y-area.clientHeight/2)
    })
  }
  return <div ref={ref} className="ex-detail">
    <button className={detail ? 'ex-original' : ''} type="button" onClick={zoom} aria-label={detail ? (it ? 'Riduci' : 'Zoom out') : (it ? 'Vedi dettaglio' : 'Zoom in')}>
      <Image source={image.src} alt={image.alt} loading="eager" sizes="1600px"/>
    </button>
  </div>
}
