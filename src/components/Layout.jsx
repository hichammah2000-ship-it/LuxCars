import React from 'react';
import Navbar from './Navbar';
import WhatsAppButton from './WhatsAppButton';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
                {children}
            </main>
            <footer style={{
                padding: '4rem 0',
                background: 'var(--color-bg-secondary)',
                borderTop: '1px solid var(--color-border)',
                marginTop: 'auto'
            }}>
                <div className="container" style={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                    <p>&copy; 2024 LUXEDRIVE. L'excellence automobile.</p>
                </div>
            </footer>

            <WhatsAppButton />
        </div >
    );
};

export default Layout;
