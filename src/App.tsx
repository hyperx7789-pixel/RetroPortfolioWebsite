import {
  useEffect,
  useId,
  useRef,
  useState,
  useCallback,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
} from 'react'

// ─── SECTION NAV ────────────────────────────────────────────────────────────

const sections = [
  { id: 'terminal', label: 'Terminal' },
  { id: 'projects', label: 'Projects' },
  { id: 'player', label: 'Player' },
  { id: 'contact', label: 'Contact' },
]

// ─── VIRTUAL FILESYSTEM ──────────────────────────────────────────────────────

type FSFile = { type: 'file'; content: string }
type FSDir = { type: 'dir'; children: Record<string, FSNode> }
type FSNode = FSFile | FSDir

const FS: FSDir = {
  type: 'dir',
  children: {
    home: {
      type: 'dir',
      children: {
        prakhar: {
          type: 'dir',
          children: {
            'README.md': {
              type: 'file',
              content: `# Prakhar Tyagi

Computer Science student @ IILM University, Gurugram (2nd year).
Builder. Breaker. Leveler.

Email   : prakhar7788@gmail.com
Mobile  : +91-9310144453
GitHub  : github.com/prakhar7788

Type  ls projects/  to browse my work.
Type  cat about.txt  for my full bio.
`,
            },
            'about.txt': {
              type: 'file',
              content: `ABOUT PRAKHAR TYAGI
═══════════════════════════════════════

I'm a 2nd-year B.Tech CSE student at IILM University, Gurugram.
Schooling: CRPF Public School, Rohini, New Delhi.

I like figuring out how things work — then building, breaking,
and iterating on them. My work spans ML classifiers, full-stack
web apps, security tooling, and AI-powered interfaces.

EXPERIENCE
──────────
Cybersecurity Intern — Gramax (GMR Group Subsidiary)
May 2019 – Sep 2019
  • Subdomain enumeration as part of VAPT activities
  • Reconnaissance & attack surface mapping
  • Collaborated with enterprise security professionals

SKILLS
──────
Languages  : Python, Java, C, JavaScript, TypeScript, SQL, Shell
Frameworks : React, Node.js, Express, Django, TensorFlow, FastAPI
Tools      : Docker, Git, PostgreSQL, MySQL, SQLite, Scikit-Learn
Platforms  : Linux, Windows, Azure, Vercel, Arduino
`,
            },
            projects: {
              type: 'dir',
              children: {
                'web-sentinel.md': {
                  type: 'file',
                  content: `# Web Sentinel  ★ LEGENDARY

TYPE    : Security Dashboard
RARITY  : LEGENDARY
LINK    : https://web-sentinel-security-dashboard-jlx.vercel.app/

DESCRIPTION
───────────
A full-stack cybersecurity monitoring dashboard with real-time
threat detection, network traffic analysis, vulnerability scanning
panels, and live alert feeds. Built to simulate an enterprise-grade
SOC (Security Operations Centre) interface.

TECH STACK
──────────
React · TypeScript · Node.js · Vite · TailwindCSS

STATUS  : Live on Vercel ↗
`,
                },
                'ml-adblocker.md': {
                  type: 'file',
                  content: `# ML Ad Blocker  ★ LEGENDARY

TYPE    : Machine Learning / Browser Extension
RARITY  : LEGENDARY

DESCRIPTION
───────────
An intelligent ML-powered web advertisement blocker trained on
the UCI Internet Advertisements dataset (Nicholas Kushmerick, 1998).

Uses an ensemble of four classifiers served via a FastAPI
microservice and a Chromium Manifest V3 browser extension.

MODELS & RESULTS (held-out test set)
─────────────────────────────────────
  Random Forest   → 98.28% precision · 0.245% FPR  ★ CHAMPION
  Naive Bayes     → 98.00% precision · 0.245% FPR
  SVM (RBF)       → 95.45% precision · 0.530% FPR
  Logistic Reg.   → 90.41% precision · 1.720% FPR

KEY DESIGN PRINCIPLE
─────────────────────
False Positives (breaking real content) are far worse than
False Negatives (missing an ad). All thresholds calibrated
to enforce FPR < 5%.

DATASET
───────
UCI Internet Advertisements · 2,423 unique instances
1,558 features (geometry + 5 bag-of-words token groups)

TECH STACK
──────────
Python · Scikit-Learn · FastAPI · Uvicorn · Chromium MV3

GITHUB
──────
https://github.com/prakhar7788/webadvertismentblocker-

ACADEMIC CONTEXT
────────────────
Course  : Introduction to Machine Learning Lab (CSE2505P)
Sem     : 5th · IILM University, Gurugram
`,
                },
                'ai-finance-bot.md': {
                  type: 'file',
                  content: `# AI Financial Literacy Bot  ★ EPIC

TYPE    : AI / Mobile-First Web App
RARITY  : EPIC

DESCRIPTION
───────────
A mobile-first financial advisory chatbot powered by a locally-
running Llama 3.5:1b LLM with voice input and output capabilities.
Provides real-time financial literacy guidance entirely on-device,
with zero cloud dependency for inference.

TECH STACK
──────────
React 19 · Vite · React Router · Axios
Web Speech API · Node.js · Ollama · Llama 3.5:1b

GITHUB
──────
https://github.com/prakhar7788/ai_counselling
`,
                },
                'plant-disease-ai.md': {
                  type: 'file',
                  content: `# Plant Disease Detection AI  ★ EPIC

TYPE    : Computer Vision / Deep Learning
RARITY  : EPIC

DESCRIPTION
───────────
An AI-based plant disease detection system. Trained a YOLOv5
object detection pipeline with EfficientNetB4 feature extraction
via transfer learning to identify diseases from leaf images.

TECH STACK
──────────
TensorFlow · Keras · YOLOv5 · EfficientNetB4 · Python

GITHUB
──────
https://github.com/prakhar7788/plant-disease-detection-ai-model
`,
                },
                'crypto-tracker.md': {
                  type: 'file',
                  content: `# Crypto Portfolio Tracker  ★ RARE

TYPE    : Full-Stack Web App
RARITY  : RARE

DESCRIPTION
───────────
A full-stack cryptocurrency portfolio tracker with price alerts,
authentication, and historical tracking. Features JWT auth,
bcrypt password hashing, SQLite persistence, and live price API.

TECH STACK
──────────
React 18 · React Router · Node.js · Express
SQLite · JWT · bcrypt · Axios

GITHUB
──────
https://github.com/prakhar7788/crypto_project_tracker
`,
                },
                'version-control-cms.md': {
                  type: 'file',
                  content: `# Course Version Control CMS  ★ RARE

TYPE    : Web App
RARITY  : RARE

DESCRIPTION
───────────
A web-based version control system for managing course content.
Educators can upload, track, and maintain complete file version
history via GitHub integration, OAuth login, and a React frontend.

TECH STACK
──────────
React 18 · GitHub OAuth · GitHub Storage API
Axios · React Router

GITHUB
──────
https://github.com/prakhar7788/version-control
`,
                },
                'edugap.md': {
                  type: 'file',
                  content: `# EduGap  ★ UNCOMMON

TYPE    : Ed-Tech Platform
RARITY  : UNCOMMON

DESCRIPTION
───────────
A prototype online learning companion platform with interactive
courses and community features. Responsive UI, smooth animations,
and an engaging layout designed to support remote learners.

TECH STACK
──────────
JavaScript · React · Tailwind CSS · Motion

GITHUB
──────
https://github.com/prakhar7788/edugap
`,
                },
                'subdomain-enum.md': {
                  type: 'file',
                  content: `# Subdomain Enumeration Tool  ★ UNCOMMON

TYPE    : CLI / Security Tooling
RARITY  : UNCOMMON

DESCRIPTION
───────────
A shell-based subdomain enumeration tool built during my
cybersecurity internship at Gramax (GMR Group). Automates
discovery of attack surfaces using multiple recon tools in
a chained pipeline.

TECH STACK
──────────
Shell Script · Gobuster · Amass · Subfinder
Sublist3r · Assetfinder

GITHUB
──────
https://github.com/prakhar7788/subdomain-enum-tool
`,
                },
              },
            },
            skills: {
              type: 'dir',
              children: {
                'languages.txt': {
                  type: 'file',
                  content: `LANGUAGES
─────────
  Python        ████████████  Expert
  JavaScript    ███████████░  Advanced
  TypeScript    ██████████░░  Advanced
  Java          █████████░░░  Intermediate
  C             ████████░░░░  Intermediate
  SQL           █████████░░░  Intermediate
  Shell Script  ████████░░░░  Intermediate
`,
                },
                'frameworks.txt': {
                  type: 'file',
                  content: `FRAMEWORKS & LIBRARIES
──────────────────────
  React / React Native
  Node.js + Express
  Django
  FastAPI + Uvicorn
  TensorFlow + Keras
  Scikit-Learn
  Pandas / NumPy
`,
                },
                'tools.txt': {
                  type: 'file',
                  content: `TOOLS & PLATFORMS
─────────────────
  Docker
  Git / GitHub
  PostgreSQL / MySQL / SQLite
  Linux (Ubuntu / Debian)
  Azure
  Vercel
  Arduino
`,
                },
              },
            },
            'contact.txt': {
              type: 'file',
              content: `CONTACT
═══════
Email   : prakhar7788@gmail.com
Mobile  : +91-9310144453
GitHub  : https://github.com/prakhar7788
Vercel  : https://web-sentinel-security-dashboard-jlx.vercel.app/
`,
            },
            'cyber.txt': {
              type: 'file',
              content: `CYBER RANGE PROFILES
════════════════════

TryHackMe
─────────
  Username : prakhar7788
  Profile  : https://tryhackme.com/p/prakhar7788
  Focus    : Web exploitation, OSINT, enumeration, CTF
  Status   : Active

HackTheBox
──────────
  Username : prakhar7788
  Profile  : https://app.hackthebox.com/profile/prakhar7788
  Focus    : Machines, privilege escalation, pentesting
  Status   : Active

Background
──────────
  Cybersecurity Intern @ Gramax (GMR Group Subsidiary)
  May 2019 – Sep 2019
  • Subdomain enumeration & VAPT activities
  • Reconnaissance and attack surface mapping
  • Enterprise security environment collaboration
`,
            },
          },
        },
      },
    },
  },
}

// ─── FS HELPERS ──────────────────────────────────────────────────────────────

function resolvePath(cwd: string[], parts: string[]): string[] | null {
  let cur: FSNode = FS
  const path: string[] = []
  for (const part of parts) {
    if (part === '' || part === '.') continue
    if (part === '..') {
      if (path.length > 0) path.pop()
      cur = nodeAt(path)!
      continue
    }
    if (cur.type !== 'dir') return null
    if (!cur.children[part]) return null
    cur = cur.children[part]
    path.push(part)
  }
  return path
}

function nodeAt(path: string[]): FSNode | null {
  let cur: FSNode = FS
  for (const p of path) {
    if (cur.type !== 'dir') return null
    cur = cur.children[p]
    if (!cur) return null
  }
  return cur
}

function cwdToPath(cwd: string[]) {
  return cwd.length === 0 ? '/' : '/' + cwd.join('/')
}

function listDir(node: FSDir): string {
  const entries = Object.entries(node.children)
  if (entries.length === 0) return '(empty)'
  const dirs = entries.filter(([, v]) => v.type === 'dir').map(([k]) => `\x1b[dir]${k}/\x1b[/]`)
  const files = entries.filter(([, v]) => v.type === 'file').map(([k]) => {
    if (k.endsWith('.md')) return `\x1b[md]${k}\x1b[/]`
    return `\x1b[file]${k}\x1b[/]`
  })
  return [...dirs, ...files].join('  ')
}

// ─── TERMINAL OUTPUT LINE TYPES ──────────────────────────────────────────────

type OutputLine =
  | { kind: 'cmd'; text: string; cwd: string }
  | { kind: 'out'; text: string }
  | { kind: 'err'; text: string }
  | { kind: 'blank' }

// ─── SKILLS / PROJECTS DATA (for card section) ───────────────────────────────

type Skill = { label: string; items: string[] }

const skills: Skill[] = [
  { label: 'Languages', items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'SQL', 'Shell'] },
  { label: 'Frameworks', items: ['React', 'Node.js', 'Express', 'Django', 'TensorFlow', 'FastAPI'] },
  { label: 'Tools', items: ['Docker', 'Git', 'PostgreSQL', 'MySQL', 'SQLite', 'Scikit-Learn'] },
  { label: 'Platforms', items: ['Linux', 'Windows', 'Azure', 'Vercel', 'Arduino'] },
]

type Project = {
  title: string
  kind: string
  rarity: string
  color: string
  dark: string
  art: string
  detail: string
  tech: string[]
  link?: string
  repo?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: 'Web Sentinel',
    kind: 'SECURITY DASHBOARD',
    rarity: 'LEGENDARY',
    color: '#5bead4',
    dark: '#0d2926',
    art: 'sentinel',
    featured: true,
    detail:
      'A full-stack cybersecurity monitoring dashboard with real-time threat detection, network traffic analysis, vulnerability scanning panels, and live alert feeds. Built to simulate an enterprise-grade SOC interface.',
    tech: ['React', 'TypeScript', 'Node.js', 'Vite', 'TailwindCSS'],
    link: 'https://web-sentinel-security-dashboard-jlx.vercel.app/',
  },
  {
    title: 'ML Ad Blocker',
    kind: 'MACHINE LEARNING',
    rarity: 'LEGENDARY',
    color: '#ffb270',
    dark: '#372015',
    art: 'adblock',
    featured: true,
    detail:
      'An intelligent ML-powered web advertisement blocker trained on the UCI Internet Advertisements dataset. Uses an ensemble of Random Forest (98.28% precision), SVM, Logistic Regression, and Naive Bayes classifiers served via a FastAPI microservice and a Chromium Manifest V3 browser extension.',
    tech: ['Python', 'Scikit-Learn', 'FastAPI', 'Random Forest', 'SVM', 'Chrome Extension'],
    repo: 'https://github.com/prakhar7788/webadvertismentblocker-',
  },
  {
    title: 'AI Finance Bot',
    kind: 'AI / MOBILE',
    rarity: 'EPIC',
    color: '#d1a6f4',
    dark: '#261939',
    art: 'bot',
    detail:
      'A mobile-first financial advisory chatbot powered by a locally-running Llama 3.5:1b LLM with voice input and output capabilities.',
    tech: ['React 19', 'Vite', 'Axios', 'Web Speech API', 'Node.js', 'Ollama', 'Llama 3.5'],
    repo: 'https://github.com/prakhar7788/ai_counselling',
  },
  {
    title: 'Plant Disease AI',
    kind: 'COMPUTER VISION',
    rarity: 'EPIC',
    color: '#b2cc79',
    dark: '#17251c',
    art: 'plant',
    detail:
      'An AI-based plant disease detection system using YOLOv5 object detection with EfficientNetB4 feature extraction via transfer learning.',
    tech: ['TensorFlow', 'Keras', 'YOLOv5', 'EfficientNetB4', 'Python'],
    repo: 'https://github.com/prakhar7788/plant-disease-detection-ai-model',
  },
  {
    title: 'Crypto Tracker',
    kind: 'WEB APP',
    rarity: 'RARE',
    color: '#e8c46a',
    dark: '#2a2008',
    art: 'crypto',
    detail:
      'A full-stack cryptocurrency portfolio tracker with JWT auth, bcrypt hashing, SQLite persistence, and live price API integration.',
    tech: ['React 18', 'React Router', 'Node.js', 'Express', 'SQLite', 'JWT', 'Axios'],
    repo: 'https://github.com/prakhar7788/crypto_project_tracker',
  },
  {
    title: 'Version Control CMS',
    kind: 'WEB APP',
    rarity: 'RARE',
    color: '#91c9df',
    dark: '#132932',
    art: 'git',
    detail:
      'A web-based version control system for managing course content via GitHub integration, OAuth login, and a React frontend.',
    tech: ['React 18', 'GitHub OAuth', 'GitHub Storage', 'Axios', 'React Router'],
    repo: 'https://github.com/prakhar7788/version-control',
  },
  {
    title: 'EduGap',
    kind: 'ED-TECH',
    rarity: 'UNCOMMON',
    color: '#e5a6bd',
    dark: '#351c2b',
    art: 'edu',
    detail:
      'A prototype online learning companion platform with interactive courses, community features, and responsive UI.',
    tech: ['JavaScript', 'React', 'Tailwind CSS', 'Motion'],
    repo: 'https://github.com/prakhar7788/edugap',
  },
  {
    title: 'Subdomain Enum',
    kind: 'CLI / SECURITY',
    rarity: 'UNCOMMON',
    color: '#ff9f7a',
    dark: '#2a1208',
    art: 'shell',
    detail:
      'A shell-based subdomain enumeration tool built during a cybersecurity internship. Automates attack surface discovery using a chained pipeline of recon tools.',
    tech: ['Shell Script', 'Gobuster', 'Amass', 'Subfinder', 'Sublist3r', 'Assetfinder'],
    repo: 'https://github.com/prakhar7788/subdomain-enum-tool',
  },
]

const rarityOrder: Record<string, number> = { LEGENDARY: 0, EPIC: 1, RARE: 2, UNCOMMON: 3 }

// ─── SHARED STYLES ───────────────────────────────────────────────────────────

const btn =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-edge px-4 text-sm uppercase tracking-[.09em] text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink'
const kicker = 'text-sm uppercase tracking-[.17em] text-gold'
const heading = 'font-pixel text-[clamp(2.5rem,5vw,3.8rem)] leading-[.92] tracking-[-.035em] text-paper'

// ─── ICON ────────────────────────────────────────────────────────────────────

function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const paths: Record<string, string> = {
    dice: 'M12 2 21 7V17L12 22 3 17V7Z M12 2 7 14 3 17 M12 2 17 14 21 17 M7 14H17L12 22Z',
    sword: 'M20 3h-5L7 13l4 4 9-9V3ZM5 11l8 8M9 15l-6 6m0-3v3h3',
    right: 'M4 12h15m-6-6 6 6-6 6',
    left: 'M20 12H5m6 6-6-6 6-6',
    down: 'M12 4v15m-6-6 6 6 6-6',
    terminal: 'm4 6 6 6-6 6m9 0h7',
    power: 'M12 3v8m-5-5a8 8 0 1 0 10 0',
    external: 'M6 18 18 6M8 6h10v10',
    close: 'm5 5 14 14M19 5 5 19',
    star: 'M12 2v20M2 12h20M5 5l14 14M19 5 5 19',
    mail: 'M4 4h16v16H4zm0 0 8 8 8-8',
    github: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.4c3-.3 6.2-1.5 6.2-6.8a5.3 5.3 0 0 0-1.4-3.6 5 5 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13 13 0 0 0-7 0C6.3 2.1 5.1 2.5 5.1 2.5a5 5 0 0 0-.1 3.6 5.3 5.3 0 0 0-1.4 3.6c0 5.3 3.2 6.5 6.2 6.8a3.4 3.4 0 0 0-.9 2.4V23',
    phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.2 1z',
    shield: 'M12 3 4 7v5c0 5.1 3.4 9.9 8 11 4.6-1.1 8-5.9 8-11V7z',
    brain: 'M12 5a3 3 0 1 0-5.9.8A5.5 5.5 0 0 0 3 10.5 5.5 5.5 0 0 0 7 16l1 1v3h8v-3l1-1a5.5 5.5 0 0 0 4-5.5 5.5 5.5 0 0 0-3.1-4.7A3 3 0 0 0 12 5zm0 0v8',
    link: 'M10 13a5 5 0 0 0 7.5.7l3-3a5 5 0 0 0-7-7.1l-1.7 1.7M14 11a5 5 0 0 0-7.5-.7l-3 3a5 5 0 0 0 7 7.1l1.7-1.7',
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
      <path d={paths[name] ?? paths.star} />
    </svg>
  )
}

// ─── PIXEL ART ───────────────────────────────────────────────────────────────

function PixelArt({ project }: { project: Project }) {
  const { art, color, dark } = project
  const id = useId()
  const render = () => {
    switch (art) {
      case 'sentinel': return (
        <g>
          <path fill="#0a3330" d="M78 30h94v65H78z" />
          <path fill="#0d3d38" d="M100 25h50v50l-25 25-25-25z" />
          <path fill={color} fillOpacity=".25" d="M104 29h42v44l-21 21-21-21z" />
          <path fill="#0d1f1d" d="M114 48h22v18h-22z" />
          <path fill={color} fillOpacity=".8" d="M116 50h18v14h-18z" />
          <path fill="#0d1f1d" d="M120 46h10v8h-10z" />
          <path fill={color} fillOpacity=".5" d="M121 44h8v6h-8z" />
          <rect fill={color} fillOpacity=".6" x="78" y="85" width="94" height="2" />
          <rect fill={color} fillOpacity=".3" x="78" y="92" width="94" height="1" />
          <rect fill={color} fillOpacity=".3" x="78" y="99" width="94" height="1" />
          <rect fill={color} fillOpacity=".5" x="84" y="90" width="30" height="4" />
          <rect fill={color} fillOpacity=".3" x="84" y="97" width="50" height="3" />
          <rect fill={color} fillOpacity=".3" x="84" y="104" width="40" height="3" />
          <rect fill={color} fillOpacity=".5" x="84" y="111" width="20" height="3" />
          <path d="M78 30h12v-12M172 30h-12v-12M78 95h12v12M172 95h-12v12" fill="none" stroke={color} opacity=".6" strokeWidth="2" />
          {[[158,35],[164,42],[160,50]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="2" fill={color} opacity={i%2?'.5':'.9'} />)}
        </g>
      )
      case 'adblock': return (
        <g>
          <path fill="#1a1206" d="M60 20h130v100H60z" />
          <circle cx="125" cy="65" r="30" fill="none" stroke={color} strokeWidth="1.5" opacity=".3" />
          <circle cx="125" cy="65" r="20" fill="none" stroke={color} strokeWidth="1" opacity=".4" />
          {[[125,65],[100,50],[150,50],[100,80],[150,80],[125,35],[125,95],[90,65],[160,65]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill={color} opacity={i===0?'.9':'.5'}/>)}
          {[[125,65,100,50],[125,65,150,50],[125,65,100,80],[125,65,150,80],[125,65,125,35],[125,65,125,95],[125,65,90,65],[125,65,160,65]].map(([x1,y1,x2,y2],i)=><line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1" opacity=".35"/>)}
          <rect x="88" y="100" width="74" height="22" rx="2" fill="#2a1a08" stroke={color} strokeWidth="1" opacity=".8" />
          <path d="M96 105l10 12M106 105l-10 12" stroke="#ff6b6b" strokeWidth="2" opacity=".9" />
          <rect x="112" y="107" width="40" height="4" rx="1" fill={color} opacity=".4" />
          <rect x="156" y="22" width="30" height="14" rx="2" fill="#1a2a0a" stroke={color} strokeWidth="1" opacity=".9" />
          <text x="171" y="33" textAnchor="middle" fontSize="7" fill={color} fontFamily="monospace" opacity=".9">98%</text>
        </g>
      )
      case 'bot': return (
        <g>
          <path fill="#261939" d="M75 30h100v80H75z" />
          <rect x="90" y="35" width="70" height="55" rx="6" fill="#3d1f5c" stroke={color} strokeWidth="1.5" opacity=".9" />
          <rect x="100" y="50" width="18" height="12" rx="3" fill="#0a0012" />
          <rect x="102" y="52" width="14" height="8" rx="2" fill={color} opacity=".8" />
          <rect x="132" y="50" width="18" height="12" rx="3" fill="#0a0012" />
          <rect x="134" y="52" width="14" height="8" rx="2" fill={color} opacity=".8" />
          <rect x="100" y="72" width="50" height="8" rx="2" fill="#0a0012" />
          {[0,1,2,3,4].map(i=><rect key={i} x={102+i*10} y="74" width="6" height="4" rx="1" fill={color} opacity={i%2?'.4':'.7'}/>)}
          <line x1="125" y1="35" x2="125" y2="20" stroke={color} strokeWidth="2" opacity=".7" />
          <circle cx="125" cy="18" r="4" fill={color} opacity=".9" />
          <path d="M68 70 Q63 65 68 60" fill="none" stroke={color} strokeWidth="2" opacity=".6" />
          <path d="M182 70 Q187 65 182 60" fill="none" stroke={color} strokeWidth="2" opacity=".6" />
        </g>
      )
      case 'plant': return (
        <g>
          <path fill="#0d1f10" d="M60 20h130v100H60z" />
          <line x1="125" y1="115" x2="125" y2="55" stroke="#4a8a40" strokeWidth="4" />
          <path fill="#2d6b25" d="M125 95 Q95 80 90 60 Q110 68 125 95z" />
          <path fill="#3a8030" d="M125 80 Q155 65 160 45 Q140 53 125 80z" />
          <path fill="#4a9a3a" d="M125 65 Q100 52 97 32 Q115 42 125 65z" />
          <path fill="#2d6b25" d="M125 65 Q150 52 153 32 Q135 42 125 65z" />
          <circle cx="96" cy="68" r="5" fill="#c44" opacity=".7" />
          <circle cx="102" cy="74" r="3" fill="#b33" opacity=".6" />
          <path d="M86 58h26v24H86z" fill="none" stroke="#ff6b6b" strokeWidth="1.5" opacity=".8" strokeDasharray="3,2" />
          <rect x="156" y="90" width="34" height="18" rx="2" fill="#0d1f10" stroke={color} strokeWidth="1" />
          <text x="173" y="103" textAnchor="middle" fontSize="7" fill={color} fontFamily="monospace">97.4%</text>
        </g>
      )
      case 'crypto': return (
        <g>
          <path fill="#1a1600" d="M60 20h130v100H60z" />
          {[[80,80,55,65],[96,85,60,70],[112,70,50,60],[128,75,45,55],[144,65,40,50],[160,60,35,45]].map(([x,high,open,close],i)=>(
            <g key={i}>
              <line x1={x} y1={high} x2={x} y2={open+10} stroke={color} strokeWidth="1" opacity=".5"/>
              <rect x={x-5} y={Math.min(open,close)} width="10" height={Math.abs(open-close)+5} fill={i%2?'#2a4a1a':'#4a2a1a'} stroke={color} strokeWidth="1" opacity=".8"/>
            </g>
          ))}
          <circle cx="125" cy="78" r="22" fill="#2a2000" stroke={color} strokeWidth="1.5" opacity=".6" />
          <text x="125" y="84" textAnchor="middle" fontSize="20" fill={color} fontFamily="monospace" opacity=".9">₿</text>
        </g>
      )
      case 'git': return (
        <g>
          <path fill="#101e26" d="M60 20h130v100H60z" />
          {[[90,45],[90,75],[90,105],[135,60],[135,90],[170,45],[170,75]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="8" fill={i>3?"#0d2535":"#1a3545"} stroke={color} strokeWidth="1.5" opacity=".9"/>)}
          <line x1="90" y1="53" x2="90" y2="67" stroke={color} strokeWidth="1.5" opacity=".6"/>
          <line x1="90" y1="83" x2="90" y2="97" stroke={color} strokeWidth="1.5" opacity=".6"/>
          <line x1="98" y1="49" x2="127" y2="57" stroke={color} strokeWidth="1.5" opacity=".4"/>
          <line x1="98" y1="78" x2="127" y2="85" stroke={color} strokeWidth="1.5" opacity=".4"/>
          <line x1="143" y1="57" x2="162" y2="50" stroke={color} strokeWidth="1.5" opacity=".4"/>
          <line x1="143" y1="90" x2="162" y2="78" stroke={color} strokeWidth="1.5" opacity=".4"/>
          {[[90,45],[90,75],[90,105],[170,45],[170,75]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="3" fill={color} opacity=".9"/>)}
        </g>
      )
      case 'edu': return (
        <g>
          <path fill="#200e1a" d="M60 20h130v100H60z" />
          <path fill="#3d1a30" d="M75 50h60v55H75z" />
          <path fill="#4a2040" d="M115 50h60v55h-60z" />
          <line x1="125" y1="50" x2="125" y2="105" stroke={color} strokeWidth="2" opacity=".6"/>
          {[0,1,2,3,4,5].map(i=><line key={i} x1="82" y1={60+i*8} x2="118" y2={60+i*8} stroke={color} strokeWidth="1" opacity=".3"/>)}
          {[0,1,2,3,4,5].map(i=><line key={i} x1="132" y1={60+i*8} x2="168" y2={60+i*8} stroke={color} strokeWidth="1" opacity=".3"/>)}
          <path d="M125 30 L128 38 L136 38 L130 43 L132 51 L125 46 L118 51 L120 43 L114 38 L122 38z" fill={color} opacity=".8"/>
        </g>
      )
      case 'shell': return (
        <g>
          <path fill="#100a08" d="M60 20h130v100H60z" />
          <rect x="68" y="28" width="114" height="84" rx="4" fill="#1a1008" stroke={color} strokeWidth="1.5" opacity=".8"/>
          <rect x="68" y="28" width="114" height="14" rx="4" fill="#2a2010"/>
          <circle cx="78" cy="35" r="3" fill="#ff5f56" opacity=".8"/>
          <circle cx="88" cy="35" r="3" fill="#ffbd2e" opacity=".8"/>
          <circle cx="98" cy="35" r="3" fill="#27c93f" opacity=".8"/>
          <text x="76" y="58" fontSize="7" fill="#4afa4a" fontFamily="monospace" opacity=".9">$ subfinder -d target.com</text>
          <text x="76" y="68" fontSize="7" fill={color} fontFamily="monospace" opacity=".7">Found: api.target.com</text>
          <text x="76" y="78" fontSize="7" fill={color} fontFamily="monospace" opacity=".7">Found: dev.target.com</text>
          <text x="76" y="88" fontSize="7" fill={color} fontFamily="monospace" opacity=".7">Found: mail.target.com</text>
          <text x="76" y="98" fontSize="7" fill="#fa9a4a" fontFamily="monospace" opacity=".9">Found: admin.target.com</text>
          <text x="76" y="108" fontSize="7" fill="#4afa4a" fontFamily="monospace" opacity=".9">$ █</text>
        </g>
      )
      default: return <circle cx="125" cy="70" r="40" fill={dark} stroke={color} strokeWidth="1.5" opacity=".6"/>
    }
  }
  return (
    <svg viewBox="0 0 250 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full [image-rendering:pixelated]" shapeRendering="crispEdges">
      <defs>
        <pattern id={`${id}-dots`} width="6" height="6" patternUnits="userSpaceOnUse"><rect width="1" height="1" fill={color} opacity=".25"/></pattern>
        <radialGradient id={`${id}-light`}><stop stopColor={color} stopOpacity=".30"/><stop offset="1" stopColor={dark} stopOpacity="0"/></radialGradient>
      </defs>
      <path fill={dark} d="M0 0h250v140H0z"/>
      <path fill={`url(#${id}-light)`} d="M0 0h250v140H0z"/>
      <path fill={`url(#${id}-dots)`} d="M0 0h250v140H0z"/>
      {render()}
      <path d="M49 27H38v11m163-11h11v11M49 114H38v-11m163 11h11v-11" fill="none" stroke={color} opacity=".2"/>
    </svg>
  )
}

function RarityBadge({ rarity }: { rarity: string }) {
  const colors: Record<string,string> = { LEGENDARY:'#ffb270', EPIC:'#d1a6f4', RARE:'#91c9df', UNCOMMON:'#b2cc79' }
  return <span className="flex items-center gap-1.5 text-xs" style={{color: colors[rarity]??'#c3af94'}}><span aria-hidden="true">◆</span>{rarity}</span>
}

// ─── BOOT LOADER ─────────────────────────────────────────────────────────────

const BOOT_STEPS = [
  { text: 'TYAGI BIOS v2.008  —  IILM/CSE SYSTEM', delay: 0, color: 'text-signal' },
  { text: 'CPU: Prakhar-Core @ 2.008 GHz  |  RAM: 8×1024 MB', delay: 180 },
  { text: '', delay: 220 },
  { text: 'Initialising POST sequence...', delay: 260 },
  { text: '[  OK  ] Memory check passed                          4096 MB OK', delay: 420, color: 'text-signal' },
  { text: '[  OK  ] Storage device detected                      PROJECTS.vfs', delay: 580, color: 'text-signal' },
  { text: '[  OK  ] Network interface UP                         127.0.0.1', delay: 740, color: 'text-signal' },
  { text: '[  OK  ] Loading kernel modules...', delay: 900, color: 'text-signal' },
  { text: '[  OK  ] Mounting /home/prakhar                       ext4', delay: 1060, color: 'text-signal' },
  { text: '[  OK  ] ML models online                             Random Forest  98.28%', delay: 1220, color: 'text-signal' },
  { text: '[  OK  ] Security dashboard: ACTIVE                   Web Sentinel ↗', delay: 1380, color: 'text-signal' },
  { text: '', delay: 1500 },
  { text: 'Starting TYAGI.OS...', delay: 1540, color: 'text-gold' },
]

function BootLoader({ onDone }: { onDone: () => void }) {
  const [visibleLines, setVisibleLines] = useState<number>(0)
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    BOOT_STEPS.forEach((step, i) => {
      timers.push(setTimeout(() => setVisibleLines(i + 1), step.delay))
    })

    // progress bar fills over 1700ms
    const start = performance.now()
    const dur = 1700
    let raf: number
    const tick = () => {
      const p = Math.min(1, (performance.now() - start) / dur)
      setProgress(p)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    // begin fade-out
    timers.push(setTimeout(() => setFadeOut(true), 2000))
    // notify parent
    timers.push(setTimeout(onDone, 2500))

    return () => {
      timers.forEach(clearTimeout)
      cancelAnimationFrame(raf)
    }
  }, [onDone])

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#080c06] font-mono text-xs text-[#c8d99c] transition-opacity duration-500 sm:text-sm"
      style={{ opacity: fadeOut ? 0 : 1, pointerEvents: fadeOut ? 'none' : 'all' }}
      aria-hidden="true"
    >
      {/* CRT scanlines overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(transparent_0px,transparent_2px,#0004_3px,#0004_4px)] opacity-60" />
      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#000c_100%)]" />

      <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-10">
        {/* Header bar */}
        <div className="mb-6 flex items-center justify-between border-b border-[#2a4a20] pb-3">
          <span className="font-pixel text-2xl text-signal [text-shadow:0_0_12px_#bad68870]">TYAGI.OS</span>
          <span className="text-muted text-xs">POST v2.008</span>
        </div>

        {/* Boot log */}
        <div className="flex-1 space-y-0.5 overflow-hidden">
          {BOOT_STEPS.slice(0, visibleLines).map((step, i) => (
            <p
              key={i}
              className={`leading-relaxed tracking-wide ${step.color === 'text-signal' ? 'text-signal' : step.color === 'text-gold' ? 'text-[#e8b974]' : 'text-[#c8d99c]'}`}
            >
              {step.text}
            </p>
          ))}
          {/* blinking cursor on last line */}
          {visibleLines > 0 && visibleLines <= BOOT_STEPS.length && (
            <span className="inline-block w-2 bg-signal animate-[blink_1s_step-end_infinite]">▌</span>
          )}
        </div>

        {/* Progress bar */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-xs text-muted">
            <span>Loading system</span>
            <span>{Math.round(progress * 100)}%</span>
          </div>
          <div className="h-[6px] w-full border border-[#2a4a20] bg-[#0d1a0a]">
            <div
              className="h-full bg-signal transition-none"
              style={{
                width: `${progress * 100}%`,
                boxShadow: '0 0 8px #bad68880',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── TERMINAL OUTPUT RENDERER ─────────────────────────────────────────────────

function renderToken(text: string): React.ReactNode[] {
  // Handle our pseudo-escape codes: \x1b[dir], \x1b[file], \x1b[md], \x1b[/]
  const parts = text.split(/(\x1b\[[^\]]*\])/g)
  const nodes: React.ReactNode[] = []
  let style = ''
  parts.forEach((part, i) => {
    if (part === '\x1b[dir]') { style = 'dir'; return }
    if (part === '\x1b[file]') { style = 'file'; return }
    if (part === '\x1b[md]') { style = 'md'; return }
    if (part === '\x1b[/]') { style = ''; return }
    if (!part) return
    if (style === 'dir') nodes.push(<span key={i} className="text-[#5bead4] font-bold">{part}</span>)
    else if (style === 'md') nodes.push(<span key={i} className="text-[#d1a6f4]">{part}</span>)
    else if (style === 'file') nodes.push(<span key={i} className="text-[#b2cc79]">{part}</span>)
    else nodes.push(<span key={i}>{part}</span>)
  })
  return nodes
}

function TermLine({ line }: { line: OutputLine }) {
  if (line.kind === 'blank') return <div className="h-2" />
  if (line.kind === 'cmd') return (
    <div className="flex gap-2 text-[#e1efb8]">
      <span className="shrink-0 select-none text-[#7aad5a]">{line.cwd}$</span>
      <span>{line.text}</span>
    </div>
  )
  if (line.kind === 'err') return <div className="text-[#ff7a7a] whitespace-pre-wrap">{line.text}</div>
  return <div className="text-[#c8d99c] whitespace-pre-wrap leading-relaxed">{renderToken(line.text)}</div>
}

// ─── INTERACTIVE TERMINAL ─────────────────────────────────────────────────────

function InteractiveTerminal() {
  const HOME_PATH = ['home', 'prakhar']
  const HOME_STR = '/home/prakhar'

  const [cwd, setCwd] = useState<string[]>(HOME_PATH)
  const [outputLines, setOutputLines] = useState<OutputLine[]>([
    { kind: 'out', text: '┌──────────────────────────────────────────────────┐' },
    { kind: 'out', text: '│  TYAGI.OS v2.008  —  Interactive Shell             │' },
    { kind: 'out', text: '│  Type  help  for available commands.               │' },
    { kind: 'out', text: '│  Try:  ls · cat README.md · cd projects            │' },
    { kind: 'out', text: '└──────────────────────────────────────────────────┘' },
    { kind: 'blank' },
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const [tabCandidates, setTabCandidates] = useState<string[]>([])

  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)

  const cwdStr = useCallback(() => {
    const full = cwdToPath(cwd)
    return full.startsWith('/home/prakhar') ? full.replace('/home/prakhar', '~') : full
  }, [cwd])

  // auto-scroll
  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight
  }, [outputLines])

  const push = useCallback((...lines: OutputLine[]) => {
    setOutputLines(prev => [...prev, ...lines])
  }, [])

  const execute = useCallback((raw: string) => {
    const trimmed = raw.trim()
    setTabCandidates([])

    // echo the command
    push({ kind: 'cmd', text: trimmed, cwd: cwdStr() })

    if (!trimmed) return

    // add to history (deduplicate consecutive)
    setHistory(prev => (prev[0] === trimmed ? prev : [trimmed, ...prev].slice(0, 100)))
    setHistIdx(-1)

    // parse
    const [cmd, ...args] = trimmed.split(/\s+/)

    switch (cmd.toLowerCase()) {
      case 'help': {
        push(
          { kind: 'out', text: '' },
          { kind: 'out', text: 'AVAILABLE COMMANDS' },
          { kind: 'out', text: '──────────────────────────────────────────────────' },
          { kind: 'out', text: '  help                   Show this message' },
          { kind: 'out', text: '  whoami                 Display user info' },
          { kind: 'out', text: '  ls   [path]            List directory contents' },
          { kind: 'out', text: '  cd   <path>            Change directory' },
          { kind: 'out', text: '  cat  <file>            Print file contents' },
          { kind: 'out', text: '  pwd                    Print working directory' },
          { kind: 'out', text: '  clear                  Clear terminal' },
          { kind: 'out', text: '  open <url|section>     Open link or scroll to section' },
          { kind: 'out', text: '  skills                 Display skill tree' },
          { kind: 'out', text: '  projects               Scroll to projects section' },
          { kind: 'out', text: '  contact                Show contact info' },
          { kind: 'out', text: '  cyber                  Show TryHackMe & HackTheBox profiles' },
          { kind: 'out', text: '  history                Show command history' },
          { kind: 'out', text: '  roll                   Roll a d20' },
          { kind: 'out', text: '' },
          { kind: 'out', text: 'TIPS' },
          { kind: 'out', text: '  ↑ / ↓   Navigate command history' },
          { kind: 'out', text: '  Tab     Autocomplete file & directory names' },
          { kind: 'out', text: '' },
        )
        break
      }

      case 'whoami': {
        push(
          { kind: 'blank' },
          { kind: 'out', text: '  Prakhar Tyagi' },
          { kind: 'out', text: '  B.Tech CSE (2nd year) · IILM University, Gurugram' },
          { kind: 'out', text: '  Builder · Breaker · Leveler' },
          { kind: 'out', text: '  prakhar7788@gmail.com · +91-9310144453' },
          { kind: 'blank' },
        )
        break
      }

      case 'pwd': {
        push({ kind: 'out', text: cwdToPath(cwd) })
        break
      }

      case 'ls': {
        const targetArg = args[0]
        let targetNode: FSNode | null
        let targetPath: string[]

        if (targetArg) {
          const parts = targetArg.startsWith('/')
            ? targetArg.split('/').filter(Boolean)
            : [...cwd, ...targetArg.split('/').filter(Boolean)]
          const resolved = resolvePath([], parts)
          targetPath = resolved ?? []
          targetNode = resolved !== null ? nodeAt(resolved) : null
        } else {
          targetPath = cwd
          targetNode = nodeAt(cwd)
        }

        if (!targetNode) {
          push({ kind: 'err', text: `ls: ${targetArg}: No such file or directory` })
        } else if (targetNode.type === 'file') {
          push({ kind: 'out', text: targetArg ?? cwdToPath(targetPath) })
        } else {
          const listing = listDir(targetNode)
          push({ kind: 'out', text: listing })
        }
        push({ kind: 'blank' })
        break
      }

      case 'cd': {
        const dest = args[0]
        if (!dest || dest === '~') {
          setCwd(HOME_PATH)
          break
        }
        const parts = dest.startsWith('/')
          ? dest.split('/').filter(Boolean)
          : [...cwd, ...dest.split('/').filter(Boolean)]
        const resolved = resolvePath([], parts)
        if (resolved === null) {
          push({ kind: 'err', text: `cd: ${dest}: No such file or directory` })
          break
        }
        const target = nodeAt(resolved)
        if (!target || target.type !== 'dir') {
          push({ kind: 'err', text: `cd: ${dest}: Not a directory` })
          break
        }
        setCwd(resolved)
        break
      }

      case 'cat': {
        const filename = args[0]
        if (!filename) {
          push({ kind: 'err', text: 'cat: missing operand' })
          break
        }
        const parts = filename.startsWith('/')
          ? filename.split('/').filter(Boolean)
          : [...cwd, ...filename.split('/').filter(Boolean)]
        const resolved = resolvePath([], parts)
        const target = resolved !== null ? nodeAt(resolved) : null
        if (!target) {
          push({ kind: 'err', text: `cat: ${filename}: No such file or directory` })
        } else if (target.type === 'dir') {
          push({ kind: 'err', text: `cat: ${filename}: Is a directory` })
        } else {
          target.content.split('\n').forEach(line => push({ kind: 'out', text: line }))
        }
        push({ kind: 'blank' })
        break
      }

      case 'clear':
      case 'cls': {
        setOutputLines([])
        break
      }

      case 'history': {
        if (history.length === 0) {
          push({ kind: 'out', text: 'No history yet.' })
        } else {
          history.slice().reverse().forEach((h, i) =>
            push({ kind: 'out', text: `  ${String(i + 1).padStart(3)}  ${h}` })
          )
        }
        push({ kind: 'blank' })
        break
      }

      case 'skills': {
        push({ kind: 'blank' })
        skills.forEach(s => {
          push({ kind: 'out', text: `  \x1b[dir]${s.label}\x1b[/]` })
          push({ kind: 'out', text: `  ${s.items.join(' · ')}` })
          push({ kind: 'blank' })
        })
        break
      }

      case 'projects': {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        push({ kind: 'out', text: 'Scrolling to project deck...' })
        push({ kind: 'blank' })
        break
      }

      case 'contact': {
        const contactFile = nodeAt([...HOME_PATH, 'contact.txt']) as FSFile | null
        if (contactFile?.type === 'file') {
          contactFile.content.split('\n').forEach(line => push({ kind: 'out', text: line }))
        }
        push({ kind: 'blank' })
        break
      }

      case 'cyber':
      case 'hackthebox':
      case 'tryhackme':
      case 'thm':
      case 'htb': {
        const cyberFile = nodeAt([...HOME_PATH, 'cyber.txt']) as FSFile | null
        if (cyberFile?.type === 'file') {
          cyberFile.content.split('\n').forEach(line => push({ kind: 'out', text: line }))
        }
        push({ kind: 'blank' })
        break
      }

      case 'open': {
        const target = args.join(' ')
        if (!target) { push({ kind: 'err', text: 'open: missing argument' }); break }
        if (target === 'projects') { document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); push({ kind: 'out', text: 'Scrolling...' }); break }
        if (target === 'player' || target === 'about') { document.getElementById('player')?.scrollIntoView({ behavior: 'smooth' }); push({ kind: 'out', text: 'Scrolling...' }); break }
        if (target === 'contact') { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); push({ kind: 'out', text: 'Scrolling...' }); break }
        if (target === 'sentinel') { window.open('https://web-sentinel-security-dashboard-jlx.vercel.app/', '_blank'); push({ kind: 'out', text: 'Opening Web Sentinel...' }); break }
        if (target.startsWith('http')) { window.open(target, '_blank'); push({ kind: 'out', text: `Opening ${target}...` }); break }
        push({ kind: 'err', text: `open: unknown target '${target}'` })
        break
      }

      case 'roll': {
        const n = Math.floor(Math.random() * 20) + 1
        push({ kind: 'out', text: `You rolled a ${n} on a d20.${n === 20 ? ' 🎉 CRITICAL HIT!' : n === 1 ? ' 💀 CRITICAL FAIL.' : ''}` })
        push({ kind: 'blank' })
        break
      }

      default: {
        push({ kind: 'err', text: `${cmd}: command not found. Type 'help' for available commands.` })
        push({ kind: 'blank' })
      }
    }
  }, [cwd, cwdStr, history, push])

  // Tab completion
  const handleTab = useCallback(() => {
    const parts = input.split(/\s+/)
    const isFirstToken = parts.length === 1

    // complete filenames in the current dir or typed path
    const partial = parts[parts.length - 1]
    const slashIdx = partial.lastIndexOf('/')
    const prefix = slashIdx >= 0 ? partial.slice(0, slashIdx + 1) : ''
    const fragment = partial.slice(slashIdx + 1)

    const dirParts = prefix
      ? [...cwd, ...prefix.split('/').filter(Boolean)]
      : cwd
    const resolved = resolvePath([], dirParts)
    const dirNode = resolved !== null ? nodeAt(resolved) : null

    if (!dirNode || dirNode.type !== 'dir') return

    const candidates = Object.keys(dirNode.children).filter(k =>
      k.toLowerCase().startsWith(fragment.toLowerCase())
    )

    if (candidates.length === 0) return
    if (candidates.length === 1) {
      const isDir = dirNode.children[candidates[0]].type === 'dir'
      const completion = prefix + candidates[0] + (isDir ? '/' : '')
      if (isFirstToken) setInput(completion)
      else setInput(parts.slice(0, -1).join(' ') + ' ' + completion)
      setTabCandidates([])
    } else {
      setTabCandidates(candidates)
      // find common prefix
      let common = candidates[0]
      for (const c of candidates.slice(1)) {
        let i = 0
        while (i < common.length && i < c.length && common[i] === c[i]) i++
        common = common.slice(0, i)
      }
      if (common.length > fragment.length) {
        const completion = prefix + common
        if (isFirstToken) setInput(completion)
        else setInput(parts.slice(0, -1).join(' ') + ' ' + completion)
      }
    }
  }, [input, cwd])

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      handleTab()
      return
    }
    if (e.key !== 'Tab') setTabCandidates([])

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHistIdx(prev => {
        const next = Math.min(prev + 1, history.length - 1)
        if (history[next] !== undefined) setInput(history[next])
        return next
      })
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHistIdx(prev => {
        const next = Math.max(prev - 1, -1)
        setInput(next === -1 ? '' : history[next])
        return next
      })
    }
  }, [handleTab, history])

  const onSubmit = useCallback((e: FormEvent) => {
    e.preventDefault()
    execute(input)
    setInput('')
  }, [execute, input])

  return (
    <div
      className="relative flex h-full flex-col overflow-hidden rounded-[11px] border border-black bg-[#0a0f08] font-mono text-sm text-[#c8d99c] shadow-[inset_0_0_25px_#000]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* CRT overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_34%,#0507039e_100%),repeating-linear-gradient(transparent_0px,transparent_2px,#0004_3px,#0004_4px)]" />

      {/* Title bar */}
      <div className="relative z-[11] flex items-center justify-between border-b border-[#2a4a20] bg-[#0d150a] px-4 py-2 text-xs text-[#7aad5a]">
        <span className="font-bold tracking-widest">TYAGI.OS — bash</span>
        <span className="text-[#536344]">{cwdStr()}</span>
      </div>

      {/* Output area */}
      <div
        ref={outputRef}
        className="relative z-[11] flex-1 overflow-y-auto px-4 pt-3 pb-2 text-xs [scrollbar-color:#2a4a20_#0a0f08] [scrollbar-width:thin] sm:text-sm"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {outputLines.map((line, i) => <TermLine key={i} line={line} />)}

        {/* Tab candidates */}
        {tabCandidates.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-3 text-[#7aad5a]">
            {tabCandidates.map(c => <span key={c}>{c}</span>)}
          </div>
        )}
      </div>

      {/* Input row */}
      <form onSubmit={onSubmit} className="relative z-[11] flex items-center gap-2 border-t border-[#2a4a20] bg-[#0d150a] px-4 py-2">
        <span className="shrink-0 select-none text-xs font-bold text-[#7aad5a] sm:text-sm">
          {cwdStr()}$
        </span>
        <input
          ref={inputRef}
          aria-label="Terminal input"
          value={input}
          onChange={e => { setInput(e.target.value); setTabCandidates([]) }}
          onKeyDown={handleKeyDown}
          className="min-h-8 flex-1 bg-transparent text-xs text-[#e1efb8] outline-none placeholder:text-[#536344] sm:text-sm"
          placeholder="type a command..."
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
        />
        <button type="submit" aria-label="Run" className="grid size-7 cursor-pointer place-items-center text-[#7aad5a] hover:text-signal">
          <Icon name="right" size={14} />
        </button>
      </form>
    </div>
  )
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

function App() {
  const [booting, setBooting] = useState(true)
  const [active, setActive] = useState('terminal')
  const [selected, setSelected] = useState<Project | null>(null)
  const [firstCard, setFirstCard] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [filter, setFilter] = useState<string | null>(null)
  const stage = useRef<HTMLElement>(null)
  const monitor = useRef<HTMLDivElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const navLock = useRef(0)

  const handleBootDone = useCallback(() => setBooting(false), [])

  const displayedProjects = filter
    ? projects.filter(p => p.kind.toLowerCase().includes(filter.toLowerCase()))
    : projects

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { for (const e of entries) if (e.isIntersecting) { e.target.setAttribute('data-in-view', ''); observer.unobserve(e.target) } },
      { threshold: 0.12 },
    )
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
    const syncNav = () => {
      if (performance.now() < navLock.current) return
      if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) { setActive('contact'); return }
      const offset = Math.min(innerHeight * .32, 220)
      const current = [...sections].reverse().find(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= offset)
      setActive(current?.id ?? 'terminal')
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const update = () => {
      frame = 0
      if (stage.current && monitor.current) {
        const top = parseFloat(getComputedStyle(stage.current).scrollMarginTop)
        const distance = top - stage.current.getBoundingClientRect().top
        const progress = motion.matches ? 0 : Math.max(0, Math.min(1, distance / (window.innerHeight * .38)))
        const eased = progress * progress * (3 - 2 * progress)
        monitor.current.style.setProperty('--crt-scale', String(1 - eased * .76))
        monitor.current.style.setProperty('--crt-lift', `${-eased * 11}svh`)
      }
      syncNav()
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal()
  }, [selected])

  useEffect(() => {
    const carousel = deck.current
    if (!carousel) return
    const ob = new ResizeObserver(() => syncDeck())
    ob.observe(carousel)
    return () => ob.disconnect()
  }, [displayedProjects])

  function go(id: string) {
    const target = document.getElementById(id)
    if (!target) return
    navLock.current = performance.now() + 1000
    window.history.replaceState(null, '', `#${id}`)
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'start' })
    setActive(id === 'portfolio' ? 'terminal' : id)
  }

  function syncDeck() {
    const carousel = deck.current
    const item = carousel?.children[1] as HTMLElement | undefined
    if (!carousel || !item) return
    const step = item.offsetLeft - (carousel.children[0] as HTMLElement).offsetLeft
    setFirstCard(Math.min(displayedProjects.length - 1, Math.round(carousel.scrollLeft / Math.max(step, 1))))
    setEdges({ start: carousel.scrollLeft < 2, end: carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2 })
  }

  function move(dir: number) {
    const carousel = deck.current
    if (!carousel) return
    const step = (carousel.children[1] as HTMLElement).offsetLeft - (carousel.children[0] as HTMLElement).offsetLeft
    carousel.scrollBy({ left: dir * step })
  }

  const kinds = [...new Set(projects.map(p => p.kind))]

  return (
    <>
      {/* Boot loader — rendered on top until done */}
      {booting && <BootLoader onDone={handleBootDone} />}

      {/* Main portfolio — fades in after boot */}
      <div
        className="min-h-screen overflow-clip transition-opacity duration-700"
        style={{ opacity: booting ? 0 : 1 }}
      >
        <a href="#terminal" className="sr-only focus:not-sr-only">Skip to terminal</a>

        {/* ── NAV ── */}
        <header className="sticky top-0 z-20 border-b border-edge bg-ink/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-5 px-4 sm:px-8 lg:px-[5.2%]">
            <a href="#terminal" className="flex min-h-[66px] items-center gap-3 text-paper no-underline md:min-h-[72px]">
              <span className="grid size-9 place-items-center border border-gold/60 bg-[#2c2216] text-gold"><Icon name="dice" size={22} /></span>
              <span className="font-pixel text-[1.7rem] leading-none">TYAGI<span className="text-gold">.OS</span></span>
            </a>
            <nav aria-label="Main navigation" className="order-last flex w-full items-stretch justify-between gap-1 border-t border-edge md:order-0 md:w-auto md:gap-5 md:border-0 lg:gap-8">
              {sections.map(({ id, label }, i) => (
                <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
                  onClick={e => { e.preventDefault(); go(id) }}
                  className={`flex min-h-11 items-center gap-1.5 border-b-2 px-1 text-sm transition-colors md:min-h-[72px] md:px-2 ${id === active ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-paper'}`}>
                  <span className="hidden sm:inline">0{i + 1}.</span>{label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2 text-sm tracking-wide text-muted">
              <span className="size-2 bg-signal shadow-[0_0_9px_#b8cd7b70]" /><span>SYS ONLINE</span>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 [--mast:112px] sm:px-8 md:[--mast:73px] lg:px-[5.2%]">

          {/* ── TERMINAL SECTION ── */}
          <section ref={stage} id="terminal" aria-label="Interactive terminal" tabIndex={-1} className="scroll-mt-[var(--mast)] outline-none motion-safe:pb-[38svh]">
            <div className="top-[var(--mast)] flex min-h-[calc(100svh-var(--mast))] flex-col justify-between gap-3 pt-4 pb-2 motion-safe:sticky sm:pt-5">
              <div className="flex items-center gap-3 text-sm tracking-[.13em] text-muted">
                <span className="text-gold">01 / INTERACTIVE SHELL</span>
                <span className="h-px flex-1 bg-edge" />
                <span className="hidden sm:inline">IILM UNIV, GGN <span className="pl-2 text-gold">✦</span></span>
              </div>

              {/* CRT Monitor wrapper */}
              <div ref={monitor} className="relative mx-auto w-full max-w-[1120px] origin-center motion-safe:transform-[translateY(var(--crt-lift,0px))_scale(var(--crt-scale,1))] motion-safe:will-change-transform">
                <div className="relative rounded-[22px] border border-[#a18b64] bg-[linear-gradient(155deg,#82765a_0%,#675b42_31%,#504632_69%,#3a3123_100%)] p-3 pb-1 shadow-[inset_0_2px_1px_#f9df9d5c,inset_0_-4px_4px_#201912,0_17px_28px_#0009] sm:p-[17px] sm:pb-1">
                  <div className="rounded-[16px] border border-[#30271a] bg-[#3d3425] p-[8px] shadow-[inset_0_3px_9px_#161009,0_1px_0_#b39b69] sm:p-[12px]">
                    {/* Terminal height */}
                    <div className="h-[clamp(300px,calc(100svh-var(--mast)-211px),760px)] sm:h-[clamp(300px,calc(100svh-var(--mast)-226px),760px)]">
                      <InteractiveTerminal />
                    </div>
                  </div>
                  {/* Monitor chin */}
                  <div className="flex h-[49px] items-center justify-between gap-2 px-2 sm:px-3">
                    <span className="font-pixel text-base tracking-wide text-[#fff0ca]">TYAGI<span className="text-[#e3be7e]">TRON</span> <span className="text-sm text-[#efdcba]">/ 08</span></span>
                    <div aria-hidden="true" className="hidden h-[13px] w-[84px] rounded-xs bg-[repeating-linear-gradient(90deg,#231d15_0px,#231d15_3px,#8f7b55_4px,#5b4c36_7px)] sm:block" />
                    <div className="flex items-center gap-1.5 text-xs text-[#7aad5a]"><span className="size-1.5 rounded-full bg-signal shadow-[0_0_6px_#c4f490]" />LIVE</div>
                  </div>
                </div>
                <div aria-hidden="true" className="mx-auto h-[11px] w-[62%] rounded-b-2xl border-x border-b border-[#716048] bg-[linear-gradient(#241e16,#574830)] shadow-[0_6px_12px_#000a]" />
              </div>

              <a href="#portfolio" onClick={e => { e.preventDefault(); go('portfolio') }} className="mx-auto flex min-h-11 items-center justify-center gap-3 px-3 text-center text-sm uppercase tracking-[.12em] text-gold hover:text-paper">
                <Icon name="down" size={17} /> Scroll to enter portfolio
              </a>
            </div>
          </section>

          {/* ── HERO ── */}
          <section id="portfolio" tabIndex={-1} data-reveal className="group relative z-[12] scroll-mt-[var(--mast)] border-t border-edge bg-ink py-8 outline-none motion-safe:-mt-[19svh] sm:py-12">
            <div className="grid items-end gap-7 group-data-[in-view]:animate-arrive md:grid-cols-[1.4fr_1fr] md:gap-12">
              <div>
                <p className={kicker}>✦ / Player 01</p>
                <h1 className={`${heading} mt-3 text-[clamp(3rem,7vw,6.5rem)]`}>PRAKHAR TYAGI<span className="text-gold">.</span></h1>
                <p className="mt-4 text-sm uppercase tracking-[.09em] text-gold">Computer Science Student · IILM University, Gurugram</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">Building things. Breaking things. Leveling up.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="https://github.com/prakhar7788" target="_blank" rel="noreferrer" className={btn}><Icon name="github" size={16} />GitHub</a>
                  <a href="mailto:prakhar7788@gmail.com" className={btn}><Icon name="mail" size={16} />Email</a>
                </div>
              </div>
              <aside aria-label="Featured projects" className="relative border border-edge bg-panel p-4 sm:p-5">
                <span aria-hidden="true" className="absolute -top-px -left-px size-3 border-t border-l border-gold" />
                <span aria-hidden="true" className="absolute -right-px -bottom-px size-3 border-r border-b border-gold" />
                <h2 className="flex items-center gap-2 font-pixel text-[1.6rem] leading-none text-gold"><Icon name="sword" size={19} />Featured Builds</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <a href="https://web-sentinel-security-dashboard-jlx.vercel.app/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-paper transition-colors hover:text-gold">
                      <Icon name="shield" size={15} /><span className="font-bold">Web Sentinel</span><span className="text-muted">— Security Dashboard</span><Icon name="external" size={13} />
                    </a>
                  </li>
                  <li>
                    <button type="button" onClick={() => setSelected(projects.find(p => p.art === 'adblock') ?? null)} className="flex cursor-pointer items-center gap-2 text-paper transition-colors hover:text-gold">
                      <Icon name="brain" size={15} /><span className="font-bold">ML Ad Blocker</span><span className="text-muted">— 98.28% precision</span>
                    </button>
                  </li>
                </ul>
                <p className="mt-3 text-xs text-muted">
                  Tip: <code className="text-signal">cat projects/web-sentinel.md</code> in the terminal above ↑
                </p>
                <a href="#projects" onClick={e => { e.preventDefault(); go('projects') }} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-gold hover:text-paper">
                  Full inventory <Icon name="right" size={16} />
                </a>
              </aside>
            </div>
          </section>

          {/* ── PROJECTS ── */}
          <section id="projects" tabIndex={-1} className="relative z-[12] scroll-mt-32 border-t border-edge bg-ink pt-6 pb-10 outline-none md:scroll-mt-[73px]">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className={kicker}>02 / Inventory</div>
                <h2 className={`${heading} mt-2`}>Project Deck<span className="text-gold">.</span></h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{projects.length} builds across ML, security, web, and AI.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-2 text-sm tabular-nums tracking-widest text-muted"><span className="text-gold">0{firstCard + 1}</span> / 0{displayedProjects.length}</span>
                <button className={`${btn} w-11 px-0 disabled:cursor-default disabled:border-edge disabled:bg-transparent disabled:text-muted`} disabled={edges.start} aria-label="Scroll left" onClick={() => move(-1)}><Icon name="left" size={17} /></button>
                <button className={`${btn} w-11 px-0 disabled:cursor-default disabled:border-edge disabled:bg-transparent disabled:text-muted`} disabled={edges.end} aria-label="Scroll right" onClick={() => move(1)}><Icon name="right" size={17} /></button>
              </div>
            </div>

            {/* Filter chips */}
            <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by kind">
              <button onClick={() => setFilter(null)} className={`px-3 py-1 text-xs uppercase tracking-[.1em] border transition-colors ${filter === null ? 'border-gold bg-gold/10 text-gold' : 'border-edge text-muted hover:border-gold hover:text-gold'}`}>All</button>
              {kinds.map(k => (
                <button key={k} onClick={() => setFilter(filter === k ? null : k)} className={`px-3 py-1 text-xs uppercase tracking-[.1em] border transition-colors ${filter === k ? 'border-gold bg-gold/10 text-gold' : 'border-edge text-muted hover:border-gold hover:text-gold'}`}>{k}</button>
              ))}
            </div>

            <div ref={deck} onScroll={syncDeck} tabIndex={0} role="region" aria-label="Project cards" onKeyDown={e => { if (e.target === e.currentTarget && ['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1) } }} className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-0.5 pt-1 pb-4 [scrollbar-color:#7e6542_#211a13] [scrollbar-width:thin]">
              {displayedProjects.slice().sort((a, b) => (rarityOrder[a.rarity]??9) - (rarityOrder[b.rarity]??9)).map((project, i) => (
                <button type="button" key={project.title} onClick={() => setSelected(project)}
                  className="group min-w-0 flex-[0_0_83%] cursor-pointer snap-start border border-[color:var(--card-color)]/50 bg-[#1b1611] p-2 text-left transition duration-300 hover:-translate-y-1 hover:border-[color:var(--card-color)] sm:flex-[0_0_calc((100%-1rem)/2.25)] lg:flex-[0_0_calc((100%-3rem)/4)]"
                  style={{ '--card-color': project.color } as CSSProperties}>
                  {project.featured && <div className="mb-1 px-1 text-xs uppercase tracking-[.12em]" style={{ color: project.color }}>★ FEATURED</div>}
                  <div className="flex items-center justify-between gap-1 px-1 pb-2 text-sm tracking-wide text-[color:var(--card-color)]">
                    <span>№ 00{i + 1}</span><RarityBadge rarity={project.rarity} />
                  </div>
                  <div className="aspect-[1.82] overflow-hidden border border-[color:var(--card-color)]/35">
                    <div className="h-full transition-transform duration-500 group-hover:scale-[1.08]"><PixelArt project={project} /></div>
                  </div>
                  <div className="flex min-h-[72px] items-center justify-between gap-2 px-1 pt-2 text-paper">
                    <div>
                      <h3 className="font-pixel text-2xl leading-none">{project.title}</h3>
                      <p className="mt-1.5 text-sm tracking-wide text-muted">{project.kind}</p>
                    </div>
                    <span className="text-[color:var(--card-color)]"><Icon name="external" size={16} /></span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* ── PLAYER ── */}
          <section id="player" tabIndex={-1} data-reveal className="group scroll-mt-32 border-t border-edge py-10 outline-none md:scroll-mt-[73px] md:py-14">
            <div className="grid gap-6 group-data-[in-view]:animate-arrive md:grid-cols-[1fr_1.2fr] md:gap-12">
              <div>
                <p className={kicker}>03 / Character sheet</p>
                <h2 className={`${heading} mt-3`}>Player Profile<span className="text-gold">.</span></h2>
                <p className="mt-5 max-w-[45ch] leading-relaxed text-muted">I'm Prakhar Tyagi, a 2nd-year CSE student at IILM University, Gurugram. I like figuring out how things work — then building, breaking, and iterating on them.</p>
                <p className="mt-3 max-w-[45ch] leading-relaxed text-muted">I've shipped ML classifiers, full-stack web apps, a security dashboard, and even poked at enterprise VAPT environments as a cybersecurity intern.</p>
              </div>
              <div className="border border-edge bg-panel p-5 sm:p-6">
                <div className="flex items-center gap-4 border-b border-edge pb-4">
                  <span className="grid size-12 shrink-0 place-items-center border border-gold/55 text-gold"><Icon name="dice" size={28} /></span>
                  <div><h3 className="font-pixel text-2xl text-paper">Prakhar Tyagi</h3><p className="text-sm text-muted">PLAYER 01 / CSE STUDENT</p></div>
                </div>
                <dl className="grid gap-3 pt-4 text-sm">
                  {[
                    ['University', 'IILM University, Gurugram'],
                    ['Degree', 'B.Tech CSE (2nd year)'],
                    ['School', 'CRPF Public School, Rohini, New Delhi'],
                    ['Experience', 'Cybersecurity Intern @ Gramax (GMR Group)'],
                    ['Interests', 'ML / AI, Web, Security, Systems'],
                  ].map(([label, value]) => (
                    <div className="flex flex-wrap justify-between gap-x-4 gap-y-1" key={label}>
                      <dt className="text-gold">{label}</dt><dd className="text-right text-paper">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 border-t border-edge pt-4">
                  <p className="mb-3 text-xs uppercase tracking-[.15em] text-gold">Skill Tree</p>
                  <div className="space-y-3">
                    {skills.map(skill => (
                      <div key={skill.label}>
                        <p className="mb-1.5 text-xs tracking-wide text-muted">{skill.label}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {skill.items.map(item => <span key={item} className="border border-edge bg-ink px-2 py-0.5 text-xs text-paper">{item}</span>)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── CYBER PROFILES ── */}
                <div className="mt-5 border-t border-edge pt-4">
                  <p className="mb-3 text-xs uppercase tracking-[.15em] text-gold">Cyber Range Profiles</p>
                  <div className="grid gap-3 sm:grid-cols-2">

                    {/* TryHackMe */}
                    <a
                      href="https://tryhackme.com/p/prakhar7788"
                      target="_blank"
                      rel="noreferrer"
                      className="group/thm relative overflow-hidden border border-[#1db954]/30 bg-[#0d1f0d] p-4 transition-all hover:border-[#1db954]/70 hover:shadow-[0_0_16px_#1db95422]"
                    >
                      <span aria-hidden="true" className="absolute -top-px -left-px size-2 border-t border-l border-[#1db954] opacity-0 transition-opacity group-hover/thm:opacity-100" />
                      <span aria-hidden="true" className="absolute -right-px -bottom-px size-2 border-r border-b border-[#1db954] opacity-0 transition-opacity group-hover/thm:opacity-100" />
                      {/* THM logo mark */}
                      <div className="mb-3 flex items-center gap-2.5">
                        <div className="grid size-8 shrink-0 place-items-center rounded-sm bg-[#1db954]/10 border border-[#1db954]/30">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="#1db954"/>
                            <circle cx="12" cy="12" r="10" stroke="#1db954" strokeWidth="1.2" fill="none" opacity=".4"/>
                            <path d="M8 9l8 3-8 3V9z" fill="#1db954" opacity=".9"/>
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-[#1db954]">TryHackMe</p>
                          <p className="text-xs text-muted">prakhar7788</p>
                        </div>
                        <Icon name="external" size={13} />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted">Platform</span>
                          <span className="text-paper">CTF / Learning</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted">Focus</span>
                          <span className="text-paper">Web, OSINT, Enum</span>
                        </div>
                        <div className="mt-2 h-[3px] w-full bg-[#0a150a]">
                          <div className="h-full w-[62%] bg-[#1db954] shadow-[0_0_6px_#1db95460]" />
                        </div>
                        <p className="text-right text-xs text-[#1db954]">Active</p>
                      </div>
                    </a>

                    {/* HackTheBox */}
                    <a
                      href="https://app.hackthebox.com/profile/prakhar7788"
                      target="_blank"
                      rel="noreferrer"
                      className="group/htb relative overflow-hidden border border-[#9fef00]/30 bg-[#111b0d] p-4 transition-all hover:border-[#9fef00]/70 hover:shadow-[0_0_16px_#9fef0022]"
                    >
                      <span aria-hidden="true" className="absolute -top-px -left-px size-2 border-t border-l border-[#9fef00] opacity-0 transition-opacity group-hover/htb:opacity-100" />
                      <span aria-hidden="true" className="absolute -right-px -bottom-px size-2 border-r border-b border-[#9fef00] opacity-0 transition-opacity group-hover/htb:opacity-100" />
                      {/* HTB logo mark */}
                      <div className="mb-3 flex items-center gap-2.5">
                        <div className="grid size-8 shrink-0 place-items-center rounded-sm bg-[#9fef00]/10 border border-[#9fef00]/30">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                            <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="#9fef00" strokeWidth="1.4" fill="#9fef00" fillOpacity=".08"/>
                            <polygon points="12,6 17,9 17,15 12,18 7,15 7,9" stroke="#9fef00" strokeWidth="1" fill="#9fef00" fillOpacity=".15"/>
                            <circle cx="12" cy="12" r="2.5" fill="#9fef00" opacity=".9"/>
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-[#9fef00]">HackTheBox</p>
                          <p className="text-xs text-muted">prakhar7788</p>
                        </div>
                        <Icon name="external" size={13} />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted">Platform</span>
                          <span className="text-paper">Machines / CTF</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted">Focus</span>
                          <span className="text-paper">Pentesting, Priv-Esc</span>
                        </div>
                        <div className="mt-2 h-[3px] w-full bg-[#0a150a]">
                          <div className="h-full w-[45%] bg-[#9fef00] shadow-[0_0_6px_#9fef0050]" />
                        </div>
                        <p className="text-right text-xs text-[#9fef00]">Active</p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── CONTACT ── */}
          <section id="contact" tabIndex={-1} data-reveal className="group scroll-mt-32 border-t border-edge py-10 outline-none md:scroll-mt-[73px] md:py-14">
            <div className="group-data-[in-view]:animate-arrive">
              <p className={kicker}>04 / Communications</p>
              <h2 className={`${heading} mt-3`}>Contact<span className="text-gold">.</span></h2>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">Open to interesting projects, internships, and collaborations.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: 'mail', label: 'Email', value: 'prakhar7788@gmail.com', href: 'mailto:prakhar7788@gmail.com' },
                  { icon: 'phone', label: 'Mobile', value: '+91-9310144453', href: 'tel:+919310144453' },
                  { icon: 'github', label: 'GitHub', value: 'github.com/prakhar7788', href: 'https://github.com/prakhar7788' },
                ].map(({ icon, label, value, href }) => (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                    className="group/card relative border border-edge bg-panel p-4 transition-colors hover:border-gold sm:p-5">
                    <span aria-hidden="true" className="absolute -top-px -left-px size-2 border-t border-l border-gold opacity-0 transition-opacity group-hover/card:opacity-100" />
                    <span aria-hidden="true" className="absolute -right-px -bottom-px size-2 border-r border-b border-gold opacity-0 transition-opacity group-hover/card:opacity-100" />
                    <span className="mb-3 flex size-9 items-center justify-center border border-edge text-gold group-hover/card:border-gold"><Icon name={icon} size={18} /></span>
                    <p className="text-xs uppercase tracking-[.13em] text-muted">{label}</p>
                    <p className="mt-1 text-sm text-paper">{value}</p>
                  </a>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="https://github.com/prakhar7788" target="_blank" rel="noreferrer" className={btn}><Icon name="github" size={17} />GitHub</a>
                <a href="https://web-sentinel-security-dashboard-jlx.vercel.app/" target="_blank" rel="noreferrer" className={btn}><Icon name="shield" size={17} />Web Sentinel</a>
                <a href="#terminal" onClick={e => { e.preventDefault(); go('terminal') }} className={btn}><Icon name="terminal" size={17} />Back to terminal</a>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-edge text-sm text-muted">
          <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 px-4 py-5 sm:px-8 lg:px-[5.2%]">
            <span>© {new Date().getFullYear()} PRAKHAR TYAGI</span>
            <span className="text-gold">TYAGI.OS <span aria-hidden="true">✦</span> v2.008</span>
          </div>
        </footer>

        {/* ── PROJECT DIALOG ── */}
        <dialog ref={dialog} aria-labelledby="project-title" onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
          className="m-auto max-h-[90dvh] w-[min(90vw,520px)] overflow-auto border border-gold bg-panel p-0 text-paper shadow-[0_0_50px_#000b] backdrop:bg-black/75">
          {selected && (
            <div className="p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3"><span className={kicker}>{selected.kind}</span><RarityBadge rarity={selected.rarity} /></div>
                <button type="button" className={`${btn} w-11 px-0`} aria-label="Close" onClick={() => dialog.current?.close()} autoFocus><Icon name="close" size={18} /></button>
              </div>
              <div className="aspect-[1.82] border border-edge"><PixelArt project={selected} /></div>
              <h2 id="project-title" className="mt-4 font-pixel text-4xl">{selected.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{selected.detail}</p>
              <div className="mt-4">
                <p className="mb-2 text-xs uppercase tracking-[.14em] text-gold">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {selected.tech.map(t => <span key={t} className="border border-edge bg-ink px-2 py-0.5 text-xs text-paper">{t}</span>)}
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 border-t border-edge pt-4">
                {selected.link && <a href={selected.link} target="_blank" rel="noreferrer" className={btn}><Icon name="external" size={16} />Live Demo</a>}
                {selected.repo
                  ? <a href={selected.repo} target="_blank" rel="noreferrer" className={btn}><Icon name="github" size={16} />GitHub Repo</a>
                  : <p className="flex items-center gap-2 text-sm text-muted"><Icon name="github" size={15} />Repo coming soon</p>}
              </div>
            </div>
          )}
        </dialog>
      </div>
    </>
  )
}

export default App
