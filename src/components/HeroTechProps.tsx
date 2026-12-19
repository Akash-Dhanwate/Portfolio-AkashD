export default function HeroTechProps() {
  return (
    <div className="hero-tech-props" aria-hidden="true">
      <svg className="hero-tech-prop hero-tech-prop--editor" viewBox="0 0 128 96" focusable="false">
        <rect x="10" y="14" width="112" height="75" rx="12" fill="var(--red)" />
        <rect x="4" y="7" width="112" height="75" rx="12" fill="var(--violet)" stroke="var(--cream)" strokeWidth="3" />
        <path d="M5 27h110" stroke="var(--cream)" strokeWidth="2" />
        <circle cx="17" cy="17" r="3" fill="var(--accent)" />
        <circle cx="28" cy="17" r="3" fill="var(--lavender)" />
        <circle cx="39" cy="17" r="3" fill="var(--orange)" />
        <path className="editor-code" pathLength="1" d="m37 44-14 10 14 10m17 5 12-30m16 5 14 10-14 10" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <svg className="hero-tech-prop hero-tech-prop--chip" viewBox="0 0 112 112" focusable="false">
        <path d="M37 9v16m19-16v16M75 9v16m-38 62v16m19-16v16m19-16v16M9 37h16M9 56h16M9 75h16m62-38h16M87 56h16M87 75h16" fill="none" stroke="var(--lavender)" strokeWidth="4" strokeLinecap="round" />
        <rect x="21" y="21" width="70" height="70" rx="12" fill="var(--red)" stroke="var(--cream)" strokeWidth="3" />
        <rect x="35" y="35" width="42" height="42" rx="5" fill="var(--ink)" stroke="var(--accent)" strokeWidth="2" />
        <path className="chip-bolt" d="m59 42-13 16h11l-4 12 13-18H55z" fill="var(--accent)" />
        <circle cx="29" cy="29" r="2" fill="var(--cream)" />
      </svg>

      <svg className="hero-tech-prop hero-tech-prop--circuit" viewBox="0 0 98 80" focusable="false">
        <rect x="4" y="4" width="90" height="72" rx="12" fill="var(--violet)" stroke="var(--accent)" strokeWidth="2" />
        <path className="circuit-path" pathLength="1" d="M23 52h17l21-24h15M48 43l13 14h15M23 52V26h15" fill="none" stroke="var(--cream)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="23" cy="52" r="5" fill="var(--lavender)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="38" cy="26" r="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="76" cy="28" r="5" fill="var(--red)" stroke="var(--cream)" strokeWidth="2" />
        <circle cx="76" cy="57" r="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" />
      </svg>
    </div>
  );
}
