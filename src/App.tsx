import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react'

const sections = [
  { id: 'terminal', label: 'Terminal' }, { id: 'projects', label: 'Projects' },
  { id: 'player', label: 'Player' }, { id: 'contact', label: 'Contact' },
]

type Project = { title: string; kind: string; rarity: string; color: string; dark: string; art: string; detail: string; repo?: string }

const projects: Project[] = [
  { title: 'Dungeon Runner', kind: 'GAME DEV', rarity: 'RARE', color: '#b2cc79', dark: '#17251c', art: 'dragon', detail: 'A placeholder for a dungeon crawler built around procedural rooms, loot, and one more run.' },
  { title: 'The Archive', kind: 'WEB APP', rarity: 'EPIC', color: '#d1a6f4', dark: '#261939', art: 'castle', detail: 'A placeholder for a searchable archive of notes, links, and things worth keeping.' },
  { title: 'Ember Engine', kind: 'SYSTEMS', rarity: 'LEGENDARY', color: '#ffb270', dark: '#372015', art: 'crystal', detail: 'A placeholder for an experiment in building a small rendering engine from scratch.' },
  { title: 'Ghost Protocol', kind: 'CLI TOOL', rarity: 'RARE', color: '#91c9df', dark: '#132932', art: 'ghost', detail: 'A placeholder for a command-line toolkit for automating everyday development tasks.' },
  { title: 'Potion Stack', kind: 'EXPERIMENT', rarity: 'EPIC', color: '#e5a6bd', dark: '#351c2b', art: 'potion', detail: 'A placeholder for a playful sandbox for mixing data and visualizing the results.' },
]

const button = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-edge px-4 text-sm uppercase tracking-[.09em] text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink'
const kicker = 'text-sm uppercase tracking-[.17em] text-gold'
const title = 'font-pixel text-[clamp(2.5rem,5vw,3.8rem)] leading-[.92] tracking-[-.035em] text-paper'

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
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"><path d={paths[name] ?? paths.star} /></svg>
}

function PixelArt({ project }: { project: Project }) {
  const { art, color, dark } = project
  const id = useId()
  return (
    <svg viewBox="0 0 250 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full [image-rendering:pixelated]" shapeRendering="crispEdges">
      <defs>
        <pattern id={`${id}-dots`} width="6" height="6" patternUnits="userSpaceOnUse"><rect width="1" height="1" fill={color} opacity=".25" /></pattern>
        <radialGradient id={`${id}-light`}><stop stopColor={color} stopOpacity=".30" /><stop offset="1" stopColor={dark} stopOpacity="0" /></radialGradient>
      </defs>
      <path fill={dark} d="M0 0h250v140H0z" />
      <path fill={`url(#${id}-light)`} d="M0 0h250v140H0z" />
      <path fill={`url(#${id}-dots)`} d="M0 0h250v140H0z" />
      <path fill={color} fillOpacity=".15" d="M0 110h15V95h12V81h13v14h11v13h16v9h23v23H0zm250 0h-12V91h-13V76h-9v17h-9v16h-19v13h-28v18h90z" />
      {[[28,30],[47,63],[70,24],[188,36],[208,56],[226,25],[174,69],[83,89],[31,113],[218,111],[156,21]].map(([x,y], i) =>
        <path key={x} fill={color} opacity={i % 2 ? '.4' : '.75'} d={`M${x} ${y}h${i % 3 ? 2 : 3}v2h-2v-2z`} />
      )}
      <path d="M49 27H38v11m163-11h11v11M49 114H38v-11m163 11h11v-11" fill="none" stroke={color} opacity=".35" />
      {art === 'dragon' && <g>
        <path fill="#101910" d="M67 44h21V31h12v9h11v11h12v12h10V48h12V36h13V24h11v16h15v12h10v12h-16v12h-22v13h-16v15h9v13h-36v-9H94v-9H82V88H69V76H57V56h10z" />
        <path fill="#607c44" d="M63 60h10V49h20v-8h8v11h10v11h13v16h12V62h8V49h12V40h9V29h4v16h15v10h6v8h-18v10h-19v13h-17v19h10v7h-26v-9H99v-8H87V83H75V73H63z" />
        <path fill="#a2be67" d="M73 50h20v-8h8v13h10v10h9v14h-10v-9H96v-9H83v12H73zM144 53h10V41h11V30h4v16h14v8h-15v7h-13v12h-11zM96 89h10v8h15v7h14v6h-14v-8h-15v-6H96z" />
        <path fill="#e5e6a0" d="M169 51h5v4h-5zM181 62h6v4h-6zM153 40h6v5h-6z" />
      </g>}
      {art === 'castle' && <g>
        <path fill="#4e345f" d="M78 103h11V59h12V46h9V32h8V21h12v11h8v16h10v16h13v-8h11v12h10v35h11v15H78z" />
        <path fill="#9873ba" d="M94 62h6V48h10V35h9V24h7v11h8v15h8v16h9v40h-22V88h-13v18H94zM155 73h7V62h8v10h8v33h-23z" />
        <path fill="#d8b5ff" d="M118 38h8v13h-8zM104 66h7v11h-7zM131 63h6v12h-6zM165 83h7v10h-7zM123 18h3v-9h17v5h-17v4z" />
        <path fill="#d0a0e7" opacity=".45" d="M52 111h146v3H52zM69 121h114v2H69z" />
      </g>}
      {art === 'crystal' && <g>
        <path fill="#6e3122" d="M111 35h8V23h12v9h9v14h9v36h-7v13h-9v13h-16V95H98V81H85V53h10v8h10V46h6zm43 26h11V49h9v27h-8v15h-17V77h5z" />
        <path fill="#d96739" d="M120 29h10v10h9v11h7v29h-9v16h-10v7h-8V87h-9V51h10zM92 61h7v9h8v17H97v-8h-5zM157 65h9V55h6v19h-8v13h-11V76h4z" />
        <path fill="#ffb36d" d="M121 35h8v13h7v25h-8v14h-7zM97 66h4v11h-4zM164 65h5v7h-5z" />
        <path fill="#ffe2a2" d="M122 39h4v22h-4zM81 104h88v3H81zM100 113h51v2h-51z" />
      </g>}
      {art === 'ghost' && <g>
        <path fill="#3b7084" d="M104 33h41v8h13v12h9v53h-12v-8h-12v10h-13V97h-12v10h-13V98H92V56h7V43h5z" />
        <path fill="#8bbfca" d="M109 39h31v7h13v13h8v38h-8v-7h-15v9h-6V87h-17v10h-7V87H98V59h7V47h4z" />
        <path fill="#193741" d="M108 59h13v15h-13zM137 59h13v15h-13zM126 76h6v7h-6z" />
        <path fill="#d0f5f2" d="M111 43h25v4h-25zm-8 7h7v9h-7z" />
      </g>}
      {art === 'potion' && <g>
        <path fill="#9d5273" d="M107 26h35v14h-7v18h10v10h10v34h-10v9h-42v-9H93V68h10V58h10V40h-6z" />
        <path fill="#eb97b2" d="M101 78h13v-6h18v6h16v20h-9v6h-31v-6h-7zM114 30h22v7h-22z" />
        <path fill="#ffe0d9" d="M107 82h7v9h-7zm11-20h6v6h-6zm16 26h6v6h-6z" />
      </g>}
    </svg>
  )
}

function App() {
  const [active, setActive] = useState('terminal')
  const [powered, setPowered] = useState(true)
  const [showBoot, setShowBoot] = useState(true)
  const [command, setCommand] = useState('')
  const [logs, setLogs] = useState<string[]>([])
  const [selected, setSelected] = useState<Project | null>(null)
  const [firstCard, setFirstCard] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  const input = useRef<HTMLInputElement>(null)
  const stage = useRef<HTMLElement>(null)
  const monitor = useRef<HTMLDivElement>(null)
  const output = useRef<HTMLDivElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const navLock = useRef(0)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.setAttribute('data-in-view', '')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    const syncNav = () => {
      if (performance.now() < navLock.current) return
      if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
        setActive('contact')
        return
      }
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
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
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
    if (output.current) output.current.scrollTop = output.current.scrollHeight
  }, [logs])

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal()
  }, [selected])

  useEffect(() => {
    const carousel = deck.current
    if (!carousel) return
    const observer = new ResizeObserver(() => syncDeck())
    observer.observe(carousel)
    return () => observer.disconnect()
  }, [])

  function go(id: string) {
    const target = document.getElementById(id)
    if (!target) return
    navLock.current = performance.now() + 1000
    window.history.replaceState(null, '', `#${id}`)
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'start' })
    setActive(id === 'portfolio' ? 'terminal' : id)
  }

  function launch() {
    setPowered(true)
    go('portfolio')
  }

  function execute(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    run(command)
  }

  function run(raw: string) {
    const entry = raw.trim()
    if (!entry) return
    const value = entry.toLowerCase()
    setCommand('')
    if (value === 'clear' || value === 'cls') {
      setShowBoot(false)
      setLogs([])
      return
    }
    const responses: Record<string, string> = {
      help: 'Commands: help, whoami, ls, projects, about, contact, clear, start, roll',
      whoami: 'Prakhar Tyagi / Computer Science student / Player 01',
      ls: 'projects/   about/   contact/',
      roll: `You rolled a ${Math.floor(Math.random() * 20) + 1} on a d20.`,
      start: 'Opening the portfolio…',
      projects: 'Opening the project deck…',
      about: 'Opening the player profile…',
      contact: 'Opening the contact channel…',
    }
    setLogs(old => [...old, `> ${entry}`, Object.hasOwn(responses, value) ? responses[value] : `Unknown command: ${entry}. Try help.`].slice(-40))
    if (value === 'start') launch()
    else if (value === 'about') go('player')
    else if (value === 'projects' || value === 'contact') go(value)
  }

  function syncDeck() {
    const carousel = deck.current
    const item = carousel?.children[1] as HTMLElement | undefined
    if (!carousel || !item) return
    const step = item.offsetLeft - (carousel.children[0] as HTMLElement).offsetLeft
    setFirstCard(Math.min(projects.length - 1, Math.round(carousel.scrollLeft / Math.max(step, 1))))
    setEdges({ start: carousel.scrollLeft < 2, end: carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2 })
  }

  function move(direction: number) {
    const carousel = deck.current
    if (!carousel) return
    const step = (carousel.children[1] as HTMLElement).offsetLeft - (carousel.children[0] as HTMLElement).offsetLeft
    carousel.scrollBy({ left: direction * step })
  }

  return (
    <div className="min-h-screen overflow-clip">
      <a href="#terminal" className="sr-only focus:not-sr-only">Skip to terminal</a>
      <header className="sticky top-0 z-20 border-b border-edge bg-ink/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-5 px-4 sm:px-8 lg:px-[5.2%]">
          <a href="#terminal" className="flex min-h-[66px] items-center gap-3 text-paper no-underline md:min-h-[72px]">
            <span className="grid size-9 place-items-center border border-gold/60 bg-[#2c2216] text-gold"><Icon name="dice" size={22} /></span>
            <span className="font-pixel text-[1.7rem] leading-none">TYAGI<span className="text-gold">.OS</span></span>
          </a>
          <nav aria-label="Main navigation" className="order-last flex w-full items-stretch justify-between gap-1 border-t border-edge md:order-0 md:w-auto md:gap-5 md:border-0 lg:gap-8">
            {sections.map(({ id, label }, i) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={event => { event.preventDefault(); go(id) }} className={`flex min-h-11 items-center gap-1.5 border-b-2 px-1 text-sm transition-colors md:min-h-[72px] md:px-2 ${id === active ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-paper'}`}><span className="hidden sm:inline">0{i + 1}.</span>{label}</a>)}
          </nav>
          <div className="flex items-center gap-2 text-sm tracking-wide text-muted"><span className="size-2 bg-signal shadow-[0_0_9px_#b8cd7b70]" /> <span>SYS ONLINE</span></div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 [--mast:112px] sm:px-8 md:[--mast:73px] lg:px-[5.2%]">
        <section ref={stage} id="terminal" aria-label="Boot terminal" tabIndex={-1} className="scroll-mt-[var(--mast)] outline-none motion-safe:pb-[38svh]">
          <div className="top-[var(--mast)] flex min-h-[calc(100svh-var(--mast))] flex-col justify-between gap-3 pt-4 pb-2 motion-safe:sticky sm:pt-5">
            <div className="flex items-center gap-3 text-sm tracking-[.13em] text-muted"><span className="text-gold">01 / BOOT SEQUENCE</span><span className="h-px flex-1 bg-edge" /><span className="hidden sm:inline">EST. 2008 <span className="pl-2 text-gold">✦</span></span></div>
            <div ref={monitor} className="relative mx-auto w-full max-w-[1120px] origin-center motion-safe:transform-[translateY(var(--crt-lift,0px))_scale(var(--crt-scale,1))] motion-safe:will-change-transform">
              <div className="relative rounded-[22px] border border-[#a18b64] bg-[linear-gradient(155deg,#82765a_0%,#675b42_31%,#504632_69%,#3a3123_100%)] p-3 pb-1 shadow-[inset_0_2px_1px_#f9df9d5c,inset_0_-4px_4px_#201912,0_17px_28px_#0009] sm:p-[17px] sm:pb-1">
                <div className="rounded-[16px] border border-[#30271a] bg-[#3d3425] p-[8px] shadow-[inset_0_3px_9px_#161009,0_1px_0_#b39b69] sm:p-[12px]">
                  <div className="relative flex h-[clamp(224px,calc(100svh-var(--mast)-211px),760px)] min-w-0 flex-col overflow-hidden rounded-[11px] border border-black bg-[#12180f] font-mono text-sm text-signal shadow-[inset_0_0_25px_#000] sm:h-[clamp(224px,calc(100svh-var(--mast)-226px),760px)] sm:text-base">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_34%,#0507039e_100%),repeating-linear-gradient(transparent_0px,transparent_2px,#0004_3px,#0004_4px)]" />
                    {powered ? <>
                      <div className="relative z-[11] mx-4 mt-3 flex items-center justify-between gap-2 border-b border-[#536344] pb-2 text-sm text-[#c8d99c] sm:mx-8 sm:mt-5"><span>TYAGI BIOS v2.008</span><span className="hidden sm:inline">DISPLAY: 01</span><span className="sm:hidden" aria-hidden="true">01</span></div>
                      <div aria-hidden="true" className="pointer-events-none absolute right-[9%] bottom-[16%] hidden text-[#354729] lg:block"><Icon name="dice" size={192} /></div>
                      <div ref={output} className="relative z-[11] mx-4 min-h-0 flex-1 overflow-y-auto pt-3 [scrollbar-width:thin] sm:mx-8 sm:pt-6" role="log" aria-label="Terminal output">
                        {showBoot && <><div className="mb-5 [@media(max-height:650px)]:hidden sm:mb-7">
                          <p className="font-pixel text-[clamp(2.8rem,8vw,6.25rem)] leading-none tracking-tight text-signal [text-shadow:0_0_24px_#bad68855]">TYAGI.OS</p>
                          <p className="mt-1 text-sm tracking-wide text-[#d1dfa9]">PRAKHAR TYAGI / PERSONAL TERMINAL</p>
                        </div><div className="space-y-1">
                          <p className="animate-boot">[ <span className="text-paper">OK</span> ] Initializing system<span className="text-muted">...</span></p>
                          <p className="animate-boot [animation-delay:150ms]">[ <span className="text-paper">OK</span> ] Loading player profile<span className="text-muted">...</span></p>
                          <p className="animate-boot [animation-delay:300ms]">[ <span className="text-paper">OK</span> ] Mounting project deck<span className="text-muted">...</span></p>
                        </div>
                        <p className="mt-4 text-[#e0ebc6]">Welcome, adventurer.</p>
                        <p className="mb-1 text-[#b5c58e]">Type <button type="button" onClick={() => { run('help'); input.current?.focus() }} className="min-h-11 cursor-pointer px-1 font-bold text-[#e0ebc6] underline underline-offset-2">help</button> for available commands.</p></>}
                        {logs.map((line, i) => <p className="break-words" key={i}>{line}</p>)}
                      </div>
                      <form onSubmit={execute} className="relative z-[11] mx-4 mb-3 flex min-h-11 items-center gap-2 border-t border-[#536344] sm:mx-8">
                        <label htmlFor="command" className="shrink-0 font-bold">guest@tyagi:~$</label>
                        <input ref={input} id="command" aria-label="Terminal command" value={command} onChange={e => setCommand(e.target.value)} placeholder="▌" className="min-h-11 w-full min-w-0 bg-transparent px-1 text-[#e1efb8] placeholder:text-signal" autoComplete="off" autoCapitalize="none" spellCheck={false} />
                        <button type="submit" aria-label="Run command" className="grid min-h-11 min-w-11 cursor-pointer place-items-center text-signal hover:bg-signal/15"><Icon name="right" size={16} /></button>
                      </form>
                    </> : <p className="m-auto text-muted">NO SIGNAL</p>}
                  </div>
                </div>
                <div className="flex h-[49px] items-center justify-between gap-2 px-2 sm:px-3">
                  <span className="font-pixel text-base tracking-wide text-[#fff0ca]">TYAGI<span className="text-[#e3be7e]">TRON</span> <span className="text-sm text-[#efdcba]">/ 08</span></span>
                  <div aria-hidden="true" className="hidden h-[13px] w-[84px] rounded-xs bg-[repeating-linear-gradient(90deg,#231d15_0px,#231d15_3px,#8f7b55_4px,#5b4c36_7px)] sm:block" />
                  <button type="button" aria-label="CRT power" aria-pressed={powered} onClick={() => { setPowered(!powered); if (!powered) { setShowBoot(true); setLogs([]); setCommand('') } }} className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 text-[#ffebbd] hover:text-white"><span aria-hidden="true" className={`size-2 rounded-full ${powered ? 'bg-signal shadow-[0_0_8px_#c4f490]' : 'bg-[#45382b]'}`} /><Icon name="power" size={17} /></button>
                </div>
              </div>
              <div aria-hidden="true" className="mx-auto h-[11px] w-[62%] rounded-b-2xl border-x border-b border-[#716048] bg-[linear-gradient(#241e16,#574830)] shadow-[0_6px_12px_#000a]" />
            </div>

            <a href="#portfolio" onClick={event => { event.preventDefault(); launch() }} className="mx-auto flex min-h-11 items-center justify-center gap-3 px-3 text-center text-sm uppercase tracking-[.12em] text-gold hover:text-paper"><Icon name="down" size={17} /> Scroll to enter portfolio</a>
          </div>
        </section>

        <section id="portfolio" tabIndex={-1} data-reveal className="group relative z-[12] scroll-mt-[var(--mast)] border-t border-edge bg-ink py-8 outline-none motion-safe:-mt-[19svh] sm:py-12">
          <div className="grid items-end gap-7 group-data-[in-view]:animate-arrive md:grid-cols-[1.4fr_1fr] md:gap-12">
            <div>
              <p className={kicker}>✦ / Player 01</p>
              <h1 className={`${title} mt-3 text-[clamp(3rem,7vw,6.5rem)]`}>PRAKHAR TYAGI<span className="text-gold">.</span></h1>
              <p className="mt-4 text-sm uppercase tracking-[.09em] text-gold">Computer Science Student</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">Building things. Breaking things. Leveling up.</p>
            </div>
            <aside aria-label="Quest log" className="relative border border-edge bg-panel p-4 sm:p-5">
              <span aria-hidden="true" className="absolute -top-px -left-px size-3 border-t border-l border-gold" /><span aria-hidden="true" className="absolute -right-px -bottom-px size-3 border-r border-b border-gold" />
              <h2 className="flex items-center gap-2 font-pixel text-[1.6rem] leading-none text-gold"><Icon name="sword" size={19} /> Quest Log</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">Explore the builds and side quests in the project deck.</p>
              <a href="#projects" onClick={event => { event.preventDefault(); go('projects') }} className="inline-flex min-h-11 items-center gap-2 text-sm text-gold hover:text-paper">Open inventory <Icon name="right" size={16} /></a>
            </aside>
          </div>
        </section>

        <section id="projects" tabIndex={-1} className="relative z-[12] scroll-mt-32 border-t border-edge bg-ink pt-6 pb-10 outline-none md:scroll-mt-[73px]">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className={kicker}>02 / Inventory</div>
              <h2 className={`${title} mt-2`}>Project Deck<span className="text-gold">.</span></h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">A collection of builds, experiments, and side quests.</p>
            </div>
            <div className="flex items-center gap-2" aria-label="Project deck controls">
              <span className="mr-2 text-sm tabular-nums tracking-widest text-muted"><span className="text-gold">0{firstCard + 1}</span> / 0{projects.length}</span>
              <button className={`${button} w-11 px-0 disabled:cursor-default disabled:border-edge disabled:bg-transparent disabled:text-muted`} disabled={edges.start} aria-label="Scroll projects left" onClick={() => move(-1)}><Icon name="left" size={17} /></button>
              <button className={`${button} w-11 px-0 disabled:cursor-default disabled:border-edge disabled:bg-transparent disabled:text-muted`} disabled={edges.end} aria-label="Scroll projects right" onClick={() => move(1)}><Icon name="right" size={17} /></button>
            </div>
          </div>
          <div ref={deck} onScroll={syncDeck} tabIndex={0} aria-label="Scrollable project cards" role="region" onKeyDown={e => { if (e.target === e.currentTarget && ['ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1) } }} className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-0.5 pt-1 pb-4 [scrollbar-color:#7e6542_#211a13] [scrollbar-width:thin]">
            {projects.map((project, i) => <button type="button" key={project.title} onClick={() => setSelected(project)} className="group min-w-0 flex-[0_0_83%] cursor-pointer snap-start border border-[color:var(--card-color)]/50 bg-[#1b1611] p-2 text-left transition duration-300 hover:-translate-y-1 hover:border-[color:var(--card-color)] sm:flex-[0_0_calc((100%-1rem)/2.25)] lg:flex-[0_0_calc((100%-3rem)/4)]" style={{ '--card-color': project.color } as CSSProperties}>
              <div className="flex items-center justify-between gap-1 px-1 pb-2 text-sm tracking-wide text-[color:var(--card-color)]"><span>№ 00{i + 1}</span><span className="flex items-center gap-1.5 text-xs"><span aria-hidden="true">◆</span> {project.rarity}</span></div>
              <div className="aspect-[1.82] overflow-hidden border border-[color:var(--card-color)]/35"><div className="h-full transition-transform duration-500 group-hover:scale-[1.08]"><PixelArt project={project} /></div></div>
              <div className="flex min-h-[72px] items-center justify-between gap-2 px-1 pt-2 text-paper"><div><h3 className="font-pixel text-2xl leading-none">{project.title}</h3><p className="mt-1.5 text-sm tracking-wide text-muted">{project.kind}</p></div><span className="text-[color:var(--card-color)]"><Icon name="external" size={16} /></span></div>
            </button>)}
          </div>
        </section>

        <section id="player" tabIndex={-1} data-reveal className="group scroll-mt-32 border-t border-edge py-10 outline-none md:scroll-mt-[73px] md:py-14">
          <div className="grid gap-6 group-data-[in-view]:animate-arrive md:grid-cols-[1fr_1.2fr] md:gap-12">
            <div><p className={kicker}>03 / Character sheet</p><h2 className={`${title} mt-3`}>Player Profile<span className="text-gold">.</span></h2><p className="mt-5 max-w-[45ch] leading-relaxed text-muted">I’m Prakhar Tyagi, a computer science student who likes figuring out how things work, then building something with what I learn.</p></div>
            <div className="border border-edge bg-panel p-5 sm:p-6">
              <div className="flex items-center gap-4 border-b border-edge pb-4"><span className="grid size-12 shrink-0 place-items-center border border-gold/55 text-gold"><Icon name="dice" size={28} /></span><div><h3 className="font-pixel text-2xl text-paper">Prakhar Tyagi</h3><p className="text-sm text-muted">PLAYER 01 / CS STUDENT</p></div></div>
              <dl className="grid gap-3 pt-4 text-sm">
                {[['Class', 'Computer Science Student'], ['Interests', 'Web, games, and systems'], ['Current quest', 'Build projects worth sharing']].map(([label, value]) => <div className="flex flex-wrap justify-between gap-x-4 gap-y-1" key={label}><dt className="text-gold">{label}</dt><dd className="text-paper">{value}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" tabIndex={-1} data-reveal className="group scroll-mt-32 border-t border-edge py-10 outline-none md:scroll-mt-[73px] md:py-14">
          <div className="flex flex-wrap items-end justify-between gap-5 group-data-[in-view]:animate-arrive">
            <div><p className={kicker}>04 / Communications</p><h2 className={`${title} mt-3`}>Contact<span className="text-gold">.</span></h2><p className="mt-4 text-muted">Contact details and GitHub links will be added here.</p></div>
            <a href="#terminal" onClick={event => { event.preventDefault(); go('terminal'); if (powered) input.current?.focus({ preventScroll: true }) }} className={button}><Icon name="terminal" size={19} /> Back to terminal</a>
          </div>
        </section>
      </main>
      <footer className="border-t border-edge text-sm text-muted"><div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 px-4 py-5 sm:px-8 lg:px-[5.2%]"><span>© {new Date().getFullYear()} PRAKHAR TYAGI</span><span className="text-gold">TYAGI.OS <span aria-hidden="true">✦</span> v2.008</span></div></footer>
      <dialog ref={dialog} aria-labelledby="project-title" onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }} className="m-auto max-h-[90dvh] w-[min(90vw,460px)] overflow-auto border border-gold bg-panel p-0 text-paper shadow-[0_0_50px_#000b] backdrop:bg-black/75">
        {selected && <div className="p-5"><div className="mb-3 flex items-center justify-between gap-3"><span className={kicker}>{selected.rarity} / {selected.kind}</span><button type="button" className={`${button} w-11 px-0`} aria-label="Close project details" onClick={() => dialog.current?.close()} autoFocus><Icon name="close" size={18} /></button></div><div className="aspect-[1.82] border border-edge"><PixelArt project={selected} /></div><h2 id="project-title" className="mt-4 font-pixel text-4xl">{selected.title}</h2><p className="mt-2 leading-relaxed text-muted">{selected.detail}</p>{selected.repo ? <a href={selected.repo} target="_blank" rel="noreferrer" className={`${button} mt-5`}>View GitHub repo <Icon name="external" size={17} /></a> : <p className="mt-5 border-t border-edge pt-4 text-sm text-gold">GITHUB REPO / COMING SOON</p>}</div>}
      </dialog>
    </div>
  )
}

export default App
