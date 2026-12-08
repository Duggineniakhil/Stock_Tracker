import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/layout/Logo';
import {
    IconArrowRight, IconBell, IconCheck, IconHistory, IconPie, IconPlus, IconPulse, IconShield, IconSpark,
} from '../components/ui/Icons';
import './Landing.css';

const TICKER = [
    ['AAPL', '189.42', '+1.24%'], ['TSLA', '242.18', '-0.87%'], ['GOOGL', '141.55', '+2.01%'],
    ['MSFT', '378.90', '+0.63%'], ['NVDA', '875.40', '+3.12%'], ['AMZN', '183.75', '-0.44%'],
    ['META', '512.30', '+1.88%'], ['NFLX', '628.90', '-1.10%'], ['RELIANCE', '2,841', '+0.92%'], ['TCS', '3,920', '+1.45%'],
];

const PLANS = [
    { name: 'Free', price: '$0', blurb: 'Everything you need to start tracking.', features: ['5 portfolio holdings', '3 active alerts', 'Real-time price tracking', 'Basic analytics'] },
    { name: 'Student', price: '$4.99', blurb: 'For learners building their first portfolio.', features: ['20 portfolio holdings', '10 active alerts', 'AI Advisor (50 msgs/mo)', 'News sentiment analysis'] },
    { name: 'Pro', price: '$12.99', blurb: 'Unlimited power for serious investors.', features: ['Unlimited holdings', 'Unlimited alerts', 'Full AI Advisor access', 'Custom health reports'], featured: true },
];

const FAQS = [
    { q: 'Is Quotra free to use?', a: 'Yes. The free plan covers real-time quotes, a portfolio tracker, and basic watchlists. Paid plans unlock AI insights, more alerts, and extended history.' },
    { q: 'Do I need to connect my broker?', a: "No. Quotra is a tracking and insights tool — you enter your holdings yourself. We never connect to your brokerage or execute trades." },
    { q: 'Which markets does Quotra cover?', a: 'NSE, BSE, NYSE, NASDAQ and several other global exchanges, with more added based on user requests.' },
    { q: 'How real-time is the data?', a: 'Free plan data may be delayed by up to 15 minutes. Paid plans get live price updates during market hours.' },
    { q: 'Is my data safe?', a: "We never store brokerage credentials. Your portfolio data is encrypted and never shared with third parties." },
];

/* A static product preview rendered in HTML/SVG — crisp at any size, no screenshots to maintain */
const ProductPreview = () => (
    <div className="lp-preview" aria-hidden="true">
        <div className="lp-window">
            <div className="lp-window-bar">
                <span /><span /><span />
                <div className="lp-url">app.quotra.io/dashboard</div>
            </div>
            <div className="lp-window-body">
                <aside className="lp-side">
                    {['Dashboard', 'Markets', 'Portfolio', 'Insights', 'Alerts', 'AI Advisor'].map((l, i) => (
                        <div key={l} className={`lp-side-item ${i === 0 ? 'on' : ''}`}><i />{l}</div>
                    ))}
                </aside>
                <div className="lp-main">
                    <div className="lp-row">
                        <div className="lp-stat big">
                            <div className="lp-k">Portfolio value</div>
                            <div className="lp-v">$128,420.55</div>
                            <div className="lp-d up">▲ $2,184.10 (1.73%) today</div>
                        </div>
                        <div className="lp-stat"><div className="lp-k">Health score</div><div className="lp-v sm">86<span>/100</span></div><div className="lp-meter"><b style={{ width: '86%' }} /></div></div>
                        <div className="lp-stat"><div className="lp-k">Active alerts</div><div className="lp-v sm">7</div><div className="lp-d muted">2 triggered today</div></div>
                    </div>
                    <div className="lp-chart">
                        <div className="lp-chart-head">
                            <span>Performance</span>
                            <div className="lp-tabs"><b>1D</b><b className="on">1M</b><b>1Y</b><b>All</b></div>
                        </div>
                        <svg viewBox="0 0 600 170" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="lpfill" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stopColor="#10e39a" stopOpacity="0.35" />
                                    <stop offset="1" stopColor="#10e39a" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            {[40, 85, 130].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" />)}
                            <path d="M0 140 C40 132 60 120 90 124 S150 100 180 104 S240 80 270 92 S330 60 360 70 S420 40 450 52 S520 30 545 24 S590 18 600 14 L600 170 L0 170Z" fill="url(#lpfill)" />
                            <path d="M0 140 C40 132 60 120 90 124 S150 100 180 104 S240 80 270 92 S330 60 360 70 S420 40 450 52 S520 30 545 24 S590 18 600 14" fill="none" stroke="#10e39a" strokeWidth="2" />
                            <circle cx="545" cy="24" r="4" fill="#10e39a" />
                        </svg>
                    </div>
                    <div className="lp-holdings">
                        {[['NVDA', 'NVIDIA Corp.', '875.40', '+3.12%'], ['AAPL', 'Apple Inc.', '189.42', '+1.24%'], ['TSLA', 'Tesla, Inc.', '242.18', '-0.87%']].map(([s, n, p, c]) => (
                            <div key={s} className="lp-h">
                                <span className="lp-sym">{s.slice(0, 2)}</span>
                                <div><b>{s}</b><small>{n}</small></div>
                                <span className="lp-p">${p}</span>
                                <span className={`chip ${c.startsWith('-') ? 'dn' : 'up'}`}>{c}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
        <div className="lp-float lp-float-a">
            <IconBell size={16} />
            <div><b>NVDA crossed $870</b><small>Price alert · just now</small></div>
        </div>
        <div className="lp-float lp-float-b">
            <IconSpark size={16} />
            <div><b>Tech is 62% of your portfolio</b><small>AI Advisor suggests diversifying</small></div>
        </div>
    </div>
);

const Landing = () => {
    const { user } = useAuth();
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const primaryCta = user
        ? { to: '/dashboard', label: 'Open dashboard' }
        : { to: '/register', label: 'Start for free' };

    return (
        <div className="lp">
            {/* ── Marketing nav ── */}
            <header className={`lp-nav ${scrolled ? 'scrolled' : ''}`}>
                <div className="container lp-nav-inner">
                    <Link to="/" aria-label="Quotra home"><Logo size={26} /></Link>
                    <nav className="lp-nav-links" aria-label="Sections">
                        <a href="#features">Features</a>
                        <a href="#how-it-works">How it works</a>
                        <a href="#pricing">Pricing</a>
                        <a href="#faq">FAQ</a>
                    </nav>
                    <div className="lp-nav-cta">
                        {user ? (
                            <Link to="/dashboard" className="btn btn-primary btn-sm">Dashboard</Link>
                        ) : (
                            <>
                                <Link to="/login" className="lp-login">Log in</Link>
                                <Link to="/register" className="btn btn-primary btn-sm">Get started</Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* ── Hero ── */}
            <section className="lp-hero">
                <div className="lp-hero-bg" aria-hidden="true">
                    <div className="lp-grid" />
                    <div className="lp-glow" />
                </div>
                <div className="container lp-hero-inner">
                    <a href="#features" className="lp-announce">
                        <span className="lp-announce-tag">New</span>
                        AI Advisor now explains every portfolio move
                        <IconArrowRight size={14} />
                    </a>
                    <h1 className="lp-title">
                        <span className="g-text">Your portfolio,</span><br />
                        <span className="g-accent">finally in focus.</span>
                    </h1>
                    <p className="lp-sub">
                        Live quotes, portfolio analytics, smart alerts and an AI advisor — in one calm,
                        fast workspace built for investors who want clarity, not noise.
                    </p>
                    <div className="lp-hero-ctas">
                        <Link to={primaryCta.to} className="btn btn-primary btn-lg">
                            {primaryCta.label} <IconArrowRight size={16} />
                        </Link>
                        <a href="#how-it-works" className="btn btn-secondary btn-lg">See how it works</a>
                    </div>
                    <div className="lp-trust">
                        <span><IconCheck size={14} /> Free forever plan</span>
                        <span><IconCheck size={14} /> No card required</span>
                        <span><IconCheck size={14} /> Set up in 60 seconds</span>
                    </div>
                    <ProductPreview />
                </div>
            </section>

            {/* ── Ticker ── */}
            <div className="lp-ticker" aria-label="Sample market prices">
                <div className="lp-ticker-track">
                    {[...TICKER, ...TICKER].map(([s, p, c], i) => (
                        <span key={i} className="lp-tick">
                            <b>{s}</b><span className="num">{p}</span>
                            <span className={c.startsWith('-') ? 'dn' : 'up'}>{c}</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* ── Exchanges ── */}
            <section className="container lp-logos">
                <p>Coverage across the world's major exchanges</p>
                <div className="lp-logo-row">
                    {['NYSE', 'NASDAQ', 'NSE', 'BSE', 'LSE', 'TSX'].map((x) => <span key={x}>{x}</span>)}
                </div>
            </section>

            {/* ── Features bento ── */}
            <section className="container lp-section" id="features">
                <div className="lp-section-head">
                    <span className="eyebrow">Features</span>
                    <h2>Everything you need.<br /><span className="muted-h">Nothing you don't.</span></h2>
                    <p>A focused toolkit that turns market data into decisions — without the clutter of a trading terminal.</p>
                </div>

                <div className="lp-bento">
                    <article className="lp-cell span-2">
                        <div className="lp-cell-icon"><IconPulse /></div>
                        <h3>Live quotes, everywhere</h3>
                        <p>Real-time prices from NSE, BSE, NYSE, NASDAQ and more — streamed into a watchlist that updates as the market moves.</p>
                        <div className="lp-mini-quotes" aria-hidden="true">
                            {TICKER.slice(0, 4).map(([s, p, c]) => (
                                <div key={s}><b>{s}</b><span className="num">{p}</span><span className={`chip ${c.startsWith('-') ? 'dn' : 'up'}`}>{c}</span></div>
                            ))}
                        </div>
                    </article>
                    <article className="lp-cell">
                        <div className="lp-cell-icon"><IconSpark /></div>
                        <h3>AI Advisor</h3>
                        <p>Ask anything about your holdings and get clear, contextual answers in plain language.</p>
                        <div className="lp-mini-chat" aria-hidden="true">
                            <span className="q">Am I too concentrated in tech?</span>
                            <span className="a">Tech is 62% of your value. Consider adding healthcare or index exposure.</span>
                        </div>
                    </article>
                    <article className="lp-cell">
                        <div className="lp-cell-icon"><IconPie /></div>
                        <h3>Portfolio analytics</h3>
                        <p>P&amp;L, allocation and performance across every holding, at a glance.</p>
                        <div className="lp-mini-alloc" aria-hidden="true">
                            <i style={{ width: '46%', background: '#10e39a' }} />
                            <i style={{ width: '24%', background: '#4f8cff' }} />
                            <i style={{ width: '18%', background: '#e8590c' }} />
                            <i style={{ width: '12%', background: '#ffc042' }} />
                        </div>
                    </article>
                    <article className="lp-cell">
                        <div className="lp-cell-icon"><IconBell /></div>
                        <h3>Smart alerts</h3>
                        <p>Get notified the moment a stock crosses the price you care about.</p>
                    </article>
                    <article className="lp-cell">
                        <div className="lp-cell-icon"><IconShield /></div>
                        <h3>Health score</h3>
                        <p>A live score for diversification, volatility and performance.</p>
                    </article>
                    <article className="lp-cell">
                        <div className="lp-cell-icon"><IconHistory /></div>
                        <h3>Deep history</h3>
                        <p>Up to 10 years of clean, readable price history with indicators.</p>
                    </article>
                </div>
            </section>

            {/* ── How it works ── */}
            <section className="container lp-section" id="how-it-works">
                <div className="lp-section-head">
                    <span className="eyebrow">How it works</span>
                    <h2>From sign-up to insight<br /><span className="muted-h">in three steps.</span></h2>
                </div>
                <div className="lp-steps">
                    {[
                        ['Create your account', 'Sign up in under a minute with email or Google. No credit card, no paperwork.'],
                        ['Build your watchlist', 'Search any stock, ETF or index and add your holdings to start tracking live.'],
                        ['Stay a step ahead', 'Get real-time moves, smart alerts and AI insights delivered as they happen.'],
                    ].map(([t, d], i) => (
                        <div key={t} className="lp-step">
                            <span className="lp-step-n">0{i + 1}</span>
                            <h3>{t}</h3>
                            <p>{d}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Pricing ── */}
            <section className="container lp-section" id="pricing">
                <div className="lp-section-head center">
                    <span className="eyebrow">Pricing</span>
                    <h2>Simple pricing that grows with you</h2>
                    <p>Start free. Upgrade when you need more power. Cancel anytime.</p>
                </div>
                <div className="lp-plans">
                    {PLANS.map((p) => (
                        <div key={p.name} className={`lp-plan ${p.featured ? 'featured' : ''}`}>
                            {p.featured && <span className="lp-plan-badge">Most powerful</span>}
                            <h3>{p.name}</h3>
                            <p className="lp-plan-blurb">{p.blurb}</p>
                            <div className="lp-plan-price"><span className="num">{p.price}</span>{p.price !== '$0' && <small>/month</small>}</div>
                            <Link to={user ? '/pricing' : '/register'} className={`btn ${p.featured ? 'btn-primary' : 'btn-secondary'}`}>
                                {p.price === '$0' ? 'Start for free' : `Choose ${p.name}`}
                            </Link>
                            <ul>
                                {p.features.map((f) => <li key={f}><IconCheck size={15} />{f}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="container lp-section lp-faq-wrap" id="faq">
                <div className="lp-section-head">
                    <span className="eyebrow">FAQ</span>
                    <h2>Questions,<br /><span className="muted-h">answered.</span></h2>
                    <p>Can't find what you're looking for? Ask the AI Advisor once you're inside.</p>
                </div>
                <div className="lp-faq">
                    {FAQS.map((f, i) => {
                        const open = openFaq === i;
                        return (
                            <div key={f.q} className={`lp-faq-item ${open ? 'open' : ''}`}>
                                <button
                                    className="lp-faq-q"
                                    aria-expanded={open}
                                    aria-controls={`faq-${i}`}
                                    onClick={() => setOpenFaq(open ? null : i)}
                                >
                                    {f.q}
                                    <IconPlus size={16} />
                                </button>
                                <div id={`faq-${i}`} className="lp-faq-a" role="region" hidden={!open}>
                                    <p>{f.a}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ── Final CTA ── */}
            <section className="container">
                <div className="lp-cta">
                    <div className="lp-cta-glow" aria-hidden="true" />
                    <h2>Take control of your portfolio today.</h2>
                    <p>Join investors who check Quotra before they check the news.</p>
                    <div className="lp-hero-ctas">
                        <Link to={primaryCta.to} className="btn btn-primary btn-lg">{primaryCta.label} <IconArrowRight size={16} /></Link>
                        {!user && <Link to="/login" className="btn btn-secondary btn-lg">Log in</Link>}
                    </div>
                </div>
            </section>

            {/* ── Footer ── */}
            <footer className="lp-footer">
                <div className="container lp-footer-grid">
                    <div className="lp-footer-brand">
                        <Logo size={24} />
                        <p>Quote it. Track it. Own it.<br />Portfolio intelligence for everyday investors.</p>
                    </div>
                    <div>
                        <h4>Product</h4>
                        <a href="#features">Features</a>
                        <a href="#pricing">Pricing</a>
                        <a href="#faq">FAQ</a>
                    </div>
                    <div>
                        <h4>App</h4>
                        <Link to="/login">Log in</Link>
                        <Link to="/register">Create account</Link>
                        <Link to="/markets">Markets</Link>
                    </div>
                    <div>
                        <h4>Company</h4>
                        <a href="#how-it-works">How it works</a>
                        <a href="#faq">Security</a>
                    </div>
                </div>
                <div className="container lp-footer-bottom">
                    <span>© {new Date().getFullYear()} Quotra, Inc. All rights reserved.</span>
                    <span>Market data for informational purposes only. Not investment advice.</span>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
