interface LogoProps {
    size?: number;
    showText?: boolean;
    inverted?: boolean;
}

/** Quotra brand: an ink tile with a single rising stroke, plus a serif wordmark. */
const Logo = ({ size = 26, showText = true, inverted = false }: LogoProps) => {
    const tile = inverted ? '#f6f4ee' : 'var(--bg-ink)';
    const stroke = inverted ? '#141412' : 'var(--on-ink)';
    return (
        <span className="brand" style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
            <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" style={{ fill: tile }} />
                <path d="M8 21l5-5 4 4 7-8" style={{ stroke }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="24" cy="12" r="2.4" fill="#e8590c" />
            </svg>
            {showText && (
                <span
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 500,
                        fontSize: size * 0.82,
                        letterSpacing: '-0.02em',
                        lineHeight: 1,
                        color: inverted ? '#f6f4ee' : 'var(--text-main)',
                    }}
                >
                    Quotra
                </span>
            )}
        </span>
    );
};

export default Logo;
