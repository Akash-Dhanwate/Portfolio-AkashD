export default function HeroEmojis() {
  return (
    <div className="hero-decoration" aria-hidden="true">
      <svg className="hero-emoji hero-emoji--robot" viewBox="0 0 120 120" focusable="false">
        <g stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 37V22" stroke="var(--cream)" />
          <circle cx="60" cy="17" r="7" fill="var(--yellow)" />
          <rect x="14" y="55" width="16" height="28" rx="6" fill="var(--lime)" />
          <rect x="90" y="55" width="16" height="28" rx="6" fill="var(--lime)" />
          <rect x="24" y="35" width="72" height="65" rx="20" fill="var(--cream)" />
          <path d="M40 63q5-7 12 0" fill="none" />
          <ellipse cx="73" cy="62" rx="4" ry="6" fill="var(--ink)" stroke="none" />
          <path d="M50 77q10 5 20 0-3 10-10 10t-10-10Z" fill="var(--ink)" strokeWidth="2" />
          <path d="M36 74h6m37 0h6" stroke="var(--red)" strokeWidth="3" />
        </g>
        <path d="M94 18v12m-6-6h12" fill="none" stroke="var(--lime)" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <svg className="hero-emoji hero-emoji--orbit" viewBox="0 0 120 120" focusable="false">
        <g className="hero-emoji__orbit-path">
          <ellipse cx="60" cy="60" rx="50" ry="29" fill="none" stroke="var(--cream)" strokeWidth="2" strokeDasharray="3 5" />
          <circle cx="110" cy="60" r="6" fill="var(--lime)" stroke="var(--ink)" strokeWidth="2" />
        </g>
        <path
          d="M60 26q5 19 12 24 6 5 23 10-17 4-23 10-7 6-12 23-5-17-11-23-7-6-24-10 17-5 24-10 6-5 11-24Z"
          fill="var(--yellow)"
          stroke="var(--ink)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M53 57v3m14-3v3m-11 7q4 4 8 0" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M86 25v10m-5-5h10" fill="none" stroke="var(--lime)" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <svg className="hero-emoji hero-emoji--terminal" viewBox="0 0 120 120" focusable="false">
        <rect x="12" y="27" width="96" height="69" rx="13" fill="var(--red)" stroke="var(--cream)" strokeWidth="3" />
        <path d="M13 45h94" stroke="var(--cream)" strokeWidth="2" />
        <circle cx="24" cy="36" r="2.5" fill="var(--cream)" />
        <circle cx="33" cy="36" r="2.5" fill="var(--yellow)" />
        <circle cx="42" cy="36" r="2.5" fill="var(--lime)" />
        <path d="m27 60 8 7-8 7m13 0h9" fill="none" stroke="var(--lime)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M63 62v4m20-4v4" stroke="var(--cream)" strokeWidth="4" strokeLinecap="round" />
        <path d="M62 75h22q-2 10-11 10t-11-10Z" fill="var(--cream)" />
        <path d="M93 11v12m-6-6h12" fill="none" stroke="var(--yellow)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
