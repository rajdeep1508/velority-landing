import { useState, useEffect, useRef } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  useTransform,
  AnimatePresence,
} from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

function Section({ children, className = '', id = '' }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section id={id} ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.section>
  )
}

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (1800 / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

function TimelineStep({ step, index }: { step: { num: string; title: string; desc: string }; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.15, ease: 'easeOut' }}
      style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', position: 'relative' }}>
      <motion.div initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.15 + 0.1, type: 'spring', stiffness: 200 }}
        style={{ flexShrink: 0, width: '3.5rem', height: '3.5rem', borderRadius: '50%', background: 'linear-gradient(135deg, #2563eb, #38bdf8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '0.85rem', color: '#fff', boxShadow: '0 0 20px rgba(37,99,235,0.4)', zIndex: 1 }}>
        {step.num}
      </motion.div>
      <div style={{ flex: 1, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '1rem', padding: '1.5rem 1.75rem', marginTop: '0.5rem', transition: 'border-color 0.2s, box-shadow 0.2s' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(37,99,235,0.15)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', color: 'var(--accent)', letterSpacing: '0.12em', marginBottom: '0.4rem' }}>STEP {step.num}</div>
        <h3 style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>{step.title}</h3>
        <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
      </div>
    </motion.div>
  )
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Stats', href: '#stats' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  { icon: '🌐', title: 'Web & Mobile Development', desc: 'Scalable apps built with modern frameworks, optimized for performance and UX across every device.' },
  { icon: '☁️', title: 'Cloud Solutions & DevOps', desc: 'Infrastructure that scales. CI/CD pipelines, Kubernetes, and cloud-native architecture.' },
  { icon: '🧠', title: 'AI / ML & Automation', desc: 'Intelligent systems that learn and adapt — from NLP pipelines to predictive analytics.' },
  { icon: '🛡️', title: 'Cybersecurity & System Protection', desc: 'End-to-end security audits, penetration testing, and real-time threat monitoring.' },
  { icon: '📊', title: 'Data Engineering & Analytics', desc: 'Turn raw data into decisions with robust ETL, warehousing, and BI dashboards.' },
  { icon: '⚙️', title: 'Product Engineering & Consulting', desc: 'From concept to launch — product strategy, architecture reviews, and technical leadership.' },
]

const stats = [
  { value: 120, suffix: '+', label: 'Projects Delivered' },
  { value: 50, suffix: '+', label: 'Clients Worldwide' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 5, suffix: ' yrs', label: 'Industry Experience' },
]

const steps = [
  { num: '01', title: 'Discovery', desc: 'We immerse ourselves in your domain, goals, and constraints to define a precise problem statement.' },
  { num: '02', title: 'Architecture', desc: 'We design scalable, maintainable systems — choosing the right stack, not just the popular one.' },
  { num: '03', title: 'Build', desc: 'Rapid, iterative development with continuous integration and daily standups to keep you in the loop.' },
  { num: '04', title: 'Launch & Scale', desc: 'We deploy, monitor, and optimize — ensuring your product performs under real-world conditions.' },
]

const testimonials = [
  { name: 'Arjun Mehta', role: 'CTO, NovaBridge', text: 'Velority delivered our entire platform in 8 weeks. The quality was exceptional and the team communicated proactively throughout.' },
  { name: 'Priya Sharma', role: 'Founder, DataStream', text: 'Their ML pipeline reduced our processing time by 70%. They genuinely understand the business impact of technical decisions.' },
  { name: 'Rahul Verma', role: 'VP Engineering, Nexus Systems', text: 'Best engineering partner we have worked with. Clean code, solid architecture, zero drama.' },
]

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  const heroRef = useRef(null)
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '40%'])
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0])

  useEffect(() => { document.body.className = theme === 'light' ? 'light' : '' }, [theme])

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!formData.name.trim()) errs.name = 'Name is required'
    if (!formData.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Enter a valid email'
    if (!formData.message.trim()) errs.message = 'Message is required'
    else if (formData.message.trim().length < 10) errs.message = 'Message must be at least 10 characters'
    return errs
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return }
    setFormErrors({})
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  const progressStyle: React.CSSProperties = {
    position: 'fixed', top: 0, left: 0, right: 0, height: '3px',
    background: 'linear-gradient(90deg, #2563eb, #38bdf8)',
    transformOrigin: '0%', zIndex: 1000,
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)', color: 'var(--foreground)', fontFamily: "'Space Grotesk', sans-serif" }}>
      <motion.div style={{ ...progressStyle, scaleX }} />

      {/* NAVBAR */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999, backdropFilter: 'blur(16px)', background: 'rgba(10,14,26,0.85)', borderBottom: '1px solid var(--border)', padding: '0 2rem', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#hero" style={{ textDecoration: 'none' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '1.25rem', color: 'var(--accent)', letterSpacing: '-0.02em' }}>VELORITY</span>
        </a>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="hidden-mobile">
          {navLinks.map(l => (
            <a key={l.label} href={l.href} style={{ color: 'var(--muted-foreground)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}>{l.label}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
            style={{ background: 'var(--muted)', border: '1px solid var(--border)', borderRadius: '2rem', padding: '0.35rem 0.75rem', cursor: 'pointer', color: 'var(--foreground)', fontSize: '0.8rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button onClick={() => setMenuOpen(o => !o)} className="mobile-menu-btn"
            style={{ background: 'none', border: 'none', color: 'var(--foreground)', cursor: 'pointer', fontSize: '1.4rem', display: 'none' }}>☰</button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{ position: 'fixed', top: '64px', left: 0, right: 0, zIndex: 998, background: 'var(--card)', borderBottom: '1px solid var(--border)', padding: '1rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {navLinks.map(l => (
              <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
                style={{ color: 'var(--foreground)', textDecoration: 'none', fontWeight: 500 }}>{l.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section ref={heroRef} id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '64px', position: 'relative', overflow: 'hidden' }}>
        <motion.div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at center, rgba(37,99,235,0.08) 1.5px, transparent 1.5px)', backgroundSize: '32px 32px', pointerEvents: 'none', y: heroBgY }} />
        <motion.div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(37,99,235,0.15) 0%, transparent 70%)', pointerEvents: 'none', y: heroBgY }} />
        <motion.div style={{ opacity: heroOpacity, width: '100%', display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ textAlign: 'center', maxWidth: '860px', padding: '0 2rem', width: '100%' }}>
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.5 }}
              style={{ display: 'inline-block', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem', fontWeight: 500, color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '2rem', padding: '0.3rem 1rem', marginBottom: '2rem' }}>
              Move Fast. Ship Right. Scale Further.
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: '1.5rem', color: 'var(--foreground)' }}>
              Ship Faster.{' '}
              <span style={{ background: 'linear-gradient(135deg, #2563eb, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Scale Further.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}
              style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'var(--muted-foreground)', lineHeight: 1.7, maxWidth: '620px', margin: '0 auto 2.5rem' }}>
              Velority is a product engineering company that helps teams move with speed and intention — building intelligent systems, scalable platforms, and high-impact digital products.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.5 }}
              style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="#services" style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#fff', textDecoration: 'none', padding: '0.85rem 2rem', borderRadius: '0.5rem', fontWeight: 600, fontSize: '0.95rem', boxShadow: '0 0 24px rgba(37,99,235,0.35)', transition: 'transform 0.2s, box-shadow 0.2s', display: 'inline-block' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 0 36px rgba(37,99,235,0.5)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 0 24px rgba(37,99,235,0.35)' }}>Explore Services</a>
              <a href="#contact" style={{ background: 'transparent', color: 'var(--accent)', textDecoration: 'none', padding: '0.85rem 2rem', borderRadius: '0.5rem', fontWeight: 600, fontSize: '0.95rem', border: '1px solid var(--accent)', transition: 'background 0.2s, color 0.2s', display: 'inline-block' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent-foreground)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--accent)' }}>Get In Touch</a>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', color: 'var(--muted-foreground)', fontSize: '1.5rem' }}>↓</motion.div>
      </section>

      {/* ABOUT */}
      <Section id="about" style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <motion.div variants={fadeUp}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>// About Velority</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: '1.5rem' }}>Engineering Excellence at Every Layer</h2>
            <p style={{ color: 'var(--muted-foreground)', lineHeight: 1.75, fontSize: '1rem' }}>Velority is a product engineering company focused on velocity and quality — building scalable systems, intelligent platforms, and data-driven products that give businesses a competitive edge.</p>
          </motion.div>
          <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { icon: '💡', title: 'Real-World Projects', desc: 'Work on live systems that create actual business impact.' },
              { icon: '</>', title: 'Technical Growth', desc: 'Hands-on coding, system design, and problem solving.' },
              { icon: '🚀', title: 'Innovation Driven', desc: 'A culture of creativity, ownership, and experimentation.' },
              { icon: '📈', title: 'Career Acceleration', desc: 'Build your portfolio and gain industry exposure.' },
            ].map(item => (
              <div key={item.title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1rem 1.25rem', transition: 'border-color 0.2s, transform 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.transform = 'translateX(4px)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.transform = '' }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.2rem', fontSize: '0.95rem' }}>{item.title}</div>
                  <div style={{ color: 'var(--muted-foreground)', fontSize: '0.85rem', lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* SERVICES */}
      <section id="services" style={{ background: 'var(--muted)', padding: '6rem 2rem' }}>
        <Section style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// Our Services</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1rem' }}>What We Build</h2>
            <p style={{ color: 'var(--muted-foreground)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>From cloud-native infrastructure to intelligent automation — we cover the full technology stack.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {services.map((s, i) => (
              <motion.div key={s.title} variants={fadeUp}
                style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '1rem', padding: '1.75rem', cursor: 'default', transition: 'transform 0.25s, border-color 0.25s, box-shadow 0.25s' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-6px)'; el.style.borderColor = 'var(--primary)'; el.style.boxShadow = '0 12px 32px rgba(37,99,235,0.2)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.borderColor = 'var(--border)'; el.style.boxShadow = '' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{s.icon}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', color: 'var(--accent)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>{String(i + 1).padStart(2, '0')}</div>
                <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.6rem', letterSpacing: '-0.01em' }}>{s.title}</h3>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '0.88rem', lineHeight: 1.65 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* STATS */}
      <section id="stats" style={{ padding: '6rem 2rem' }}>
        <Section style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// By The Numbers</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>Impact at Scale</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {stats.map(s => (
              <motion.div key={s.label} variants={fadeUp}
                style={{ textAlign: 'center', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '1rem', padding: '2.5rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at top, rgba(37,99,235,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 700, background: 'linear-gradient(135deg, #2563eb, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.1, marginBottom: '0.5rem' }}>
                  <Counter target={s.value} suffix={s.suffix} />
                </div>
                <div style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', fontWeight: 500 }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* PROCESS TIMELINE */}
      <section id="process" style={{ background: 'var(--muted)', padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <Section>
            <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// How We Work</p>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>Our Process</h2>
            </motion.div>
          </Section>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '1.75rem', top: 0, bottom: 0, width: '2px', background: 'var(--border)' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {steps.map((step, i) => <TimelineStep key={step.num} step={step} index={i} />)}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '6rem 2rem' }}>
        <Section style={{ maxWidth: '800px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// Testimonials</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>What Clients Say</h2>
          </motion.div>
          <motion.div variants={fadeUp}>
            <AnimatePresence mode="wait">
              <motion.div key={activeTestimonial} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }}
                style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '1.25rem', padding: '2.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '1.5rem', fontFamily: 'serif' }}>"</div>
                <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--foreground)', marginBottom: '2rem', fontStyle: 'italic' }}>{testimonials[activeTestimonial].text}</p>
                <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{testimonials[activeTestimonial].name}</div>
                <div style={{ color: 'var(--muted-foreground)', fontSize: '0.85rem' }}>{testimonials[activeTestimonial].role}</div>
              </motion.div>
            </AnimatePresence>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)}
                  style={{ width: i === activeTestimonial ? '2rem' : '0.5rem', height: '0.5rem', borderRadius: '0.25rem', background: i === activeTestimonial ? 'var(--primary)' : 'var(--border)', border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0 }} />
              ))}
            </div>
          </motion.div>
        </Section>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: '6rem 2rem', background: 'var(--muted)' }}>
        <Section style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// Pricing</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1rem' }}>Simple, Transparent Pricing</h2>
            <p style={{ color: 'var(--muted-foreground)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>No hidden fees. Pick the plan that fits your team and scale anytime.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
            {[
              { name: 'Starter', price: '$499', period: '/month', popular: false, desc: 'Perfect for early-stage startups and small teams.', features: ['Up to 3 projects', 'Web & Mobile Dev', 'Basic CI/CD setup', 'Email support', '2 revision rounds'] },
              { name: 'Growth', price: '$1,299', period: '/month', popular: true, desc: 'For scaling teams that need speed and reliability.', features: ['Up to 10 projects', 'Full-stack development', 'Cloud & DevOps', 'AI/ML integration', 'Priority support', 'Unlimited revisions'] },
              { name: 'Enterprise', price: 'Custom', period: '', popular: false, desc: 'Tailored solutions for large organizations.', features: ['Unlimited projects', 'Dedicated team', 'Custom architecture', 'Cybersecurity audit', 'SLA guarantee', '24/7 support'] },
            ].map((plan, i) => (
              <motion.div key={plan.name} variants={fadeUp} transition={{ delay: i * 0.1 }}
                style={{ background: plan.popular ? 'linear-gradient(135deg, #1e3a8a, #1e40af)' : 'var(--card)', border: plan.popular ? '2px solid #2563eb' : '1px solid var(--border)', borderRadius: '1.25rem', padding: '2rem', position: 'relative', transition: 'transform 0.25s, box-shadow 0.25s' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-8px)'; el.style.boxShadow = plan.popular ? '0 20px 48px rgba(37,99,235,0.4)' : '0 12px 32px rgba(37,99,235,0.15)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = '' }}>
                {plan.popular && (
                  <div style={{ position: 'absolute', top: '-1px', left: '50%', transform: 'translateX(-50%) translateY(-50%)', background: 'linear-gradient(135deg, #38bdf8, #2563eb)', color: '#fff', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', padding: '0.25rem 1rem', borderRadius: '2rem', textTransform: 'uppercase' }}>Most Popular</div>
                )}
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.4rem', color: plan.popular ? '#fff' : 'var(--foreground)' }}>{plan.name}</div>
                  <div style={{ color: plan.popular ? 'rgba(255,255,255,0.7)' : 'var(--muted-foreground)', fontSize: '0.88rem', lineHeight: 1.5 }}>{plan.desc}</div>
                </div>
                <div style={{ marginBottom: '1.75rem' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '2.8rem', fontWeight: 700, color: plan.popular ? '#fff' : 'var(--foreground)', lineHeight: 1 }}>{plan.price}</span>
                  <span style={{ color: plan.popular ? 'rgba(255,255,255,0.6)' : 'var(--muted-foreground)', fontSize: '0.9rem', marginLeft: '0.25rem' }}>{plan.period}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '2rem' }}>
                  {plan.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span style={{ color: plan.popular ? '#38bdf8' : 'var(--accent)', fontSize: '1rem', flexShrink: 0 }}>✓</span>
                      <span style={{ fontSize: '0.88rem', color: plan.popular ? 'rgba(255,255,255,0.85)' : 'var(--foreground)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#contact" style={{ display: 'block', textAlign: 'center', textDecoration: 'none', padding: '0.8rem', borderRadius: '0.6rem', fontWeight: 700, fontSize: '0.9rem', background: plan.popular ? '#fff' : 'transparent', color: plan.popular ? '#1e40af' : 'var(--accent)', border: plan.popular ? 'none' : '1px solid var(--accent)', transition: 'opacity 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = '0.8' }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}>
                  {plan.price === 'Custom' ? 'Contact Us' : 'Get Started'}
                </a>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: '6rem 2rem' }}>
        <Section style={{ maxWidth: '640px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>// Get In Touch</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1rem' }}>Start a Conversation</h2>
            <p style={{ color: 'var(--muted-foreground)', lineHeight: 1.7 }}>Have a project in mind? Reach out and we'll get back to you within 24 hours.</p>
          </motion.div>
          <motion.div variants={fadeUp}>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid var(--primary)', borderRadius: '1rem', padding: '3rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.3rem', marginBottom: '0.5rem' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--muted-foreground)' }}>We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} style={{ marginTop: '1.5rem', background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: '0.5rem', padding: '0.6rem 1.5rem', cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit' }}>Send Another</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit}
                  style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '1.25rem', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {[
                    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Arjun Mehta' },
                    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'arjun@example.com' },
                  ].map(field => (
                    <div key={field.name}>
                      <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.4rem', color: 'var(--foreground)' }}>{field.label}</label>
                      <input type={field.type} placeholder={field.placeholder} value={formData[field.name as 'name' | 'email']}
                        onChange={e => setFormData(f => ({ ...f, [field.name]: e.target.value }))}
                        style={{ width: '100%', background: 'var(--muted)', border: `1px solid ${formErrors[field.name] ? '#ef4444' : 'var(--border)'}`, borderRadius: '0.5rem', padding: '0.75rem 1rem', color: 'var(--foreground)', fontSize: '0.95rem', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                        onFocus={e => { e.currentTarget.style.borderColor = 'var(--primary)' }}
                        onBlur={e => { e.currentTarget.style.borderColor = formErrors[field.name] ? '#ef4444' : 'var(--border)' }} />
                      {formErrors[field.name] && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.3rem' }}>{formErrors[field.name]}</p>}
                    </div>
                  ))}
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.4rem', color: 'var(--foreground)' }}>Message</label>
                    <textarea rows={5} placeholder="Tell us about your project..." value={formData.message}
                      onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                      style={{ width: '100%', background: 'var(--muted)', border: `1px solid ${formErrors.message ? '#ef4444' : 'var(--border)'}`, borderRadius: '0.5rem', padding: '0.75rem 1rem', color: 'var(--foreground)', fontSize: '0.95rem', fontFamily: 'inherit', outline: 'none', resize: 'vertical', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'var(--primary)' }}
                      onBlur={e => { e.currentTarget.style.borderColor = formErrors.message ? '#ef4444' : 'var(--border)' }} />
                    {formErrors.message && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.3rem' }}>{formErrors.message}</p>}
                  </div>
                  <button type="submit" style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#fff', border: 'none', borderRadius: '0.5rem', padding: '0.9rem', fontWeight: 700, fontSize: '0.95rem', fontFamily: 'inherit', cursor: 'pointer', letterSpacing: '0.02em', boxShadow: '0 0 24px rgba(37,99,235,0.3)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 0 36px rgba(37,99,235,0.5)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 0 24px rgba(37,99,235,0.3)' }}>
                    Send Message →
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </Section>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem', textAlign: 'center', color: 'var(--muted-foreground)', fontSize: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <span>🌐 www.velority.dev</span>
          <span>✉ hello@velority.dev</span>
          <span>📍 Move Fast. Ship Right. Scale Further.</span>
        </div>
        <p style={{ margin: 0 }}>© {new Date().getFullYear()} Velority. All rights reserved.</p>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </div>
  )
}