import { IconBell, IconCheck, IconSpark } from '../../components/ui/Icons';

interface AuthShowcaseProps {
    variant: 'login' | 'register';
}

const COPY = {
    login: {
        title: 'Your markets, exactly where you left them.',
        body: 'Live portfolio value, alerts that already fired, and fresh AI context — waiting the moment you sign in.',
    },
    register: {
        title: 'Investing clarity, from your first minute.',
        body: 'Join in seconds and get a calm, real-time view of everything you own.',
    },
};

const POINTS = ['Real-time quotes across global exchanges', 'Smart price alerts, delivered instantly', 'An AI advisor that knows your portfolio'];

/** Brand side panel shared by the login and register pages. */
const AuthShowcase = ({ variant }: AuthShowcaseProps) => {
    const copy = COPY[variant];
    return (
        <section className="auth-visual" aria-hidden="true">
            <div className="auth-visual-grid" />
            <div className="auth-visual-glow" />

            <div className="auth-visual-copy">
                <h2>{copy.title}</h2>
                <p>{copy.body}</p>
                <ul>
                    {POINTS.map((p) => <li key={p}><IconCheck size={15} />{p}</li>)}
                </ul>
            </div>

            <div className="auth-mock">
                <div className="auth-mock-card">
                    <div className="auth-mock-head">
                        <span>Portfolio value</span>
                        <span className="chip up">+1.73%</span>
                    </div>
                    <div className="auth-mock-value">$128,420.55</div>
                    <svg viewBox="0 0 320 80" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="authfill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" stopColor="#10e39a" stopOpacity="0.3" />
                                <stop offset="1" stopColor="#10e39a" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path d="M0 64 C30 60 50 52 80 56 S130 40 160 44 S210 26 240 32 S290 12 320 8 L320 80 L0 80Z" fill="url(#authfill)" />
                        <path d="M0 64 C30 60 50 52 80 56 S130 40 160 44 S210 26 240 32 S290 12 320 8" fill="none" stroke="#10e39a" strokeWidth="2" />
                    </svg>
                </div>
                <div className="auth-mock-toast">
                    <IconBell size={15} />
                    <div><b>AAPL hit your target</b><small>$189.42 · 2m ago</small></div>
                </div>
                <div className="auth-mock-toast violet">
                    <IconSpark size={15} />
                    <div><b>Diversification improved</b><small>Health score 86 → 89</small></div>
                </div>
            </div>
        </section>
    );
};

export default AuthShowcase;
