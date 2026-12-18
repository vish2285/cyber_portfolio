/* global React */
// "Paste the job, get the match": matches a job posting against Vish's
// skills and projects, entirely in the browser. Nothing is sent anywhere.

const P = {
  lablink: { label: 'LabLink repo', href: 'https://github.com/vish2285/LabLink' },
  finlit: { label: 'FinLit repo', href: 'https://github.com/vish2285/FinLit' },
  finlitLive: { label: 'FinLit live', href: 'https://finlit-ten.vercel.app' },
  xpenza: { label: 'xpenza repo', href: 'https://github.com/vish2285/xpenza--' },
  xpenzaLive: { label: 'xpenza live', href: 'https://xpenza.vercel.app' },
  sac: { label: 'City of Sacramento internship', href: '#experience-anchor' },
  tutor: { label: 'CS Tutoring Club platform', href: '#experience-anchor' },
  freelance: { label: 'Freelance sites', href: '#experience-anchor' },
  baps: { label: 'BAPS AV / IT support', href: '#experience-anchor' },
  school: { label: 'UC Davis CS coursework', href: '#skills-anchor' },
  certs: { label: 'Security+ & SOC L1 (in progress)', href: '#skills-anchor' },
  github: { label: 'GitHub', href: 'https://github.com/vish2285' },
  netexplain: { label: 'NetExplain repo', href: 'https://github.com/vish2285/NetExplain' },
  strux: { label: 'Strux on Devpost', href: 'https://devpost.com/software/strux' },
  struxVideo: { label: 'Strux demo', href: 'https://www.youtube.com/watch?v=ajaygOs2JIk' },
};

// status: 'shown' = used in real work/projects; 'learning' = in progress
const SKILLS = [
  { name: 'Python', terms: ['python'], used: 'NetExplain, report automation pipeline, LabLink backend', proof: [P.netexplain, P.sac] },
  { name: 'JavaScript', terms: ['javascript', 'es6', 'ecmascript'], used: 'Strux, freelance sites, xpenza', proof: [P.strux, P.xpenza] },
  { name: 'TypeScript', terms: ['typescript', 'ts'], used: 'LabLink front end', proof: [P.lablink] },
  { name: 'React', terms: ['react', 'react.js', 'reactjs'], used: 'LabLink, xpenza, 5+ client sites', proof: [P.lablink, P.freelance] },
  { name: 'Next.js', terms: ['next.js', 'nextjs', 'next js'], used: 'Tutoring platform for 1,000+ users, xpenza', proof: [P.tutor, P.xpenzaLive] },
  { name: 'Node.js', terms: ['node', 'node.js', 'nodejs', 'express', 'express.js', 'websocket', 'websockets'], used: 'Strux backend (Node, Express, WebSockets)', proof: [P.strux, P.tutor] },
  { name: 'FastAPI / REST APIs', terms: ['fastapi', 'rest', 'restful', 'api', 'apis', 'backend', 'back-end', 'back end'], used: 'LabLink and Strux backends', proof: [P.lablink, P.strux] },
  { name: 'SQL / Postgres', not: ['sql injection'], terms: ['sql', 'postgres', 'postgresql', 'database', 'databases', 'relational'], used: 'LabLink and xpenza data layers', proof: [P.lablink, P.xpenza] },
  { name: 'C / C++', terms: ['c++', 'cpp', 'c/c++'], used: 'UC Davis systems coursework', proof: [P.school] },
  { name: 'Bash / Linux', terms: ['bash', 'shell', 'linux', 'unix', 'command line', 'command-line'], used: 'Daily dev environment', proof: [P.school] },
  { name: 'Git', terms: ['git', 'github', 'version control'], used: 'Every project', proof: [P.github] },
  { name: 'HTML / CSS / Tailwind', terms: ['html', 'css', 'tailwind', 'frontend', 'front-end', 'front end', 'ui'], used: 'Freelance sites, xpenza', proof: [P.freelance, P.xpenzaLive] },
  { name: 'Full-stack development', terms: ['full stack', 'full-stack', 'fullstack', 'web application', 'web applications', 'web development'], used: 'Tutoring platform, LabLink, xpenza', proof: [P.tutor, P.lablink] },
  { name: 'Authentication (JWT / OAuth)', terms: ['jwt', 'oauth', 'oauth2', 'oauth 2.0', 'authentication', 'auth', 'sso', 'identity', 'iam', 'access control'], used: 'FinLit validates JWTs locally with the signing key', proof: [P.finlit] },
  { name: 'RBAC', terms: ['rbac', 'role-based access', 'role based access', 'authorization', 'least privilege'], used: 'Access rules in app backends', proof: [P.finlit] },
  { name: 'Secure coding / OWASP', terms: ['owasp', 'secure coding', 'appsec', 'application security', 'input validation', 'xss', 'sql injection', 'csp', 'web security', 'vulnerabilit', 'secure development'], used: 'Input sanitization + CSP on client sites; html.escape against XSS in NetExplain', proof: [P.netexplain, P.freelance] },
  { name: 'HTTPS / TLS', terms: ['https', 'tls', 'ssl', 'encryption', 'cryptography'], used: 'HTTPS enforcement on production sites', proof: [P.freelance] },
  { name: 'Machine learning / search', terms: ['machine learning', 'ml', 'ai', 'nlp', 'embeddings', 'ollama', 'local llm', 'semantic search', 'information retrieval', 'ranking', 'recommendation', 'llm'], used: 'LabLink ranks with BM25 + embeddings; NetExplain uses a local LLM (Ollama)', proof: [P.lablink, P.netexplain] },
  { name: 'Data automation / pandas', terms: ['pandas', 'data processing', 'automation', 'automate', 'etl', 'scripting', 'excel', 'spreadsheet', 'spreadsheets', 'data pipeline', 'pipelines', 'reporting'], used: '1,000+ PDF reports from spreadsheet data', proof: [P.sac] },
  { name: 'Performance optimization', terms: ['performance', 'optimization', 'optimize', 'lighthouse', 'scalab'], used: '40% faster tutoring platform, 90+ Lighthouse', proof: [P.tutor, P.freelance] },
  { name: 'Accessibility / SEO', terms: ['accessibility', 'a11y', 'wcag', 'seo'], used: '90+ Lighthouse accessibility & SEO scores', proof: [P.freelance] },
  { name: 'Debugging & production support', terms: ['debug', 'debugging', 'troubleshoot', 'troubleshooting', 'production', 'bug', 'bugs', 'on-call', 'reliability', 'uptime'], used: 'Fixed production bugs, 99%+ event uptime', proof: [P.tutor, P.baps] },
  { name: 'IT support / networking', terms: ['networking', 'network', 'help desk', 'helpdesk', 'it support', 'technical support', 'hardware', 'tcp/ip', 'dns', 'dhcp', 'desktop support', 'av'], used: 'Ran AV/IT for 100+ person events; NetExplain maps devices and ports on my network', proof: [P.netexplain, P.baps] },
  { name: 'Documentation', terms: ['documentation', 'document', 'runbook', 'runbooks', 'technical writing', 'sop'], used: 'Runbooks and record-keeping docs', proof: [P.sac, P.baps] },
  { name: 'Deployment (Vercel)', terms: ['vercel', 'deployment', 'deploy', 'ci/cd', 'cicd'], used: 'xpenza is live on Vercel', proof: [P.xpenzaLive] },
  { name: 'Reliability testing / observability', terms: ['sentry', 'observability', 'chaos', 'site reliability', 'sre', 'load testing', 'stress testing', 'health check', 'latency', 'tracing'], used: 'Strux runs HTTP reliability tests and traces each one in Sentry', proof: [P.strux, P.struxVideo] },
  { name: 'Network scanning (nmap)', terms: ['nmap', 'port scan', 'port scanning', 'network scanning', 'vulnerability scanning', 'vulnerability assessment', 'reconnaissance', 'recon', 'attack surface', 'open ports'], used: 'NetExplain scans my home network for devices and open ports', proof: [P.netexplain] },
  { name: 'Security operations (SOC / SIEM)', terms: ['soc', 'siem', 'security operations', 'incident response', 'threat', 'log analysis', 'blue team', 'detection', 'monitoring', 'security analyst'], used: 'TryHackMe SOC Level 1, in progress', proof: [P.certs], status: 'learning' },
  { name: 'Security+ fundamentals', terms: ['security+', 'comptia', 'security fundamentals', 'cybersecurity', 'information security', 'infosec'], used: 'CompTIA Security+ SY0-701, in progress', proof: [P.certs], status: 'learning' },
];

// Things a posting might ask for that this site doesn't show yet (honest gaps).
const NOT_YET = [
  ['Java', ['java']], ['Go', ['golang']], ['Rust', ['rust']], ['C#', ['c#', '.net']], ['Ruby', ['ruby', 'rails']], ['PHP', ['php']],
  ['Kotlin', ['kotlin']], ['Swift', ['swift', 'ios']], ['AWS', ['aws', 'amazon web services']], ['Azure', ['azure']], ['GCP', ['gcp', 'google cloud']],
  ['Docker', ['docker', 'container', 'containers']], ['Kubernetes', ['kubernetes', 'k8s']], ['Terraform', ['terraform', 'infrastructure as code']],
  ['Splunk', ['splunk']], ['Active Directory', ['active directory']], ['Penetration testing', ['penetration testing', 'pentest', 'pentesting']],
  ['Angular', ['angular']], ['Vue', ['vue']], ['Spark', ['spark', 'hadoop']], ['GraphQL', ['graphql']], ['MongoDB', ['mongodb', 'nosql']],
];

const PROJECT_TAGS = [
  { name: 'NetExplain', what: 'Home network scanner with local AI explanations', href: P.netexplain.href, skills: ['Python', 'Network scanning (nmap)', 'IT support / networking', 'Secure coding / OWASP', 'Machine learning / search', 'Bash / Linux', 'Security operations (SOC / SIEM)'] },
  { name: 'LabLink', what: 'Research matching for students', href: P.lablink.href, skills: ['TypeScript', 'React', 'FastAPI / REST APIs', 'SQL / Postgres', 'Machine learning / search', 'Full-stack development', 'Python'] },
  { name: 'Report automation pipeline', what: 'City of Sacramento', href: '#experience-anchor', skills: ['Python', 'Data automation / pandas', 'Debugging & production support', 'Documentation'] },
  { name: 'Strux', what: 'Top 8 at Daytona HackSprint SF', href: P.strux.href, skills: ['Node.js', 'React', 'JavaScript', 'HTML / CSS / Tailwind', 'Full-stack development', 'Reliability testing / observability', 'Performance optimization', 'FastAPI / REST APIs'] },
  { name: 'xpenza', what: 'Personal finance dashboard', href: P.xpenza.href, skills: ['Next.js', 'React', 'SQL / Postgres', 'HTML / CSS / Tailwind', 'Deployment (Vercel)', 'Full-stack development'] },
  { name: 'Tutoring platform', what: 'UC Davis CS Tutoring Club, 1,000+ users', href: '#experience-anchor', skills: ['Next.js', 'Full-stack development', 'Performance optimization', 'Debugging & production support', 'Node.js'] },
];

const SAMPLE = `Security Engineering Intern — Summer 2027

We're looking for a student who can help secure our web applications.
What you'll do:
- Review code for OWASP Top 10 issues like XSS and SQL injection
- Help improve authentication and access control (OAuth, JWT, RBAC)
- Write Python scripts to automate log analysis and reporting
- Support our SOC with incident response and SIEM monitoring
Nice to have: React or Next.js, Linux, AWS, Docker, CompTIA Security+.`;

function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function has(text, term) {
  // whole-word-ish match; terms ending in a stem (e.g. "vulnerabilit") match prefixes
  const stem = /[a-z]$/.test(term) && ['vulnerabilit', 'scalab'].includes(term);
  const re = new RegExp(`(^|[^a-z0-9+#])${esc(term)}${stem ? '' : '(?=$|[^a-z0-9+#])'}`, 'i');
  return re.test(text);
}

function runMatch(raw) {
  const text = ' ' + raw.toLowerCase().replace(/\s+/g, ' ') + ' ';
  const matched = SKILLS.filter((s) => {
    const t2 = (s.not || []).reduce((acc, n) => acc.split(n).join(' '), text);
    return s.terms.some((t) => has(t2, t));
  });
  const gaps = NOT_YET.filter(([, ts]) => ts.some((t) => has(text, t))).map(([n]) => n);
  const names = new Set(matched.map((m) => m.name));
  const projects = PROJECT_TAGS
    .map((p) => ({ ...p, hits: p.skills.filter((s) => names.has(s)) }))
    .filter((p) => p.hits.length)
    .sort((a, b) => b.hits.length - a.hits.length)
    .slice(0, 3);
  const firstLine = raw.split('\n').map((l) => l.trim()).find(Boolean) || 'your role';
  return { matched, gaps, projects, total: matched.length + gaps.length, title: firstLine.slice(0, 80) };
}

function CountUp({ to }) {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    let raf, t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 900); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{n}</>;
}

function MatchSection({ accent, email }) {
  const [text, setText] = React.useState('');
  const [res, setRes] = React.useState(null);
  const [runId, setRunId] = React.useState(0);
  const outRef = React.useRef(null);

  const go = (t) => {
    const src = (t ?? text).trim();
    if (!src) return;
    setRes(runMatch(src));
    setRunId((x) => x + 1);
    setTimeout(() => outRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const shown = res ? res.matched.filter((m) => m.status !== 'learning') : [];
  const learning = res ? res.matched.filter((m) => m.status === 'learning') : [];
  const pct = res && res.total ? Math.round((res.matched.length / res.total) * 100) : 0;
  const mailto = res ? `mailto:${email}?subject=${encodeURIComponent(`About: ${res.title}`)}&body=${encodeURIComponent(`Hi Vish,\n\nI ran our posting through your matcher (${res.matched.length} of ${res.total} skills matched) and would like to talk.\n\n`)}` : '#';

  return (
    <section id="match-anchor" className="py-24 md:py-32 px-6 md:px-10">
      <style>{`
        @keyframes mrow { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .mrow { opacity: 0; animation: mrow .7s var(--ease) forwards; }
        @media (prefers-reduced-motion: reduce) { .mrow { opacity: 1; animation: none; } }
        .ring-track { stroke: rgba(236,233,224,0.10); }
        .ring-fill { transition: stroke-dashoffset 1.2s var(--ease); }
      `}</style>
      <div className="max-w-6xl mx-auto">
        <div className="rounded-[24px] p-7 md:p-12" style={{ background: 'var(--surface)', border: '1px solid var(--line)' }}>
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start">
            <div>
              
              <div className="r-mask">
                <h2 className="r-inner serif font-[350] text-[var(--text)]" style={{ fontSize: 'clamp(36px, 4.6vw, 58px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
                  Paste the job, <em className="italic" style={{ color: accent }}>get the match.</em>
                </h2>
              </div>
              <window.Reveal delay={100}>
                <p className="mt-5 text-[17px] leading-relaxed text-[var(--muted)] max-w-md">
                  Paste a job posting to see which of my skills and projects match it, with links to where I used each one.
                </p>

              </window.Reveal>
            </div>

            <window.Reveal delay={140}>
              <form onSubmit={(e) => { e.preventDefault(); go(); }}>
                <label htmlFor="job-text" className="block text-[13px] text-[var(--muted)] mb-2">Job posting</label>
                <textarea id="job-text" value={text} onChange={(e) => setText(e.target.value)} rows={9}
                  placeholder="Paste the full job description here…"
                  className="w-full px-4 py-3.5 text-[15px] leading-relaxed outline-none rounded-[14px] placeholder:text-[rgba(236,233,224,0.45)]"
                  style={{ background: 'var(--bg)', border: '1px solid var(--line-strong)', color: 'var(--text)', resize: 'vertical' }}
                  onFocus={(e) => e.target.style.borderColor = accent} onBlur={(e) => e.target.style.borderColor = 'var(--line-strong)'} />
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button type="submit" disabled={!text.trim()} className="px-6 py-3 rounded-full text-[15px] font-semibold text-[#08080A] transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0" style={{ background: accent }}>
                    Match it ↗
                  </button>
                  <button type="button" onClick={() => { setText(SAMPLE); go(SAMPLE); }} className="px-5 py-3 rounded-full text-[14px] text-[var(--text)] transition-colors hover:border-[var(--text)]" style={{ border: '1px solid var(--line-strong)' }}>
                    Try a sample posting
                  </button>
                  {res && <button type="button" onClick={() => { setText(''); setRes(null); }} className="text-[14px] text-[var(--muted)] u-link ml-auto">Clear</button>}
                </div>
              </form>
            </window.Reveal>
          </div>

          {res && (
            <div ref={outRef} key={runId} className="mt-12 pt-10" style={{ borderTop: '1px solid var(--line)', scrollMarginTop: 100 }} aria-live="polite">
              {res.total === 0 ? (
                <p className="mrow text-[17px] text-[var(--muted)]">I couldn't find specific skills in that text. Try pasting the full posting, including the requirements list.</p>
              ) : (
                <>
                  {/* score */}
                  <div className="mrow flex flex-wrap items-center gap-6 md:gap-8">
                    <svg width="112" height="112" viewBox="0 0 112 112" role="img" aria-label={`${pct}% match`}>
                      <circle cx="56" cy="56" r="48" fill="none" strokeWidth="8" className="ring-track" />
                      <circle cx="56" cy="56" r="48" fill="none" strokeWidth="8" stroke={accent} strokeLinecap="round" className="ring-fill"
                        strokeDasharray={2 * Math.PI * 48} strokeDashoffset={2 * Math.PI * 48 * (1 - pct / 100)} transform="rotate(-90 56 56)" />
                      <text x="56" y="62" textAnchor="middle" fill="#ECE9E0" fontFamily="Newsreader, serif" fontSize="28">{pct}%</text>
                    </svg>
                    <div className="min-w-0">
                      <div className="serif text-[var(--text)]" style={{ fontSize: 'clamp(26px, 3vw, 36px)', lineHeight: 1.1 }}>
                        <CountUp to={res.matched.length} /> of {res.total} skills in this posting
                      </div>
                      <div className="mt-1.5 text-[15px] text-[var(--muted)]">are ones I've shown on this site{learning.length ? `, including ${learning.length} I'm still finishing` : ''}.</div>
                    </div>
                  </div>

                  <div className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-10">
                    {/* skills with proof */}
                    <div>
                      <div className="kicker mb-4 text-[var(--muted)]">Where I've used it</div>
                      <ul className="p-0 m-0 list-none" style={{ borderTop: '1px solid var(--line)' }}>
                        {[...shown, ...learning].map((m, i) => (
                          <li key={m.name} className="mrow py-4 grid sm:grid-cols-[200px_1fr] gap-x-6 gap-y-1.5" style={{ borderBottom: '1px solid var(--line)', animationDelay: `${0.15 + i * 0.05}s` }}>
                            <div className="flex items-center gap-2.5">
                              <span aria-hidden="true" className="w-4 h-4 rounded-full grid place-items-center text-[10px] font-bold shrink-0" style={m.status === 'learning' ? { border: `1.5px solid ${accent}`, color: accent } : { background: accent, color: '#08080A' }}>{m.status === 'learning' ? '' : '✓'}</span>
                              <span className="text-[15px] font-semibold text-[var(--text)]">{m.name}</span>
                            </div>
                            <div className="min-w-0">
                              <div className="text-[14.5px] text-[var(--muted)]">{m.status === 'learning' && <span className="font-medium" style={{ color: accent }}>In progress · </span>}{m.used}</div>
                              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                                {m.proof.map((p) => (
                                  <a key={p.label} href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-[13px] font-medium u-link" style={{ color: accent }}>{p.label} ↗</a>
                                ))}
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-8">
                      {/* best-fit projects */}
                      {res.projects.length > 0 && (
                        <div>
                          <div className="kicker mb-4 text-[var(--muted)]">Projects that fit best</div>
                          <div className="space-y-3">
                            {res.projects.map((p, i) => (
                              <a key={p.name} href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                                className="mrow group block rounded-[14px] p-4 transition-colors" style={{ background: 'var(--bg)', border: '1px solid var(--line)', animationDelay: `${0.3 + i * 0.08}s` }}>
                                <div className="flex items-baseline justify-between gap-3">
                                  <span className="serif text-[20px] text-[var(--text)]">{p.name}</span>
                                  <span className="text-[12.5px] font-semibold shrink-0" style={{ color: accent }}>{p.hits.length} match{p.hits.length > 1 ? 'es' : ''} ↗</span>
                                </div>
                                <div className="text-[13px] text-[var(--muted)] mt-0.5">{p.what}</div>
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                  {p.hits.map((h) => <span key={h} className="text-[11.5px] px-2 py-0.5 rounded-full text-[var(--text)]" style={{ border: '1px solid var(--line-strong)' }}>{h}</span>)}
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {res.gaps.length > 0 && (
                        <div className="mrow" style={{ animationDelay: '0.5s' }}>
                          <div className="kicker mb-3 text-[var(--muted)]">Not shown on this site yet</div>
                          <div className="flex flex-wrap gap-2">
                            {res.gaps.map((g) => <span key={g} className="text-[13px] px-3 py-1 rounded-full text-[var(--muted)]" style={{ border: '1px dashed var(--line-strong)' }}>{g}</span>)}
                          </div>
                        </div>
                      )}

                      <a href={mailto} className="mrow inline-flex items-center gap-2 px-6 py-3 rounded-full text-[15px] font-semibold text-[#08080A] transition-transform duration-300 hover:-translate-y-0.5" style={{ background: accent, animationDelay: '0.6s' }}>
                        Like the match? Get in touch ↗
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { MatchSection });
