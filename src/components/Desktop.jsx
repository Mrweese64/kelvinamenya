import { useEffect, useMemo, useState } from 'react'
import { Rnd } from 'react-rnd'
import { AnimatePresence, motion } from 'framer-motion'
import BrowserWindow from './BrowserWindow.jsx'
import RetroWindow from './RetroWindow.jsx'
import SceneCanvas from './SceneCanvas.jsx'
import StartMenu from './StartMenu.jsx'
import Taskbar from './Taskbar.jsx'
import {
  playErrorSound,
  playStartClickSound,
  playWindowCloseSound,
  playWindowOpenSound,
} from '../sound.js'

const getBrowserWindowDefault = () => {
  if (typeof window === 'undefined') {
    return { x: 220, y: 90, width: 800, height: 550 }
  }

  return {
    x: Math.max(96, Math.round((window.innerWidth - 800) / 2)),
    y: Math.max(20, Math.round((window.innerHeight - 550) / 2)),
    width: 800,
    height: 550,
  }
}

const initialWindows = [
  {
    id: 'about',
    title: 'About Me',
    icon: '📋',
    default: { x: 128, y: 70, width: 760, height: 560 },
    content: 'about',
    openByDefault: false,
  },
  {
    id: 'work',
    title: 'Projects',
    icon: '📁',
    default: { x: 520, y: 92, width: 690, height: 500 },
    content: 'work',
    openByDefault: false,
  },
  {
    id: 'resume',
    title: 'Resume',
    icon: '📄',
    default: { x: 150, y: 80, width: 760, height: 600 },
    content: 'resume',
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: '📧',
    default: { x: 630, y: 150, width: 470, height: 520 },
    content: 'contact',
  },
  {
    id: 'website',
    title: 'My Website',
    icon: '🌐',
    default: getBrowserWindowDefault(),
    type: 'browser',
  },
  {
    id: 'gallery',
    title: 'Gallery',
    icon: '🖼️',
    default: { x: 360, y: 190, width: 460, height: 330 },
    content: 'gallery',
  },
  {
    id: 'scene',
    title: 'Hello World',
    icon: 'HW',
    default: { x: 220, y: 58, width: 680, height: 480 },
    content: 'scene',
    openByDefault: true,
  },
  {
    id: 'trash',
    title: 'Recycle Bin',
    icon: '🗑️',
    default: { x: 780, y: 260, width: 360, height: 260 },
    content: 'trash',
  },
  {
    id: 'display',
    title: 'Display Properties',
    icon: 'DP',
    default: { x: 420, y: 170, width: 390, height: 260 },
    content: 'display',
  },
]

const getRecycleBinY = () =>
  typeof window === 'undefined' ? 560 : Math.max(18, window.innerHeight - 124)

const iconShortcuts = () => [
  { label: 'About Me', icon: '📋', target: 'about', position: { x: 18, y: 18 } },
  { label: 'Projects', icon: '📁', target: 'work', position: { x: 18, y: 98 } },
  { label: 'Resume', icon: '📄', target: 'resume', position: { x: 18, y: 178 } },
  { label: 'Contact', icon: '📧', target: 'contact', position: { x: 18, y: 258 } },
  { label: 'My Website', icon: '🌐', target: 'website', position: { x: 18, y: 338 } },
  { label: 'Gallery', icon: '🖼️', target: 'gallery', position: { x: 18, y: 418 } },
  { label: 'Recycle Bin', icon: '🗑️', target: 'trash', position: { x: 18, y: getRecycleBinY() } },
]

const makeInitialWindowStatus = () =>
  Object.fromEntries(
    initialWindows.map((window) => [window.id, window.openByDefault ? 'open' : 'closed']),
  )

const makeInitialZOrder = () =>
  Object.fromEntries(
    initialWindows.map((window, index) => [window.id, window.id === 'scene' ? 30 : 10 + index]),
  )

const makeInitialWindowRects = () =>
  Object.fromEntries(initialWindows.map((window) => [window.id, window.default]))

const getCenterDelta = (fromRect, toRect) => ({
  x: Math.round(toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2)),
  y: Math.round(toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2)),
})

const getMaximizedRect = () => ({
  x: 0,
  y: 0,
  width: window.innerWidth,
  height: window.innerHeight - 38,
})

const wallpapers = [
  { name: 'Original Wall', url: '/originalwall.jpg' },
  { name: 'Classic Wallpaper v2', url: '/wallpaper-classic-v2.svg' },
  { name: 'Gallery Wallpaper 1', url: '/wallpapers/gal1.jpg' },
  { name: 'Gallery Wallpaper 2', url: '/wallpapers/gal4.jpg' },
  { name: 'Gallery Wallpaper 3', url: '/wallpapers/gal10.jpg' },
]

function useResponsiveMode() {
  const getMode = () => {
    if (typeof window === 'undefined') {
      return { isMobile: false, isTablet: false }
    }

    return {
      isMobile: window.innerWidth < 768,
      isTablet: window.innerWidth >= 768 && window.innerWidth <= 1024,
    }
  }

  const [mode, setMode] = useState(getMode)

  useEffect(() => {
    const updateMode = () => setMode(getMode())
    window.addEventListener('resize', updateMode)
    return () => window.removeEventListener('resize', updateMode)
  }, [])

  return mode
}

const projects = [
  { name: 'Fibre Backbone Tracker', category: 'Web Dev', year: '2023', image: '/portfolio-assets/images/CRUDCom.PNG' },
  { name: 'Farming Assistant Robot', category: 'Robotics', year: '2022', image: '/portfolio-assets/images/port23.jpg' },
  { name: 'Vobiss Ghana Portfolio', category: 'Web Dev', year: '2023', image: '/portfolio-assets/images/LinkedIn-Vobiss.PNG' },
  { name: 'KwefuaSusu Portfolio', category: 'Web Dev', year: '2023', image: '/portfolio-assets/images/Linkedin_KwefuaSusu.PNG' },
  { name: 'Order Management System', category: 'Web Dev', year: '2024', placeholder: 'OMS' },
  { name: 'School Management System', category: 'Web Dev', year: '2024', placeholder: 'SMS' },
]

const galleryItems = [
  { label: 'Event Moment', image: '/portfolio-assets/images/gal10.jpg' },
  { label: 'Campus Portrait', image: '/portfolio-assets/images/gal2.JPG' },
  { label: 'Presentation', image: '/portfolio-assets/images/gal16.JPG' },
  { label: 'Ghana Tech Lab', image: '/portfolio-assets/images/gal6.jpg' },
  { label: 'Evening Portrait', image: '/portfolio-assets/images/gal9.jpg' },
  { label: 'Gallery Frame', image: '/portfolio-assets/images/gal8.jpg' },
]

const experience = [
  {
    role: 'Software Engineer',
    company: 'SEVN Ghana Limited (KOWRI)',
    dates: 'Jun 2025 - Present',
    bullets: [
      'Author orchestration logic for payment, KYC, and onboarding workflows across a microservice mesh.',
      'Build integration adapters for mobile money providers, card networks, messaging services, and external payment rails.',
      'Ship Flutter consumer banking features including KYC retry navigation, identity capture, and 3D Secure payment flows.',
    ],
  },
  {
    role: 'Full Stack Engineer - Lead Developer',
    company: 'Ghapex Courier Services',
    dates: 'Mar 2024 - Present',
    bullets: [
      'Built and maintain a 3-app courier platform: enterprise dashboard, public landing site, and mobile client app.',
      'Manage deployments on VPS with Nginx, PM2, and SSL while leading migration to AWS EC2.',
    ],
  },
  {
    role: 'Software Developer (Contract)',
    company: 'Piver Logistics',
    dates: 'Dec 2024 - May 2025',
    bullets: [
      'Maintained a Laravel/PHP school management system while building its microservice replacement.',
      'Built an order management system in Laravel with real-time production tracking and reporting dashboards.',
    ],
  },
]

const resumeSkills = [
  'Java',
  'Python',
  'Go',
  'JavaScript',
  'TypeScript',
  'PHP',
  'Dart',
  'React',
  'Next.js',
  'Angular',
  'Flutter',
  'Spring Boot',
  'Laravel',
  'gRPC',
  'AWS EC2',
  'Docker',
  'Nginx',
  'PM2',
  'Firebase',
  'MongoDB',
  'MySQL',
  'Keycloak SSO',
  'Paystack',
  '3D Secure',
]

const resumeProjects = [
  'Ghapex Courier Platform - 3-app delivery platform with real-time tracking, SSO, RBAC, and mobile ordering.',
  'Danqz POS - Laravel and Livewire POS/inventory system with barcode printing, multi-currency support, reporting, and Docker.',
  'Ghana Tours Booking Platform - React and Laravel travel booking platform with Paystack and multi-traveller registration.',
  'Ramary Select Shop - Laravel 12 and React 19 wine commerce platform with catalog, cart, checkout, delivery, and admin dashboard.',
]

const aboutTabs = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Kelvin Amenya — Software Engineer',
    body: [
      'I build software that moves money, ships packages, and runs businesses. By day I am a full-stack engineer at a fintech platform processing mobile money, card payments, bank transfers, and merchant POS across multiple African markets.',
      'By night I design and ship my own products, dig into data, and teach the next generation of developers.',
    ],
  },
  {
    id: 'professional',
    label: 'Professional',
    title: 'What I do professionally',
    body: [
      'I work inside a large-scale microservice architecture powering digital banking for personal, business, and admin users.',
      'On any given day I am authoring orchestration logic that composes multi-step payment and identity workflows, writing schema definitions that validate every API request in flight, or debugging integration adapters that connect the platform to external payment rails, mobile money providers, and card networks.',
      'I am a lead contributor on the company consumer banking app in Flutter, where I own KYC identity verification, 3D Secure payment flows, and bank-backed wallet onboarding. I also maintain React and Angular admin surfaces, a multi-channel notification system, and automated test suites that run against real databases before every deployment.',
    ],
  },
  {
    id: 'products',
    label: 'Products',
    title: 'What I build on my own',
    items: [
      {
        name: 'GHApex Ecosystem',
        text: 'A 3-app courier and dispatch platform designed and built from scratch: enterprise operations dashboard, public marketing site with order tracking, and Expo/React Native mobile app with Google Places lookup and Paystack payments.',
      },
      {
        name: 'Danqz POS',
        text: 'A Laravel and Livewire point-of-sale and inventory management system with barcode printing, multi-currency support, purchase and sale order management, expense tracking, Excel import/export, PDF generation, and role-based permissions.',
      },
      {
        name: 'Payments (Tour Booking)',
        text: 'A tourist tour booking platform with multi-gateway payment processing, integrating Flutterwave and Paystack with a React frontend and Laravel backend.',
      },
      {
        name: 'Ramary Shop',
        text: 'An e-commerce platform for selling and transporting vintage wine, built on Laravel 12, React 19, Tailwind CSS, and shadcn-ui.',
      },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    title: 'Data analytics projects',
    items: [
      {
        name: 'Green Shipping Transition Analysis',
        text: 'Conducted multivariate analysis of 304 Liberian-flagged vessels across 17 variables, built readiness scores and transition likelihood classifications, and designed 14 interactive dashboards for stakeholder reporting.',
      },
      {
        name: 'Shipping & Port Cost Optimization Analysis',
        text: 'Analyzed shipment data across 5+ port terminals to identify cost drivers in demurrage, rent, and shipping line charges, using heatmaps, trend visualizations, and terminal comparison charts.',
      },
    ],
  },
  {
    id: 'beyond',
    label: 'Beyond Code',
    title: 'Beyond code',
    body: [
      'I enjoy teaching and training people in coding and robotics, and when I am not shipping features or debugging adapters, you will probably find me singing or playing the guitar.',
      'Sharing knowledge and helping others build their skills is something I actively make time for outside of my engineering work.',
    ],
  },
  {
    id: 'workflow',
    label: 'How I Work',
    title: 'How I work',
    body: [
      'I like understanding a system before I touch it, writing tests that actually catch things, and making small precise changes instead of sweeping rewrites.',
      'I use AI as part of my workflow to ship faster and stay focused on the hard problems. The work I enjoy most has real consequences: money moving, identities verified, packages delivered.',
    ],
  },
  {
    id: 'stack',
    label: 'Stack',
    title: 'Stack',
  },
]

const stackGroups = [
  {
    name: 'Backend',
    tools: ['Java', 'Spring Boot', 'Groovy', 'Go', 'gRPC', 'Python', 'Laravel', 'Node.js', 'Express', 'PHP'],
  },
  {
    name: 'Frontend',
    tools: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'shadcn-ui'],
  },
  {
    name: 'Mobile',
    tools: ['Flutter/Dart', 'React Native/Expo'],
  },
  {
    name: 'Data & Analytics',
    tools: ['MongoDB', 'MySQL', 'Redis', 'Firebase', 'Supabase', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
  },
  {
    name: 'Payments',
    tools: ['Paystack', 'Flutterwave', 'Mobile Money', 'Card Networks', 'Interbank Rails'],
  },
  {
    name: 'Auth & Ops',
    tools: ['Keycloak SSO', 'Firebase Auth', 'Docker', 'Jenkins', 'Ansible', 'AWS EC2', 'Nginx', 'PM2', 'GitHub Actions'],
  },
]

const stackIconMap = {
  Angular: 'A',
  Ansible: 'An',
  'AWS EC2': 'AWS',
  'Card Networks': 'CN',
  Docker: 'D',
  Express: 'Ex',
  Firebase: 'Fb',
  'Firebase Auth': 'FA',
  Flutterwave: 'Fw',
  'Flutter/Dart': 'Fl',
  Go: 'Go',
  Groovy: 'Gr',
  gRPC: 'gR',
  'GitHub Actions': 'GH',
  Java: 'Jv',
  Jenkins: 'Je',
  'Keycloak SSO': 'KC',
  Laravel: 'Lv',
  Matplotlib: 'Mp',
  'Mobile Money': 'MM',
  MongoDB: 'Mg',
  MySQL: 'My',
  'Next.js': 'Nx',
  Nginx: 'Ng',
  'Node.js': 'Nd',
  NumPy: 'Np',
  Pandas: 'Pd',
  Paystack: 'Ps',
  PHP: 'Ph',
  PM2: 'P2',
  Python: 'Py',
  React: 'R',
  'React Native/Expo': 'RN',
  Redis: 'Rd',
  'Scikit-learn': 'Sk',
  Seaborn: 'Sb',
  'shadcn-ui': 'UI',
  'Spring Boot': 'Sp',
  Supabase: 'Su',
  'Tailwind CSS': 'Tw',
  'Interbank Rails': 'IR',
}

function WindowContent({ currentWallpaper, type }) {
  const [pendingExternalLink, setPendingExternalLink] = useState(null)
  const [activeAboutTab, setActiveAboutTab] = useState('overview')
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null)

  const contactLinks = [
    { icon: '📧', label: 'amenkelvin@gmail.com', href: 'mailto:amenkelvin@gmail.com' },
    {
      icon: '🔗',
      label: 'linkedin.com/in/kelvin-wise-amenya',
      href: 'https://linkedin.com/in/kelvin-wise-amenya',
    },
    { icon: '💻', label: 'github.com/KelvinPiver', href: 'https://github.com/KelvinPiver' },
    { icon: '📸', label: 'instagram.com/kelvin.wise', href: 'https://instagram.com/kelvin.wise' },
  ]

  const requestExternalVisit = (event, link) => {
    event.preventDefault()
    setPendingExternalLink(link)
  }

  if (type === 'about') {
    const activeTab = aboutTabs.find((tab) => tab.id === activeAboutTab) ?? aboutTabs[0]

    return (
      <div className="about-workspace">
        <aside className="about-profile-card">
          <div className="profile-avatar" aria-label="Profile image">
            <img src="/portfolio-assets/images/IMG_1727.PNG" alt="Kelvin Wise Amenya" />
          </div>
          <h2>Kelvin Wise Amenya</h2>
          <p className="profile-subtitle">Software Engineer</p>
          <div className="profile-fields">
            <span className="field-label">Status</span>
            <span className="status-value">
              <span className="status-dot" />
              Available for work
            </span>
            <span className="field-label">Based</span>
            <span>Ghana</span>
            <span className="field-label">Email</span>
            <a className="profile-field-link profile-field-link-email" href="mailto:amenkelvin@gmail.com">
              amenkelvin@gmail.com
            </a>
            <span className="field-label">WWW</span>
            <a className="profile-field-link" href="https://kelvinamenya.com" rel="noreferrer" target="_blank">
              kelvinamenya.com
            </a>
          </div>
        </aside>

        <div className="about-document">
          <div className="about-tabs" role="tablist" aria-label="About Me sections">
            {aboutTabs.map((tab) => (
              <button
                aria-selected={activeAboutTab === tab.id}
                className={activeAboutTab === tab.id ? 'is-active' : ''}
                key={tab.id}
                onClick={() => setActiveAboutTab(tab.id)}
                role="tab"
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="about-tab-panel">
            <AnimatePresence mode="wait">
              <motion.section
                animate={{ opacity: 1, y: 0 }}
                className="about-tab-content"
                exit={{ opacity: 0, y: -8 }}
                initial={{ opacity: 0, y: 10 }}
                key={activeTab.id}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <h2>{activeTab.title}</h2>
                {activeTab.body?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {activeTab.items?.map((item) => (
                  <article className="about-entry" key={item.name}>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
                {activeTab.id === 'stack' && (
                  <div className="stack-groups">
                    {stackGroups.map((group) => (
                      <section className="stack-group" key={group.name}>
                        <h3>{group.name}</h3>
                        <div className="stack-grid">
                          {group.tools.map((tool) => (
                            <span className="stack-chip" key={tool}>
                              <span className="stack-icon">{stackIconMap[tool] ?? tool.slice(0, 2)}</span>
                              {tool}
                            </span>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                )}
              </motion.section>
            </AnimatePresence>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'work') {
    return (
      <div className="explorer-grid" aria-label="Projects folder grid">
        {projects.map((project) => (
          <button className="project-card" key={project.name} type="button">
            <span className="project-thumb">
              {project.image ? (
                <img src={project.image} alt="" />
              ) : (
                <span className="project-placeholder">{project.placeholder}</span>
              )}
            </span>
            <strong>{project.name}</strong>
            <span className="project-meta">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </span>
          </button>
        ))}
      </div>
    )
  }

  if (type === 'resume') {
    return (
      <div className="word-viewer">
        <div className="word-toolbar" aria-label="Formatting toolbar">
          <button type="button">B</button>
          <button type="button"><em>I</em></button>
          <button type="button"><u>U</u></button>
          <span className="word-toolbar-divider" />
          <a href="/kelvin-wise-amenya-cv.pdf" rel="noreferrer" target="_blank">
            Open PDF
          </a>
        </div>
        <div className="resume-document">
          <header className="resume-header">
            <h1>Kelvin Wise Amenya</h1>
            <p>Software Engineer | Full Stack Developer | Java | Python | Go | React</p>
            <div className="resume-contact-line">
              <span>amenkelvin@gmail.com</span>
              <span>+233 54 333 1619</span>
              <span>kelvinamenya.com</span>
            </div>
          </header>

          <section className="resume-section">
            <h2>Professional Summary</h2>
            <p>
              Full stack software engineer with 3+ years of experience building production systems
              across fintech, logistics, e-commerce, and education. Currently developing payment
              orchestration workflows and integration adapters at a fintech startup while leading a
              3-app courier platform as sole developer.
            </p>
          </section>

          <section className="resume-section">
            <h2>Work Experience</h2>
            {experience.map((item) => (
              <article className="resume-role" key={`${item.company}-${item.role}`}>
                <h3>{item.role}</h3>
                <p className="resume-company">
                  {item.company} <span>{item.dates}</span>
                </p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="resume-section">
            <h2>Technical Skills</h2>
            <div className="resume-skill-grid">
              {resumeSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2>Selected Projects</h2>
            <ul className="resume-project-list">
              {resumeProjects.map((project) => (
                <li key={project}>{project}</li>
              ))}
            </ul>
          </section>

          <section className="resume-section resume-education-grid">
            <div>
              <h2>Education</h2>
              <h3>MSc Digital Forensics & Cybersecurity</h3>
              <p>GIMPA, Accra - 2026 to Present</p>
              <h3>BSc Computer Engineering</h3>
              <p>Ghana Communication Technology University - First Class Honours, 2018 to 2022</p>
            </div>
            <div>
              <h2>Honors</h2>
              <p>Best Student, BSc Computer Engineering - 1st out of 117 students.</p>
              <p>Overall Best Student, Faculty of Engineering - 1st out of 203 students.</p>
            </div>
          </section>
        </div>
      </div>
    )
  }

  if (type === 'contact') {
    return (
      <div className="contact-panel">
        <div className="contact-list">
          {contactLinks.map((link) => (
            <a
              href={link.href}
              key={link.href}
              onClick={(event) => requestExternalVisit(event, link)}
              rel="noreferrer"
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            >
              <span>{link.icon}</span>
              {link.label}
            </a>
          ))}
          <div><span>📍</span> Accra, Ghana</div>
        </div>

        <form className="send-message">
          <h3>Send Message</h3>
          <label>
            Name
            <input type="text" />
          </label>
          <label>
            Email
            <input type="email" />
          </label>
          <label>
            Message
            <textarea rows="5" />
          </label>
          <button type="button">Send</button>
        </form>

        {pendingExternalLink && (
          <div
            aria-labelledby="external-link-title"
            aria-modal="true"
            className="external-dialog"
            role="dialog"
          >
            <div className="external-dialog-window">
              <div className="external-dialog-title" id="external-link-title">
                External Link
              </div>
              <div className="external-dialog-body">
                <div className="external-dialog-icon">?</div>
                <p>
                  Do you want to visit <strong>{pendingExternalLink.label}</strong>?
                </p>
              </div>
              <div className="external-dialog-actions">
                <a
                  href={pendingExternalLink.href}
                  onClick={() => setPendingExternalLink(null)}
                  rel={pendingExternalLink.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  target={pendingExternalLink.href.startsWith('mailto:') ? undefined : '_blank'}
                >
                  Yes
                </a>
                <button onClick={() => setPendingExternalLink(null)} type="button">
                  No
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  if (type === 'gallery') {
    return (
      <div className="gallery-folder" aria-label="Gallery folder contents">
        {galleryItems.map((item, index) => (
          <button className="folder-item" key={item.label} onClick={() => setSelectedGalleryItem(item)} type="button">
            <span aria-hidden="true">{index === 2 ? '🧊' : '🖼️'}</span>
            <span className="folder-thumb" aria-hidden="true">
              <img src={item.image} alt="" />
            </span>
            <small>{item.label}</small>
          </button>
        ))}
        {selectedGalleryItem && (
          <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={selectedGalleryItem.label}>
            <div className="gallery-lightbox-window">
              <div className="external-dialog-title">
                {selectedGalleryItem.label}
                <button onClick={() => setSelectedGalleryItem(null)} type="button">
                  x
                </button>
              </div>
              <img src={selectedGalleryItem.image} alt={selectedGalleryItem.label} />
            </div>
          </div>
        )}
      </div>
    )
  }

  if (type === 'trash') {
    return (
      <div className="trash-window">
        <div className="trash-empty">The Recycle Bin is empty.</div>
      </div>
    )
  }

  if (type === 'display') {
    const resolution =
      typeof window === 'undefined' ? 'Unknown' : `${window.innerWidth} x ${window.innerHeight}`

    return (
      <div className="display-properties">
        <div className="display-preview">
          <div className="display-mini-screen" />
        </div>
        <div className="display-details">
          <div>
            <span>Wallpaper</span>
            <strong>{currentWallpaper.name}</strong>
          </div>
          <div>
            <span>Screen resolution</span>
            <strong>{resolution}</strong>
          </div>
          <div>
            <span>Color depth</span>
            <strong>True Color (32-bit)</strong>
          </div>
        </div>
      </div>
    )
  }

  return <SceneCanvas />
}

function DesktopContextMenu({
  onArrange,
  onNextWallpaper,
  onProperties,
  onRefresh,
  onUnavailable,
  position,
}) {
  return (
    <div
      className="desktop-context-menu"
      onClick={(event) => event.stopPropagation()}
      onContextMenu={(event) => event.preventDefault()}
      style={{ left: position.x, top: position.y }}
    >
      <button onClick={onArrange} type="button">Arrange Icons</button>
      <button onClick={onRefresh} type="button">Refresh</button>
      <button onClick={onNextWallpaper} type="button">Next Desktop Background</button>
      <div className="context-divider" />
      <button className="context-submenu" onClick={onUnavailable} type="button">
        <span>New</span>
        <span>▸</span>
      </button>
      <div className="context-divider" />
      <button onClick={onProperties} type="button">Properties</button>
    </div>
  )
}

export default function Desktop({ onSoundEnabledChange, soundEnabled }) {
  const { isMobile, isTablet } = useResponsiveMode()
  const [activeWindow, setActiveWindow] = useState('scene')
  const [selectedIcon, setSelectedIcon] = useState('about')
  const [shortcuts] = useState(iconShortcuts)
  const [windowStatus, setWindowStatus] = useState(makeInitialWindowStatus)
  const [zOrder, setZOrder] = useState(makeInitialZOrder)
  const [topZ, setTopZ] = useState(30)
  const [windowAnimations, setWindowAnimations] = useState({})
  const [windowOpenNonce, setWindowOpenNonce] = useState({})
  const [windowRects, setWindowRects] = useState(makeInitialWindowRects)
  const [restoreRects, setRestoreRects] = useState({})
  const [maximizedWindows, setMaximizedWindows] = useState({})
  const [startMenuOpen, setStartMenuOpen] = useState(false)
  const [shutdownPhase, setShutdownPhase] = useState('idle')
  const [contextMenu, setContextMenu] = useState(null)
  const [wallpaperIndex, setWallpaperIndex] = useState(0)
  const [refreshFlash, setRefreshFlash] = useState(false)
  const currentWallpaper = wallpapers[wallpaperIndex]
  const tabletMinWidth = typeof window === 'undefined' ? 300 : Math.round(window.innerWidth * 0.5)
  const tabletMinHeight = typeof window === 'undefined' ? 210 : Math.round((window.innerHeight - 38) * 0.5)

  const visibleWindows = useMemo(
    () => initialWindows.filter((window) => windowStatus[window.id] === 'open'),
    [windowStatus],
  )

  const getIconOrigin = (id, windowConfig) => {
    const shortcut = shortcuts.find((item) => item.target === id)

    if (!shortcut) {
      return 'center center'
    }

    return `${shortcut.position.x + 32 - windowConfig.default.x}px ${
      shortcut.position.y + 32 - windowConfig.default.y
    }px`
  }

  const bringToFront = (id) => {
    setTopZ((current) => {
      const next = current + 1
      setZOrder((order) => ({ ...order, [id]: next }))
      return next
    })
    setActiveWindow(id)
  }

  const selectIcon = (id) => {
    setSelectedIcon(id)
  }

  const getTaskbarDelta = (id) => {
    const windowElement = document.querySelector(`[data-window-frame="${id}"]`)
    const taskbarElement = document.querySelector(`[data-taskbar-window="${id}"]`)

    if (!windowElement || !taskbarElement) {
      return { x: 0, y: 0 }
    }

    return getCenterDelta(windowElement.getBoundingClientRect(), taskbarElement.getBoundingClientRect())
  }

  const openWindow = (id) => {
    const status = windowStatus[id]
    const delta = status === 'minimized' ? windowAnimations[id]?.delta ?? { x: 0, y: 0 } : { x: 0, y: 0 }

    setWindowAnimations((current) => ({
      ...current,
      [id]: {
        delta,
        kind: status === 'minimized' ? 'restore' : 'open',
      },
    }))
    if (isTablet) {
      setWindowRects((current) => ({
        ...current,
        [id]: {
          ...current[id],
          width: Math.max(current[id]?.width ?? 0, tabletMinWidth),
          height: Math.max(current[id]?.height ?? 0, tabletMinHeight),
        },
      }))
    }

    if (status === 'closed') {
      setWindowOpenNonce((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
      setMaximizedWindows((current) => ({ ...current, [id]: false }))
    }

    setWindowStatus((current) => ({ ...current, [id]: 'open' }))
    bringToFront(id)
    playWindowOpenSound(soundEnabled)
  }

  const openDisplayProperties = () => {
    setContextMenu(null)
    openWindow('display')
  }

  const refreshDesktop = () => {
    setContextMenu(null)
    setRefreshFlash(true)
    window.setTimeout(() => setRefreshFlash(false), 180)
  }

  const nextWallpaper = () => {
    setContextMenu(null)
    setWallpaperIndex((current) => (current + 1) % wallpapers.length)
  }

  const handleUnavailableAction = () => {
    setContextMenu(null)
    playErrorSound(soundEnabled)
  }

  const handleDesktopContextMenu = (event) => {
    if (
      event.target.closest(
        '.window-rnd, .desktop-icon-rnd, .taskbar, .start-menu, .desktop-context-menu',
      )
    ) {
      return
    }

    event.preventDefault()
    setStartMenuOpen(false)
    setContextMenu({
      x: Math.min(event.clientX, window.innerWidth - 220),
      y: Math.min(event.clientY, window.innerHeight - 180),
    })
  }

  const minimizeWindow = (id) => {
    setWindowAnimations((current) => ({
      ...current,
      [id]: { delta: getTaskbarDelta(id), kind: 'minimize' },
    }))
    setWindowStatus((current) => ({ ...current, [id]: 'minimized' }))
    setActiveWindow((current) => (current === id ? '' : current))
  }

  const closeWindow = (id) => {
    setWindowAnimations((current) => ({
      ...current,
      [id]: { delta: { x: 0, y: 0 }, kind: 'close' },
    }))
    setWindowStatus((current) => ({ ...current, [id]: 'closed' }))
    setActiveWindow((current) => (current === id ? '' : current))
    playWindowCloseSound(soundEnabled)
  }

  const updateWindowPosition = (id, position) => {
    if (maximizedWindows[id]) {
      return
    }

    setWindowRects((current) => ({
      ...current,
      [id]: {
        ...current[id],
        x: position.x,
        y: position.y,
      },
    }))
  }

  const updateWindowSize = (id, ref, position) => {
    if (maximizedWindows[id]) {
      return
    }

    setWindowRects((current) => ({
      ...current,
      [id]: {
        x: position.x,
        y: position.y,
        width: ref.offsetWidth,
        height: ref.offsetHeight,
      },
    }))
  }

  const toggleMaximizeWindow = (id) => {
    bringToFront(id)

    if (maximizedWindows[id]) {
      setWindowRects((current) => ({
        ...current,
        [id]: restoreRects[id] ?? initialWindows.find((window) => window.id === id).default,
      }))
      setMaximizedWindows((current) => ({ ...current, [id]: false }))
      return
    }

    setRestoreRects((current) => ({ ...current, [id]: windowRects[id] }))
    setWindowRects((current) => ({ ...current, [id]: getMaximizedRect() }))
    setMaximizedWindows((current) => ({ ...current, [id]: true }))
  }

  const startShutdown = () => {
    setStartMenuOpen(false)
    setShutdownPhase('fading')

    window.setTimeout(() => {
      setShutdownPhase('message')
    }, 1000)

    window.setTimeout(() => {
      try {
        window.sessionStorage.removeItem('kelvinamenya.bootComplete')
      } catch {
        // Reload anyway if session storage is unavailable.
      }

      window.location.reload()
    }, 4000)
  }

  return (
    <main
      className="desktop-shell"
      onClick={() => setContextMenu(null)}
      onContextMenu={handleDesktopContextMenu}
      style={{ backgroundImage: `url('${currentWallpaper.url}')` }}
    >
      <AnimatePresence>
        {refreshFlash && (
          <motion.div
            animate={{ opacity: 0 }}
            className="desktop-refresh-flash"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0.22 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      {isMobile ? (
        <div className="desktop-icons-mobile" aria-label="Desktop shortcuts">
          {shortcuts.map((shortcut) => (
            <button
              className={`desktop-icon ${selectedIcon === shortcut.target ? 'is-selected' : ''}`}
              key={shortcut.label}
              onClick={() => selectIcon(shortcut.target)}
              onDoubleClick={() => openWindow(shortcut.target)}
              type="button"
            >
              <span className="desktop-icon-image" aria-hidden="true">
                {shortcut.icon}
              </span>
              <small>{shortcut.label}</small>
            </button>
          ))}
        </div>
      ) : (
        shortcuts.map((shortcut) => (
          <Rnd
            bounds="parent"
            className="desktop-icon-rnd"
            default={{ ...shortcut.position, width: 64, height: 64 }}
            enableResizing={false}
            key={shortcut.label}
          >
            <button
              className={`desktop-icon ${selectedIcon === shortcut.target ? 'is-selected' : ''}`}
              onClick={() => selectIcon(shortcut.target)}
              onDoubleClick={() => openWindow(shortcut.target)}
              type="button"
            >
              <span className="desktop-icon-image" aria-hidden="true">
                {shortcut.icon}
              </span>
              <small>{shortcut.label}</small>
            </button>
          </Rnd>
        ))
      )}

      <AnimatePresence>
        {contextMenu && (
          <DesktopContextMenu
            key="desktop-context-menu"
            onArrange={handleUnavailableAction}
            onNextWallpaper={nextWallpaper}
            onProperties={openDisplayProperties}
            onRefresh={refreshDesktop}
            onUnavailable={handleUnavailableAction}
            position={contextMenu}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {startMenuOpen && (
          <StartMenu
            key="start-menu"
            onClose={() => setStartMenuOpen(false)}
            onOpenWindow={openWindow}
            onShutdown={startShutdown}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visibleWindows.map((window) => {
          const animation = windowAnimations[window.id] ?? { delta: { x: 0, y: 0 }, kind: 'open' }
          const baseRect = windowRects[window.id]
          const responsiveRect = isTablet
            ? {
                ...baseRect,
                width: Math.max(baseRect.width, tabletMinWidth),
                height: Math.max(baseRect.height, tabletMinHeight),
              }
            : baseRect
          const commonProps = {
            active: activeWindow === window.id,
            animationDelta: animation.delta,
            animationKind: animation.kind,
            defaultPosition: window.default,
            id: window.id,
            isMaximized: Boolean(maximizedWindows[window.id]),
            isMobile,
            minHeight: isTablet ? tabletMinHeight : undefined,
            minWidth: isTablet ? tabletMinWidth : undefined,
            onClose: () => closeWindow(window.id),
            onDragStop: (_event, data) => updateWindowPosition(window.id, data),
            onFocus: () => bringToFront(window.id),
            onMaximize: () => toggleMaximizeWindow(window.id),
            onMinimize: () => minimizeWindow(window.id),
            onResizeStop: (_event, _direction, ref, _delta, position) =>
              updateWindowSize(window.id, ref, position),
            rect: responsiveRect,
            transformOrigin: getIconOrigin(window.id, window),
            zIndex: zOrder[window.id],
          }
          const windowKey = `${window.id}-${windowOpenNonce[window.id] ?? 0}`

          return window.type === 'browser' ? (
            <BrowserWindow key={windowKey} {...commonProps} />
          ) : (
            <RetroWindow key={windowKey} title={window.title} windowIcon={window.icon} {...commonProps}>
              <WindowContent currentWallpaper={currentWallpaper} type={window.content} />
            </RetroWindow>
          )
        })}
      </AnimatePresence>

      <Taskbar
        activeWindow={activeWindow}
        windows={initialWindows}
        windowStatus={windowStatus}
        onOpen={openWindow}
        onSoundEnabledChange={onSoundEnabledChange}
        onToggleStartMenu={() => {
          setStartMenuOpen((current) => {
            if (!current) {
              playStartClickSound(soundEnabled)
            }

            return !current
          })
        }}
        soundEnabled={soundEnabled}
        startMenuOpen={startMenuOpen}
      />

      <AnimatePresence>
        {shutdownPhase !== 'idle' && (
          <motion.div
            animate={{ opacity: 1 }}
            className="shutdown-screen"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          >
            {shutdownPhase === 'message' && (
              <div className="shutdown-message">It is now safe to turn off your computer.</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
