import { ArrowUpRight, ChevronLeft, ChevronRight, CircleArrowDown, Menu, Play, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { testimonialVideos } from '../data/videos'
import { youtubeChannels, youtubeVideos } from '../data/youtube'
import ClientsRow from "../components/ClientsRow";

function Letters({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split('').map((c, i) => (
        <span className="char" style={{ '--i': start + i } as CSSProperties} key={i}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      ))}
    </>
  )
}

const portrait = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview-iY9htjZSkUPGHiyHUZFIQX4Yin8jJu.png'

const workCategories = [
  { no: '01', label: 'Vertical', detail: 'Social-first edits', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-06%20at%2010.41.41%E2%80%AFAM-8z4UIvNo1u7RHoz8SqHMrBtKLhvOOf.png', hoverImage: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-06%20at%2010.42.05%E2%80%AFAM-KwE0gvkTPEbjPHotHyKnvNlNKURfNS.png', tone: 'peach', href: '/works/vertical', video: '/videos/vertical/v1.mp4' },
  { no: '02', label: 'Landscape', detail: 'Films & campaigns', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-06%20at%2010.42.05%E2%80%AFAM-KwE0gvkTPEbjPHotHyKnvNlNKURfNS.png', hoverImage: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-06%20at%2010.41.41%E2%80%AFAM-8z4UIvNo1u7RHoz8SqHMrBtKLhvOOf.png', tone: 'blue', href: '/works/landscape', video: '/videos/landscape/l1.mp4' },
  { no: '03', label: 'Creative Projects', detail: 'Editorial & experiments', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-06%20at%2010.41.41%E2%80%AFAM-8z4UIvNo1u7RHoz8SqHMrBtKLhvOOf.png', hoverImage: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-06%20at%2010.42.05%E2%80%AFAM-KwE0gvkTPEbjPHotHyKnvNlNKURfNS.png', tone: 'green', href: '/works/others', video: '/videos/others/cp1.mp4', start: 3 },
]

// Order follows t1, t2, t3, t4
const testimonialPeople = [
  { name: 'Mr. Aaron Umba', role: 'SEO Expert' },
  { name: 'Mr. Sam', role: 'Webam Founder' },
  { name: 'Mr. Zach Evangelista', role: 'Human Resource' },
  { name: 'Mr. Mackenley Petitmaitre', role: 'YouTube Creator' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const trackRef = useRef<HTMLDivElement>(null)

  // Always start at the top on refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (nav?.type === 'reload') {
      window.history.replaceState(null, '', window.location.pathname)
      window.scrollTo(0, 0)
    }
  }, [])

  const slide = (dir: number) => {
    const track = trackRef.current
    if (!track) return
    const card = track.firstElementChild as HTMLElement | null
    const step = card ? card.getBoundingClientRect().width + 24 : 320
    track.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  useEffect(() => {
    const els = document.querySelectorAll(
      '.eyebrow, .section-heading h2, .section-note, .quote-mark, .testi-carousel, .yt-grid, .yt-channels, .contact h2, .contact-action, .contact-socials'
    )
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => {
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <main className="site-shell" onPointerMove={(event) => setCursor({ x: event.clientX, y: event.clientY })} style={{ '--cursor-x': `${cursor.x}px`, '--cursor-y': `${cursor.y}px` } as CSSProperties}>
      <div className="custom-cursor" aria-hidden="true"><span /></div>
      <header className="site-header">
        <a href="#about" className="wordmark" aria-label="REL.DC home"><span>REL.DC</span><i>video editor</i></a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Primary navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About me</a>
          <a href="#works" onClick={() => setMenuOpen(false)}>Works</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>Client testimonials</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact me</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <section id="about" className="hero section-pad">
        <div className="hero-copy">
          <h1 aria-label="Hi, I'm Rel"><Letters text="HI, I'M " /><em><Letters text="REL" start={8} /></em></h1>
          <div className="hero-bottom">
            <p className="intro">I HELP BUSINESS OWNERS GROW BUSINESS<br />THROUGH THE POWER OF VIDEOS USING CAPCUT AND<br />DAVINCI RESOLVE.</p>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-tag">01 / the creative</div>
          <img src={portrait} alt="Cartoon portrait of Rel, a video editor" />
        </div>
        <a href="https://calendly.com/reldc" target="_blank" rel="noreferrer" className="project-link">have a project in mind? <ArrowUpRight size={16} /></a>
        <div className="scroll-cue"><CircleArrowDown size={30} strokeWidth={1.2} /><span>scroll to discover</span></div>
      </section>

      <section id="works" className="works section-pad">
        <div className="section-heading"><div><p className="eyebrow">02 / the works</p><h2>Explore the<br /><em>creative works.</em></h2></div><p className="section-note">A collection of edits, creative projects,<br />and visual stories brought to life.</p></div>
        <div className="category-gallery">
          {workCategories.map((category, index) => <article className={`category-card category-${index + 1} ${category.tone}`} key={category.no}>
            <Link to={category.href} className="category-image">
              {category.video ? (
                <video
                  className="category-video"
                  src={`${category.video}#t=${category.start ?? 1}`}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onMouseEnter={(e) => { e.currentTarget.play().catch(() => {}) }}
                  onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = category.start ?? 1 }}
                />
              ) : (
                <>
                  <img className="category-image-default" src={category.image} alt={`${category.label} video work`} />
                  <img className="category-image-hover" src={category.hoverImage} alt="" aria-hidden="true" />
                </>
              )}
              <span className="category-expand"><ArrowUpRight size={19} /></span>
            </Link>
            <Link to={category.href} className="category-meta"><span>{category.no}</span><div><h3>{category.label}</h3><p>{category.detail}</p></div><ArrowUpRight size={18} /></Link>
          </article>)}
        </div>
      </section>

      <section id="longform" className="longform section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / long form</p>
            <h2>Full length<br /><em>on YouTube.</em></h2>
          </div>
          <p className="section-note">Longer edits that live on YouTube.<br />Click a card to watch the full video.</p>
        </div>

        <div className="yt-grid">
          {youtubeVideos.map((v, index) => (
            <a
              className="yt-card glass"
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`${v.title} on YouTube`}
            >
              <div className="yt-thumb">
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    const img = e.currentTarget
                    if (!img.dataset.fallback) {
                      img.dataset.fallback = '1'
                      img.src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`
                    }
                  }}
                />
                <span className="yt-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="yt-play"><Play size={16} fill="currentColor" /></span>
              </div>
              <div className="yt-meta">
                <strong>{v.title}</strong>
                <span>Watch on YouTube <ArrowUpRight size={15} /></span>
              </div>
            </a>
          ))}
        </div>

        <div className="yt-channels">
          {youtubeChannels.map((c) => (
            <a key={c.href} href={c.href} target="_blank" rel="noreferrer">{c.label} <ArrowUpRight size={14} /></a>
          ))}
        </div>
      </section>

      <section id="testimonials" className="testimonials section-pad">
        <div className="section-heading testimonial-heading">
          <div>
            <p className="eyebrow">04 / client testimonials</p>
            <h2>What clients<br /><em>say.</em></h2>
          </div>
          <span className="quote-mark" aria-hidden="true">&ldquo;</span>
        </div>

        <div className="testi-carousel">
          <button type="button" className="testi-nav testi-prev" aria-label="Previous testimonial" onClick={() => slide(-1)}><ChevronLeft size={22} /></button>
          <div className="testi-track" ref={trackRef}>
            {testimonialVideos.map((src, index) => {
              const person = testimonialPeople[index] ?? { name: '', role: '' }
              return (
                <figure className="testimonial-video-card testi-slide" key={src}>
                  <div className="testimonial-video-wrap">
                    <video
                      src={`${src}#t=0.5`}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => { e.currentTarget.play().catch(() => {}) }}
                      onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.muted = true; e.currentTarget.currentTime = 0.5 }}
                      onClick={(e) => {
                        const v = e.currentTarget
                        if (v.muted) { v.muted = false; v.currentTime = 0; v.play().catch(() => {}) }
                        else { v.muted = true }
                      }}
                    />
                    <span className="video-play-indicator">{String(index + 1).padStart(2, '0')} / CLICK FOR SOUND</span>
                  </div>
                  <figcaption>
                    <span>{person.name}</span>
                    {person.role ? <small>{person.role}</small> : null}
                  </figcaption>
                </figure>
              )
            })}
          </div>
          <button type="button" className="testi-nav testi-next" aria-label="Next testimonial" onClick={() => slide(1)}><ChevronRight size={22} /></button>
        </div>

        <ClientsRow />
      </section>

      <footer id="contact" className="contact section-pad">
        <div className="contact-top"><p className="eyebrow"><span className="dot" /> 05 / contact me</p><p>Open for work.</p></div>
        <h2>LET&apos;S WORK<br /><em>TOGETHER.</em></h2>
        <a className="contact-action" href="https://calendly.com/reldc" target="_blank" rel="noreferrer"><span>Have a project in mind?</span><span className="contact-line" aria-hidden="true">→</span><span>Say hello</span></a>
        <nav className="contact-socials" aria-label="Social links">
          <a href="https://www.instagram.com/ig.reldc/" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="https://www.linkedin.com/in/karylle-amad-20a31a2ab/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="mailto:karylleamad1@gmail.com">Email ↗</a>
          <a href="https://www.tiktok.com/@rel.dc" target="_blank" rel="noreferrer">TikTok ↗</a>
        </nav>
        <div className="footer-bottom"><span>©REL.DC</span><span>YOUR CREATIVE PARTNER</span></div>
      </footer>
    </main>
  )
}