// src/pages/SmileDesignPage.jsx
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingCTA from '../components/FloatingCTA';

gsap.registerPlugin(ScrollTrigger);

export default function SmileDesignPage() {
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
            gsap.from('.step-item', {
                opacity: 0, x: -30, duration: 0.7, stagger: 0.15,
                scrollTrigger: { trigger: '.steps-container', start: 'top 75%' }
            });
        }, pageRef);

        return () => ctx.revert();
    }, []);

    const steps = [
        { num: '01', title: 'Digital Smile Preview', desc: 'We design your new smile on screen. You approve before any treatment starts.' },
        { num: '02', title: 'Shade & Shape Selection', desc: 'We match the shade of your new teeth to your skin tone and face shape.' },
        { num: '03', title: 'Gentle Preparation', desc: 'Minimal preparation of your teeth — we keep as much natural tooth as possible.' },
        { num: '04', title: 'Lab Work', desc: 'Your veneers/crowns are made in a certified dental lab to exact sizes.' },
        { num: '05', title: 'Fitting & Bonding', desc: 'Final fitting, adjustments, and permanent bonding. Walk out with your new smile.' },
    ];

    return (
        <div ref={pageRef}>
            <Navbar />
            <main style={{ paddingTop: 'clamp(64px, 10vh, 100px)' }}>
                <section style={{ background: 'var(--cream)', padding: 'clamp(60px, 10vh, 120px) 24px', textAlign: 'center' }}>
                    <div className="hero-anim" style={{ maxWidth: 760, margin: '0 auto' }}>
                        <span className="section-tag" style={{ color: 'var(--teal)', borderColor: 'rgba(13,155,148,0.2)', background: 'rgba(13,155,148,0.05)' }}>Smile Designing</span>
                        <h1 className="headline-xl" style={{ marginTop: 20 }}>
                            Design Your Dream Smile.<br /><span className="grad-teal">See It Before We Start.</span>
                        </h1>
                        <p style={{ color: 'var(--text-mid)', fontSize: 'clamp(1rem, 2vw, 1.15rem)', lineHeight: 1.75, maxWidth: 520, margin: '20px auto 0' }}>
                            A complete smile makeover using digital planning, veneers, crowns, and whitening — designed for your face.
                        </p>
                        <div style={{ marginTop: 36, display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="https://wa.me/919152525282?text=Hi%2C%20I%20want%20to%20enquire%20about%20Smile%20Designing." target="_blank" rel="noopener noreferrer" className="btn-teal">Book Consultation</a>
                            <a href="tel:+919152525282" className="btn-secondary">Call Now</a>
                        </div>
                    </div>
                </section>

                <section className="section-reveal" style={{ background: '#fff', padding: 'clamp(60px, 8vh, 90px) 24px' }}>
                    <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(40px, 6vw, 72px)', alignItems: 'center' }}>
                        <div>
                            <span className="section-tag">Our Process</span>
                            <div className="divider" />
                            <h2 className="headline-lg">Step-by-Step to a Perfect Smile</h2>
                            <p className="subtext" style={{ marginTop: 14 }}>
                                Smile designing is not one procedure — it's a complete plan using multiple techniques for the best result.
                            </p>
                            <div className="steps-container" style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 0 }}>
                                {steps.map((s, i) => (
                                    <div key={i} className="step-item" style={{ display: 'flex', gap: 20, paddingBottom: 28, borderLeft: '2px solid var(--border)', paddingLeft: 24, position: 'relative', marginLeft: 14 }}>
                                        <div style={{
                                            position: 'absolute', left: -18, top: 0,
                                            width: 34, height: 34, borderRadius: '50%',
                                            background: 'var(--cream)', border: '2px solid var(--teal)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '0.72rem', color: 'var(--teal)',
                                        }}>{s.num}</div>
                                        <div>
                                            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.97rem', color: 'var(--navy)', marginBottom: 6 }}>{s.title}</div>
                                            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{s.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                            <img src="/veneers-smile.png"
                                alt="Beautiful smile result"
                                style={{ width: '100%', height: 'clamp(300px, 45vh, 500px)', objectFit: 'cover', display: 'block' }} />
                        </div>
                    </div>
                </section>

                <section className="section-reveal" style={{ background: '#fff', padding: 'clamp(60px, 8vh, 100px) 24px', textAlign: 'center' }}>
                    <div style={{ maxWidth: 880, margin: '0 auto', padding: 'clamp(40px, 6vw, 64px) 24px', background: 'var(--cream)', borderRadius: 24, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                        <h2 className="headline-lg">Your Smile Journey Starts Here</h2>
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
