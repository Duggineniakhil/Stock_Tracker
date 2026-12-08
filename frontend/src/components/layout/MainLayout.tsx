import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import AIChatBot from '../ai/AIChatBot';

interface MainLayoutProps {
    children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
    return (
        <div className="site">
            <Navbar />
            <main className="container app-main">
                <div className="reveal">
                    {children}
                </div>
            </main>
            <AIChatBot />
            <footer className="app-footer">
                <div className="container app-footer-inner">
                    <span>© {new Date().getFullYear()} Quotra, Inc.</span>
                    <span className="status">All systems operational</span>
                    <nav aria-label="Footer">
                        <Link to="/pricing">Pricing</Link>
                        <Link to="/settings">Settings</Link>
                        <Link to="/advisor">Help</Link>
                    </nav>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
