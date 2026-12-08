
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NotificationBell from './NotificationBell';
import Logo from './Logo';
import ThemeToggle from '../ui/ThemeToggle';
import './Navbar.css';

const APP_LINKS = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/markets', label: 'Markets' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/insights', label: 'Insights' },
    { to: '/alerts', label: 'Alerts' },
    { to: '/advisor', label: 'AI Advisor' },
];

const PUBLIC_LINKS = APP_LINKS.filter((l) => l.to !== '/dashboard' && l.to !== '/advisor');

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Close the mobile menu whenever the route changes or Escape is pressed
    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (!isMenuOpen) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsMenuOpen(false); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [isMenuOpen]);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (err) {
            console.error('Failed to logout', err);
        }
    };

    const links = user ? APP_LINKS : PUBLIC_LINKS;
    const displayName = user ? (user.name?.split(' ')[0] || user.email?.split('@')[0]) : '';

    return (
        <nav className="nav" aria-label="Main">
            <div className="nav-container">
                <Link to={user ? '/dashboard' : '/'} className="logo" aria-label="Quotra home">
                    <Logo size={26} />
                </Link>

                <ul id="main-menu" className={`nl ${isMenuOpen ? 'active' : ''}`}>
                    {links.map((l) => (
                        <li key={l.to}>
                            <NavLink to={l.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                                {l.label}
                            </NavLink>
                        </li>
                    ))}
                    {user ? (
                        <>
                            <li className="mobile-only">
                                <NavLink to="/settings">Settings</NavLink>
                            </li>
                            <li className="mobile-only">
                                <button onClick={handleLogout} className="logout-mobile">
                                    Log out
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="mobile-only">
                                <Link to="/login">Log in</Link>
                            </li>
                            <li className="mobile-only">
                                <Link to="/register" className="mobile-cta">Get started</Link>
                            </li>
                        </>
                    )}
                </ul>

                <div className="nav-actions">
                    <ThemeToggle />
                    {user ? (
                        <>
                            <NotificationBell />
                            <NavLink to="/settings" className="user-chip desktop-only" title="Account settings">
                                <span className="user-avatar" aria-hidden="true">
                                    {displayName?.charAt(0).toUpperCase()}
                                </span>
                                <span className="user-name">{displayName}</span>
                            </NavLink>
                            <button onClick={handleLogout} className="nav-logout desktop-only" title="Log out" aria-label="Log out">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" />
                                </svg>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-login desktop-only">Log in</Link>
                            <Link to="/register" className="btn btn-primary btn-sm desktop-only">Get started</Link>
                        </>
                    )}

                    <button
                        className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMenuOpen}
                        aria-controls="main-menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
