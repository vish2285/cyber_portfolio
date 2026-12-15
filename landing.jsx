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
  const name = tweaks.name || 'Vishwas';
  const last = tweaks.last || 'Patel';

  return (
    <>
      <SiteHeader name={name} last={last} />

      <section id="hero-anchor" className="relative overflow-hidden flex items-end" style={{ minHeight: 'max(640px, 100svh)', background: 'var(--bg)' }}>
        <style>{`
          @keyframes slowzoom { from { transform: scale(1.12); } to { transform: scale(1.02); } }
          .hero-bg { animation: slowzoom 14s cubic-bezier(0.16,1,0.3,1) forwards; }
          @media (prefers-reduced-motion: reduce) { .hero-bg { animation: none; transform: none; } }
        `}</style>
        <img src="img/davis-fields.jpg" alt="" aria-hidden="true" className="hero-bg absolute inset-0 w-full h-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(8,8,10,0.55) 0%, rgba(8,8,10,0.15) 35%, rgba(8,8,10,0.55) 70%, #08080A 100%)' }} />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(8,8,10,0.6) 0%, rgba(8,8,10,0) 65%)' }} />

        <div className="relative w-full max-w-6xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
          <h1 className="rise serif font-[350] text-[var(--text)] max-w-[15ch]" style={{ fontSize: 'clamp(44px, 6.6vw, 96px)', lineHeight: 1.04, letterSpacing: '-0.025em', animationDelay: '0.2s' }}>
            Hi, I'm Vish.
          </h1>
          <p className="fade-in mt-5 max-w-[560px] text-[19px] md:text-[22px] leading-snug text-[rgba(236,233,224,0.85)]" style={{ animationDelay: '0.6s' }}>
            I study computer science at UC Davis and I'm working toward a career in security.
          </p>
        </div>
      </section>
    </>
  );
}

Object.assign(window, { Landing, hexA, ImageBand });
