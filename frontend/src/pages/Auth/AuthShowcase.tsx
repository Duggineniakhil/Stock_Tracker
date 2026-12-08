import { IconBell } from '../../components/ui/Icons';

interface AuthShowcaseProps {
    variant: 'login' | 'register';
}

const COPY = {
    login: {
        title: <>Your markets, exactly <em>where you left them.</em></>,
        note: 'Live value, alerts that already fired and fresh context from the AI Advisor — ready the moment you sign in.',
    },
    register: {
        title: <>Investing clarity, <em>from your first minute.</em></>,
        note: 'Add what you own, set an alert or two, and let Quotra do the watching. Free for as long as you like.',
    },
};

/** Brand side panel shared by the login and register pages. */
const AuthShowcase = ({ variant }: AuthShowcaseProps) => {
    const copy = COPY[variant];
    return (
        <section className="auth-visual" aria-hidden="true">
            <div className="auth-visual-copy">
                <span className="auth-kicker">Quotra</span>
                <h2>{copy.title}</h2>
                <p>{copy.note}</p>
            </div>

            <div className="auth-mock" data-theme="light">
                <div className="auth-mock-card">
                    <div className="auth-mock-head">
                        <span>Portfolio value</span>
                        <span className="chip up">+1.73%</span>
                    </div>
                    <div className="auth-mock-value">$128,420<span>.55</span></div>
                    <svg viewBox="0 0 320 80" preserveAspectRatio="none">
                        <path d="M0 64 C30 60 50 52 80 56 S130 40 160 44 S210 26 240 32 S290 12 320 8 L320 80 L0 80Z" fill="#12804a" opacity="0.07" />
                        <path d="M0 64 C30 60 50 52 80 56 S130 40 160 44 S210 26 240 32 S290 12 320 8" fill="none" stroke="#12804a" strokeWidth="1.8" />
                    </svg>
                    <div className="auth-mock-rows">
                        <div><b>NVDA</b><span>$24,512.00</span><em className="up">+41.2%</em></div>
                        <div><b>AAPL</b><span>$18,940.10</span><em className="up">+12.8%</em></div>
                    </div>
                </div>
                <div className="auth-mock-toast">
                    <IconBell size={15} />
                    <div><b>AAPL hit your target</b><small>$189.42 · 2 minutes ago</small></div>
                </div>
            </div>

            <p className="auth-foot">“Fewer numbers, the right numbers.”</p>
        </section>
    );
};

export default AuthShowcase;
