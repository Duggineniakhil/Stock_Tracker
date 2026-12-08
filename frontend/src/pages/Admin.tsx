import React, { useState, useEffect } from 'react';
import { fetchAdminStats, fetchRecentUsers } from '../services/api';
import './Admin.css';

const Admin = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeAlerts: 0,
        totalHoldings: 0,
        planDistribution: { free: 0, student: 0, pro: 0 }
    });
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getAdminData = async () => {
            try {
                const [statsRes, usersRes] = await Promise.all([
                    fetchAdminStats(),
                    fetchRecentUsers()
                ]);
                setStats(statsRes.data || statsRes);
                setUsers(usersRes.data || usersRes);
            } catch (err: any) {
                console.error('Error fetching admin data:', err);
                setError(err?.response?.status === 403
                    ? "You don't have access to the admin portal."
                    : "Couldn't load admin data. Please try again later.");
            } finally {
                setLoading(false);
            }
        };
        getAdminData();
    }, []);

    if (loading) return <div className="page-loader">Loading Admin Portal...</div>;

    if (error) return (
        <div className="empty-state" style={{ marginTop: 'var(--sp-64)' }}>
            <strong>Admin portal unavailable</strong>
            <span>{error}</span>
        </div>
    );

    const paidCount = (stats.planDistribution?.pro || 0) + (stats.planDistribution?.student || 0);

    return (
        <div className="admin-page">
            <header className="page-head">
                <div>
                    <span className="eyebrow">Command center</span>
                    <h1>Admin</h1>
                    <p>Platform health, subscribers and the newest accounts.</p>
                </div>
            </header>

            <div className="stats-grid">
                <div className="stat-card reveal">
                    <div className="stat-val">{stats.totalUsers}</div>
                    <div className="stat-label">Total users</div>
                </div>
                <div className="stat-card reveal">
                    <div className="stat-val">{stats.activeAlerts}</div>
                    <div className="stat-label">Active alerts</div>
                </div>
                <div className="stat-card reveal">
                    <div className="stat-val">{stats.totalHoldings}</div>
                    <div className="stat-label">Total holdings</div>
                </div>
                <div className="stat-card reveal highlight">
                    <div className="stat-val">{paidCount}</div>
                    <div className="stat-label">Paid subscribers</div>
                </div>
            </div>

            <div className="admin-content reveal">
                <div className="sec-header">
                    <h2 className="card-title">Recent users</h2>
                </div>
                <div className="table-container">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Plan</th>
                                <th>Joined</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length > 0 ? users.map((u, i) => (
                                <tr key={u.id || i}>
                                    <td>{u.name || 'N/A'}</td>
                                    <td>{u.email}</td>
                                    <td><span className={`p-badge ${u.plan}`}>{u.plan}</span></td>
                                    <td>{u.joined}</td>
                                    <td>
                                        <button className="small-link">Manage</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="muted" style={{ textAlign: 'center', padding: 'var(--sp-24)' }}>No recent users</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Admin;
