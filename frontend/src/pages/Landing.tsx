import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/layout/Logo';
import ThemeToggle from '../components/ui/ThemeToggle';
import { IconArrowRight, IconBell, IconCheck, IconPlus } from '../components/ui/Icons';
import './Landing.css';

/* ─────────────── Content ─────────────── */

const FIELD = [
    'AAPL 189.42', 'NVDA 875.40', 'MSFT 378.90', 'TCS 3,920', 'AMZN 183.75', 'INFY 1,512', 'META 512.30',
    'TSLA 242.18', 'HDFC 1,684', 'GOOGL 141.55', 'NFLX 628.90', 'RELIANCE 2,841', 'ASML 948.12', 'V 276.40',
    'JPM 198.33', 'ITC 438.15', 'AMD 162.07', 'WMT 67.21', 'KO 61.48', 'SBIN 812.60', 'COST 862.10',
];

const PILLARS = [
    {
        title: 'One honest number',
        body: 'Every holding, every exchange, rolled into a single live portfolio value — with the gain or loss next to it.',
        so: 'So you always know where you actually stand.',
    },
    {
        title: 'Alerts that respect you',
        body: 'Set a price, a percentage move or a volume spike. Quotra checks every hour and tells you only when it matters.',
        so: 'So you can stop refreshing the app.',
    },
    {
        title: 'An advisor with context',
        body: 'Ask in plain language. The AI Advisor reads your real holdings before it answers — no generic market commentary.',
        so: 'So the answer is about your money, not everyone\'s.',
    },
];

const TABS = [
    { key: 'portfolio', label: 'Portfolio', kicker: 'Track', title: 'See the whole picture,', em: 'then the detail.', body: 'Value, cost basis, total return and allocation across every position, updated with live quotes. Click any holding for its full history.', stats: [['10 yrs', 'of price history'], ['4', 'major exchanges'], ['Live', 'quotes in market hours']] },
    { key: 'alerts', label: 'Alerts', kicker: 'Monitor', title: 'Rules you write once,', em: 'checked for you hourly.', body: 'Target prices, daily percentage moves and unusual volume. Triggered alerts land in your notification bell and the Insights feed.', stats: [['3', 'rule types'], ['Hourly', 'evaluation'], ['0', 'noise by default']] },
    { key: 'advisor', label: 'AI Advisor', kicker: 'Understand', title: 'Questions answered', em: 'in plain language.', body: 'Ask whether you are too concentrated, what a P/E ratio means, or why a stock moved. Answers are grounded in your actual portfolio.', stats: [['Gemini', 'model under the hood'], ['Your', 'holdings as context'], ['24/7', 'available']] },
] as const;

const PLANS = [
    { name: 'Free', price: '$0', note: 'forever', blurb: 'For getting started.', features: ['5 portfolio holdings', '3 active alerts', 'Real-time price tracking', 'Basic analytics'] },
    { name: 'Student', price: '$4.99', note: 'per month', blurb: 'For learning investors.', features: ['20 portfolio holdings', '10 active alerts', 'AI Advisor, 50 messages', 'News sentiment analysis'] },
    { name: 'Pro', price: '$12.99', note: 'per month', blurb: 'For serious portfolios.', features: ['Unlimited holdings', 'Unlimited alerts', 'Full AI Advisor access', 'Custom health reports'], featured: true },
];

const FAQS = [
    { q: 'Is Quotra free to use?', a: 'Yes. The free plan covers real-time quotes, a portfolio tracker and basic watchlists. Paid plans add the AI Advisor, more alerts and extended history.' },
    { q: 'Do I need to connect my broker?', a: 'No. You enter your holdings yourself. Quotra never asks for brokerage credentials and never places trades.' },
    { q: 'Which markets are covered?', a: 'NSE, BSE, NYSE and NASDAQ, plus several other global exchanges. Non-US tickers use an exchange suffix, like RELIANCE.NS.' },
    { q: 'How real-time is the data?', a: 'Free plan prices may be delayed by up to 15 minutes. Paid plans receive live updates during market hours.' },
    { q: 'Is my data safe?', a: 'Your portfolio data is encrypted and never sold or shared. Without broker access, there is nothing in Quotra that can move your money.' },
];

/* ─────────────── Product visuals (real UI, rendered in code) ─────────────── */

const Spark = ({ d, color = 'var(--market-green)', fill = true }: { d: string; color?: string; fill?: boolean }) => (
    <svg viewBox="0 0 300 90" preserveAspectRatio="none" className="lp-spark">
        {fill && <path d={`${d} L300 90 L0 90Z`} style={{ fill: color }} opacity="0.07" />}
        <path d={d} fill="none" style={{ stroke: color }} strokeWidth="1.8" />
    </svg>
);

const CURVE = 'M0 70 C30 66 45 58 70 60 S115 44 140 48 S185 30 210 36 S255 16 300 10';

const PortfolioView = () => (
    <div className="pv">
        <div className="pv-head">
            <div>
                <div className="pv-k">Portfolio value</div>
                <div className="pv-v">$128,420<span>.55</span></div>
                <div className="pv-d"><span className="chip up">+1.73%</span> +$2,184.10 today</div>
            </div>
            <div className="pv-seg"><b>1D</b><b className="on">1M</b><b>1Y</b><b>All</b></div>
        </div>
        <Spark d={CURVE} />
        <table className="pv-table">
            <thead><tr><th>Holding</th><th>Value</th><th>Return</th></tr></thead>
            <tbody>
                {[['NVDA', 'NVIDIA', '24,512.00', '+41.2%', true], ['AAPL', 'Apple', '18,940.10', '+12.8%', true], ['TSLA', 'Tesla', '6,054.50', '-4.1%', false]].map(([s, n, v, r, up]) => (
                    <tr key={s as string}>
                        <td><b>{s}</b> <span>{n}</span></td>
                        <td className="mono">${v}</td>
                        <td><span className={`chip ${up ? 'up' : 'dn'}`}>{r}</span></td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const AlertsView = () => (
    <div className="pv">
        <div className="pv-k" style={{ marginBottom: 14 }}>Active rules</div>
        {[['NVDA', 'Price goes above', '$900.00', 'Watching'], ['AAPL', 'Moves more than', '±3% in a day', 'Triggered'], ['MSFT', 'Volume exceeds', '2× average', 'Watching']].map(([s, c, v, st]) => (
            <div className="pv-rule" key={s}>
                <span className="pv-sym">{s.slice(0, 2)}</span>
                <div className="pv-rule-body"><b>{s}</b><span>{c} <em>{v}</em></span></div>
                <span className={`pv-status ${st === 'Triggered' ? 'hot' : ''}`}>{st}</span>
            </div>
        ))}
        <div className="pv-toast"><IconBell size={15} /><div><b>AAPL moved +3.4% today</b><small>Rule triggered · 2 minutes ago</small></div></div>
    </div>
);

const AdvisorView = () => (
    <div className="pv pv-chat">
        <div className="pv-msg me">Am I too concentrated in tech?</div>
        <div className="pv-msg ai">
            <span className="pv-ai">Q</span>
            <p>Yes — technology is <b>62%</b> of your portfolio, led by NVDA and AAPL. A single sector above 40% makes your returns swing with it. Consider adding healthcare or a broad index fund to bring tech closer to a third.</p>
        </div>
        <div className="pv-input">Ask about your portfolio…<span><IconArrowRight size={14} /></span></div>
    </div>
);

const VIEWS = { portfolio: PortfolioView, alerts: AlertsView, advisor: AdvisorView };

/* ─────────────── Page ─────────────── */

const Landing = () => {
    const { user } = useAuth();
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [tab, setTab] = useState<(typeof TABS)[number]['key']>('portfolio');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const cta = user ? { to: '/dashboard', label: 'Open your dashboard' } : { to: '/register', label: 'Start for free' };
    const active = TABS.find((t) => t.key === tab)!;
    const View = VIEWS[tab];

    return (
        <div className="lp">
            <div className="lp-bar">
                <span className="lp-bar-tag">New</span>
                The AI Advisor now reads your whole portfolio before it answers.
                <a href="#product">See how <IconArrowRight size={13} /></a>
            </div>

            <header className={`lp-nav ${scrolled ? 'scrolled' : ''}`}>
                <div className="container lp-nav-inner">
                    <Link to="/" aria-label="Quotra home"><Logo size={26} /></Link>
                    <nav className="lp-nav-links" aria-label="Sections">
                        <a href="#product">Product</a>
                        <a href="#why">Why Quotra</a>
                        <a href="#pricing">Pricing</a>
                        <a href="#faq">FAQ</a>
                    </nav>
                    <div className="lp-nav-cta">
                        <ThemeToggle />
                        {user ? (
                            <Link to="/dashboard" className="btn btn-primary btn-sm">Dashboard</Link>
                        ) : (
                            <>
                                <Link to="/login" className="lp-login">Log in</Link>
                                <Link to="/register" className="btn btn-accent btn-sm">Start free <IconArrowRight size={14} /></Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="lp-hero">
                <div className="lp-field" aria-hidden="true">
                    {Array.from({ length: 6 }).map((_, row) => (
                        <div key={row} className="lp-field-row" style={{ animationDelay: `${-row * 7}s` }}>
                            {[...FIELD, ...FIELD].map((t, i) => <span key={i}>{t}</span>)}
                        </div>
                    ))}
                </div>
                <div className="container lp-hero-inner">
                    <span className="eyebrow">Portfolio intelligence for everyday investors</span>
                    <h1 className="lp-title">Know exactly where<br />your money <em>stands.</em></h1>
                    <p className="lp-sub">
                        Quotra brings live quotes, your whole portfolio, quiet alerts and an AI advisor
                        into one calm place — so you spend less time watching the market and more time living.
                    </p>
                    <div className="lp-ctas">
                        <Link to={cta.to} className="btn btn-accent btn-lg">{cta.label} <IconArrowRight size={16} /></Link>
                        <a href="#product" className="btn btn-secondary btn-lg">Take the tour</a>
                    </div>
                    <p className="lp-fine">Free plan · No card required · No broker login, ever</p>
                </div>
            </section>

            {/* Product frame */}
            <section className="container lp-frame-wrap" aria-hidden="true">
                <div className="lp-frame">
                    <div className="lp-frame-bar"><span /><span /><span /><div>quotra.app/dashboard</div></div>
                    <div className="lp-frame-body">
                        <aside>
                            {['Dashboard', 'Markets', 'Portfolio', 'Insights', 'Alerts', 'AI Advisor'].map((l, i) => <div key={l} className={i === 0 ? 'on' : ''}>{l}</div>)}
                        </aside>
                        <div className="lp-frame-main">
                            <div className="lp-frame-greet">Good morning, Priya</div>
                            <div className="lp-kpis">
                                <div><span>Portfolio value</span><b>$128,420.55</b><em className="up">+$2,184.10 today</em></div>
                                <div><span>Total return</span><b className="up">+18.4%</b><em>since first buy</em></div>
                                <div><span>Health score</span><b>86<small>/100</small></b><i><s style={{ width: '86%' }} /></i></div>
                            </div>
                            <div className="lp-frame-chart"><Spark d={CURVE} /></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Exchanges */}
            <section className="container lp-ex">
                <span>Covering</span>
                {['NYSE', 'NASDAQ', 'NSE', 'BSE', 'LSE', 'TSX'].map((x) => <b key={x}>{x}</b>)}
            </section>

            {/* Pillars */}
            <section className="lp-section lp-pillars-wrap" id="why">
                <div className="container">
                    <h2 className="lp-h2 center">Everything your portfolio <em>runs on</em></h2>
                    <div className="lp-pillars">
                        {PILLARS.map((p, i) => (
                            <article key={p.title} className="lp-pillar">
                                <span className="lp-pillar-num">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{p.title}</h3>
                                <p>{p.body}</p>
                                <hr />
                                <p className="lp-so">{p.so}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product tour */}
            <section className="container lp-section" id="product">
                <h2 className="lp-h2 center">One place, <em>three habits</em></h2>
                <p className="lp-lead center">Track, monitor and understand — the three things every investor does, done properly.</p>
                <div className="lp-tour">
                    <div className="lp-tabs" role="tablist" aria-label="Product areas">
                        {TABS.map((t) => (
                            <button
                                key={t.key}
                                role="tab"
                                aria-selected={tab === t.key}
                                className={tab === t.key ? 'on' : ''}
                                onClick={() => setTab(t.key)}
                            >
                                <small>{t.kicker}</small>{t.label}
                            </button>
                        ))}
                    </div>
                    <div className="lp-tour-body" role="tabpanel">
                        <div className="lp-tour-copy" key={`c-${tab}`}>
                            <h3>{active.title} <em>{active.em}</em></h3>
                            <p>{active.body}</p>
                            <div className="lp-tour-stats">
                                {active.stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}
                            </div>
                        </div>
                        <div className="lp-tour-view" key={`v-${tab}`}><View /></div>
                    </div>
                </div>
            </section>

            {/* Manifesto band */}
            <section className="lp-band">
                <div className="container lp-band-inner">
                    <p className="lp-quote">
                        “Investing shouldn't feel like flying a cockpit. It should feel like
                        <em> reading a well-kept ledger</em>.”<sup>[1]</sup>
                    </p>
                    <p className="lp-note">[1] The principle every screen in Quotra is designed around: fewer numbers, the right numbers, and nothing that asks you to trade.</p>
                    <div className="lp-band-stats">
                        <div><b>10,000+</b><span>tickers you can track</span></div>
                        <div><b>Hourly</b><span>alert evaluation</span></div>
                        <div><b>10 years</b><span>of price history</span></div>
                        <div><b>$0</b><span>to get started</span></div>
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="container lp-section" id="pricing">
                <h2 className="lp-h2 center">Simple, <em>honest</em> pricing</h2>
                <p className="lp-lead center">Start free. Upgrade when your portfolio needs more. Cancel any time.</p>
                <div className="lp-plans">
                    {PLANS.map((p) => (
                        <div key={p.name} className={`lp-plan ${p.featured ? 'featured' : ''}`}>
                            <div className="lp-plan-top">
                                <h3>{p.name}</h3>
                                {p.featured && <span className="lp-plan-tag">Most complete</span>}
                            </div>
                            <p className="lp-plan-blurb">{p.blurb}</p>
                            <div className="lp-plan-price"><b>{p.price}</b><span>{p.note}</span></div>
                            <Link to={user ? '/pricing' : '/register'} className={`btn ${p.featured ? 'btn-accent' : 'btn-secondary'}`}>
                                {p.price === '$0' ? 'Start for free' : `Choose ${p.name}`}
                            </Link>
                            <ul>{p.features.map((f) => <li key={f}><IconCheck size={15} />{f}</li>)}</ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section className="container lp-section lp-faq-wrap" id="faq">
                <div>
                    <h2 className="lp-h2">Questions, <em>answered</em></h2>
                    <p className="lp-lead">Anything else? Ask the AI Advisor once you're inside — it's included on every paid plan.</p>
                </div>
                <div className="lp-faq">
                    {FAQS.map((f, i) => {
                        const open = openFaq === i;
                        return (
                            <div key={f.q} className={`lp-faq-item ${open ? 'open' : ''}`}>
                                <button className="lp-faq-q" aria-expanded={open} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(open ? null : i)}>
                                    {f.q}<IconPlus size={18} />
                                </button>
                                <div id={`faq-${i}`} className="lp-faq-a" role="region" hidden={!open}><p>{f.a}</p></div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Final CTA */}
            <section className="container lp-final">
                <h2>Your portfolio, <em>in focus.</em></h2>
                <p>Set up in a minute. Free for as long as you like.</p>
                <div className="lp-ctas">
                    <Link to={cta.to} className="btn btn-accent btn-lg">{cta.label} <IconArrowRight size={16} /></Link>
                    {!user && <Link to="/login" className="btn btn-secondary btn-lg">Log in</Link>}
                </div>
            </section>

            {/* Footer */}
            <footer className="lp-footer">
                <div className="container lp-footer-grid">
                    <div className="lp-footer-brand">
                        <Logo size={26} />
                        <p>Quote it. Track it. Own it.</p>
                    </div>
                    <div><h4>Product</h4><a href="#product">Tour</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></div>
                    <div><h4>Account</h4><Link to="/login">Log in</Link><Link to="/register">Create account</Link></div>
                    <div><h4>Company</h4><a href="#why">Why Quotra</a><a href="#faq">Security</a></div>
                </div>
                <div className="container lp-footer-bottom">
                    <span>© {new Date().getFullYear()} Quotra, Inc.</span>
                    <span>Market data is for information only and is not investment advice.</span>
                </div>
                <div className="lp-wordmark" aria-hidden="true">Quotra</div>
            </footer>
        </div>
    );
};

export default Landing;
