// Navbar.jsx – With hamburger menu for mobile
import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll, { passive: true });
        if (!isHome) setScrolled(true);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    // Close menu on route change
    useEffect(() => { setMenuOpen(false); }, [location.pathname]);

    const navItems = isHome ? [
        { label: 'Services', href: '#technology', type: 'hash' },
        { label: 'Results', href: '#transformation', type: 'hash' },
        { label: 'Reviews', href: '#testimonials', type: 'hash' },
        { label: 'Clinic', href: '#clinic', type: 'hash' },
        { label: 'FAQ', href: '#faq', type: 'hash' },
    ] : [
        { label: 'Implants', href: '/dental-implants', type: 'link' },
        { label: 'Veneers', href: '/veneers', type: 'link' },
        { label: 'Smile Design', href: '/smile-designing', type: 'link' },
        { label: 'Contact', href: '/contact', type: 'link' },
    ];

    return (
        <>
            <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main Navigation">
                <Link to="/" className="navbar-logo" aria-label="Bhayani Dental Clinic Home">
                    <div className="logo-icon" aria-hidden="true">🦷</div>
                    <div className="logo-text-wrap">
                        <span className="logo-main" style={{ color: scrolled ? 'var(--navy)' : (isHome ? '#fff' : 'var(--navy)') }}>Bhayani Dental</span>
                        <span className="logo-sub" style={{ color: scrolled ? 'var(--text-muted)' : (isHome ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)') }}>Clinic & Implant Center · Surat</span>
                    </div>
                </Link>

                {/* Desktop links */}
                <ul className="navbar-links">
                    {navItems.map(item => (
                        <li key={item.label}>
                            {item.type === 'hash' ? (
                                <a href={item.href} style={{ color: scrolled ? 'var(--text-mid)' : (isHome ? 'rgba(255,255,255,0.7)' : 'var(--text-mid)') }}>{item.label}</a>
                            ) : (
                                <NavLink
                                    to={item.href}
                                    style={({ isActive }) => ({
                                        color: isActive ? 'var(--teal)' : (scrolled ? 'var(--text-mid)' : (isHome ? 'rgba(255,255,255,0.8)' : 'var(--text-mid)'))
                                    })}
                                >
                                    {item.label}
                                </NavLink>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="navbar-cta">
                    <div className="rating-badge" aria-label="5.0 star rating" style={{ background: scrolled ? 'rgba(184, 148, 61, 0.1)' : (isHome ? 'rgba(0,0,0,0.2)' : 'rgba(184, 148, 61, 0.1)'), border: 'none' }}>
                        ★ 5.0 &nbsp;·&nbsp; 913 Reviews
                    </div>
                    <Link to="/contact" className="btn-primary"
                        style={{ padding: '10px 20px', fontSize: '0.82rem', borderRadius: 4 }}>
                        Book Appointment
                    </Link>
                    {/* Hamburger – mobile only */}
                    <button
                        className="nav-hamburger"
                        onClick={() => setMenuOpen(o => !o)}
                        aria-label="Open menu"
                        aria-expanded={menuOpen}
                        style={{ background: 'none', border: 'none', display: 'none' }}
                    >
                        <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
                        <span style={{ opacity: menuOpen ? 0 : 1 }} />
                        <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
                    </button>
                </div>
            </nav>

            {/* Mobile slide-down menu */}
            <div style={{
                position: 'fixed', top: 60, left: 0, right: 0,
                background: 'rgba(11,28,45,0.98)',
                backdropFilter: 'blur(16px)',
                zIndex: 490,
                opacity: menuOpen ? 1 : 0,
                visibility: menuOpen ? 'visible' : 'hidden',
                pointerEvents: menuOpen ? 'auto' : 'none',
                transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
                transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1), opacity 0.35s, visibility 0.35s',
                padding: menuOpen ? '20px 0 28px' : '0',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: 0,
            }}>
                {navItems.map(item => (
                    <div key={item.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        {item.type === 'hash' ? (
                            <a
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                style={{
                                    display: 'block', padding: '16px 24px',
                                    color: 'rgba(255,255,255,0.75)',
                                    textDecoration: 'none', fontSize: '1rem',
                                    fontFamily: 'var(--font-head)', fontWeight: 600,
                                }}
                            >{item.label}</a>
                        ) : (
                            <Link
                                to={item.href}
                                onClick={() => setMenuOpen(false)}
                                style={{
                                    display: 'block', padding: '16px 24px',
                                    color: 'rgba(255,255,255,0.75)',
                                    textDecoration: 'none', fontSize: '1rem',
                                    fontFamily: 'var(--font-head)', fontWeight: 600,
                                }}
                            >{item.label}</Link>
                        )}
                    </div>
                ))}
                <div style={{ padding: '20px 24px 0' }}>
                    <a
                        href="https://wa.me/919152525282"
                        target="_blank" rel="noopener noreferrer"
                        className="btn-teal"
                        style={{ width: '100%', justifyContent: 'center' }}
                        onClick={() => setMenuOpen(false)}
                    >
                        📅 Book Appointment
                    </a>
                </div>
            </div>
        </>
    );
}
