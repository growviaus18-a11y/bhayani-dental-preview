// src/pages/ContactPage.jsx
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
    const pageRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        let ctx = gsap.context(() => {
            gsap.from('.hero-anim > *', {
                opacity: 0, y: 30, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.2
            });
            gsap.from('.section-reveal', {
                opacity: 0, y: 50, duration: 0.8, stagger: 0.1,
                scrollTrigger: { trigger: '.section-reveal', start: 'top 80%' }
            });
            gsap.from('.contact-card > *', {
                opacity: 0, x: -30, duration: 0.7, stagger: 0.15,
                scrollTrigger: { trigger: '.contact-card', start: 'top 75%' }
            });
        }, pageRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef}>
            <Navbar />
            <main style={{ paddingTop: 'clamp(64px, 10vh, 100px)' }}>
                {/* Hero */}
                <section style={{ background: 'var(--cream)', padding: 'clamp(60px, 10vh, 120px) 24px', textAlign: 'center' }}>
                    <div className="hero-anim" style={{ maxWidth: 760, margin: '0 auto' }}>
                        <span className="section-tag" style={{ color: 'var(--teal)', borderColor: 'rgba(13,155,148,0.2)', background: 'rgba(13,155,148,0.05)' }}>Contact Us</span>
                        <h1 className="headline-xl" style={{ marginTop: 20 }}>Get in Touch</h1>
                        <p style={{ color: 'var(--text-mid)', marginTop: 14, fontSize: 'clamp(1rem, 2vw, 1.15rem)', lineHeight: 1.75 }}>
                            Book a free consultation, ask a question, or find us on Google Maps. We respond within 2 hours.
                        </p>
                    </div>
                </section>

                {/* Contact grid */}
                <section className="section-reveal" style={{ background: '#fff', padding: 'clamp(60px, 8vh, 90px) 24px' }}>
                    <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(40px, 6vw, 60px)', alignItems: 'start' }}>
                        {/* Left — contact info */}
                        <div className="contact-card">
                            <h2 className="headline-md" style={{ marginBottom: 32 }}>Clinic Information</h2>
                            {[
                                { label: 'Phone', value: '+91 91525 25282', href: 'tel:+919152525282' },
                                { label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/919152525282?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment.' },
                                { label: 'Address', value: 'Bhayani Dental Clinic & Implant Center, Surat, Gujarat', href: 'https://maps.google.com/?q=Bhayani+Dental+Clinic+Surat' },
                            ].map((c, i) => (
                                <div key={i} style={{ paddingBottom: 24, marginBottom: 24, borderBottom: '1px solid var(--border)' }}>
                                    <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 6 }}>{c.label}</div>
                                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                                        style={{ fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '1.05rem', color: 'var(--navy)', textDecoration: 'none', transition: 'color 0.25s' }}
                                        onMouseEnter={e => e.target.style.color = 'var(--teal)'}
                                        onMouseLeave={e => e.target.style.color = 'var(--navy)'}
                                    >{c.value}</a>
                                </div>
                            ))}

                            <div style={{ paddingBottom: 24, marginBottom: 24, borderBottom: '1px solid var(--border)' }}>
                                <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 6 }}>Hours</div>
                                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.8 }}>
                                    Monday – Saturday: 10:00 AM – 8:00 PM<br />
                                    <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Sunday: Closed</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
                                <a href="https://wa.me/919152525282" target="_blank" rel="noopener noreferrer" className="btn-teal">Message on WhatsApp</a>
                                <a href="tel:+919152525282" className="btn-secondary">Call Us</a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services quicklinks */}
                <section className="section-reveal" style={{ background: 'var(--cream)', padding: 'clamp(60px, 8vh, 90px) 24px' }}>
                    <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
                        <h2 className="headline-md" style={{ marginBottom: 40 }}>Browse Our Treatments</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
                            {[
                                { label: 'Dental Implants', href: '/dental-implants', desc: 'Permanent tooth replacement' },
                                { label: 'E-max Veneers', href: '/veneers', desc: 'Porcelain smile transformation' },
                                { label: 'Smile Designing', href: '/smile-designing', desc: 'Full digital smile makeover' },
                            ].map(s => (
                                <Link key={s.href} to={s.href} className="card" style={{ padding: 28, textDecoration: 'none', display: 'block' }}>
                                    <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>{s.label}</div>
                                    <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{s.desc}</div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
