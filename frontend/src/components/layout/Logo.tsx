interface LogoProps {
    size?: number;
    showText?: boolean;
}

/** Quotra brand mark: a rising candle inside a rounded tile. */
const Logo = ({ size = 26, showText = true }: LogoProps) => (
    <span className="brand" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id="qbg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#1a1f2a" />
                    <stop offset="1" stopColor="#0c0e13" />
                </linearGradient>
                <linearGradient id="qfg" x1="6" y1="26" x2="26" y2="6" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#10e39a" />
                    <stop offset="1" stopColor="#5ee7ff" />
                </linearGradient>
            </defs>
            <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="url(#qbg)" stroke="rgba(255,255,255,0.12)" />
            <path d="M7 21.5l5.2-5.2 3.6 3.6L25 10.7" stroke="url(#qfg)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="25" cy="10.7" r="2.2" fill="#10e39a" />
        </svg>
        {showText && (
            <span style={{ fontWeight: 600, fontSize: size * 0.7, letterSpacing: '-0.04em', color: 'var(--text-main)' }}>
                Quotra
            </span>
        )}
    </span>
);

export default Logo;
