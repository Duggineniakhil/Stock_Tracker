import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../../components/ui/ThemeToggle';
import Logo from '../../components/layout/Logo';
import AuthShowcase from './AuthShowcase';
import './auth.css';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register, signInWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleGoogleSignIn = async () => {
        setError('');
        setLoading(true);
        try {
            await signInWithGoogle();
            navigate('/dashboard');
        } catch (err: any) {
            // Closing the Google popup is a normal cancel, not an error
            if (err?.code !== 'auth/popup-closed-by-user' && err?.code !== 'auth/cancelled-popup-request') {
                setError(err?.response?.data?.message || 'Google sign-in failed. Please try again.');
            }
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await register(name, email, password);
            navigate('/dashboard');
        } catch (err: any) {
            const msg = err?.response?.data?.error?.message
                || err?.response?.data?.message
                || err?.message
                || 'Failed to create account';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const hasLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const isStrong = hasLength && hasUpper && hasNumber;

    return (
        <div className="auth-page">
            <div className="auth-shell">
                <AuthShowcase variant="register" />

                <div className="auth-card">
                    <div className="auth-header">
                        <div className="auth-top">
                            <Link to="/" className="auth-card-logo" aria-label="Quotra home">
                                <Logo size={28} />
                            </Link>
                            <ThemeToggle />
                        </div>
                        <h1>Create your account</h1>
                        <p>Free forever. No credit card required.</p>
                    </div>

                    <button
                        type="button"
                        className="google-btn"
                        onClick={handleGoogleSignIn}
                        disabled={loading}
                    >
                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>

                    <div className="auth-divider"><span>or</span></div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        {error && <div className="auth-error" role="alert">{error}</div>}

                        <div className="input-group">
                            <label htmlFor="register-full-name">Full name</label>
                            <input
                                id="register-full-name"
                                type="text"
                                placeholder="Jane Cooper"
                                autoComplete="name"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="register-email-address">Email</label>
                            <input
                                id="register-email-address"
                                type="email"
                                placeholder="name@company.com"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="register-password">Password</label>
                            <input
                                id="register-password"
                                type="password"
                                placeholder="Create a password"
                                autoComplete="new-password"
                                aria-describedby="register-password-rules"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <div className="pw-hints" id="register-password-rules" aria-live="polite">
                                <span className={password && hasLength ? 'pw-ok' : 'pw-fail'}>{hasLength ? '✓' : '•'} 8+ characters</span>
                                <span className={password && hasUpper ? 'pw-ok' : 'pw-fail'}>{hasUpper ? '✓' : '•'} 1 uppercase letter</span>
                                <span className={password && hasNumber ? 'pw-ok' : 'pw-fail'}>{hasNumber ? '✓' : '•'} 1 number</span>
                            </div>
                        </div>

                        <button type="submit" className="auth-submit" disabled={loading || !isStrong}>
                            {loading ? 'Creating account...' : 'Create account'}
                        </button>
                    </form>

                    <p className="auth-legal">By continuing you agree to Quotra's Terms and Privacy Policy.</p>

                    <div className="auth-footer">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
