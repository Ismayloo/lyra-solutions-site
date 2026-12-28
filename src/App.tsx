import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bot, Box, Braces, Camera, ChevronLeft, ChevronRight, Mail, Menu, Printer3d, Send, Sparkles, Video, X, Zap } from 'lucide-react'
import './App.css'

const services = [
  { icon: Sparkles, title: 'AI Solutions', text: 'Custom AI models, intelligent assistants and smart product integrations.' },
  { icon: Braces, title: 'Website Development', text: 'Fast, scalable and premium digital experiences built for growth.' },
  { icon: Bot, title: 'Telegram Bots', text: 'Automated Telegram products for sales, support and internal workflows.' },
  { icon: Video, title: 'Motion & Video', text: 'Cinematic motion, 3D visuals and content made to stop the scroll.' },
  { icon: Printer3d, title: '3D & 3D Printing', text: 'Digital concepts, renders and production-ready objects.' },
  { icon: Zap, title: 'Digital Branding', text: 'Distinct identities and visual systems designed to be remembered.' },
  { icon: Box, title: 'Automation Systems', text: 'Connected systems that remove repetitive work and unlock speed.' },
]

const projects = [
  { id: '01', category: 'AI', title: 'NOVA / Intelligence', accent: '#5b78ff', code: 'AI / PRODUCT' },
  { id: '02', category: 'Web', title: 'AURA / Digital Finance', accent: '#43d7ef', code: 'WEB / 2026' },
  { id: '03', category: '3D', title: 'ORBIT / Spatial Brand', accent: '#9c72ff', code: '3D / VISUAL' },
  { id: '04', category: 'Motion', title: 'PULSE / Campaign', accent: '#ff6eb5', code: 'MOTION / BRAND' },
]

function Magnetic({ children, href, className = '' }: { children: ReactNode; href: string; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const move = (event: ReactMouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }
  const ripple = (event: ReactMouseEvent) => {
    const target = event.currentTarget as HTMLElement
    const rect = target.getBoundingClientRect()
    const dot = document.createElement('span')
    dot.className = 'ripple'
    dot.style.left = `${event.clientX - rect.left}px`
    dot.style.top = `${event.clientY - rect.top}px`
    target.appendChild(dot)
    setTimeout(() => dot.remove(), 650)
  }
  return <a ref={ref} href={href} className={`magnetic ${className}`} onMouseMove={move} onMouseLeave={reset} onClick={ripple}>{children}</a>
}

function App() {
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [activeProject, setActiveProject] = useState<number | null>(null)
  const [formSent, setFormSent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    const move = (event: PointerEvent) => {
      const glow = document.querySelector('.cursor-light') as HTMLElement | null
      if (glow) { glow.style.left = `${event.clientX}px`; glow.style.top = `${event.clientY}px` }
    }
    window.addEventListener('pointermove', move)
    return () => { clearTimeout(timer); window.removeEventListener('pointermove', move) }
  }, [])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  return (
    <>
      <AnimatePresence>{loading && (
        <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>LYRA<span>®</span></motion.div>
        </motion.div>
      )}</AnimatePresence>
      <div className="cursor-light" /><div className="noise" />

      <header className="nav">
        <button className="brand" onClick={() => scrollTo('#home')} aria-label="Return to top"><span>LYRA</span><b>®</b></button>
        <nav className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          <button onClick={() => scrollTo('#services')}>Services</button><button onClick={() => scrollTo('#work')}>Work</button>
          <button onClick={() => scrollTo('#about')}>About</button><button onClick={() => scrollTo('#contact')}>Contact</button>
        </nav>
        <Magnetic href="#contact" className="nav-cta">Let's talk <ArrowUpRight size={16} /></Magnetic>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="mesh mesh-one" /><div className="mesh mesh-two" />
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.9 }}>
            <p className="eyebrow"><span /> Digital technology studio / 2026</p>
            <h1>Your Ideas.<br /><em>Our Technology.</em></h1>
            <p className="hero-sub">We transform ideas into intelligent digital solutions.</p>
            <div className="hero-actions">
              <Magnetic href="#services" className="button primary">Explore Services <ArrowUpRight size={18} /></Magnetic>
              <Magnetic href="#contact" className="button ghost">Start a Project <ArrowUpRight size={18} /></Magnetic>
            </div>
          </motion.div>
          <motion.div className="object-wrap" initial={{ opacity: 0, scale: 0.75, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 1.15, duration: 1.2, type: 'spring' }}>
            <div className="orbital orbital-one" /><div className="orbital orbital-two" />
            <div className="core"><div className="core-grid" /><div className="core-glow" /></div>
            <div className="object-label label-one">AI / 01</div><div className="object-label label-two">SYSTEM / 08</div>
          </motion.div>
          <div className="hero-index">01 <span /> 05</div>
        </section>

        <section className="marquee"><div>ARTIFICIAL INTELLIGENCE <b>✦</b> DIGITAL PRODUCTS <b>✦</b> 3D WORLDS <b>✦</b> AUTOMATION <b>✦</b> BRAND EXPERIENCE <b>✦</b>&nbsp;</div></section>

        <section className="section services" id="services">
          <motion.div className="section-heading" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="eyebrow"><span /> 01 / Expertise</p><h2>Technology with<br /><em>intention.</em></h2>
          </motion.div>
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon
              return <motion.article className="service-card" key={service.title} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: index * 0.06 }}>
                <div className="service-top"><span>0{index + 1}</span><Icon /></div><div><h3>{service.title}</h3><p>{service.text}</p></div>
                <button onClick={() => scrollTo('#contact')}>Learn more <ArrowUpRight size={16} /></button>
              </motion.article>
            })}
          </div>
        </section>

        <section className="section work" id="work">
          <div className="work-head">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="eyebrow"><span /> 02 / Selected work</p><h2>Built to make<br /><em>an impact.</em></h2>
            </motion.div>
            <div className="filters">{['All', 'AI', 'Web', '3D', 'Motion'].map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
          </div>
          <motion.div layout className="project-grid">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => <motion.button layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.45 }} className="project-card" key={project.id} onClick={() => setActiveProject(projects.indexOf(project))}>
                <div className="project-art" style={{ '--accent': project.accent } as CSSProperties}><div className="project-sphere" /><div className="project-code">{project.code}</div><div className="project-index">{project.id}</div></div>
                <div className="project-caption"><div><span>{project.category}</span><h3>{project.title}</h3></div><ArrowUpRight /></div>
              </motion.button>)}
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="section about" id="about">
          <motion.div className="about-copy" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="eyebrow"><span /> 03 / The studio</p><h2>We connect ideas,<br />design and <em>code.</em></h2>
            <p>LYRA Solutions is a multidisciplinary technology studio creating intelligent products, brand experiences and digital systems for ambitious teams.</p>
          </motion.div>
          <div className="stats">{[['7', 'Core services'], ['360°', 'Digital thinking'], ['1', 'Connected studio']].map(([value, label], index) =>
            <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} key={label}><strong>{value}</strong><span>{label}</span></motion.div>
          )}</div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-glow" />
          <motion.div className="contact-copy" initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="eyebrow"><span /> 04 / Start a project</p><h2>Have an idea?<br /><em>Let's build it.</em></h2>
          </motion.div>
          {formSent ? <motion.div className="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div><Sparkles /></div><h3>Message prepared.</h3><p>Ready to connect with LYRA Solutions.</p><button onClick={() => setFormSent(false)}>Send another message</button>
          </motion.div> : <form onSubmit={(event) => { event.preventDefault(); setFormSent(true) }}>
            <label>Name<input name="name" placeholder="Your name" required /></label>
            <label>Email<input name="email" type="email" placeholder="you@company.com" required /></label>
            <label>Project<textarea name="message" placeholder="Tell us about your idea" required /></label>
            <button className="submit-button" type="submit">Send inquiry <Send size={18} /></button>
          </form>}
          <div className="social-links"><a href="#" aria-label="Telegram"><Send /><span>Telegram</span></a><a href="#" aria-label="Instagram"><Camera /><span>Instagram</span></a><a href="mailto:hello@example.com" aria-label="Email"><Mail /><span>Email</span></a></div>
        </section>
      </main>

      <AnimatePresence>{activeProject !== null && <motion.div className="project-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project"><X /></button>
        <motion.div className="modal-content" initial={{ y: 60, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, opacity: 0 }}>
          <div className="modal-art" style={{ '--accent': projects[activeProject].accent } as CSSProperties}><div className="project-sphere" /></div>
          <div className="modal-meta"><span>{projects[activeProject].code}</span><h2>{projects[activeProject].title}</h2><p>A cinematic digital experience crafted through technology, identity and motion.</p></div>
          <div className="modal-nav"><button onClick={() => setActiveProject((activeProject - 1 + projects.length) % projects.length)}><ChevronLeft /> Previous</button><button onClick={() => setActiveProject((activeProject + 1) % projects.length)}>Next <ChevronRight /></button></div>
        </motion.div>
      </motion.div>}</AnimatePresence>
    </>
  )
}

export default App
