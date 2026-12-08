import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { fetchAlerts, fetchPortfolio, fetchStockSentiment } from '../services/api';
import './Insights.css';

const Insights = () => {
    const [alerts, setAlerts] = useState<any[]>([]);
    const [signals, setSignals] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getInsights = async () => {
            try {
                // Fetch alerts
                const alertsRes = await fetchAlerts(20);
                setAlerts(alertsRes.data?.alerts || alertsRes.data || []);

                // Fetch portfolio to get top symbols for sentiment analysis
                const portfolioRes = await fetchPortfolio();
                const holdings = portfolioRes.data || [];
                
                // Get top 2 holdings by value
                const topSymbols = holdings
                    .sort((a: any, b: any) => (b.currentPrice * b.quantity) - (a.currentPrice * a.quantity))
                    .slice(0, 2)
                    .map((h: any) => h.symbol);

                // If portfolio is empty, fallback to some popular symbols
                const symbolsToAnalyze = topSymbols.length > 0 ? topSymbols : ['AAPL', 'MSFT'];

                const sentiments = await Promise.all(symbolsToAnalyze.map((sym: string) => fetchStockSentiment(sym).catch(() => null)));
                
                const generatedSignals: any[] = [];
                sentiments.forEach(res => {
                    if (res && res.success && res.details) {
                        res.details.forEach((detail: any) => {
                            let tagClass = 'tag-info';
                            if (detail.sentiment === 'bullish') tagClass = 'tag-bull';
                            if (detail.sentiment === 'bearish') tagClass = 'tag-warn';

                            generatedSignals.push({
                                tag: `${detail.sentiment.charAt(0).toUpperCase() + detail.sentiment.slice(1)} Signal`,
                                tagClass,
                                title: detail.headline,
                                body: `AI Analysis indicates a ${detail.sentiment} trend for ${res.symbol} based on recent market activity with a confidence score of ${(detail.score * 100).toFixed(0)}%.`,
                                meta: 'Quotra AI · Real-time'
                            });
                        });
                    }
                });

                setSignals(generatedSignals);
            } catch (err) {
                console.error('Error fetching insights:', err);
            } finally {
                setLoading(false);
            }
        };
        getInsights();
    }, []);

    if (loading) {
        return (
            <div className="insights-page">
                <div className="page-head"><div><div className="skeleton" style={{ width: 180, height: 32 }} /><div className="skeleton" style={{ width: 360, height: 16, marginTop: 12 }} /></div></div>
                <div className="ins-grid">{[0, 1, 2].map((i) => <div key={i} className="skeleton" style={{ height: 180, borderRadius: 16 }} />)}</div>
            </div>
        );
    }

    return (
        <div className="insights-page">
            <header className="page-head">
                <div>
                    <span className="eyebrow">Signal detection</span>
                    <h1>Insights</h1>
                    <p>AI-generated market signals and every alert your rules have triggered, in one feed.</p>
                </div>
            </header>

            <section className="ins-section" aria-label="AI signals">
                <div className="ins-section-head">
                    <h2 className="card-title">AI signals</h2>
                    <span className="small-text">{signals.length} active</span>
                </div>
                {signals.length > 0 ? (
                    <div className="ins-grid">
                        {signals.map((s, i) => (
                            <article className="ins-card reveal" key={`sig-${i}`}>
                                <div className={`ins-tag ${s.tagClass}`}>{s.tag}</div>
                                <h3 className="ins-title">{s.title}</h3>
                                <p className="ins-body">{s.body}</p>
                                <div className="ins-meta">{s.meta}</div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <strong>No AI signals right now</strong>
                        <span>Signals appear here when the engine spots notable moves across your watchlist and holdings.</span>
                    </div>
                )}
            </section>

            <section className="ins-section" aria-label="Triggered alerts">
                <div className="ins-section-head">
                    <h2 className="card-title">Triggered alerts</h2>
                    <Link to="/alerts" className="small-text ins-link">Manage rules →</Link>
                </div>
                {alerts.length > 0 ? (
                    <div className="ins-feed">
                        {alerts.map((a, i) => (
                            <article className="ins-feed-item reveal" key={`alt-${a.id || i}`}>
                                <span className="ins-feed-dot" aria-hidden="true" />
                                <div className="ins-feed-body">
                                    <div className="ins-feed-top">
                                        <b>{a.symbol}</b>
                                        <span className="ins-tag tag-info">{a.alertType || 'System alert'}</span>
                                        <time className="ins-meta">{new Date(a.timestamp || a.createdAt).toLocaleString()}</time>
                                    </div>
                                    <p className="ins-body">{a.message}</p>
                                    {a.reason && <p className="ins-reason">{a.reason}</p>}
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <strong>No alerts triggered yet</strong>
                        <span>When one of your alert rules fires, it shows up here and in the notification bell.</span>
                        <Link to="/alerts" className="btn btn-secondary btn-sm">Create an alert rule</Link>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Insights;
