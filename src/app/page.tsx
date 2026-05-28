'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Code2, Github, Linkedin, Mail, ExternalLink,
  Menu, X, ChevronDown, ArrowUp, Send, MapPin,
  GraduationCap, Briefcase, ArrowRight, Heart,
  Sparkles, Terminal, Zap, Target,
  BookOpen, Coffee, ArrowUpRight, Hash,
  Layers, GitBranch, Award, Monitor,
  Globe, Palette, Database, Rocket,
  Cpu, Lightbulb, Users, TrendingUp,
  Braces, Quote, Star, RefreshCw
} from 'lucide-react'

/* ============================================================
   DATA
   ============================================================ */

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const typingTexts = [
  'AI + IoT Developer',
  'ML Enthusiast',
  'Embedded Systems Builder',
  'Problem Solver',
]

const personalInfo = [
  { icon: <GraduationCap size={14} />, label: 'Education', value: 'B.Tech in Computer Science' },
  { icon: <MapPin size={14} />, label: 'College', value: 'BIT Raipur' },
  { icon: <MapPin size={14} />, label: 'Location', value: 'Raipur, Chhattisgarh, India' },
  { icon: <Briefcase size={14} />, label: 'Goal', value: 'AI/IoT Engineer' },
  { icon: <Terminal size={14} />, label: 'Focus', value: 'AI/ML, IoT & Web Dev' },
  { icon: <Mail size={14} />, label: 'Email', value: 'rs9313399@gmail.com' },
]

const stats = [
  { number: '6+', label: 'Projects', icon: <Layers size={16} /> },
  { number: '15+', label: 'Technologies', icon: <Code2 size={16} /> },
  { number: '500+', label: 'Commits', icon: <GitBranch size={16} /> },
  { number: '2+', label: 'Years Coding', icon: <Cpu size={16} /> },
]

const skillGroups = [
  {
    title: 'Languages & Frameworks',
    items: [
      { name: 'Python', level: 'Advanced', pct: 85 },
      { name: 'C / Embedded C', level: 'Intermediate', pct: 65 },
      { name: 'JavaScript', level: 'Intermediate', pct: 70 },
      { name: 'React + Vite', level: 'Intermediate', pct: 60 },
    ],
  },
  {
    title: 'AI & Machine Learning',
    items: [
      { name: 'BERT (NLP)', level: 'Intermediate', pct: 65 },
      { name: 'OpenCV (Haar/LBPH)', level: 'Intermediate', pct: 70 },
      { name: 'YOLOv8', level: 'Basic', pct: 50 },
      { name: 'Google Colab (T4)', level: 'Intermediate', pct: 60 },
    ],
  },
  {
    title: 'IoT & Embedded',
    items: [
      { name: 'ESP32 / ESP8266', level: 'Advanced', pct: 85 },
      { name: 'Modbus RTU', level: 'Intermediate', pct: 65 },
      { name: 'Arduino', level: 'Advanced', pct: 80 },
      { name: 'Telegram Bot API', level: 'Intermediate', pct: 60 },
    ],
  },
  {
    title: 'Tools & Platforms',
    items: [
      { name: 'VS Code', level: 'Advanced', pct: 90 },
      { name: 'Git & GitHub', level: 'Intermediate', pct: 75 },
      { name: 'FastAPI', level: 'Basic', pct: 50 },
      { name: 'Chart.js', level: 'Intermediate', pct: 65 },
    ],
  },
]

const currentlyLearning = [
  { name: 'Advanced Deep Learning', icon: <Zap size={13} /> },
  { name: 'Full-Stack with React', icon: <Globe size={13} /> },
  { name: 'Cloud Deployment (AWS/GCP)', icon: <Database size={13} /> },
  { name: 'Computer Vision Advanced', icon: <Cpu size={13} /> },
]

const projects = [
  {
    title: 'Fake News Detector with Source Credibility Scoring',
    badge: '🏆 Major ML Project',
    badgeColor: '#FF3B3B',
    description: 'Full-Stack ML Web App — Real-time fake news classification using BERT (Bidirectional Encoder Representations from Transformers) NLP model. Features a source credibility scoring system that evaluates news source reliability. Built with FastAPI Python backend and React + Vite frontend with a sleek glassmorphism UI. Model trained on Google Colab using T4 GPU for high-performance inference.',
    tech: ['BERT (NLP)', 'FastAPI', 'React + Vite', 'Google Colab (T4)'],
    features: ['Real-time Fake News Classification', 'Source Credibility Scoring System', 'Glassmorphism UI Design', 'BERT Transformer Model'],
    image: '/project-fake-news.png',
    demoUrl: '#',
    githubUrl: 'https://github.com/rs9313399-dot/fake-news-detector',
    year: '2025',
  },
  {
    title: 'ESP32 Energy Monitoring Dashboard',
    badge: '💼 Professional — YVY Technologies',
    badgeColor: '#FFB800',
    description: 'IoT + Web Dashboard built professionally for YVY Technologies. Full-stack energy monitoring system using ESP32 microcontroller communicating with Secure Elite 440 energy meter via Modbus RTU serial communication protocol. Features live real-time energy graphs powered by Chart.js, with PDF & Excel export capabilities and YVY Technologies branded UI. Deployed and actively used at YVY Technologies.',
    tech: ['ESP32', 'Modbus RTU', 'JavaScript', 'Chart.js', 'Secure Elite 440'],
    features: ['Live Real-time Energy Graphs', 'PDF & Excel Export', 'YVY Technologies Branded UI', 'Hardware-Web Integration'],
    image: '/project-esp32-energy.png',
    demoUrl: '#',
    githubUrl: 'https://github.com/rs9313399-dot',
    year: '2024',
  },
  {
    title: 'Face Detection System',
    badge: '👁️ Computer Vision',
    badgeColor: '#22c55e',
    description: 'Computer Vision project using OpenCV Haar Cascade classifier. Detects human faces in real-time from webcam feed or images with high accuracy. The Haar Cascade model identifies facial features and draws bounding boxes around detected faces instantly.',
    tech: ['Python', 'OpenCV', 'Haar Cascade'],
    features: ['Real-time Face Detection', 'Haar Cascade Classifier', 'Webcam + Image Support', 'High Accuracy Detection'],
    image: '/project-face-detection.png',
    demoUrl: '#',
    githubUrl: 'https://github.com/rs9313399-dot',
    year: '2024',
  },
  {
    title: 'Personalized Face Recognizer',
    badge: '🧑‍🤝‍🧑 Computer Vision — LBPH',
    badgeColor: '#22c55e',
    description: 'Personalized face recognition system using OpenCV with LBPH (Local Binary Patterns Histograms) algorithm. Trains a custom model on specific faces and recognizes individuals personally — identifies who the person is by name. Supports custom face profile creation and training.',
    tech: ['Python', 'OpenCV', 'LBPH Algorithm'],
    features: ['Personalized Face Recognition', 'LBPH Training Model', 'Custom Face Profiles', 'Name Identification'],
    image: '/project-face-recognizer.png',
    demoUrl: '#',
    githubUrl: 'https://github.com/rs9313399-dot',
    year: '2024',
  },
  {
    title: 'Animal Detector',
    badge: '🐾 Deep Learning — YOLOv8',
    badgeColor: '#a855f7',
    description: 'Deep Learning object detection project using YOLOv8 (Ultralytics). Performs real-time animal detection in images and video streams with bounding box visualization. The YOLOv8 model identifies and classifies different animal species with high precision and speed.',
    tech: ['Python', 'YOLOv8', 'Ultralytics'],
    features: ['Real-time Animal Detection', 'YOLOv8 Deep Learning Model', 'Bounding Box Visualization', 'Image + Video Support'],
    image: '/project-animal-detector.png',
    demoUrl: '#',
    githubUrl: 'https://github.com/rs9313399-dot',
    year: '2024',
  },
  {
    title: 'IoT Telegram Notifier',
    badge: '📱 Hardware + Software',
    badgeColor: '#3b82f6',
    description: 'IoT-based smart alerting system using NodeMCU ESP8266 and Telegram Bot API. Press a button → instant notification arrives on your phone via Telegram. A complete hardware-software integration project demonstrating real-time IoT communication for smart alerting use cases.',
    tech: ['NodeMCU ESP8266', 'Telegram Bot API', 'Arduino'],
    features: ['Button-triggered Instant Alerts', 'Phone Notifications via Telegram', 'Hardware-Software Integration', 'Smart Alerting System'],
    image: '/project-telegram-notifier.png',
    demoUrl: '#',
    githubUrl: 'https://github.com/rs9313399-dot',
    year: '2024',
  },
]

const education = [
  {
    degree: 'B.Tech in Computer Science',
    institution: 'Bhilai Institute of Technology, Raipur',
    period: '2022 — Present',
    status: 'Pursuing',
    desc: 'Currently pursuing Bachelor of Technology in Computer Science with a focus on AI/ML, IoT, and Software Development.',
    coursework: ['Data Structures', 'Machine Learning', 'Computer Networks', 'IoT Systems'],
    achievements: ['Built IoT dashboard for YVY Technologies', 'Active in AI/ML projects', 'Consistent academic performance'],
  },
  {
    degree: '12th — CGBSE Board',
    institution: 'Completed with good academic performance',
    period: '2021 — 2022',
    status: 'Completed',
    desc: 'Higher secondary education completed under Chhattisgarh Board of Secondary Education.',
    coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
    achievements: ['Good academic standing', 'Science stream focus', 'Foundation in programming'],
  },
]

const certifications = [
  { title: 'BERT NLP Specialization', issuer: 'Google Colab', icon: <Cpu size={16} /> },
  { title: 'IoT & Embedded Systems', issuer: 'YVY Technologies', icon: <Zap size={16} /> },
  { title: 'Computer Vision with OpenCV', issuer: 'Self-paced', icon: <Code2 size={16} /> },
]

const milestones = [
  { year: '2022', event: 'Started B.Tech in CS at BIT Raipur' },
  { year: '2023', event: 'First IoT & ML Projects' },
  { year: '2024', event: 'YVY Technologies — IoT Dashboard' },
  { year: '2025', event: 'Fake News Detector with BERT' },
]

const whatIBring = [
  { title: 'Clean Code', desc: 'Semantic, readable, maintainable', icon: <Code2 size={18} /> },
  { title: 'Full-Stack Thinking', desc: 'From hardware to cloud', icon: <Layers size={18} /> },
  { title: 'Performance', desc: 'Optimized real-time dashboards', icon: <Zap size={18} /> },
  { title: 'Research-Driven', desc: 'Evidence-based solutions', icon: <BookOpen size={18} /> },
  { title: 'IoT + Web', desc: 'Unique embedded + web integration', icon: <Cpu size={18} /> },
  { title: 'Always Learning', desc: 'Growing skills every day', icon: <TrendingUp size={18} /> },
]

const testimonials = [
  { quote: "Ratnesh's ability to bridge IoT hardware with web dashboards is impressive.", name: 'YVY Technologies Team', role: 'Industry Collaborator' },
  { quote: 'His BERT-based fake news detector shows strong NLP understanding.', name: 'Academic Peer', role: 'BIT Raipur' },
  { quote: 'Reliable and creative — always finding innovative solutions.', name: 'Project Mentor', role: 'Technical Advisor' },
]

const hobbies = [
  { name: 'Exploring AI Research Papers', icon: <BookOpen size={16} /> },
  { name: 'Building IoT Gadgets', icon: <Cpu size={16} /> },
  { name: 'Travel & Exploration (CG)', icon: <MapPin size={16} /> },
  { name: 'Reading Tech Blogs', icon: <Globe size={16} /> },
]

const strengths = [
  { title: 'Quick Learner', desc: 'Adapt fast to new tech stacks from AI to IoT', icon: <Zap size={20} /> },
  { title: 'Problem Solver', desc: 'Strong analytical thinking across hardware & software', icon: <Code2 size={20} /> },
  { title: 'Self-Motivated', desc: 'Consistent self-driven learning & building', icon: <Target size={20} /> },
  { title: 'Team Player', desc: 'Collaborated on IoT projects at YVY Technologies', icon: <Users size={20} /> },
  { title: 'Hardware+Software', desc: 'Unique blend of embedded systems & web dev skills', icon: <Cpu size={20} /> },
  { title: 'Research-Oriented', desc: 'Curious about cutting-edge AI/ML research', icon: <BookOpen size={20} /> },
]

const goals = [
  { text: 'Master AI/ML & Deep Learning', icon: <Rocket size={14} /> },
  { text: 'Build impactful IoT products', icon: <Layers size={14} /> },
  { text: 'Learn Cloud & DevOps', icon: <TrendingUp size={14} /> },
  { text: 'Contribute to Open Source AI projects', icon: <GitBranch size={14} /> },
  { text: 'Become a full-stack AI engineer', icon: <Code2 size={14} /> },
  { text: 'Explore Computer Vision applications', icon: <Award size={14} /> },
]

const quickFacts = [
  { label: 'Age', value: '20+' },
  { label: 'Languages', value: '3' },
  { label: 'Projects', value: '6+' },
  { label: 'Hardware', value: 'ESP32/8266' },
  { label: 'AI Models', value: 'BERT+YOLO' },
  { label: 'Commits', value: '500+' },
]

const marqueeItems = [
  'Python', 'C', 'JavaScript', 'React', 'FastAPI', 'BERT', 'OpenCV', 'YOLOv8',
  'ESP32', 'ESP8266', 'Modbus RTU', 'Chart.js', 'Git', 'Arduino', 'Telegram Bot',
]

const processSteps = [
  { num: '01', title: 'Plan', desc: 'Understand requirements, research solutions, define approach' },
  { num: '02', title: 'Design', desc: 'Create wireframes, define UI structure, plan interactions' },
  { num: '03', title: 'Code', desc: 'Write clean, semantic code with best practices' },
  { num: '04', title: 'Deploy', desc: 'Test thoroughly, optimize, and ship to production' },
  { num: '05', title: 'Review', desc: 'Code review, feedback incorporation, quality checks' },
  { num: '06', title: 'Iterate', desc: 'Refine, optimize, improve — continuous enhancement' },
]

const codeSnippet = `const ratnesh = {
  role: "AI + IoT Developer",
  stack: ["Python", "React", "ESP32"],
  ai: ["BERT", "YOLOv8", "OpenCV"],
  iot: ["Modbus RTU", "Telegram Bot"],
  build() {
    return "Solving real problems";
  }
};`

/* ============================================================
   ANIMATED BACKGROUND
   ============================================================ */

function AnimatedBackground() {
  return (
    <>
      {/* Soft animated glow orbs */}
      <div className="glow-container" aria-hidden="true">
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />
        <div className="glow-orb glow-orb-3" />
      </div>

      {/* Subtle grid pattern */}
      <div className="grid-overlay" aria-hidden="true" />

      {/* Thin geometric lines */}
      <div className="geo-lines" aria-hidden="true">
        <div className="geo-line" />
        <div className="geo-line" />
        <div className="geo-line" />
      </div>

      {/* Vignette for cinematic depth */}
      <div className="vignette" aria-hidden="true" />

      {/* Film grain texture */}
      <div className="grain-overlay" aria-hidden="true" />
    </>
  )
}

/* ============================================================
   HOOKS
   ============================================================ */

function useTypingEffect(texts: string[], typingSpeed = 60, deletingSpeed = 30, pauseDuration = 2200) {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[textIndex]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentText.slice(0, displayText.length + 1))
        if (displayText.length === currentText.length) setTimeout(() => setIsDeleting(true), pauseDuration)
      } else {
        setDisplayText(currentText.slice(0, displayText.length - 1))
        if (displayText.length === 0) { setIsDeleting(false); setTextIndex((prev) => (prev + 1) % texts.length) }
      }
    }, isDeleting ? deletingSpeed : typingSpeed)
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseDuration])

  return displayText
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true) }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return { ref, isVisible }
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id) }) }, { threshold: 0.2, rootMargin: '-80px 0px 0px 0px' })
    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return activeSection
}

/* ============================================================
   NAVBAR
   ============================================================ */

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const activeSection = useActiveSection()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = useCallback((href: string) => {
    setIsMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0d0d0d]/95 backdrop-blur-sm border-b border-[#1a1a1a]' : 'bg-transparent'}`}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-[72px]">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleClick('#home') }} className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#FF3B3B] flex items-center justify-center text-white text-xs font-black">R</div>
            <span className="text-white font-bold tracking-tight hidden sm:inline" style={{ fontFamily: 'var(--font-poppins)' }}>
              Ratnesh<span className="accent">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => { e.preventDefault(); handleClick(link.href) }} className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}>
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={(e) => { e.preventDefault(); handleClick('#contact') }} className="text-[11px] font-bold uppercase tracking-[0.1em] text-white border border-[#2a2a2a] px-5 py-2 hover:border-[#FF3B3B] hover:text-[#FF3B3B] transition-all">
              Hire Me
            </a>
          </nav>

          <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="md:hidden text-[#666] hover:text-white transition-colors" aria-label="Menu">
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-[#0d0d0d] border-b border-[#1a1a1a]">
            <nav className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={(e) => { e.preventDefault(); handleClick(link.href) }} className={`text-sm font-medium ${activeSection === link.href.slice(1) ? 'text-white' : 'text-[#666]'}`}>
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ============================================================
   HERO
   ============================================================ */

function HeroSection() {
  const typedText = useTypingEffect(typingTexts)

  return (
    <section id="home" className="min-h-screen flex items-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 w-full">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          {/* Overline */}
          <div className="flex items-center gap-3 mb-8">
            <span className="status-dot" />
            <span className="text-[#444] text-xs font-semibold tracking-[0.2em] uppercase">Available for work</span>
          </div>

          {/* Headline */}
          <h1 className="heading-xl text-[clamp(3rem,9vw,8rem)] text-white mb-6">
            Hi, I&apos;m<br />
            <span className="accent">Ratnesh</span>
          </h1>

          {/* Typing + Sub */}
          <div className="mb-8">
            <p className="text-[#555] text-lg sm:text-xl font-light h-8 mb-4">
              {typedText}<span className="typing-cursor" />
            </p>
            <p className="text-[#444] text-[15px] leading-relaxed max-w-lg">
              B.Tech student at BIT Raipur. Building intelligent systems with AI, IoT & code. Passionate about creating impactful solutions at the intersection of hardware and software.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-solid">
              View Projects <ArrowRight size={14} />
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-outline">
              Contact Me
            </a>
            <a href="https://github.com/rs9313399-dot" target="_blank" rel="noopener noreferrer" className="text-[#555] text-sm font-medium hover:text-white transition-colors flex items-center gap-2">
              <Github size={16} /> GitHub
            </a>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="border border-[#1a1a1a] p-5 hover:border-[#2a2a2a] transition-colors"
              >
                <div className="text-[#FF3B3B] mb-2">{stat.icon}</div>
                <p className="text-2xl sm:text-3xl font-black text-white" style={{ fontFamily: 'var(--font-poppins)' }}>{stat.number}</p>
                <p className="text-[10px] text-[#444] uppercase tracking-[0.15em] font-semibold mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ChevronDown size={16} className="text-[#222]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ============================================================
   PHILOSOPHY STRIP
   ============================================================ */

function PhilosophyStrip() {
  const { ref, isVisible } = useScrollReveal()
  return (
    <div className="py-10 sm:py-14 border-y border-[#141414] bg-[#0a0a0a] dot-grid">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 text-center reveal ${isVisible ? 'visible' : ''}`}>
        <p className="text-[#333] text-xs mono tracking-[0.2em] uppercase mb-4">{'/* philosophy */'}</p>
        <h2 className="heading-lg text-2xl sm:text-3xl lg:text-4xl text-[#444]">
          Where AI meets <span className="text-[#FF3B3B]">hardware</span>, innovation begins<span className="accent">.</span>
        </h2>
        <p className="text-[#2a2a2a] text-sm mt-4 mono">{'// where intelligence meets precision'}</p>
      </div>
    </div>
  )
}

/* ============================================================
   TECH MARQUEE
   ============================================================ */

function TechMarquee() {
  return (
    <div className="py-4 border-y border-[#141414] overflow-hidden bg-[#0a0a0a]">
      <div className="marquee-track flex">
        {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
          <span key={i} className="inline-flex items-center px-6 text-[#333] text-[13px] font-medium whitespace-nowrap border-r border-[#141414] hover:text-[#666] transition-colors">
            <Hash size={10} className="text-[#FF3B3B] mr-2 opacity-40" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ============================================================
   SECTION HEADER
   ============================================================ */

function SectionHeader({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <span className="mono text-[#222] text-xs font-bold">{number}</span>
      <span className="section-label">{label}</span>
      <div className="section-divider flex-1" />
    </div>
  )
}

/* ============================================================
   CODE DIVIDER
   ============================================================ */

function CodeDivider({ text }: { text: string }) {
  return (
    <div className="code-divider">
      {text}
    </div>
  )
}

/* ============================================================
   ABOUT
   ============================================================ */

function AboutSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="about" className="py-16 sm:py-20">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <SectionHeader number="01" label="About" />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Text */}
          <div className="lg:col-span-7">
            <h2 className="heading-lg text-3xl sm:text-4xl lg:text-5xl text-white mb-8">
              I build intelligent<br />systems<span className="accent">.</span>
            </h2>

            <div className="space-y-4 max-w-lg">
              <p className="text-[#777] text-[15px] leading-[1.85]">
                I am a B.Tech student at <span className="text-white font-semibold">Bhilai Institute of Technology, Raipur</span>, with a strong passion for AI/ML, IoT, and building intelligent systems that bridge hardware and software.
              </p>
              <p className="text-[#777] text-[15px] leading-[1.85]">
                I specialize in Computer Vision, NLP with BERT, and IoT embedded systems. From building fake news detectors to energy monitoring dashboards, I thrive on solving real-world problems with technology.
              </p>
              <p className="text-[#777] text-[15px] leading-[1.85]">
                Whether it&apos;s training an ML model on Google Colab, interfacing sensors via Modbus RTU, or crafting a clean web dashboard — I love the intersection where AI meets hardware and software.
              </p>
            </div>

            {/* Quote */}
            <div className="mt-8 pt-6 border-t border-[#141414] border-l-2 border-l-[#FF3B3B] pl-5">
              <p className="text-[#555] text-[14px] leading-[1.8] italic">
                &ldquo;My passion lies at the intersection of AI and IoT — where intelligent algorithms meet physical hardware. I believe the future belongs to those who can bridge both worlds.&rdquo;
              </p>
            </div>

            {/* Career Objective */}
            <div className="mt-8 pt-6 border-t border-[#141414]">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-3">Career Objective</p>
              <p className="text-[#666] text-[14px] leading-[1.8] max-w-lg">
                To become an AI/IoT engineer who builds intelligent systems that solve real-world problems — from smart energy monitoring to AI-powered content verification, continuously pushing the boundaries of what&apos;s possible.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="lg:col-span-5 space-y-8">
            {/* Avatar + Info */}
            <div className="flex items-start gap-5">
              <div className="avatar-frame shrink-0">
                <img src="/avatar.png" alt="Ratnesh" className="w-24 h-24 object-cover" />
              </div>
              <div>
                <p className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-poppins)' }}>Ratnesh</p>
                <p className="text-[#555] text-sm mt-0.5">AI + IoT Developer</p>
                <p className="text-[#444] text-xs mt-1">BIT, Raipur &middot; Chhattisgarh, India</p>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              {personalInfo.map((item) => (
                <div key={item.label} className="border border-[#1a1a1a] p-4 hover:border-[#2a2a2a] transition-colors">
                  <div className="text-[#FF3B3B] mb-2">{item.icon}</div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#333]">{item.label}</p>
                  <p className="text-[#aaa] text-[13px] font-semibold mt-1">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Code Display */}
            <div className="border border-[#1a1a1a] bg-[#0a0a0a] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#141414]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF3B3B]/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFB800]/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/40" />
                <span className="mono text-[10px] text-[#333] ml-2">developer.js</span>
              </div>
              <pre className="p-4 text-[12px] leading-[1.7] mono overflow-x-auto">
                <code className="text-[#555]">{codeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   MILESTONES / TIMELINE
   ============================================================ */

function MilestonesSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div className="py-10 sm:py-14 border-t border-[#141414] bg-[#0d0d0d]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <CodeDivider text="milestones" />
        <div className="mt-6 flex flex-col sm:flex-row items-stretch gap-0 sm:gap-0">
          {milestones.map((item, i) => (
            <div key={item.year} className="flex-1 flex items-stretch">
              <div className="border border-[#1a1a1a] p-5 sm:p-6 hover:border-[#2a2a2a] transition-colors w-full relative">
                <span className="mono text-[#FF3B3B] text-lg font-bold">{item.year}</span>
                <p className="text-[#888] text-[14px] mt-2 leading-[1.5]">{item.event}</p>
                <div className="absolute top-1/2 -right-[1px] w-2 h-2 bg-[#FF3B3B] rounded-full -translate-y-1/2 hidden sm:block" />
                {i < milestones.length - 1 && (
                  <div className="hidden sm:flex absolute top-1/2 right-0 translate-x-full -translate-y-1/2 w-4 items-center">
                    <div className="w-full h-[1px] bg-[#1a1a1a]" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   EDUCATION
   ============================================================ */

function EducationSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="education" className="py-16 sm:py-20 border-t border-[#141414]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <SectionHeader number="03" label="Education" />

        <div className="grid lg:grid-cols-2 gap-8">
          {education.map((item, i) => (
            <div key={item.degree} className="border border-[#1a1a1a] p-6 sm:p-8 hover:border-[#2a2a2a] transition-colors">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="mono text-[10px] text-[#FF3B3B] font-bold">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="heading-md text-xl sm:text-2xl text-white mt-2">{item.degree}</h3>
                </div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.15em] text-[#FF3B3B] bg-[#FF3B3B]/5 px-3 py-1 shrink-0">{item.status}</span>
              </div>
              <p className="text-[#666] text-sm mb-2">{item.institution}</p>
              <p className="text-[#555] text-[13px] leading-[1.7] mb-4">{item.desc}</p>

              {/* Coursework */}
              <div className="mb-4 pt-4 border-t border-[#141414]">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#333] mb-3">Key Coursework</p>
                <div className="flex flex-wrap gap-2">
                  {item.coursework.map((course) => (
                    <span key={course} className="inline-flex items-center gap-1 text-[11px] text-[#555] font-medium border border-[#141414] px-3 py-1">
                      <ArrowRight size={8} className="text-[#FF3B3B]" />
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="pt-4 border-t border-[#141414]">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#333] mb-3">Highlights</p>
                <div className="space-y-1.5">
                  {item.achievements.map((ach) => (
                    <div key={ach} className="flex items-center gap-2 text-[12px] text-[#555]">
                      <Star size={10} className="text-[#FF3B3B] shrink-0" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              <span className="mono text-[11px] text-[#333] mt-4 block">{item.period}</span>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-10 pt-8 border-t border-[#141414]">
          <div className="flex items-center gap-3 mb-6">
            <Award size={14} className="text-[#FF3B3B]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333]">Certifications</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div key={cert.title} className="border border-[#1a1a1a] p-5 hover:border-[#2a2a2a] hover:pl-6 transition-all flex items-start gap-4">
                <div className="text-[#FF3B3B] mt-0.5">{cert.icon}</div>
                <div>
                  <p className="text-white font-semibold text-[13px] mb-1">{cert.title}</p>
                  <p className="text-[#444] text-[11px]">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   EXPERIENCE
   ============================================================ */

const experienceData = [
  {
    company: 'YVY Technologies',
    role: 'Project Contributor',
    period: '2024 — Present',
    description: 'Built full-stack IoT Energy Monitoring Dashboard integrating hardware sensors with a web-based interface for real-time data visualization.',
    highlights: ['ESP32 + Modbus RTU integration with Secure Elite 440 energy meter', 'Chart.js live graphs for real-time energy monitoring', 'PDF & Excel export for energy reports', 'Company-branded UI with YVY Technologies design'],
  },
]

function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-[#141414] bg-[#0a0a0a]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <SectionHeader number="02" label="Experience" />

        <h2 className="heading-lg text-3xl sm:text-4xl text-white mb-10">
          Where I&apos;ve worked<span className="accent">.</span>
        </h2>

        {experienceData.map((item) => (
          <div key={item.company} className="border border-[#1a1a1a] p-6 sm:p-8 hover:border-[#2a2a2a] transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
              <div>
                <h3 className="heading-md text-xl sm:text-2xl text-white">{item.role}</h3>
                <p className="text-[#FF3B3B] text-[14px] font-semibold mt-1">{item.company}</p>
              </div>
              <span className="mono text-[11px] text-[#333] shrink-0">{item.period}</span>
            </div>

            <p className="text-[#666] text-[15px] leading-[1.7] mb-5 max-w-lg">
              {item.description}
            </p>

            {/* Highlights */}
            <div className="pt-5 border-t border-[#141414]">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#333] mb-3">Key Contributions</p>
              <div className="space-y-2">
                {item.highlights.map((highlight) => (
                  <div key={highlight} className="flex items-start gap-2 text-[13px] text-[#555]">
                    <ArrowRight size={10} className="text-[#FF3B3B] shrink-0 mt-1" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
   SKILLS
   ============================================================ */

function SkillsSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-[#141414]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <SectionHeader number="04" label="Skills" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group) => (
            <div key={group.title} className="border border-[#1a1a1a] p-6 hover:border-[#2a2a2a] transition-colors">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF3B3B] mb-6">{group.title}</p>
              <div>
                {group.items.map((skill) => (
                  <div key={skill.name} className="mb-5 last:mb-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#ccc] text-[14px] font-medium">{skill.name}</span>
                      <span className="mono text-[10px] text-[#444]">{skill.level}</span>
                    </div>
                    <div className="h-[2px] bg-[#1a1a1a] w-full">
                      <motion.div
                        className="h-full bg-[#FF3B3B]"
                        initial={{ width: 0 }}
                        animate={isVisible ? { width: `${skill.pct}%` } : {}}
                        transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Currently Learning */}
        <div className="mt-10 pt-8 border-t border-[#141414]">
          <div className="flex items-center gap-3 mb-5">
            <Sparkles size={14} className="text-[#FF3B3B]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333]">Currently Learning</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {currentlyLearning.map((tech) => (
              <div key={tech.name} className="flex items-center gap-3 border border-[#1a1a1a] p-4 hover:border-[#2a2a2a] hover:pl-5 transition-all">
                <span className="text-[#FF3B3B]">{tech.icon}</span>
                <span className="text-[#888] text-sm font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   WHAT I BRING
   ============================================================ */

function WhatIBringSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div className="py-12 sm:py-16 border-t border-[#141414] bg-[#0a0a0a]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <CodeDivider text="what i bring to the table" />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {whatIBring.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="border border-[#1a1a1a] p-5 hover:border-[#2a2a2a] hover:pl-6 transition-all group"
            >
              <div className="text-[#FF3B3B] mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
              <p className="text-white font-semibold text-[14px] mb-1">{item.title}</p>
              <p className="text-[#444] text-[12px] leading-[1.5]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   PROCESS
   ============================================================ */

function ProcessSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="py-16 sm:py-20 border-t border-[#141414] bg-[#0d0d0d]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <SectionHeader number="05" label="Process" />

        <h2 className="heading-lg text-3xl sm:text-4xl text-white mb-10">
          How I work<span className="accent">.</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 16 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="border border-[#1a1a1a] p-6 hover:border-[#2a2a2a] transition-colors group"
            >
              <span className="mono text-[#FF3B3B] text-xs font-bold">{step.num}</span>
              <h3 className="heading-md text-lg text-white mt-3 mb-2 group-hover:text-[#FF3B3B] transition-colors">{step.title}</h3>
              <p className="text-[#555] text-[13px] leading-[1.6]">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Process Quote */}
        <div className="mt-10 pt-8 border-t border-[#141414] border-l-2 border-l-[#FF3B3B] pl-5">
          <p className="text-[#444] text-[14px] leading-[1.8] italic">
            &ldquo;The best systems are born where software intelligence meets hardware precision.&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PROJECTS
   ============================================================ */

function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-[#141414]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <SectionHeader number="06" label="Projects" />

        <div className="space-y-0">
          {projects.map((project, i) => (
            <div key={project.title} className="project-card py-8 sm:py-10">
              <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Image */}
                <div className="lg:col-span-5">
                  <div className="overflow-hidden border border-[#1a1a1a]">
                    <img src={project.image} alt={project.title} className="w-full aspect-[16/10] object-cover opacity-70 hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-7">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <span className="mono text-[10px] text-[#FF3B3B] font-bold">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mono text-[11px] text-[#333] shrink-0">{project.year}</span>
                  </div>
                  <h3 className="heading-md text-xl sm:text-2xl text-white mb-3">
                    {project.title}
                  </h3>

                  {/* Badge */}
                  {'badge' in project && project.badge && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] px-3 py-1 mb-4 border" style={{ color: (project as Record<string, unknown>).badgeColor as string || '#FF3B3B', borderColor: ((project as Record<string, unknown>).badgeColor as string || '#FF3B3B') + '30', background: ((project as Record<string, unknown>).badgeColor as string || '#FF3B3B') + '08' }}>
                      {project.badge}
                    </span>
                  )}

                  <p className="text-[#666] text-[15px] leading-[1.7] mb-4 max-w-lg">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.map((f) => (
                      <span key={f} className="inline-flex items-center gap-1.5 text-[11px] text-[#555] font-medium border border-[#141414] px-3 py-1">
                        <ArrowRight size={9} className="text-[#FF3B3B]" />
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-3 mb-5">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-6">
                    <a href={project.demoUrl} className="project-link" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={12} /> Live Demo
                    </a>
                    <a href={project.githubUrl} className="project-link" target="_blank" rel="noopener noreferrer">
                      <Github size={12} /> Source Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More */}
        <div className="mt-8 pt-6 border-t border-[#141414]">
          <a href="https://github.com/rs9313399-dot" target="_blank" rel="noopener noreferrer" className="project-link text-sm group">
            <Github size={14} /> View all on GitHub
            <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   TESTIMONIALS
   ============================================================ */

function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div className="py-12 sm:py-16 border-t border-[#141414] bg-[#0a0a0a] dot-grid">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <CodeDivider text="kind words" />
        <div className="mt-8 grid sm:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 12 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="border border-[#1a1a1a] p-6 hover:border-[#2a2a2a] transition-colors"
            >
              <Quote size={18} className="text-[#FF3B3B] mb-4 opacity-40" />
              <p className="text-[#888] text-[14px] leading-[1.8] mb-6 italic">&ldquo;{item.quote}&rdquo;</p>
              <div className="border-t border-[#141414] pt-4">
                <p className="text-white font-semibold text-[13px]">{item.name}</p>
                <p className="text-[#444] text-[11px] mt-0.5">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   STRENGTHS & GOALS
   ============================================================ */

function StrengthsGoalsSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="py-16 sm:py-20 border-t border-[#141414] bg-[#0d0d0d]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <SectionHeader number="07" label="Strengths & Goals" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Strengths */}
          <div>
            <h3 className="heading-md text-xl text-white mb-6">Strengths</h3>
            <div className="grid grid-cols-2 gap-3">
              {strengths.map((item) => (
                <div key={item.title} className="border border-[#1a1a1a] p-5 hover:border-[#2a2a2a] hover:pl-6 transition-all group">
                  <div className="text-[#FF3B3B] mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <p className="text-white font-semibold text-[14px] mb-1">{item.title}</p>
                  <p className="text-[#444] text-[12px] leading-[1.5]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Goals + Hobbies */}
          <div>
            <h3 className="heading-md text-xl text-white mb-6">Future Goals</h3>
            <div className="space-y-0">
              {goals.map((goal) => (
                <div key={goal.text} className="goal-item">
                  <span className="text-[#FF3B3B]">{goal.icon}</span>
                  <span>{goal.text}</span>
                </div>
              ))}
            </div>

            {/* Manifesto */}
            <div className="mt-8 pt-6 border-t border-[#141414]">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-3">My Vision</p>
              <p className="text-[#555] text-[14px] leading-[1.8]">
                I envision myself as an AI/IoT engineer building intelligent systems that transform industries. From smart energy monitoring to AI-powered verification, every project is a step toward that vision — bridging the gap between algorithms and the physical world.
              </p>
            </div>

            {/* When I'm Not Coding */}
            <div className="mt-8 pt-6 border-t border-[#141414]">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-4">When I&apos;m Not Coding</p>
              <div className="grid grid-cols-2 gap-3">
                {hobbies.map((hobby) => (
                  <div key={hobby.name} className="flex items-center gap-3 border border-[#1a1a1a] p-3 hover:border-[#2a2a2a] hover:pl-4 transition-all">
                    <span className="text-[#FF3B3B]">{hobby.icon}</span>
                    <span className="text-[#888] text-[13px] font-medium">{hobby.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   QUICK FACTS STRIP
   ============================================================ */

function QuickFactsStrip() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div className="py-8 border-t border-b border-[#141414] bg-[#0a0a0a]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {quickFacts.map((fact) => (
            <div key={fact.label} className="text-center border border-[#1a1a1a] p-4 hover:border-[#2a2a2a] transition-colors">
              <p className="text-white font-black text-xl sm:text-2xl" style={{ fontFamily: 'var(--font-poppins)' }}>{fact.value}</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#333] mt-1">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   CTA BANNER
   ============================================================ */

function CTABanner() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div className="cta-banner py-16 sm:py-24">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 text-center reveal ${isVisible ? 'visible' : ''}`}>
        <p className="text-[#333] text-xs mono tracking-[0.2em] uppercase mb-6">{'/* ready? */'}</p>
        <h2 className="heading-xl text-[clamp(2rem,5vw,4rem)] text-white mb-6">
          Ready to Build Something<br /><span className="accent">Amazing</span>?
        </h2>
        <p className="text-[#555] text-[15px] leading-[1.8] max-w-lg mx-auto mb-10">
          I&apos;m always excited to collaborate on innovative projects. Let&apos;s turn your ideas into reality.
        </p>
        <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-solid inline-flex">
          Start a Conversation <ArrowRight size={14} />
        </a>
      </div>
    </div>
  )
}

/* ============================================================
   CONTACT
   ============================================================ */

function ContactSection() {
  const { ref, isVisible } = useScrollReveal()
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSending, setIsSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      setSent(true)
      setFormState({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 3000)
    }, 1200)
  }, [])

  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-[#141414]">
      <div ref={ref} className={`max-w-[1200px] mx-auto px-6 lg:px-10 reveal ${isVisible ? 'visible' : ''}`}>
        <SectionHeader number="08" label="Contact" />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left */}
          <div className="lg:col-span-5">
            <h2 className="heading-lg text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
              Let&apos;s work<br />together<span className="accent">.</span>
            </h2>

            <p className="text-[#555] text-[15px] leading-[1.8] mb-8 max-w-sm">
              I&apos;m open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            {/* Contact Methods */}
            <div className="space-y-0 mb-8">
              <a href="mailto:rs9313399@gmail.com" className="contact-link">
                <Mail size={14} className="text-[#FF3B3B]" />
                rs9313399@gmail.com
                <ArrowRight size={12} className="ml-auto text-[#222]" />
              </a>
              <a href="tel:+9193133992" className="contact-link">
                <Send size={14} className="text-[#FF3B3B]" />
                Available on request
                <ArrowRight size={12} className="ml-auto text-[#222]" />
              </a>
              <div className="contact-link">
                <MapPin size={14} className="text-[#FF3B3B]" />
                Raipur, Chhattisgarh, India
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center gap-3 p-4 border border-[#1a1a1a] mb-8">
              <span className="status-dot" />
              <span className="text-[#555] text-sm">Currently available for opportunities</span>
            </div>

            {/* Socials */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-3">Follow Me</p>
              <div className="flex items-center gap-3">
                {[
                  { icon: <Github size={18} />, href: 'https://github.com/rs9313399-dot', label: 'GitHub' },
                  { icon: <Linkedin size={18} />, href: 'https://linkedin.com', label: 'LinkedIn' },
                  { icon: <Mail size={18} />, href: 'mailto:rs9313399@gmail.com', label: 'Email' },
                ].map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="social-link" aria-label={link.label}>
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#1a1a1a] p-6 sm:p-8">
              <h3 className="heading-md text-lg text-white mb-1">Send a Message</h3>
              <p className="text-[#444] text-sm mb-6">I&apos;ll get back to you as soon as possible.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-2 block">Name</label>
                    <input type="text" placeholder="Your name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="minimal-input" required />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-2 block">Email</label>
                    <input type="email" placeholder="your@email.com" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} className="minimal-input" required />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-2 block">Subject</label>
                  <input type="text" placeholder="Project Inquiry" className="minimal-input" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-2 block">Message</label>
                  <textarea placeholder="Tell me about your project..." rows={4} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} className="minimal-input resize-none" required />
                </div>
                <button type="submit" disabled={isSending} className="btn-solid w-full sm:w-auto justify-center">
                  {isSending ? 'Sending...' : sent ? 'Sent ✓' : (<>Send Message <Send size={13} /></>)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   FOOTER
   ============================================================ */

function Footer() {
  return (
    <footer className="border-t border-[#141414] bg-[#0a0a0a] mt-auto">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-[#FF3B3B] flex items-center justify-center text-white text-[10px] font-black">R</div>
              <span className="text-white font-bold tracking-tight" style={{ fontFamily: 'var(--font-poppins)' }}>Ratnesh<span className="accent">.</span></span>
            </div>
            <p className="text-[#444] text-sm leading-relaxed">
              AI + IoT developer building intelligent systems, from embedded sensors to AI models.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-4">Quick Links</p>
            <div className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-[#555] text-sm hover:text-[#FF3B3B] transition-colors">{link.label}</a>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-4">Skills</p>
            <div className="flex flex-col gap-2.5">
              {['Python', 'BERT/ML', 'ESP32/IoT', 'React'].map((s) => (
                <span key={s} className="text-[#555] text-sm">{s}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#333] mb-4">Contact</p>
            <a href="mailto:rs9313399@gmail.com" className="text-[#555] text-sm hover:text-[#FF3B3B] transition-colors block mb-2">rs9313399@gmail.com</a>
            <p className="text-[#555] text-sm mb-4">Raipur, Chhattisgarh</p>
          </div>
        </div>

        <div className="pt-8 border-t border-[#141414] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="mono text-[11px] text-[#333]">&copy; {new Date().getFullYear()} Ratnesh. All rights reserved.</p>
          <p className="mono text-[10px] text-[#222]">Built with passion &amp; purpose</p>
        </div>
      </div>
    </footer>
  )
}

/* ============================================================
   SCROLL TO TOP
   ============================================================ */

function ScrollToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-10 h-10 border border-[#1a1a1a] bg-[#0d0d0d] flex items-center justify-center text-[#555] hover:text-[#FF3B3B] hover:border-[#FF3B3B] transition-all"
          aria-label="Scroll to top"
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ============================================================
   MAIN
   ============================================================ */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0d0d0d] text-[#f0f0f0] relative" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <AnimatedBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PhilosophyStrip />
        <TechMarquee />
        <AboutSection />
        <MilestonesSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <WhatIBringSection />
        <ProcessSection />
        <ProjectsSection />
        <TestimonialsSection />
        <StrengthsGoalsSection />
        <QuickFactsStrip />
        <CTABanner />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
      </div>
    </div>
  )
}
