import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { fetchPortfolioSummary, fetchPortfolio, fetchPortfolioHistory, fetchStockHistory, fetchPortfolioHealth } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { chartTheme } from '../utils/chartTheme';
import InsightCard from '../components/ai/InsightCard';
import { Chart, registerables } from 'chart.js';
import './Dashboard.css';

Chart.register(...registerables);

const CHART_FONT = { family: 'Inter', size: 11 };

const Dashboard = () => {
    const { user } = useAuth();
    const [summary, setSummary] = useState<any | null>(null);
    const [healthScore, setHealthScore] = useState<number | null>(null);
    const [holdings, setHoldings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [chartLoading, setChartLoading] = useState(false);

    // Chart state
    const [history, setHistory] = useState<any[]>([]);
    const [range, setRange] = useState('1mo');
    const chartInstance = useRef<any | null>(null);
    const chartRef = useRef<HTMLCanvasElement | null>(null);
    const [benchmarkData, setBenchmarkData] = useState<any[]>([]);
    const [showBenchmark, setShowBenchmark] = useState(false);
    const { theme } = useTheme();

    const loadHistory = async (newRange: string) => {
        setChartLoading(true);
        try {
            const [pRes, bRes] = await Promise.all([
                fetchPortfolioHistory(newRange),
                fetchStockHistory('^GSPC', newRange)
            ]);
            setHistory(pRes.data || []);
            setBenchmarkData(bRes.data || []);
        } catch (err) {
            console.error('Error fetching history:', err);
        } finally {
            setChartLoading(false);
        }
    };

    const loadSummary = async () => {
        try {
            const [sRes, hRes] = await Promise.all([
                fetchPortfolioSummary(),
                fetchPortfolioHealth()
            ]);
            setSummary(sRes.data);
            setHealthScore(hRes.data.score);
        } catch (err) {
            console.error('Error fetching dashboard summary:', err);
        }
    };

    useEffect(() => {
        const getDashboardData = async () => {
            try {
                loadSummary();
                const portfolioRes = await fetchPortfolio();
                const sortedHoldings = [...portfolioRes.data].sort((a, b) =>
                    (b.currentPrice * b.quantity) - (a.currentPrice * a.quantity)
                ).slice(0, 6);
                setHoldings(sortedHoldings);
                loadHistory(range);
            } catch (err) {
                console.error('Failed to fetch dashboard data', err);
                setLoadError("We couldn't load your portfolio right now. Please refresh the page to try again.");
            } finally {
                setLoading(false);
            }
        };

        getDashboardData();

        return () => {
            chartInstance.current?.destroy();
            chartInstance.current = null;
        };
    }, []);

    // Render Chart
    useEffect(() => {
        if (!chartLoading && history.length > 0 && chartRef.current) {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }

            const ctx = chartRef.current.getContext('2d');
            if (!ctx) return;
            const gradient = ctx.createLinearGradient(0, 0, 0, 300);

            // Determine if overall history trend is positive
            const isTrendPositive = history.length > 1 ? history[history.length - 1].value >= history[0].value : true;
            const ct = chartTheme(theme);
            const color = isTrendPositive ? ct.up : ct.down;

            gradient.addColorStop(0, `rgba(${color}, 0.1)`);
            gradient.addColorStop(1, `rgba(${color}, 0)`);

            chartInstance.current = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: history.map(h => {
                        const d = new Date(h.date);
                        return range === '1d' ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString([], { month: 'short', day: 'numeric' });
                    }),
                    datasets: [{
                        label: 'Portfolio Value',
                        data: history.map(h => h.value),
                        borderColor: `rgb(${color})`,
                        backgroundColor: gradient,
                        fill: true,
                        tension: 0.35,
                        pointRadius: 0,
                        pointHoverRadius: 5,
                        pointHoverBackgroundColor: `rgb(${color})`,
                        pointHoverBorderColor: ct.pointBorder,
                        pointHoverBorderWidth: 2,
                        borderWidth: 2,
                        yAxisID: 'y'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            backgroundColor: ct.tooltipBg,
                            titleColor: ct.tooltipTitle,
                            bodyColor: ct.tooltipBody,
                            borderColor: ct.tooltipBorder,
                            borderWidth: 1,
                            cornerRadius: 10,
                            padding: 12,
                            titleFont: { family: 'Inter', size: 12 },
                            bodyFont: { family: 'Inter', size: 13, weight: 600 },
                            displayColors: true,
                            callbacks: {
                                label: (context) => {
                                    const val = context.parsed.y;
                                    const label = context.dataset.label || '';
                                    if (val === null) return '';
                                    return `${label}: ${label.includes('Benchmark') || label.includes('Perf') ? val.toFixed(2) + '%' : '$' + val.toLocaleString()}`;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            border: { display: false },
                            ticks: { color: ct.tick, maxTicksLimit: 6, maxRotation: 0, font: CHART_FONT }
                        },
                        y: {
                            position: 'right',
                            grid: { color: ct.grid },
                            border: { display: false },
                            ticks: { color: ct.tick, maxTicksLimit: 5, font: CHART_FONT }
                        }
                    },
                    interaction: {
                        intersect: false,
                        mode: 'nearest'
                    }
                }
            });

            if (showBenchmark && benchmarkData.length > 0) {
                // Normalize both to percentage change from start
                const pStart = history[0].value;
                const bStart = benchmarkData[0].price;

                const pNorm = history.map(h => ((h.value - pStart) / pStart) * 100);
                const bNorm = benchmarkData.map(b => ((b.price - bStart) / bStart) * 100);

                chartInstance.current.data.datasets = [
                    {
                        label: 'Portfolio Perf.',
                        data: pNorm,
                        borderColor: `rgb(${color})`,
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        tension: 0.35,
                        pointRadius: 0
                    },
                    {
                        label: 'S&P 500 Benchmark',
                        data: bNorm,
                        borderColor: ct.benchmark,
                        borderDash: [4, 4],
                        borderWidth: 1.5,
                        tension: 0.35,
                        pointRadius: 0
                    }
                ];
                chartInstance.current.options.scales.y.ticks = {
                    ...chartInstance.current.options.scales.y.ticks,
                    callback: (v: any) => v + '%'
                };
            }

            chartInstance.current.update();
        }
    }, [history, chartLoading, range, showBenchmark, benchmarkData, theme]);

    const handleRangeChange = (r: string) => {
        setRange(r);
        loadHistory(r);
    };

    if (loading) {
        return (
            <div className="dash">
                <div className="page-head">
                    <div>
                        <div className="skeleton" style={{ width: 220, height: 32 }} />
                        <div className="skeleton" style={{ width: 320, height: 16, marginTop: 12 }} />
                    </div>
                </div>
                <div className="dash-kpis">
                    {[0, 1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 116, borderRadius: 16 }} />)}
                </div>
                <div className="skeleton" style={{ height: 380, borderRadius: 16, marginTop: 16 }} />
            </div>
        );
    }

    const totalValue = summary?.totalCurrentValue || 0;
    const totalPL = summary?.totalProfitLoss || 0;
    const totalInvested = summary?.totalInvestment || 0;
    const totalReturnPercent = summary?.totalProfitLossPercent || 0;
    const isPositive = totalReturnPercent >= 0;
    const hasHoldings = holdings.length > 0;
    const scoreClass = healthScore === null ? 'muted' : healthScore > 70 ? 'up' : healthScore > 40 ? 'warning' : 'dn';
    const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    const firstName = user?.name?.split(' ')[0];
    const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <div className="dash">
            <header className="page-head">
                <div>
                    <span className="eyebrow">{today}</span>
                    <h1>{greeting}{firstName && <>, <em>{firstName}</em></>}</h1>
                    <p>Here's how your portfolio is doing today.</p>
                </div>
                <div className="dash-actions">
                    <Link to="/markets" className="btn btn-secondary btn-sm">Explore markets</Link>
                    <Link to="/portfolio?add=1" className="btn btn-accent btn-sm">+ Add holding</Link>
                </div>
            </header>

            {loadError && <div className="alert-banner error" role="alert">{loadError}</div>}

            <section className="dash-kpis" aria-label="Portfolio summary">
                <div className="card kpi kpi-hero">
                    <div className="kpi-label">Portfolio value</div>
                    <div className="kpi-value">${fmt(totalValue)}</div>
                    {hasHoldings ? (
                        <div className={`kpi-sub ${isPositive ? 'up' : 'dn'}`}>
                            {isPositive ? '▲' : '▼'} {isPositive ? '+' : '-'}${fmt(Math.abs(totalPL))} ({isPositive ? '+' : ''}{totalReturnPercent.toFixed(2)}%)
                            <span className="muted"> all time</span>
                        </div>
                    ) : <div className="kpi-sub muted">No holdings yet</div>}
                </div>
                <div className="card kpi">
                    <div className="kpi-label">Invested</div>
                    <div className="kpi-value sm">${fmt(totalInvested)}</div>
                    <div className="kpi-sub muted">Total cost basis</div>
                </div>
                <div className="card kpi">
                    <div className="kpi-label">Health score</div>
                    {hasHoldings ? (
                        <>
                            <div className="kpi-value sm">
                                <span className={scoreClass}>{healthScore ?? '--'}</span>
                                <span className="kpi-unit">/100</span>
                            </div>
                            <div className="kpi-meter" aria-hidden="true">
                                <b className={scoreClass} style={{ width: `${healthScore ?? 0}%` }} />
                            </div>
                        </>
                    ) : <div className="kpi-sub muted">Add holdings to get a score</div>}
                </div>
                <div className="card kpi">
                    <div className="kpi-label">Holdings</div>
                    <div className="kpi-value sm">{summary?.totalHoldings ?? holdings.length}</div>
                    <Link to="/portfolio" className="kpi-link">View portfolio →</Link>
                </div>
            </section>

            <div className="dash-grid">
                <section className="card dash-chart-card" aria-label="Performance">
                    <div className="dash-card-head">
                        <div>
                            <h2 className="card-title">Performance</h2>
                            <p className="small-text">{showBenchmark ? 'Return vs. S&P 500 (%)' : 'Portfolio value over time'}</p>
                        </div>
                        <div className="dash-controls">
                            <button
                                className={`seg-toggle ${showBenchmark ? 'on' : ''}`}
                                onClick={() => setShowBenchmark(!showBenchmark)}
                                aria-pressed={showBenchmark}
                                disabled={!hasHoldings}
                            >
                                <span className="seg-dot" /> vs S&amp;P 500
                            </button>
                            <div className="seg" role="group" aria-label="Time range">
                                {['1w', '1mo', '6mo', '1y'].map(r => (
                                    <button
                                        key={r}
                                        className={range === r ? 'on' : ''}
                                        onClick={() => handleRangeChange(r)}
                                        aria-pressed={range === r}
                                        disabled={!hasHoldings}
                                    >
                                        {r === '1mo' ? '1M' : r === '6mo' ? '6M' : r.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="dash-chart">
                        <canvas ref={chartRef}></canvas>
                        {chartLoading && <div className="dash-chart-msg"><span className="skeleton" /></div>}
                        {!chartLoading && history.length === 0 && (
                            <div className="dash-chart-msg">
                                {hasHoldings ? 'No price history for this range yet' : 'Your performance chart will appear here'}
                            </div>
                        )}
                    </div>
                </section>

                <aside className="dash-side">
                    <InsightCard hasHoldings={hasHoldings} />
                </aside>
            </div>

            <section className="dash-holdings" aria-label="Top holdings">
                <div className="dash-section-head">
                    <h2 className="card-title">Top holdings</h2>
                    {hasHoldings && <Link to="/portfolio" className="dash-more">See all →</Link>}
                </div>
                {hasHoldings ? (
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Symbol</th>
                                    <th className="r">Shares</th>
                                    <th className="r">Price</th>
                                    <th className="r">Value</th>
                                    <th className="r">Return</th>
                                </tr>
                            </thead>
                            <tbody>
                                {holdings.map((h, i) => {
                                    const up = (h.profitLossPercent ?? 0) >= 0;
                                    return (
                                        <tr key={h.id || i}>
                                            <td>
                                                <Link to={`/stock/${h.symbol}`} className="sym-cell" aria-label={`View ${h.symbol} details`}>
                                                    <span className="sym-badge">{h.symbol.slice(0, 2)}</span>
                                                    <b>{h.symbol}</b>
                                                </Link>
                                            </td>
                                            <td className="r muted">{h.quantity}</td>
                                            <td className="r">${h.currentPrice?.toFixed(2)}</td>
                                            <td className="r">${fmt((h.currentPrice || 0) * h.quantity)}</td>
                                            <td className="r">
                                                <span className={`chip ${up ? 'up' : 'dn'}`}>
                                                    {up ? '+' : ''}{h.profitLossPercent?.toFixed(2)}%
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="empty-state">
                        <strong>Your portfolio is empty</strong>
                        <span>Add the stocks you own to track their value, performance and health score.</span>
                        <Link to="/portfolio?add=1" className="btn btn-accent btn-sm">+ Add your first holding</Link>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
