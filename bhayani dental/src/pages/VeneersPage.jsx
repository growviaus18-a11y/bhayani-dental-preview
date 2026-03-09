// src/pages/VeneersPage.jsx
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingCTA from '../components/FloatingCTA';

gsap.registerPlugin(ScrollTrigger);

export default function VeneersPage() {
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
                        <span className="section-tag" style={{ color: 'var(--teal)', borderColor: 'rgba(13,155,148,0.2)', background: 'rgba(13,155,148,0.05)' }}>E-max Veneers</span>
                        <h1 className="headline-xl" style={{ marginTop: 20 }}>
                            A Perfect Smile.<br /><span className="grad-gold">Two Visits.</span>
                        </h1>
                        <p style={{ color: 'var(--text-mid)', fontSize: 'clamp(1rem, 2vw, 1.15rem)', lineHeight: 1.75, maxWidth: 520, margin: '20px auto 0' }}>
                            Thin porcelain shells placed on your teeth. They look natural, don't stain, and last for years.
                        </p>
                        <div style={{ marginTop: 36, display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="https://wa.me/919152525282?text=Hi%2C%20I%20want%20to%20enquire%20about%20Veneers." target="_blank" rel="noopener noreferrer" className="btn-teal">Book Consultation</a>
                            <a href="tel:+919152525282" className="btn-secondary">Call Now</a>
                        </div>
                    </div>
                </section>

                {/* What are veneers */}
                <section className="section-reveal" style={{ background: '#fff', padding: 'clamp(60px, 8vh, 90px) 24px' }}>
                    <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(40px, 6vw, 72px)', alignItems: 'center' }}>
                        <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                            <img src="/veneers-smile.png"
                                alt="Beautiful veneer results"
                                style={{ width: '100%', height: 'clamp(300px, 40vh, 440px)', objectFit: 'cover', display: 'block' }} />
                        </div>
                        <div>
                            <span className="section-tag">About This Treatment</span>
                            <div className="divider" />
                            <h2 className="headline-lg">Made with German Lab Precision</h2>
                            <p className="subtext" style={{ marginTop: 16 }}>
                                E-max veneers are made from the strongest dental porcelain available. Each veneer is just 0.5mm thin — thinner than a contact lens — and matched to your skin tone.
                            </p>
                            <p className="subtext" style={{ marginTop: 14 }}>
                                No metal, no dark edges, no sensitivity. Just a natural-looking smile.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 32 }}>
                                {[['2 Visits', 'To Complete'], ['15yr+', 'Lifespan'], ['0.5mm', 'Ultra-Thin'], ['Zero', 'Sensitivity']].map(([n, l]) => (
                                    <div key={l} style={{ padding: 18, background: 'var(--cream)', borderRadius: 12, border: '1px solid var(--border)', textAlign: 'center' }}>
                                        <div className="grad-gold" style={{ fontFamily: 'var(--font-head)', fontWeight: 900, fontSize: '1.7rem' }}>{n}</div>
                                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>{l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Issues veneers fix */}
                <section className="section-reveal" style={{ background: 'var(--cream-warm)', padding: 'clamp(60px, 8vh, 90px) 24px' }}>
                    <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">What Veneers Fix</span>
                        <div className="divider-center" />
                        <h2 className="headline-lg">One Solution. Many Problems.</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18, marginTop: 48, textAlign: 'left' }}>
                            {['Yellow or stained teeth', 'Chipped or cracked teeth', 'Gaps between teeth', 'Slightly crooked teeth', 'Short or uneven teeth', 'Worn-down teeth'].map((t, i) => (
                                <div key={i} className="card" style={{ padding: '22px 24px', display: 'flex', alignItems: 'center', gap: 14, border: 'none' }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)', flexShrink: 0 }} />
                                    <span style={{ fontSize: '0.95rem', color: 'var(--navy)', fontWeight: 500 }}>{t}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section-reveal" style={{ background: '#fff', padding: 'clamp(60px, 8vh, 100px) 24px', textAlign: 'center' }}>
                    <div style={{ maxWidth: 880, margin: '0 auto', padding: 'clamp(40px, 6vw, 64px) 24px', background: 'var(--cream)', borderRadius: 24, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                        <h2 className="headline-lg">See Your New Smile Before We Start</h2>
                        <p style={{ color: 'var(--text-muted)', marginTop: 14, fontSize: '1.05rem' }}>Free digital smile preview at your first visit.</p>
                        <div style={{ marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="https://wa.me/919152525282" target="_blank" rel="noopener noreferrer" className="btn-teal">Book Free Consultation</a>
                            <Link to="/" className="btn-secondary">Back to Home</Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <FloatingCTA />
        </div>
    );
}
