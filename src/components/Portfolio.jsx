import { useEffect, useMemo, useState } from 'react'
import './Portfolio.css'
import {
  VISIBLE_PROJECTS, SKILLS, SERVICES, SOCIALS, EMAIL, PHOTOS,
} from '../data/projects'

/* ── Scroll progress → CSS variable --sy (pixels scrolled), used for parallax ── */
function useScrollVar() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      document.documentElement.style.setProperty('--sy', String(window.scrollY))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])
}

/* ── Torn-paper edge: builds a jagged clip-path for the top and/or bottom ── */
function tornClip({ seed = 1, top = true, bottom = true, depth = 14, teeth = 160 }) {
  let s = seed
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
  const pts = []
  if (top) {
    for (let i = 0; i <= teeth; i++) pts.push(`${((i / teeth) * 100).toFixed(2)}% ${(rand() * rand() * depth).toFixed(1)}px`)
  } else {
    pts.push('0% 0%', '100% 0%')
  }
  if (bottom) {
    for (let i = teeth; i >= 0; i--) pts.push(`${((i / teeth) * 100).toFixed(2)}% calc(100% - ${(rand() * rand() * depth).toFixed(1)}px)`)
  } else {
    pts.push('100% 100%', '0% 100%')
  }
  return `polygon(${pts.join(',')})`
}

function Torn({ seed, depth, top, bottom, className = '', style, children, ...rest }) {
  const clipPath = useMemo(() => tornClip({ seed, depth, top, bottom }), [seed, depth, top, bottom])
  return <div className={className} style={{ ...style, clipPath }} {...rest}>{children}</div>
}

/* ── Scroll reveal ── */
function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)')
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return
        const el = e.target
        el.classList.add('in')
        io.unobserve(el)
        setTimeout(() => el.classList.add('done'), 1600)
      })
    }, { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/* ── Nav ── */
function Nav() {
  const links = [['about', 'About'], ['work', 'Work'], ['services', 'Services'], ['contact', 'Contact']]
  return (
    <nav className="nav">
      <a href="#top" className="nav-logo">Thacoder<span>.</span>Dev</a>
      <div className="nav-links">
        {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </div>
      <a href="#contact" className="nav-cta">Hire me →</a>
    </nav>
  )
}

/* ── Hero: cut-out portrait standing in front of a huge PORTFOLIO ── */
function Hero() {
  return (
    <header id="top" className="hero">
      <div className="hero-top">
        <div>
          <p className="hero-kicker">Software &amp; AI Engineer</p>
          <h1 className="hero-head">
            I build websites, mobile apps{' '}<br />&amp; AI that grow your business.
          </h1>
        </div>
        <p className="hero-status"><span className="dot" /> Taking on new projects</p>
      </div>

      <div className="hero-stage">
        <svg className="hero-word" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {/* Letters are squeezed with scale() (Safari ignores textLength on textPath), and the
              curve has straight run-offs at each end so no glyph ever falls off the path. */}
          <defs><path id="hero-curve" d="M -680 324 L -383 270 Q 600 90 1583 270 L 1880 324" /></defs>
          <g transform="translate(600 0) scale(0.6 1) translate(-600 0)">
            <text>
              <textPath href="#hero-curve" startOffset="50%" textAnchor="middle">
                PORTFOLIO
              </textPath>
            </text>
          </g>
        </svg>
        <img className="hero-figure" src={PHOTOS.meBurgundyCutout} alt="Anyia Joyce Elurihu" />
      </div>

      <div className="hero-bottom">
        <div className="hero-cta-block">
          <p className="hero-sub">
            From first idea to paying customers — I design, build and launch products that
            bring in leads, sales and loyal users.
          </p>
          <div className="hero-ctas">
            <a className="btn red" href="#contact">Start your project →</a>
            <a className="hero-link" href="#work">See my work</a>
          </div>
        </div>
        <div className="hero-sign">
          <b>Anyia Joyce Elurihu</b>
          <span>Web · Mobile · AI</span>
        </div>
      </div>
    </header>
  )
}

/* ── Hello: ID card / bio / skills ── */
function Hello() {
  return (
    <section id="about" className="hello">
      <div className="hello-left reveal">
        <div className="select-box">
          <i className="h tl" /><i className="h tr" /><i className="h bl" /><i className="h br" />
          <i className="h tm" /><i className="h bm" /><i className="h ml" /><i className="h mr" />
          <div className="id-card">
            <div className="id-top">
              <span className="dot" /> Available for work
            </div>
            <div className="id-photo"><img src={PHOTOS.meGreenSuit} alt="Anyia Joyce Elurihu" /></div>
            <div className="id-name">Anyia Joyce Elurihu</div>
            <div className="id-role">Software &amp; AI Engineer</div>
            <a className="id-cv" href="/Anyia_Joyce_Elurihu_CV.pdf" download>Download CV ↓</a>
          </div>
          <span className="select-label">anyia.jpg — selected</span>
        </div>
      </div>

      <div className="hello-mid reveal">
        <h2 className="display">HELLO</h2>
        <p className="lead">Hi, I'm Anyia Joyce Elurihu — a software and AI engineer who turns ideas into products people actually use.</p>
        <p>
          Lately that's meant an AI sales assistant and CRM for realtors, a watch-together app
          that helps friends build a daily habit, a church-verified professional network, and
          Nigeria's verified marketplace for electric cars.
        </p>
        <p>
          I work across the whole stack: Spring Boot microservices on Kubernetes, Next.js and React
          on the web, React Native on mobile. And I put AI to work where it genuinely helps —
          assistants that answer customers at 2am, triage that points patients to the right care.
        </p>
        <p>
          I care about clean code, systems that hold up under real traffic, and getting things
          shipped.
        </p>
        <h3 className="display sm">EDUCATION</h3>
        <div className="entry">
          <strong>Diploma, Software Engineering</strong>
        </div>
      </div>

      <div className="hello-right reveal">
        <h3 className="display sm">SKILLS</h3>
        <div className="skill-tiles">
          {SKILLS.map((s, i) => (
            <span key={s.name} className="tile" style={{ background: s.bg ?? '#fff', '--i': i }} aria-label={s.name}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.path} fill={s.color} /></svg>
              <span className="tile-tip">{s.name}</span>
            </span>
          ))}
        </div>
        <h3 className="display sm">EXPERIENCE</h3>
        <div className="entry"><span className="when">Built</span><strong>Graced · SabiProp</strong><span>Products from idea to launch</span></div>
        <div className="entry"><span className="when">Client</span><strong>Everything Electric Cars · YKFF · Gideon Olanrewaju</strong><span>Web platforms</span></div>
        <div className="entry"><span className="when">Client</span><strong>MyDonation · MyWatchmates</strong><span>Frontend Engineer</span></div>
        <div className="entry"><span className="when">Client</span><strong>Esteem Glorich Properties</strong><span>Full-Stack &amp; AI Engineer</span></div>
      </div>
    </section>
  )
}

/* ── Black torn band with name marquee ── */
function NameBand() {
  const row = 'ANYIA JOYCE ELURIHU ✶ '.repeat(5)
  return (
    <div className="band-wrap name-band" aria-hidden="true">
      <Torn seed={7} depth={22} className="band-paper">
        <Torn seed={19} depth={14} className="band name-grid">
          {/* The name scrolls in its own lane; the photo has its own column, so it never covers the name. */}
          <div className="band-rows">
            <div className="sticker s1">Software + AI Engineer</div>
            <div className="marquee-tilt"><div className="marquee"><span>{row}</span><span>{row}</span></div></div>
            <div className="marquee-tilt rev"><div className="marquee outline"><span>{row}</span><span>{row}</span></div></div>
            <div className="sticker s2">React · Spring Boot · LLMs</div>
          </div>
          <div className="cutout">
            <Torn seed={88} depth={10} className="cutout-red reveal" style={{ '--tilt': '0deg' }}>
              <img src={PHOTOS.meNavySuit} alt="" />
            </Torn>
            <span className="pin" />
          </div>
        </Torn>
      </Torn>
    </div>
  )
}

/* ── Work ── */
function ProjectCard({ p, i, onOpen, big }) {
  const tilt = big ? 0 : [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9][i % 6]
  return (
    <button
      className={`polaroid reveal${big ? ' big' : ''}`}
      style={{ '--tilt': `${tilt}deg`, '--d': `${(i % 4) * 90}ms` }}
      onClick={() => onOpen(p)}
    >
      <span className="tape" />
      <span className="shot">
        {p.image
          ? <img src={p.image} alt="" loading="lazy" />
          : <span className="shot-empty">{p.name}</span>}
        {p.draft && <span className="draft-stamp">Draft</span>}
      </span>
      <span className="pol-meta">
        <span className="pol-name">{p.name}</span>
        <span className="pol-cat">{p.cat === 'client' ? 'Client' : 'Personal'} · {p.year}</span>
      </span>
      {big && <span className="pol-desc">{p.desc}</span>}
      <span className="pol-tech">{p.tech.slice(0, 4).map(t => <em key={t}>{t}</em>)}</span>
    </button>
  )
}

function ProjectModal({ p, onClose }) {
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.name}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <button className="sheet-x" onClick={onClose} aria-label="Close">✕</button>
        {p.image && <img className="sheet-img" src={p.image} alt={`${p.name} screenshot`} />}
        <div className="sheet-body">
          <span className="pol-cat">{p.cat === 'client' ? 'Client project' : 'Personal project'} · {p.year}</span>
          <h3 className="display sm">{p.name}</h3>
          <p>{p.desc}</p>
          <div className="pol-tech">{p.tech.map(t => <em key={t}>{t}</em>)}</div>
          <div className="sheet-links">
            {p.url && <a className="btn red" href={p.url} target="_blank" rel="noopener noreferrer">View project ↗</a>}
            {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">Source code ↗</a>}
          </div>
        </div>
      </div>
    </div>
  )
}

function Work() {
  const [cat, setCat] = useState('all')
  const [showAll, setShowAll] = useState(false)
  const [open, setOpen] = useState(null)

  const featured = VISIBLE_PROJECTS.filter(p => p.featured)
  const rest = VISIBLE_PROJECTS.filter(p => !p.featured && (cat === 'all' || p.cat === cat))
  const shown = showAll ? rest : rest.slice(0, 8)
  useReveal([cat, showAll])

  return (
    <section id="work" className="work">
      <div className="sec-head reveal">
        <h2 className="display">THE WORK</h2>
        <span className="count">{VISIBLE_PROJECTS.length} projects</span>
      </div>

      <div className="featured">
        {featured.map((p, i) => <ProjectCard key={p.id} p={p} i={i} big onOpen={setOpen} />)}
      </div>

      <div className="tabs reveal">
        {[['all', 'All'], ['client', 'Client'], ['personal', 'Personal']].map(([v, l]) => (
          <button key={v} className={cat === v ? 'on' : ''} onClick={() => { setCat(v); setShowAll(false) }}>{l}</button>
        ))}
      </div>

      <div className="grid">
        {shown.map((p, i) => <ProjectCard key={p.id} p={p} i={i} onOpen={setOpen} />)}
      </div>

      {rest.length > 8 && (
        <div className="more">
          <button className="btn" onClick={() => setShowAll(v => !v)}>
            {showAll ? 'Show less' : `Show ${rest.length - shown.length} more projects`}
          </button>
        </div>
      )}

      {open && <ProjectModal p={open} onClose={() => setOpen(null)} />}
    </section>
  )
}

/* ── Services ── */
function Services() {
  return (
    <section id="services" className="services">
      <div className="sec-head reveal">
        <h2 className="display">WHAT I DO</h2>
      </div>
      <ol className="index">
        {SERVICES.map((s, i) => (
          <li key={s.title} className="reveal" style={{ '--d': `${i * 80}ms` }}>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <div className="svc-main">
              <h3>{s.title}{s.title.startsWith('AI') && <span className="new">New</span>}</h3>
              <p>{s.desc}</p>
            </div>
            <ul>{s.items.map(it => <li key={it}>{it}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ── Contact ── */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')
  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit = e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { setError('Please fill in all three fields.'); return }
    setError('')
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(body)}`
  }
  return (
    <form className="note reveal" onSubmit={submit}>
      <span className="tape" />
      <label>Your name<input name="name" value={form.name} onChange={change} autoComplete="name" /></label>
      <label>Email<input name="email" type="email" value={form.email} onChange={change} autoComplete="email" /></label>
      <label>Message<textarea name="message" rows={4} value={form.message} onChange={change} /></label>
      {error && <p className="form-err">{error}</p>}
      <button className="btn red" type="submit">Send message →</button>
    </form>
  )
}

function Contact() {
  return (
    <div className="band-wrap contact-wrap">
      <Torn seed={41} depth={22} bottom={false} className="band-paper">
        <Torn seed={53} depth={14} bottom={false} className="band contact">
          <section id="contact" className="contact-inner">
            <div className="contact-left reveal">
              <div className="talk-row">
                <h2 className="display huge">LET'S<br />TALK<span className="red">.</span></h2>
                <figure className="mini-pol">
                  <span className="tape" />
                  <img src={PHOTOS.meBurgundyDress} alt="Anyia Joyce Elurihu" />
                  <figcaption>say hi!</figcaption>
                </figure>
              </div>
              <p>Got an idea, a product that needs an engineer, or a team that could use one more builder? Tell me what you're working on — I reply to every message.</p>
              <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <div className="socials">
                {SOCIALS.map((s, i) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" style={{ '--tilt': `${[-3, 2, -1, 3, -2][i]}deg` }}>
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
            <ContactForm />
          </section>
          <footer className="foot">
            <span>© 2026 Anyia Joyce Elurihu</span>
            <span>Software &amp; AI Engineer</span>
          </footer>
        </Torn>
      </Torn>
    </div>
  )
}

const WHATSAPP_NUMBER = '2347017527538'
const WHATSAPP_MESSAGE = "Hi Joyce, I saw your portfolio and I'd like to chat."

function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  return (
    <a className="wa-float" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with me on WhatsApp">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.22 29 29 23.18 29 16S23.22 3 16.04 3Zm0 23.8c-1.95 0-3.86-.52-5.53-1.51l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.77 10.77 0 0 1 5.2 16c0-5.98 4.86-10.84 10.84-10.84 5.97 0 10.8 4.86 10.8 10.84 0 5.97-4.83 10.8-10.8 10.8Zm5.94-8.09c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.74.16-.22.33-.85 1.06-1.04 1.28-.19.22-.38.25-.71.08-.33-.16-1.38-.51-2.63-1.62-.97-.87-1.63-1.94-1.82-2.27-.19-.33-.02-.5.14-.67.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.42.19-1.55-.08-.14-.3-.22-.63-.38Z" />
      </svg>
      <span className="wa-tip">Chat on WhatsApp</span>
    </a>
  )
}

export default function Portfolio() {
  useReveal()
  useScrollVar()
  return (
    <div className="paper">
      <Nav />
      <Hero />
      <Hello />
      <NameBand />
      <Work />
      <Services />
      <Contact />
      <WhatsAppButton />
    </div>
  )
}
