import { useEffect, useState } from 'react'
import {
  House,
  UserRound,
  BriefcaseBusiness,
  Code2,
  Wrench,
  GraduationCap,
  FileText,
  Award,
  Mail,
  Moon,
  Sun,
  Menu,
  X,
  ArrowDown,
  ArrowUpRight,
  Download,
  Eye,
  Database,
  ShieldCheck,
  Sparkles,
  Check,
  MapPin,
  CalendarDays,
  ExternalLink,
} from 'lucide-react'

const navigation = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'experience', label: 'Experience', icon: BriefcaseBusiness },
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
]

const certificates = [
  {
    name: 'Business Analysis with Excel',
    file: 'BA_EXCEL.pdf',
    category: 'Data & Business Analysis',
  },
  {
    name: 'Cybersecurity',
    file: 'Cyber Security.pdf',
    category: 'Cybersecurity',
  },
  {
    name: 'Data Analyst 101',
    file: 'DATA ANALYST 101.pdf',
    category: 'Data Analytics',
  },
  {
    name: 'Data Science 101',
    file: 'DATA SCIENCE 101.pdf',
    category: 'Data Science',
  },
  {
    name: 'Data Tools',
    file: 'Data Tools.pdf',
    category: 'Data & Technology',
  },
  {
    name: 'Black Belt Support Stage 1',
    file: 'Black Belt Support Stage 1.pdf',
    category: 'Cisco Black Belt Academy',
    date: 'Completed November 2026 · Issued 9 December 2026',
  },
  {
    name: 'Black Belt SDA Support Stage 2',
    file: 'Black Belt Support Stage 2.pdf',
    category: 'Cisco Black Belt Academy',
    date: 'Completed October 2025 · Issued 8 December 2026',
  },
]

const skills = [
  {
    title: 'Programming & Development',
    icon: Code2,
    items: ['Java', 'JavaScript', 'React', 'HTML', 'CSS'],
  },
  {
    title: 'Databases & Tools',
    icon: Database,
    items: ['SQL', 'Supabase', 'Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Data & Analytics',
    icon: Sparkles,
    items: ['Data Analysis', 'Excel', 'Data Science Fundamentals'],
  },
  {
    title: 'Cybersecurity',
    icon: ShieldCheck,
    items: ['Cybersecurity Fundamentals', 'Security Awareness'],
  },
]

const projects = [
  {
    name: 'JobTrack',
    type: 'Full-Stack Web Application',
    description:
      'A full-stack job search dashboard that helps users organise job applications, track each application status, and review their progress in one place. Built with React, Tailwind CSS, and Supabase, it demonstrates my ability to develop and deploy a practical web application.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    live: 'https://job-track-murex.vercel.app/#applications',
    github: 'https://github.com/trustmthunzi392-collab/JobTrack',
  },
]

const primaryButton =
  'group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-violet-600 hover:shadow-lg hover:shadow-indigo-500/40 active:translate-y-0'

const secondaryButton =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:bg-indigo-500/10 hover:text-indigo-500 hover:shadow-lg hover:shadow-indigo-500/10 active:translate-y-0 dark:border-white/15 dark:hover:border-indigo-400/60 dark:hover:bg-indigo-500/10'

const cardClasses =
  'rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/60 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-indigo-400/50 dark:hover:shadow-indigo-500/10'

const chipClasses =
  'rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-500/10 hover:text-indigo-500 hover:shadow-md hover:shadow-indigo-500/10 dark:border-white/10 dark:hover:border-indigo-400/50'

const mutedText = 'text-slate-500 dark:text-slate-400'

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-indigo-500 transition-colors duration-300 hover:text-violet-500">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold tracking-tight transition-colors duration-300 hover:text-indigo-500 sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className={`mt-4 leading-7 ${mutedText}`}>
          {description}
        </p>
      )}
    </div>
  )
}

function ProfilePhoto({ className }) {
  const [imageError, setImageError] = useState(false)

  return (
    <div
      className={`shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-500 ring-2 ring-transparent transition-all duration-300 hover:scale-105 hover:ring-indigo-400 hover:shadow-lg hover:shadow-indigo-500/40 ${className}`}
    >
      {!imageError ? (
        <img
          src="/profile.jpg"
          alt="Trust Sibuyi"
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-lg font-bold text-white">
          TS
        </div>
      )}
    </div>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('trust-portfolio-theme')
      return saved ? saved === 'dark' : true
    } catch {
      return true
    }
  })

  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)

    try {
      localStorage.setItem(
        'trust-portfolio-theme',
        darkMode ? 'dark' : 'light',
      )
    } catch {
      // Theme switching still works without browser storage.
    }
  }, [darkMode])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio,
          )

        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const goToSection = (id) => {
    setActiveSection(id)
    setMobileMenuOpen(false)

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const sidebarClasses =
    'border-slate-200 bg-white/95 text-slate-900 dark:border-white/10 dark:bg-[#0b1020]/95 dark:text-white'

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-500 dark:bg-[#080c18] dark:text-slate-100">
      {/* Desktop sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r px-5 py-7 backdrop-blur-xl lg:flex ${sidebarClasses}`}
      >
        <button
          onClick={() => goToSection('home')}
          className="mb-10 flex items-center gap-3 rounded-xl text-left transition-all duration-300 hover:translate-x-1"
          aria-label="Go to home section"
        >
          <ProfilePhoto className="h-11 w-11" />

          <div>
            <p className="font-bold transition-colors duration-300 hover:text-indigo-500">
              Trust Sibuyi
            </p>
            <p className={`text-xs ${mutedText}`}>
              ICT Developer | Data Analytics
            </p>
          </div>
        </button>

        <p
          className={`mb-4 px-3 text-xs font-semibold uppercase tracking-[0.18em] ${mutedText}`}
        >
          Portfolio
        </p>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon
            const active = activeSection === item.id

            return (
              <button
                key={item.id}
                onClick={() => goToSection(item.id)}
                className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-sm font-medium transition-all duration-300 ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'text-slate-600 hover:translate-x-1 hover:bg-indigo-500/10 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300'
                }`}
              >
                {!active && (
                  <span className="absolute inset-y-2 left-0 w-1 -translate-x-full rounded-full bg-gradient-to-b from-indigo-500 to-violet-500 transition-transform duration-300 group-hover:translate-x-0" />
                )}

                <Icon
                  size={18}
                  className="shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                />

                <span>{item.label}</span>

                {item.id === 'experience' && (
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[10px] transition-all duration-300 group-hover:scale-110 ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-500/10 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white'
                    }`}
                  >
                    2
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
          <button
            onClick={() => setDarkMode((current) => !current)}
            className="group flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm transition-all duration-300 hover:bg-indigo-500/10 hover:text-indigo-500 hover:shadow-md hover:shadow-indigo-500/10 dark:hover:bg-indigo-500/10"
          >
            <span className="flex items-center gap-3">
              {darkMode ? (
                <Sun
                  className="transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110"
                  size={18}
                />
              ) : (
                <Moon
                  className="transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110"
                  size={18}
                />
              )}
              {darkMode ? 'Light mode' : 'Dark mode'}
            </span>

            <span className="text-xs text-slate-400 transition-colors duration-300 group-hover:text-indigo-500">
              {darkMode ? 'ON' : 'OFF'}
            </span>
          </button>

          <div className={`mt-4 px-3 text-xs leading-5 ${mutedText}`}>
            Building skills. Creating solutions. Growing every day.
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <header
        className={`sticky top-0 z-50 flex items-center justify-between border-b px-4 py-3 backdrop-blur-xl lg:hidden ${sidebarClasses}`}
      >
        <button
          onClick={() => goToSection('home')}
          className="flex items-center gap-3 rounded-xl transition-all duration-300 hover:scale-[1.02]"
          aria-label="Go to home section"
        >
          <ProfilePhoto className="h-10 w-10" />

          <div className="text-left">
            <p className="text-sm font-bold">Trust Sibuyi</p>
            <p className={`text-xs ${mutedText}`}>
              ICT Developer | Data Analytics
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode((current) => !current)}
            className="rounded-lg p-2 transition-all duration-300 hover:scale-110 hover:bg-indigo-500/10 hover:text-indigo-500"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            onClick={() => setMobileMenuOpen((current) => !current)}
            className="rounded-lg p-2 transition-all duration-300 hover:scale-110 hover:bg-indigo-500/10 hover:text-indigo-500"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div
          className={`fixed inset-x-0 top-[65px] z-40 border-b p-4 shadow-xl shadow-indigo-500/10 backdrop-blur-xl lg:hidden ${sidebarClasses}`}
        >
          <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = activeSection === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => goToSection(item.id)}
                  className={`group flex items-center gap-2 rounded-xl px-3 py-3 text-sm transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25'
                      : 'bg-slate-100 text-slate-700 hover:-translate-y-0.5 hover:bg-indigo-500/10 hover:text-indigo-600 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300'
                  }`}
                >
                  <Icon
                    size={17}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>
      )}

      <main className="lg:ml-[248px]">
        {/* Home */}
        <section
          id="home"
          className="scroll-mt-24 px-5 py-20 sm:px-10 sm:py-28 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <div className="group mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/15 hover:shadow-lg hover:shadow-emerald-500/10 dark:text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/70" />
              ICT Application Development
            </div>

            <p className="mb-4 text-lg text-indigo-500 transition-colors duration-300 hover:text-violet-500">
              Hello, I'm
            </p>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
              Trust Sibuyi.
              <span className="mt-2 block bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 bg-clip-text text-transparent transition-all duration-300 hover:from-sky-500 hover:via-indigo-500 hover:to-violet-500">
                Aspiring Developer & Data Professional.
              </span>
            </h1>

            <p className={`mt-7 max-w-2xl text-lg leading-8 ${mutedText}`}>
              I'm completing my Diploma in ICT (Application Development)
              at Walter Sisulu University. I build practical web applications
              and I'm developing my skills in data analysis and data science.
              I'm looking for opportunities to apply my skills, solve real-world
              problems, and grow in the technology industry.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <button
                onClick={() => goToSection('projects')}
                className={primaryButton}
              >
                Explore my projects
                <ArrowDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </button>

              <button
                onClick={() => goToSection('experience')}
                className={secondaryButton}
              >
                View my experience
                <BriefcaseBusiness
                  size={17}
                  className="transition-transform duration-300 hover:rotate-6"
                />
              </button>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <span
                className={`flex items-center gap-2 transition-colors duration-300 hover:text-indigo-500 ${mutedText}`}
              >
                <MapPin
                  size={16}
                  className="transition-transform duration-300 hover:scale-125"
                />
                East London, South Africa
              </span>

              <a
                href="mailto:trustmthunzi392@gmail.com"
                className={`group flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:text-indigo-500 ${mutedText}`}
              >
                <Mail
                  size={16}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                Email me
              </a>

              <a
                href="https://www.linkedin.com/in/trust-sibuyi-a631b4307/"
                target="_blank"
                rel="noreferrer"
                className={`group flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:text-indigo-500 ${mutedText}`}
              >
                <ExternalLink
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-12"
                />
                LinkedIn
              </a>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { number: '02', label: 'Professional experiences' },
                { number: '01', label: 'Featured portfolio project' },
                { number: '07', label: 'Certificates to showcase' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`${cardClasses} group p-5`}
                >
                  <p className="text-3xl font-bold text-indigo-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-violet-500">
                    {stat.number}
                  </p>
                  <p className={`mt-2 text-sm ${mutedText}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="scroll-mt-24 border-t border-slate-200 px-5 py-20 dark:border-white/10 sm:px-10 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="About me"
              title="A little about my journey"
              description="My background, interests, and the direction I'm taking in technology."
            />

            <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className={`${cardClasses} p-7`}>
                <h3 className="text-xl font-bold transition-colors duration-300 hover:text-indigo-500">
                  Learning by building
                </h3>
                <p className={`mt-4 leading-8 ${mutedText}`}>
                  I'm a Diploma in ICT (Application Development)
                  student at Walter Sisulu University. I enjoy
                  developing applications that address practical
                  problems and learning how software works from the
                  user interface through to the database.
                </p>
                <p className={`mt-4 leading-8 ${mutedText}`}>
                  Through my academic work, personal projects, and
                  peer-assisted learning experience, I've continued
                  developing my technical, communication, and
                  problem-solving abilities.
                </p>
              </div>

              <div className={`${cardClasses} p-7`}>
                <h3 className="text-xl font-bold transition-colors duration-300 hover:text-indigo-500">
                  What I value
                </h3>
                <div className="mt-5 space-y-4">
                  {[
                    'Continuous learning',
                    'Practical problem-solving',
                    'Teamwork and communication',
                    'Reliable, quality work',
                  ].map((value) => (
                    <div
                      key={value}
                      className="group flex items-center gap-3 transition-transform duration-300 hover:translate-x-1"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-indigo-500/30">
                        <Check size={15} />
                      </span>
                      <span className="text-sm transition-colors duration-300 group-hover:text-indigo-500">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="scroll-mt-24 border-t border-slate-200 bg-slate-100/70 px-5 py-20 dark:border-white/10 dark:bg-white/[0.02] sm:px-10 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Professional experience"
              title="Experience that shaped me"
              description="My professional experience across a structured IT internship programme and peer-assisted learning."
            />

            {/* Current internship */}
            <article className={`${cardClasses} relative mb-6 p-6 sm:p-8`}>
              <div className="flex flex-col gap-6 sm:flex-row">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:scale-110 hover:rotate-3 hover:shadow-indigo-500/40">
                  <BriefcaseBusiness size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <p className="text-sm font-semibold text-indigo-500">
                        Sourceworx
                      </p>
                      <h3 className="mt-1 text-xl font-bold transition-colors duration-300 hover:text-indigo-500 sm:text-2xl">
                        IT Intern — Rotational Programme
                      </h3>
                    </div>

                    <span className="inline-flex h-fit shrink-0 items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CalendarDays size={14} />
                      Nov 2026 – Present
                    </span>
                  </div>

                  <p className={`mt-5 leading-8 ${mutedText}`}>
                    Participating in a structured 12-month internship at
                    Sourceworx, rotating through three IT departments. Each
                    department placement runs for four months, providing
                    exposure to different areas of the technology environment.
                  </p>

                  <h4 className="mt-7 font-semibold">
                    Internship rotation plan
                  </h4>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {[
                      {
                        number: '01',
                        department: 'NMS — Service Desk',
                        period: 'First 4 months · Current rotation',
                        detail:
                          'Building practical experience with service desk operations, Ivanti ticket workflows, incident monitoring, and networking support.',
                        current: true,
                      },
                      {
                        number: '02',
                        department: 'Cybersecurity',
                        period: 'Next 4 months · Upcoming',
                        detail:
                          'A planned rotation to gain practical exposure to cybersecurity operations and security practices.',
                        current: false,
                      },
                      {
                        number: '03',
                        department: 'Software Development',
                        period: 'Final 4 months · Upcoming',
                        detail:
                          'A planned rotation focused on software development practices and application-related work.',
                        current: false,
                      },
                    ].map((rotation) => (
                      <div
                        key={rotation.number}
                        className={`rounded-xl border p-4 ${
                          rotation.current
                            ? 'border-indigo-400/50 bg-indigo-500/10'
                            : 'border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold tracking-wider text-indigo-500">
                            ROTATION {rotation.number}
                          </span>
                          {rotation.current && (
                            <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <h5 className="mt-3 font-semibold">
                          {rotation.department}
                        </h5>
                        <p className={`mt-2 text-xs font-medium ${mutedText}`}>
                          {rotation.period}
                        </p>
                        <p className={`mt-3 text-sm leading-6 ${mutedText}`}>
                          {rotation.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <h4 className="mt-7 font-semibold">
                    Current learning and development
                  </h4>

                  <ul className={`mt-4 space-y-3 ${mutedText}`}>
                    {[
                      'Learning to manage service desk incidents using the Ivanti platform, including accepting, monitoring, updating, and completing tickets under guidance.',
                      'Developing an understanding of incident management, ticket workflows, and pending requests within the NMS environment.',
                      'Gaining exposure to networking support and troubleshooting processes.',
                      'Taking part in Cisco networking training, including Catalyst Center and Software-Defined Access (SDA) learning activities.',
                      'Strengthening technical communication, documentation, and problem-solving skills in a professional IT environment.',
                    ].map((responsibility) => (
                      <li
                        key={responsibility}
                        className="group flex items-start gap-3 leading-7 transition-transform duration-300 hover:translate-x-1"
                      >
                        <Check
                          size={18}
                          className="mt-1 shrink-0 text-indigo-500 transition-transform duration-300 group-hover:scale-125 group-hover:text-violet-500"
                        />
                        <span className="transition-colors duration-300 group-hover:text-indigo-500 dark:group-hover:text-indigo-300">
                          {responsibility}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {[
                      'IT Service Management',
                      'Ivanti Service Desk',
                      'Incident Management',
                      'Networking',
                      'Cisco SDA',
                      'Cybersecurity Rotation',
                      'Software Development Rotation',
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:bg-indigo-500 hover:text-white hover:shadow-md hover:shadow-indigo-500/20 dark:border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* Previous experience */}
            <article className={`${cardClasses} relative p-6 sm:p-8`}>
              <div className="flex flex-col gap-6 sm:flex-row">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:scale-110 hover:rotate-3 hover:shadow-indigo-500/40">
                  <BriefcaseBusiness size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <p className="text-sm font-semibold text-indigo-500">
                        Walter Sisulu University
                      </p>
                      <h3 className="mt-1 text-xl font-bold transition-colors duration-300 hover:text-indigo-500 sm:text-2xl">
                        Junior PAL Leader — Information Technology
                      </h3>
                    </div>

                    <span className="inline-flex h-fit shrink-0 items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-500 transition-all duration-300 hover:bg-indigo-500 hover:text-white hover:shadow-lg hover:shadow-indigo-500/25">
                      <CalendarDays size={14} />
                      Feb – Nov 2024
                    </span>
                  </div>

                  <p className={`mt-5 leading-8 ${mutedText}`}>
                    Supported fellow students through peer-assisted
                    learning activities, helping them understand IT
                    concepts and strengthen their practical computer
                    skills.
                  </p>

                  <h4 className="mt-7 font-semibold">
                    Responsibilities and contributions
                  </h4>

                  <ul className={`mt-4 space-y-3 ${mutedText}`}>
                    {[
                      'Assisted students in understanding information technology concepts and solving learning challenges.',
                      'Supported students with software development and database-related topics.',
                      'Helped students develop practical skills using Microsoft Word, Excel, and PowerPoint.',
                      'Explained technical concepts in a clear and approachable way to support learning.',
                      'Developed communication, teamwork, patience, and problem-solving skills.',
                    ].map((responsibility) => (
                      <li
                        key={responsibility}
                        className="group flex items-start gap-3 leading-7 transition-transform duration-300 hover:translate-x-1"
                      >
                        <Check
                          size={18}
                          className="mt-1 shrink-0 text-indigo-500 transition-transform duration-300 group-hover:scale-125 group-hover:text-violet-500"
                        />
                        <span className="transition-colors duration-300 group-hover:text-indigo-500 dark:group-hover:text-indigo-300">
                          {responsibility}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {[
                      'Peer Learning',
                      'IT Support',
                      'Communication',
                      'Teamwork',
                      'Microsoft Office',
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:bg-indigo-500 hover:text-white hover:shadow-md hover:shadow-indigo-500/20 dark:border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="scroll-mt-24 border-t border-slate-200 px-5 py-20 dark:border-white/10 sm:px-10 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects I've built"
              description="Practical applications that demonstrate my development skills and willingness to learn."
            />

            <div className="grid gap-6">
              {projects.map((project) => (
                <article
                  key={project.name}
                  className={`${cardClasses} group overflow-hidden`}
                >
                  <div className="grid md:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-600 p-7 text-white sm:p-9">
                      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-white/20" />

                      <div className="relative flex items-center justify-between">
                        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs transition-all duration-300 hover:border-white/60 hover:bg-white/20">
                          Featured project
                        </span>
                        <Code2
                          className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-125"
                          size={24}
                        />
                      </div>

                      <div className="relative">
                        <p className="text-sm text-white/75">
                          Application management
                        </p>
                        <h3 className="mt-2 text-4xl font-black transition-all duration-300 group-hover:translate-x-1">
                          {project.name}
                        </h3>
                        <p className="mt-2 text-sm text-white/80">
                          {project.type}
                        </p>
                      </div>
                    </div>

                    <div className="p-7 sm:p-9">
                      <h4 className="text-xl font-bold transition-colors duration-300 group-hover:text-indigo-500">
                        About the project
                      </h4>
                      <p className={`mt-4 leading-7 ${mutedText}`}>
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-lg bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-500 transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-violet-600 hover:text-white hover:shadow-md hover:shadow-indigo-500/25"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className={primaryButton}
                        >
                          Live demo
                          <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </a>

                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className={secondaryButton}
                        >
                          View source
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="scroll-mt-24 border-t border-slate-200 bg-slate-100/70 px-5 py-20 dark:border-white/10 dark:bg-white/[0.02] sm:px-10 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Technical toolkit"
              title="Skills I'm developing"
              description="Technologies and technical areas I've worked with through my studies and projects."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {skills.map((group) => {
                const Icon = group.icon

                return (
                  <article
                    key={group.title}
                    className={`${cardClasses} group p-6`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-500/30">
                        <Icon
                          size={21}
                          className="transition-transform duration-300 group-hover:rotate-6"
                        />
                      </div>
                      <h3 className="font-bold transition-colors duration-300 group-hover:text-indigo-500">
                        {group.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className={chipClasses}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Education */}
        <section
          id="education"
          className="scroll-mt-24 border-t border-slate-200 px-5 py-20 dark:border-white/10 sm:px-10 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Education"
              title="My academic background"
              description="The qualification I'm completing and the foundation behind my development journey."
            />

            <article className={`${cardClasses} group p-6 sm:p-8`}>
              <div className="flex flex-col gap-5 sm:flex-row">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-500/30">
                  <GraduationCap size={27} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-indigo-500">
                    Diploma
                  </p>
                  <h3 className="mt-1 text-xl font-bold transition-colors duration-300 group-hover:text-indigo-500 sm:text-2xl">
                    Information and Communication Technology
                  </h3>
                  <p className={`mt-2 ${mutedText}`}>
                    Application Development
                  </p>
                  <p className="mt-4 font-medium">
                    Walter Sisulu University
                  </p>
                  <p className={`mt-2 text-sm ${mutedText}`}>
                    Final-year studies · 2026
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Resume */}
        <section
          id="resume"
          className="scroll-mt-24 border-t border-slate-200 bg-slate-100/70 px-5 py-20 dark:border-white/10 dark:bg-white/[0.02] sm:px-10 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Resume"
              title="My professional profile"
              description="View or download my CV to learn more about my background, skills, and experience."
            />

            <div
              className={`${cardClasses} group flex flex-col items-start gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9`}
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-500/30">
                  <FileText size={27} />
                </div>
                <div>
                  <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-indigo-500">
                    Trust Sibuyi — CV
                  </h3>
                  <p className={`mt-2 leading-6 ${mutedText}`}>
                    My education, technical skills, projects, and
                    professional experience.
                  </p>
                  <p className={`mt-2 text-xs ${mutedText}`}>
                    PDF document
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="/Trust_Sibuyi_CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className={secondaryButton}
                >
                  <Eye size={17} />
                  View CV
                </a>

                <a
                  href="/Trust_Sibuyi_CV.pdf"
                  download="Trust_Sibuyi_CV.pdf"
                  className={primaryButton}
                >
                  <Download size={17} />
                  Download
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Certificates */}
        <section
          id="certificates"
          className="scroll-mt-24 border-t border-slate-200 px-5 py-20 dark:border-white/10 sm:px-10 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Certificates"
              title="Learning beyond the classroom"
              description="Professional learning across data, analytics, cybersecurity, and Cisco networking support. View or download each certificate."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {certificates.map((certificate) => {
                const fileUrl = `/certificates/${encodeURIComponent(certificate.file)}`

                return (
                  <article
                    key={certificate.file}
                    className={`${cardClasses} group flex flex-col overflow-hidden p-6`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-500/30">
                        <Award size={23} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold transition-colors duration-300 group-hover:text-indigo-500">
                          {certificate.name}
                        </h3>
                        <p className={`mt-2 text-sm ${mutedText}`}>
                          {certificate.category}
                        </p>
                        {certificate.date && (
                          <p className={`mt-2 text-xs leading-5 ${mutedText}`}>
                            {certificate.date}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-500/10 hover:text-indigo-500 hover:shadow-md hover:shadow-indigo-500/10 dark:border-white/15"
                      >
                        <Eye size={16} />
                        View
                      </a>

                      <a
                        href={fileUrl}
                        download={certificate.file}
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-lg hover:shadow-indigo-500/30"
                      >
                        <Download size={16} />
                        Download
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>

            <p className={`mt-5 text-sm ${mutedText}`}>
              Certificate files are stored in public/certificates. Open a certificate to view it, or use Download to save a copy.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-slate-200 bg-slate-100/70 px-5 py-20 dark:border-white/10 dark:bg-white/[0.02] sm:px-10 xl:px-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Get in touch"
              title="Let's connect"
              description="I'm interested in opportunities where I can learn, contribute, and grow in the IT industry."
            />

            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-600 p-7 text-white shadow-xl shadow-indigo-600/10 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-600/25 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl transition-transform duration-700 group-hover:scale-150" />

              <div className="relative">
                <h3 className="text-2xl font-bold sm:text-3xl">
                  Have an opportunity in mind?
                </h3>
                <p className="mt-4 max-w-2xl leading-7 text-white/80">
                  Feel free to reach out about IT internships, graduate
                  opportunities, trainee roles, or junior development
                  positions.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="mailto:trustmthunzi392@gmail.com"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-indigo-700 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-50 hover:shadow-xl hover:shadow-black/20"
                  >
                    <Mail size={17} />
                    Email me
                  </a>

                  <a
                    href="https://www.linkedin.com/in/trust-sibuyi-a631b4307/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/15 hover:shadow-xl hover:shadow-black/10"
                  >
                    <ExternalLink size={16} />
                    LinkedIn
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1"
                    />
                  </a>
                </div>

                <div className="mt-8 border-t border-white/20 pt-5 text-sm text-white/75">
                  <p className="transition-colors duration-300 hover:text-white">
                    trustmthunzi392@gmail.com
                  </p>
                  <p className="mt-1 transition-colors duration-300 hover:text-white">
                    East London, South Africa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 px-5 py-7 dark:border-white/10 sm:px-10 xl:px-16">
          <div
            className={`mx-auto flex max-w-5xl flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between ${mutedText}`}
          >
            <p>
              © {new Date().getFullYear()} Trust Sibuyi. All rights reserved.
            </p>

            <button
              onClick={() => goToSection('home')}
              className="group inline-flex items-center gap-2 self-start font-medium transition-all duration-300 hover:-translate-y-0.5 hover:text-indigo-500 sm:self-auto"
            >
              Back to top
              <ArrowDown
                className="rotate-180 transition-transform duration-300 group-hover:-translate-y-1"
                size={16}
              />
            </button>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
