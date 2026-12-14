/* global React */

function hexA(hex, a) {
  const h = (hex || '#C2F24A').replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

const NAV = [
  { label: 'Projects', href: '#work-anchor' },
  { label: 'About', href: '#about-anchor' },
  { label: 'Experience', href: '#experience-anchor' },
  { label: 'Job match', href: '#match-anchor' },
  { label: 'Contact', href: '#contact-anchor' },
];

// ---- Header: name top-left, nav top-right ----
function SiteHeader({ name, last }) {
  return (
    <header className="site-header fixed top-0 left-0 right-0 z-50">
      <style>{`
        .site-header { background: rgba(8,8,10,0); border-bottom: 1px solid transparent; transition: background .5s ease, border-color .5s ease, backdrop-filter .5s ease; }
        body.scrolled .site-header { background: rgba(8,8,10,0.72); border-bottom-color: var(--line); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
      `}</style>
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-[76px] flex items-center justify-between gap-6">
        <a href="#hero-anchor" className="serif text-[var(--text)] text-[22px] md:text-[26px] tracking-[-0.01em] whitespace-nowrap" aria-label={`${name} ${last}, home`}>
          {name} {last}
        </a>
        <nav aria-label="Primary navigation" className="flex items-center gap-5 md:gap-9">
          {NAV.map((n, i) => (
            <a key={n.label} href={n.href} className={`nav-link text-[14px] md:text-[16px] text-[var(--text)] ${(i === 2 || i === 3) ? 'hidden md:inline' : ''}`}>{n.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

// ---- Hand-drawn underline that writes itself under a word ----
function Scribble({ children, accent }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <style>{`@keyframes drawin { to { stroke-dashoffset: 0; } }`}</style>
      <span className="relative z-10 italic" style={{ color: accent }}>{children}</span>
      <svg aria-hidden="true" viewBox="0 0 200 24" preserveAspectRatio="none" className="absolute left-[-2%] w-[104%] h-[0.32em] bottom-[-0.06em]">
        <path d="M3 16 C 40 6, 80 20, 120 10 S 180 8, 197 14" fill="none" stroke={accent} strokeWidth="3.2" strokeLinecap="round"
          style={{ strokeDasharray: 240, strokeDashoffset: 240, animation: 'drawin 1.1s var(--ease) 1.2s forwards' }} />
      </svg>
    </span>
  );
}

// ---- "Right now" strip: what I'm building, studying, and looking for ----
const NOW = [
  { k: 'Building', v: 'LabLink, a search tool that matches UC Davis students to research labs', href: 'https://github.com/vish2285/LabLink' },
  { k: 'Studying for', v: 'CompTIA Security+ and TryHackMe SOC Level 1', href: '#skills-anchor' },
  { k: 'Looking for', v: 'Summer 2027 internships in security or software engineering', href: '#contact-anchor' },
];

function NowStrip({ accent }) {
  return (
    <div className="fade-in mt-16 md:mt-20 grid md:grid-cols-3 gap-3" style={{ animationDelay: '1.1s' }}>
      {NOW.map((n) => (
        <a key={n.k} href={n.href} target={n.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
          className="now-card group block rounded-[16px] p-5 md:p-6" style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}>
          <div className="flex items-center justify-between">
            <span className="kicker" style={{ color: accent }}>{n.k}</span>
            <span aria-hidden="true" className="text-[var(--muted)] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)]">↗</span>
          </div>
          <p className="mt-3 text-[16px] leading-snug text-[var(--text)]">{n.v}</p>
        </a>
      ))}
      <style>{`.now-card { transition: border-color .4s ease, transform .5s var(--ease); } .now-card:hover { border-color: ${hexA(accent, 0.4)} !important; transform: translateY(-3px); }`}</style>
    </div>
  );
}

// ---- Full-bleed painted landscape band with parallax + wipe-in ----
function ImageBand({ src, alt, height = 'clamp(260px, 38vw, 560px)' }) {
  return (
    <figure className="relative w-full m-0 overflow-hidden img-reveal" style={{ height }}>
      <img src={src} alt={alt} data-parallax="0.12" className="absolute inset-0 w-full h-full object-cover will-change-transform" style={{ transform: 'scale(1.18)' }} />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(8,8,10,0.55) 0%, rgba(8,8,10,0) 22%, rgba(8,8,10,0) 75%, rgba(8,8,10,0.7) 100%)' }} />
    </figure>
  );
}

// ---- Landing / hero ----
function Landing({ tweaks }) {
  const accent = tweaks.accent;
  const name = tweaks.name || 'Vishwas';
  const last = tweaks.last || 'Patel';

  return (
    <>
      <SiteHeader name={name} last={last} />

      <section id="hero-anchor" className="relative overflow-hidden" style={{ background: 'var(--bg)' }}>
        {/* fine grid paper */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none fade-in" style={{
          backgroundImage: 'linear-gradient(rgba(236,233,224,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(236,233,224,0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(80% 70% at 60% 40%, #000 30%, transparent 80%)', WebkitMaskImage: 'radial-gradient(80% 70% at 60% 40%, #000 30%, transparent 80%)',
          animationDelay: '0.2s' }} />

        <div className="relative max-w-6xl mx-auto px-6 md:px-10 pt-[130px] md:pt-[150px] pb-10">
          <div>
            <div className="max-w-[880px]">
              <div className="fade-in flex items-center gap-3 mb-8" style={{ animationDelay: '0.1s' }}>
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inset-0 rounded-full animate-ping" style={{ background: hexA(accent, 0.5) }} />
                  <span className="relative w-2.5 h-2.5 rounded-full" style={{ background: accent }} />
                </span>
                <span className="text-[14px] text-[var(--muted)]">Open to Summer 2027 internships · Security & software</span>
              </div>

              <h1 className="serif font-[350] text-[var(--text)]" style={{ fontSize: 'clamp(48px, 7.6vw, 112px)', lineHeight: 0.98, letterSpacing: '-0.03em' }}>
                <span className="rise block" style={{ animationDelay: '0.15s' }}>I build systems.</span>
                <span className="rise block" style={{ animationDelay: '0.3s' }}>Then I try to</span>
                <span className="rise block" style={{ animationDelay: '0.45s' }}><Scribble accent={accent}>break</Scribble> them.</span>
              </h1>

              <p className="fade-in mt-8 max-w-[520px] text-[17px] md:text-[19px] leading-relaxed text-[var(--muted)]" style={{ animationDelay: '0.8s' }}>
                I'm Vish, a Computer Science senior at UC Davis working where software meets security: auth, data pipelines, and the tools people rely on every day.
              </p>

              <div className="fade-in mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '0.95s' }}>
                <a href="#work-anchor" className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[15px] font-semibold text-[#08080A] transition-transform duration-300 hover:-translate-y-0.5" style={{ background: accent }}>
                  View my work <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                </a>
                <a href="#match-anchor" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[15px] text-[var(--text)] transition-colors hover:border-[var(--text)]" style={{ border: '1px solid var(--line-strong)' }}>
                  Hiring? Match me to your job
                </a>
              </div>
            </div>

          </div>

          <NowStrip accent={accent} />
        </div>
      </section>

    </>
  );
}

Object.assign(window, { Landing, hexA, ImageBand });
