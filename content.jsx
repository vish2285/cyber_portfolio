/* global React */

const I = {
  github: (p) => (<svg viewBox="0 0 24 24" width={p.size||18} height={p.size||18} fill="currentColor" aria-hidden="true"><path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.8 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.7.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.5-1.5 7.8-5.8 7.8-10.9C23.5 5.6 18.4.5 12 .5z"/></svg>),
  linkedin: (p) => (<svg viewBox="0 0 24 24" width={p.size||18} height={p.size||18} fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5v-9h3v9zM6.5 8.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5zM19 19h-3v-4.5c0-1.1-.02-2.5-1.5-2.5S13 13.2 13 14.4V19h-3v-9h2.9v1.2h.04a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.7V19z"/></svg>),
  mail: (p) => (<svg viewBox="0 0 24 24" width={p.size||18} height={p.size||18} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>),
};

const EMAIL = 'vishwas2284@gmail.com';
const GITHUB = 'https://github.com/vish2285';
const LINKEDIN = 'https://linkedin.com/in/vishwas2285';

function Reveal({ children, delay = 0, className = '' }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Heading({ children, sub, center }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}>
      <div className="r-mask">
        <h2 className="r-inner serif font-[350] text-[var(--text)]" style={{ fontSize: 'clamp(38px, 5vw, 64px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>{children}</h2>
      </div>
      {sub && <Reveal delay={120}><p className="mt-4 text-[16px] md:text-[17px] text-[var(--muted)]">{sub}</p></Reveal>}
    </div>
  );
}

// ============================ PROJECT ART (drawn in code) ============================
function LabLinkArt({ accent }) {
  const rows = [['Adversarial ML Lab', 'Sample result', 94], ['Privacy Systems Lab', 'Sample result', 87], ['Applied Crypto Group', 'Sample result', 79]];
  return (
    <div className="absolute inset-0 p-6 md:p-7" style={{ background: 'linear-gradient(160deg, #11151B, #0B0D11)' }}>
      <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-[13px]" style={{ background: '#171B22', border: '1px solid rgba(236,233,224,0.10)' }}>
        <span aria-hidden="true" style={{ color: accent }}>⌕</span>
        <span className="text-[rgba(236,233,224,0.85)]">machine learning + security</span>
        <span className="ml-auto text-[11px] text-[rgba(236,233,224,0.6)]">BM25 + embeddings</span>
      </div>
      <ul className="mt-4 space-y-2.5">
        {rows.map(([n, f, s]) => (
          <li key={n} className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg" style={{ background: 'rgba(236,233,224,0.04)' }}>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[var(--text)]">{n}</div>
              <div className="text-[11.5px] text-[rgba(236,233,224,0.62)] truncate">{f}</div>
            </div>
            <div className="ml-auto flex items-center gap-2 w-[120px]">
              <span className="h-1.5 flex-1 rounded-full overflow-hidden" style={{ background: 'rgba(236,233,224,0.08)' }}>
                <span className="block h-full rounded-full" style={{ width: `${s}%`, background: accent }} />
              </span>
              <span className="text-[12px] font-semibold tabular-nums" style={{ color: accent }}>{s}%</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function XpenzaArt({ accent }) {
  const bars = [42, 58, 36, 64, 48, 72, 55];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: 'linear-gradient(180deg, #E9E6DC, #D9D5C8)' }}>
      <div className="serif italic text-[#0E1013]" style={{ fontSize: 'clamp(44px, 5vw, 64px)', letterSpacing: '-0.03em', lineHeight: 1 }}>xpenza</div>
      <div className="mt-5 flex items-end gap-2 h-[70px]" aria-hidden="true">
        {bars.map((b, i) => (
          <span key={i} className="w-4 rounded-t" style={{ height: `${b}px`, background: i === 5 ? '#0E1013' : 'rgba(14,16,19,0.22)' }} />
        ))}
      </div>
      <div className="mt-3 text-[11px] tracking-[0.18em] uppercase text-[rgba(14,16,19,0.7)]">Month over month</div>
    </div>
  );
}

function FinLitArt({ accent }) {
  return (
    <div className="absolute inset-0 flex flex-col items-start justify-end p-7" style={{ background: accent }}>
      <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-semibold" style={{ background: '#08080A', color: accent }}>
        <span aria-hidden="true">✓</span> JWT verified locally
      </div>
      <div className="serif text-[#08080A]" style={{ fontSize: 'clamp(52px, 6vw, 80px)', letterSpacing: '-0.035em', lineHeight: 0.9 }}>FinLit</div>
    </div>
  );
}

function SacramentoArt({ accent }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-6 md:gap-8 px-6" style={{ background: 'linear-gradient(160deg, #18181D, #0F0F12)' }}>
      {/* spreadsheet */}
      <div aria-hidden="true" className="w-[120px] rounded-md overflow-hidden" style={{ border: '1px solid rgba(236,233,224,0.16)' }}>
        {Array.from({ length: 6 }).map((_, r) => (
          <div key={r} className="grid grid-cols-3" style={{ background: r === 0 ? 'rgba(236,233,224,0.10)' : 'transparent' }}>
            {[0, 1, 2].map((c) => <span key={c} className="h-[18px]" style={{ borderRight: c < 2 ? '1px solid rgba(236,233,224,0.10)' : 'none', borderBottom: '1px solid rgba(236,233,224,0.10)' }} />)}
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="text-[11px] tracking-[0.16em] uppercase text-[rgba(236,233,224,0.65)]">pandas</span>
        <span aria-hidden="true" className="text-[22px]" style={{ color: accent }}>→</span>
      </div>
      {/* stacked PDFs */}
      <div className="relative w-[120px] h-[150px]" aria-hidden="true">
        {[2, 1, 0].map((k) => (
          <div key={k} className="absolute rounded-md p-3" style={{ inset: 0, transform: `translate(${k * 10}px, ${-k * 10}px)`, background: k === 0 ? '#ECE9E0' : `rgba(236,233,224,${0.55 - k * 0.18})` }}>
            {k === 0 && (<>
              <div className="h-2 w-12 rounded-sm" style={{ background: '#08080A' }} />
              {[90, 70, 84, 60, 76].map((w, i) => <div key={i} className="mt-2 h-1.5 rounded-sm" style={{ width: `${w}%`, background: 'rgba(8,8,10,0.25)' }} />)}
              <div className="absolute bottom-2.5 right-2.5 text-[10px] font-bold text-[#08080A]">PDF</div>
            </>)}
          </div>
        ))}
      </div>
      <div className="absolute bottom-5 left-0 right-0 text-center text-[12px] font-semibold" style={{ color: accent }}>1,000+ reports generated</div>
    </div>
  );
}

// ============================ WORK ============================
const PROJECTS = [
  { kicker: 'Home network scanner', title: 'NetExplain', wide: true,
    why: 'The first time I ran nmap I got a bunch of numbers like 49152/tcp and 5900/tcp and had no idea what they meant. I wanted a tool that tells me what is on my network and if I should worry about it.',
    desc: 'It scans my home Wi-Fi with nmap, finds every device and its open ports, then a small AI model running on my laptop explains each port in plain English and rates the risk. None of the scan data leaves my computer.',
    stack: 'Python · nmap · Ollama (llama3.2) · HTML', github: 'https://github.com/vish2285/NetExplain', img: 'img/netexplain.jpg', imgPos: 'left top', imgAlt: 'NetExplain report explaining open ports 53, 80 and 443 on a router, with device names blacked out', Art: SacramentoArt },
  { kicker: 'LabLink', title: 'Helping Students Find a Research Lab',
    why: "On my first day at UC Davis, someone asked a room full of us if we knew how to get into research or reach out to professors. Nobody raised their hand. I told my co-founder we should build something for that, and we built LabLink together.",
    desc: 'It ranks UC Davis faculty by how well their research fits you, using your interests, your skills, and how recent their papers are.',
    stack: 'TypeScript · React · FastAPI · Postgres', github: 'https://github.com/vish2285/LabLink', img: 'img/lablink.jpg', imgAlt: 'LabLink Top Matches page showing ranked UC Davis professors with match scores', Art: LabLinkArt },
  { kicker: 'City of Sacramento', title: 'Turning Spreadsheets into Reports, Automatically',
    why: 'At my internship, we had Excel sheets that had to be turned into PDF reports by hand. It was slow and easy to mess up, so I used what I learned in CS to automate it.',
    desc: 'A Python pipeline that reads the spreadsheets, catches missing fields, and builds the PDFs. It has made over 1,000 reports.',
    stack: 'Python · pandas · openpyxl · ReportLab', Art: SacramentoArt },
  { kicker: 'Daytona HackSprint SF', title: 'Strux',
    why: 'This was my first hackathon. Four of us went to the Daytona HackSprint in San Francisco and had one day to build something. We switched ideas halfway through and still finished in the top 8 out of about 80 people.',
    desc: 'Strux checks how reliable a website is. You paste a URL and it runs real HTTP tests, like response time, load, and error handling, then streams the results live into a health report tied to Sentry.',
    stack: 'Node.js · Express · React · Tailwind · WebSockets · Sentry', github: 'https://devpost.com/software/strux', live: 'https://www.youtube.com/watch?v=ajaygOs2JIk', liveLabel: 'Demo video ↗', img: 'img/strux.jpg', imgPos: 'center top', imgAlt: 'Strux running a 90-second health check on a website, with live test cards for response time and load', Art: FinLitArt },
  { kicker: 'xpenza', title: 'Keeping Track of My Own Paychecks',
    why: 'Once I started working and getting paid, I wanted to see where my money was going. Every tracker I tried felt cluttered, so I made my own.',
    desc: 'It shows my spending by category and how it changes month to month.',
    stack: 'Next.js · Tailwind · Postgres · Vercel', github: 'https://github.com/vish2285/xpenza--', live: 'https://xpenza.vercel.app', Art: XpenzaArt },
];

function ProjectCard({ p, accent }) {
  const href = p.github || p.live;
  const Art = p.Art;
  return (
    <article className={`pcard group relative flex flex-col h-full rounded-[18px] overflow-hidden ${p.wide ? 'md:flex-row' : ''}`} style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}>
      <div className="p-7 md:p-8 flex-1">
        <div className="kicker" style={{ color: accent }}>{p.kicker}</div>
        <h3 className="serif font-[400] mt-3 text-[var(--text)]" style={{ fontSize: 'clamp(24px, 2.3vw, 30px)', lineHeight: 1.12, letterSpacing: '-0.012em' }}>
          {href ? <a href={href} target="_blank" rel="noopener noreferrer" className="pcard-link">{p.title}</a> : p.title}
        </h3>
        <p className="mt-4 text-[16px] leading-relaxed text-[var(--text)]">{p.why}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{p.desc}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-[13px] text-[var(--muted)]">{p.stack}</span>
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="relative z-10 text-[13px] font-semibold u-link" style={{ color: accent }}>{p.liveLabel || 'Live site ↗'}</a>}
        </div>
      </div>
      <div className={`pcard-media relative overflow-hidden ${p.wide ? 'h-[240px] md:h-auto md:w-[48%] md:shrink-0 md:border-l md:border-t-0' : 'h-[230px] md:h-[250px]'}`} style={{ borderTop: '1px solid var(--line)', borderColor: 'var(--line)' }}>
        <div className="pcard-zoom absolute inset-0">{p.img ? <img src={p.img} alt={p.imgAlt} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: p.imgPos || 'top' }} /> : <Art accent={accent} />}</div>
      </div>
    </article>
  );
}

function WorkSection({ accent }) {
  return (
    <section id="work-anchor" className="py-28 md:py-36 px-6 md:px-10 relative overflow-hidden">
      <style>{`
        .pcard { transition: transform .6s var(--ease), border-color .5s ease, box-shadow .6s var(--ease); }
        .pcard:hover { transform: translateY(-6px); border-color: ${window.hexA(accent, 0.35)} !important; box-shadow: 0 30px 60px -30px rgba(0,0,0,0.8); }
        .pcard-zoom { transition: transform 1s var(--ease); }
        .pcard:hover .pcard-zoom { transform: scale(1.045); }
        .pcard-link::after { content: ""; position: absolute; inset: 0; z-index: 1; }
        .pcard-link:focus-visible { outline: none; }
        .pcard:focus-within { border-color: ${accent} !important; }
      `}</style>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading>Projects</Heading>
          <Reveal className="mb-12 md:mb-16">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-[14px] text-[var(--text)] transition-colors hover:border-[var(--text)]" style={{ border: '1px solid var(--line-strong)' }}>
              <I.github size={15} /> All repos on GitHub
            </a>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-7">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.kicker} delay={(i % 2) * 110} className={`h-full ${p.wide ? 'md:col-span-2' : ''}`}>
              <ProjectCard p={p} accent={accent} />
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

// ============================ HOW I WORK ============================
function HowIWork({ accent }) {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal><div className="kicker mb-6" style={{ color: accent }}>How I work</div></Reveal>
        <Reveal delay={80}>
          <p className="serif font-[350] text-[var(--text)] max-w-[30ch] md:max-w-[34ch]" style={{ fontSize: 'clamp(28px, 3.6vw, 46px)', lineHeight: 1.22, letterSpacing: '-0.012em' }}>
            I learn best by building. When I see a problem, like a slow process at work or a question nobody in the room could answer, I try to make something that fixes it.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <a href="#about-anchor" className="inline-block mt-9 text-[16px] text-[var(--text)] u-link">A little more about me ↗</a>
        </Reveal>
      </div>
    </section>
  );
}

// ============================ ABOUT ============================
function AboutSection({ accent }) {
  const specs = [
    { k: 'Based in', v: 'Davis, CA' },
    { k: 'School', v: 'UC Davis, B.S. CS' },
    { k: 'Focus', v: 'Security & full-stack' },
    { k: 'Status', v: 'Open to internships' },
  ];
  return (
    <section id="about-anchor" className="py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_320px] gap-x-20 gap-y-12 items-start">
        <div className="max-w-2xl">
          <Heading>About me</Heading>
          <Reveal>
            <p className="serif text-[var(--text)] font-[350]" style={{ fontSize: 'clamp(22px, 2.3vw, 28px)', lineHeight: 1.38 }}>
              I'm a computer science student at UC Davis, with minors in economics and neuroscience.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-7 space-y-5 text-[var(--muted)] leading-relaxed text-[17px]">
              <p>Outside of class I worked as a full-stack developer for the CS Tutoring Club, and I build my own projects. Most of them started because I ran into a problem myself.</p>
              <p>Right now I'm studying for Security+ because I want to work in security.</p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={160} className="lg:pt-4">
          <dl className="rounded-[18px] p-7" style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}>
            {specs.map((it, i) => (
              <div key={it.k} className="flex items-baseline justify-between gap-4 py-3.5" style={{ borderTop: i ? '1px solid var(--line)' : 'none' }}>
                <dt className="text-[13px] text-[var(--muted)]">{it.k}</dt>
                <dd className="text-[15px] text-[var(--text)] text-right m-0">{it.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

// ============================ EXPERIENCE ============================
const TIMELINE = [
  { title: 'Full-Stack Developer', org: 'CS Tutoring Club, UC Davis', period: 'Sep 2025 – Dec 2026', type: 'Work',
    points: [
      'Enhanced a full-stack Next.js app serving 1,000+ active users, improving speed, usability, and access to tutoring resources.',
      'Optimized performance by 40% through frontend updates, infrastructure improvements, and cleaner application logic.',
      'Shipped features, fixed production bugs, and improved platform reliability for tutor coordination and club operations.',
    ] },
  { title: 'Software Engineering Intern', org: 'City of Sacramento', period: 'Dec 2024 – Oct 2025', type: 'Work',
    points: [
      'Built a Python automation pipeline (pandas, openpyxl, ReportLab) turning spreadsheet data into 1,000+ PDF reports.',
      'Added error handling and debugging logic to catch missing fields and formatting issues before report generation.',
      'Improved reliability and maintainability with reusable code, cutting manual review time for reporting tasks.',
    ] },
  { title: 'Development Engineering Intern', org: 'City of Sacramento', period: 'Dec 2024 – Oct 2025', type: 'Work',
    points: [
      'Supported city engineering staff with map records, abandonment files, and infrastructure docs used for project review.',
      'Reviewed and organized engineering record data across maps, spreadsheets, and project files to improve accuracy.',
      'Wrote documentation so teams could follow repeatable steps for records, PDF review, and long-term file maintenance.',
    ] },
  { title: 'AV / IT Support Specialist', org: 'BAPS', period: 'Dec 2024 – Mar 2025', type: 'Volunteer',
    points: [
      'Ran AV/IT infrastructure for weekly 100+ attendee events: projectors, audio, livestream, and networking.',
      'Troubleshot networking, hardware, and software issues live, maintaining 99%+ uptime over 12 weeks.',
      'Built troubleshooting runbooks with a 5-person team, standardizing setup and cutting setup time 30%.',
    ] },
  { title: 'Freelance Software Developer', org: 'Self-employed', period: 'Jan 2024 – Feb 2025', type: 'Work',
    points: [
      'Shipped 5+ production sites (React, Next.js) with HTTPS enforcement, input sanitization, and CSP headers.',
      'Hit 90+ Lighthouse scores on performance, accessibility, and SEO with mobile-first design and optimized assets.',
    ] },
];

function ExperienceSection({ accent }) {
  return (
    <section id="experience-anchor" className="py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Heading>Experience</Heading>
        <ol className="m-0 p-0 list-none" style={{ borderTop: '1px solid var(--line-strong)' }}>
          {TIMELINE.map((it, i) => (
            <Reveal key={i} delay={i * 50}>
              <li className="xrow grid md:grid-cols-[200px_1fr] gap-x-10 gap-y-3 items-start py-9" style={{ borderBottom: '1px solid var(--line)' }}>
                <div className="flex md:flex-col gap-3 md:gap-2.5 items-baseline md:items-start">
                  <span className="text-[14px] text-[var(--muted)]">{it.period}</span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full" style={{ color: it.type === 'Work' ? accent : 'var(--muted)', border: `1px solid ${it.type === 'Work' ? window.hexA(accent, 0.35) : 'var(--line-strong)'}` }}>{it.type}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="serif font-[400] text-[var(--text)]" style={{ fontSize: 'clamp(22px, 2.2vw, 28px)', lineHeight: 1.15 }}>{it.title}</h3>
                  <div className="mt-1 text-[14px] font-medium" style={{ color: accent }}>{it.org}</div>
                  <ul className="mt-4 space-y-2 p-0 list-none">
                    {it.points.map((pt, j) => (
                      <li key={j} className="flex gap-3 text-[var(--muted)] leading-relaxed text-[16px]">
                        <span aria-hidden="true" className="mt-[11px] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: window.hexA(accent, 0.7) }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ============================ SCHOOL + TOOLKIT ============================
const SKILL_GROUPS = [
  { cat: 'Languages', items: ['Python', 'C / C++', 'SQL', 'JavaScript', 'HTML / CSS', 'Bash'] },
  { cat: 'Security', items: ['OAuth 2.0', 'JWT', 'RBAC', 'Input validation', 'OWASP Top 10', 'HTTPS / TLS', 'CSP headers'] },
  { cat: 'Frameworks & tools', items: ['React', 'Next.js', 'Node.js', 'FastAPI', 'Git', 'Linux', 'pandas'] },
  { cat: 'IT & infra', items: ['Networking', 'Hardware troubleshooting', 'AV systems', 'Livestream config'] },
];

function SchoolAndSkills({ accent }) {
  return (
    <section id="skills-anchor" className="py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
        <div>
          <Heading>School</Heading>
          <Reveal>
            <div className="rounded-[18px] p-7 md:p-8" style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}>
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <h3 className="serif font-[400] text-[var(--text)]" style={{ fontSize: 'clamp(24px, 2.4vw, 30px)', lineHeight: 1.12 }}>University of California, Davis</h3>
                <span className="text-[14px] text-[var(--muted)]">2023 – 2027</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
                <span className="font-medium" style={{ color: accent }}>B.S. Computer Science</span>
                <span className="text-[var(--muted)]">GPA 3.94 / 4.00</span>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-[var(--muted)]">Data Structures & Algorithms · Object-Oriented Programming · Discrete Math · Software Engineering</p>
              <div className="mt-5 pt-5 flex flex-wrap items-center gap-2" style={{ borderTop: '1px solid var(--line)' }}>
                <span className="text-[13px] text-[var(--muted)] mr-1">Certs in progress</span>
                {['CompTIA Security+ SY0-701', 'TryHackMe SOC Level 1'].map((c) => (
                  <span key={c} className="text-[12.5px] px-3 py-1 rounded-full text-[var(--text)]" style={{ border: '1px solid var(--line-strong)' }}>{c}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <div>
          <Heading>Skills</Heading>
          <div style={{ borderTop: '1px solid var(--line-strong)' }}>
            {SKILL_GROUPS.map((g, i) => (
              <Reveal key={g.cat} delay={i * 50}>
                <div className="py-5" style={{ borderBottom: '1px solid var(--line)' }}>
                  <div className="kicker mb-2.5" style={{ color: accent }}>{g.cat}</div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                    {g.items.map((s) => <span key={s} className="serif text-[var(--text)] text-[19px]">{s}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================ CONTACT ============================
function ContactSection({ accent }) {
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });

  const socials = [
    { icon: I.mail, label: 'Email', handle: EMAIL, href: `mailto:${EMAIL}` },
    { icon: I.linkedin, label: 'LinkedIn', handle: 'in/vishwas2285', href: LINKEDIN },
    { icon: I.github, label: 'GitHub', handle: 'github.com/vish2285', href: GITHUB },
  ];

  // Opens the visitor's own mail app with the message filled in.
  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    const subject = encodeURIComponent(`Hello from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact-anchor" className="py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-[24px] p-8 md:p-14 relative overflow-hidden" style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}>
          <img src="img/folsom-lake.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover pointer-events-none" style={{ opacity: 0.16 }} />
          <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(120deg, rgba(16,16,19,0.96) 35%, rgba(16,16,19,0.6))' }} />
          <div className="relative grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <Heading>Get in touch</Heading>
              <Reveal>
                <p className="-mt-6 text-[var(--muted)] leading-relaxed max-w-md text-[17px]">Email is the best way to reach me.</p>
              </Reveal>
              <Reveal delay={80}>
                <ul className="mt-8 p-0 list-none" style={{ borderTop: '1px solid var(--line)' }}>
                  {socials.map(({ icon: Icon, label, handle, href }) => (
                    <li key={label} style={{ borderBottom: '1px solid var(--line)' }}>
                      <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className="srow group flex items-center gap-4 py-4">
                        <span style={{ color: accent }}><Icon size={19} /></span>
                        <span className="text-[13px] w-[72px] text-[var(--muted)]">{label}</span>
                        <span className="text-[15px] text-[var(--text)] truncate">{handle}</span>
                        <span aria-hidden="true" className="ml-auto text-[var(--muted)] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--text)]">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <form onSubmit={submit} className="space-y-5 rounded-[18px] p-6 md:p-8" style={{ background: 'rgba(8,8,10,0.6)', border: '1px solid var(--line)' }}>
                <Field label="Name" name="name" value={form.name} onChange={v => setForm({ ...form, name: v })} accent={accent} />
                <Field label="Email" name="email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} accent={accent} />
                <Field label="Message" name="message" textarea value={form.message} onChange={v => setForm({ ...form, message: v })} accent={accent} />
                <button type="submit" className="w-full py-3.5 rounded-full text-[15px] font-semibold text-[#08080A] transition-transform duration-300 hover:-translate-y-0.5" style={{ background: accent }}>
                  Send message ↗
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', textarea, value, onChange, accent }) {
  const id = `f-${name}`;
  const base = { background: 'var(--bg)', border: '1px solid var(--line-strong)', color: 'var(--text)', borderRadius: 12 };
  const common = {
    id, name, value, onChange: e => onChange(e.target.value), required: true,
    className: 'w-full px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-[rgba(236,233,224,0.45)]',
    style: base,
    onFocus: e => e.target.style.borderColor = accent,
    onBlur: e => e.target.style.borderColor = 'var(--line-strong)',
  };
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] text-[var(--muted)] mb-2">{label}</label>
      {textarea
        ? <textarea {...common} rows={5} placeholder={`Your ${label.toLowerCase()}`} style={{ ...base, resize: 'none' }} />
        : <input {...common} type={type} placeholder={type === 'email' ? 'you@email.com' : `Your ${label.toLowerCase()}`} />}
    </div>
  );
}

// ============================ FOOTER ============================
function Footer({ accent, name, last }) {
  const links = [
    ['Home', '#hero-anchor'], ['Projects', '#work-anchor'], ['About', '#about-anchor'], ['Experience', '#experience-anchor'],
    ['LinkedIn', LINKEDIN], ['GitHub', GITHUB],
  ];
  return (
    <footer className="relative overflow-hidden" style={{ background: '#050506' }}>
      <window.ImageBand src="img/sierra-foothills.jpg" alt="Painted Sierra foothills at dusk" height="clamp(200px, 26vw, 380px)" />
      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-14 pb-12 grid md:grid-cols-[1fr_auto] gap-10 items-end">
        <div>
          <p className="serif font-[350] text-[var(--text)] max-w-[18ch]" style={{ fontSize: 'clamp(30px, 3.6vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.015em' }}>
            {name || 'Vishwas'} {last || 'Patel'}
          </p>
          <div className="mt-5 text-[13px] text-[var(--muted)]">© {new Date().getFullYear()} {name || 'Vishwas'} {last || 'Patel'} · Davis, CA</div>
        </div>
        <div className="flex flex-col md:items-end gap-5">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map(([l, h]) => (
              <a key={l} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="nav-link text-[14px] text-[var(--text)]">{l}</a>
            ))}
          </nav>
          <a href={`mailto:${EMAIL}`} className="text-[15px] font-semibold u-link" style={{ color: accent }}>Get in touch ↗</a>
        </div>
      </div>
    </footer>
  );
}

function SiteContent({ tweaks }) {
  const accent = tweaks.accent;
  return (
    <>
    <main id="main-content" style={{ '--accent': accent }}>
      <WorkSection accent={accent} />
      <window.MatchSection accent={accent} email={EMAIL} />
      <HowIWork accent={accent} />
      <window.ImageBand src="img/folsom-lake.jpg" alt="Painted view of Folsom Lake at blue hour" />
      <AboutSection accent={accent} />
      <ExperienceSection accent={accent} />
      <SchoolAndSkills accent={accent} />
      <ContactSection accent={accent} />
    </main>
    <Footer accent={accent} name={tweaks.name} last={tweaks.last} />
    </>
  );
}

Object.assign(window, { SiteContent, Reveal });
