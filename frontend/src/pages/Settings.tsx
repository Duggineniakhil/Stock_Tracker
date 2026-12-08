import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { updateProfile, changePassword } from '../services/api';
import './Settings.css';

type FormMessage = { type: 'success' | 'error'; text: string } | null;

const getApiErrorMessage = (err: any, fallback: string) =>
    err?.response?.data?.message || err?.response?.data?.error?.message || fallback;

const Settings = () => {
    const { user, updateUser } = useAuth();
    const [profileData, setProfileData] = useState({ name: user?.name || '', email: user?.email || '' });
    const [passData, setPassData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [profileSaving, setProfileSaving] = useState(false);
    const [passwordSaving, setPasswordSaving] = useState(false);
    const [profileMessage, setProfileMessage] = useState<FormMessage>(null);
    const [passwordMessage, setPasswordMessage] = useState<FormMessage>(null);

    const profileUnchanged = profileData.name.trim() === (user?.name || '') && profileData.email.trim().toLowerCase() === (user?.email || '');

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setProfileSaving(true);
        setProfileMessage(null);
        try {
            const res = await updateProfile({ name: profileData.name.trim(), email: profileData.email.trim() });
            const updated = res?.data || {};
            updateUser({ name: updated.name ?? profileData.name.trim(), email: updated.email ?? profileData.email.trim().toLowerCase() }, updated.token);
            setProfileMessage({ type: 'success', text: 'Profile updated.' });
        } catch (err: any) {
            setProfileMessage({ type: 'error', text: getApiErrorMessage(err, 'Couldn\'t update your profile. Please try again.') });
        } finally {
            setProfileSaving(false);
        }
    };

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordMessage(null);
        if (passData.newPassword !== passData.confirmPassword) {
            setPasswordMessage({ type: 'error', text: 'New passwords do not match.' });
            return;
        }
        setPasswordSaving(true);
        try {
            await changePassword({ currentPassword: passData.currentPassword, newPassword: passData.newPassword });
            setPasswordMessage({ type: 'success', text: 'Password changed.' });
            setPassData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err: any) {
            setPasswordMessage({ type: 'error', text: getApiErrorMessage(err, 'Couldn\'t change your password. Please try again.') });
        } finally {
            setPasswordSaving(false);
        }
    };

    return (
        <div className="settings-page">
            <header className="page-head">
                <div>
                    <span className="eyebrow">Account</span>
                    <h1>Settings</h1>
                    <p>Manage your profile, password and subscription.</p>
                </div>
            </header>

            <div className="settings-grid">
                <section className="settings-section">
                    <div className="settings-intro">
                        <h2>Profile</h2>
                        <p>Your name and the email address you use to sign in.</p>
                    </div>
                    <div className="card">
                    <form onSubmit={handleProfileUpdate} className="settings-form">
                        <div className="input-group">
                            <label htmlFor="settings-name">Full name</label>
                            <input
                                id="settings-name"
                                type="text"
                                autoComplete="name"
                                value={profileData.name}
                                onChange={e => setProfileData({ ...profileData, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label htmlFor="settings-email">Email</label>
                            <input
                                id="settings-email"
                                type="email"
                                autoComplete="email"
                                value={profileData.email}
                                onChange={e => setProfileData({ ...profileData, email: e.target.value })}
                                required
                            />
                        </div>
                        {profileMessage && <div className={`alert-banner ${profileMessage.type}`} role="status">{profileMessage.text}</div>}
                        <button type="submit" className="btn btn-primary" disabled={profileSaving || profileUnchanged}>
                            {profileSaving ? 'Saving…' : 'Save changes'}
                        </button>
                    </form>
                    </div>
                </section>

                <section className="settings-section">
                    <div className="settings-intro">
                        <h2>Password</h2>
                        <p>Use a strong password you don't use anywhere else.</p>
                    </div>
                    <div className="card">
                    <form onSubmit={handlePasswordChange} className="settings-form">
                        <div className="input-group">
                            <label htmlFor="settings-current-password">Current password</label>
                            <input
                                id="settings-current-password"
                                type="password"
                                autoComplete="current-password"
                                value={passData.currentPassword}
                                onChange={e => setPassData({ ...passData, currentPassword: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label htmlFor="settings-new-password">New password</label>
                            <input
                                id="settings-new-password"
                                type="password"
                                autoComplete="new-password"
                                minLength={8}
                                aria-describedby="settings-password-hint"
                                value={passData.newPassword}
                                onChange={e => setPassData({ ...passData, newPassword: e.target.value })}
                                required
                            />
                            <span id="settings-password-hint" className="input-hint">At least 8 characters, with one uppercase letter and one number.</span>
                        </div>
                        <div className="input-group">
                            <label htmlFor="settings-confirm-password">Confirm new password</label>
                            <input
                                id="settings-confirm-password"
                                type="password"
                                autoComplete="new-password"
                                value={passData.confirmPassword}
                                onChange={e => setPassData({ ...passData, confirmPassword: e.target.value })}
                                required
                            />
                        </div>
                        {passwordMessage && <div className={`alert-banner ${passwordMessage.type}`} role="status">{passwordMessage.text}</div>}
                        <button type="submit" className="btn btn-secondary" disabled={passwordSaving}>
                            {passwordSaving ? 'Updating…' : 'Update password'}
                        </button>
                    </form>
                    </div>
                </section>

                <section className="settings-section">
                    <div className="settings-intro">
                        <h2>Subscription</h2>
                        <p>Your current plan and what's included.</p>
                    </div>
                    <div className="card subscription-status">
                        <div className="plan-details">
                            <div>
                                <div className="current-plan-label">
                                    <span className="plan-pill">{(user?.plan || 'free').replace(/^./, (c: string) => c.toUpperCase())}</span>
                                    plan
                                </div>
                                <p className="small-text">Compare plans and upgrade to unlock more holdings, alerts and AI.</p>
                            </div>
                            <Link to="/pricing" className="btn btn-secondary btn-sm">View plans</Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Settings;
