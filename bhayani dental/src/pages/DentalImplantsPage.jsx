// src/pages/DentalImplantsPage.jsx
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingCTA from '../components/FloatingCTA';

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
    { q: 'How long do implants last?', a: 'With good care, implants last a lifetime. The crown on top usually lasts 15–20 years.' },
    { q: 'Is it painful?', a: 'No. We use local anesthesia. After the procedure, mild discomfort is normal and easy to manage.' },
    { q: 'Am I a good candidate?', a: 'Most healthy adults qualify. We check your bone, gums, and health at the free consultation.' },
    { q: 'What is the cost?', a: 'Cost depends on your case. We give a clear, itemized quote — no hidden charges. EMI available.' },
];

export default function DentalImplantsPage() {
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
                <section style={{
                    background: 'var(--cream)',
                    padding: 'clamp(60px, 10vh, 120px) 24px',
                    textAlign: 'center',
                    position: 'relative',
                }}>
                    <div className="hero-anim" style={{ maxWidth: 760, margin: '0 auto' }}>
                        <span className="section-tag" style={{ color: 'var(--teal)', borderColor: 'rgba(13,155,148,0.2)', background: 'rgba(13,155,148,0.05)' }}>
                            Dental Implants
                        </span>
                        <h1 className="headline-xl" style={{ marginTop: 20 }}>
                            Permanent Teeth.<br /><span className="grad-teal">Permanent Smile.</span>
                        </h1>
                        <p style={{ color: 'var(--text-mid)', fontSize: 'clamp(1rem, 2vw, 1.15rem)', lineHeight: 1.75, marginTop: 20, maxWidth: 540, margin: '20px auto 0' }}>
                            Strong titanium implants that look and feel just like your real teeth — for life.
                        </p>
                        <div style={{ marginTop: 36, display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="https://wa.me/919152525282?text=Hi%2C%20I%20want%20to%20enquire%20about%20Dental%20Implants." target="_blank" rel="noopener noreferrer" className="btn-teal">Book Free Consultation</a>
                            <a href="tel:+919152525282" className="btn-secondary">Call +91 91525 25282</a>
                        </div>
                    </div>
                </section>

                {/* What are implants */}
                <section className="section-reveal" style={{ background: '#fff', padding: 'clamp(60px, 8vh, 90px) 24px' }}>
                    <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(40px, 6vw, 72px)', alignItems: 'center' }}>
                        <div>
                            <span className="section-tag">What Are Implants</span>
                            <div className="divider" />
                            <h2 className="headline-lg">The Best Way to Replace Missing Teeth</h2>
                            <p className="subtext" style={{ marginTop: 16 }}>
                                A dental implant is a small titanium post placed into the jawbone — it works like a new tooth root. A natural-looking crown is fitted on top. It looks and works just like a real tooth.
                            </p>
                            <p className="subtext" style={{ marginTop: 14 }}>
                                Unlike dentures, implants fuse with your bone. This stops bone loss and keeps your face shape intact.
                            </p>
                            <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                {[['98%', 'Success Rate'], ['20yr+', 'Lifespan'], ['1 Day', 'Same-Day Consult'], ['0%', 'Bone Loss']].map(([n, l]) => (
                                    <div key={l} style={{ padding: '18px', background: 'var(--cream)', borderRadius: 12, border: '1px solid var(--border)', textAlign: 'center' }}>
                                        <div className="grad-teal" style={{ fontFamily: 'var(--font-head)', fontWeight: 900, fontSize: '1.8rem' }}>{n}</div>
                                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>{l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                            <img src="/dental-implant.png"
                                alt="Dental implant close-up result"
                                style={{ width: '100%', height: 'clamp(300px, 40vh, 440px)', objectFit: 'cover', display: 'block' }} />
                        </div>
                    </div>
                </section>

                {/* Types */}
                <section className="section-reveal" style={{ background: 'var(--cream-warm)', padding: 'clamp(60px, 8vh, 90px) 24px' }}>
                    <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Treatment Options</span>
                        <div className="divider-center" />
                        <h2 className="headline-lg">Choose the Right Implant</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 48, textAlign: 'left' }}>
                            {[
                                { title: 'Single Tooth Implant', desc: 'Replace one missing tooth without touching nearby healthy teeth. Most common option.', time: '3–5 months' },
                                { title: 'All-on-4 / All-on-6', desc: 'Full set of fixed teeth on 4 or 6 implants. Walk out with a new smile the same day.', time: 'Same day' },
                                { title: 'Implant Bridge', desc: 'For multiple missing teeth in a row. Two implants hold a bridge of 3–4 crowns — no dentures.', time: '4–6 months' },
                            ].map((t) => (
                                <div className="card" key={t.title} style={{ padding: 28, border: 'none' }}>
                                    <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1rem', color: 'var(--navy)', marginBottom: 10 }}>{t.title}</h3>
                                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 16 }}>{t.desc}</p>
                                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Timeline: {t.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="section-reveal" style={{ background: '#fff', padding: 'clamp(60px, 8vh, 90px) 24px' }}>
                    <div style={{ maxWidth: 700, margin: '0 auto' }}>
                        <h2 className="headline-lg" style={{ textAlign: 'center', marginBottom: 48 }}>Common Questions</h2>
                        {FAQS.map((f, i) => (
                            <div key={i} style={{ borderBottom: '1px solid var(--border)', padding: '22px 0' }}>
                                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>{f.q}</div>
                                <div style={{ fontSize: '0.95rem', color: 'var(--text-mid)', lineHeight: 1.8 }}>{f.a}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA Block */}
                <section className="section-reveal" style={{ background: '#fff', padding: 'clamp(60px, 8vh, 100px) 24px', textAlign: 'center' }}>
                    <div style={{ maxWidth: 880, margin: '0 auto', padding: 'clamp(40px, 6vw, 64px) 24px', background: 'var(--cream)', borderRadius: 24, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                        <h2 className="headline-lg">Ready to Get Your Smile Back?</h2>
                        <p style={{ color: 'var(--text-muted)', marginTop: 14, fontSize: '1.05rem' }}>Free consultation. Clear pricing. 98% success rate.</p>
                        <div style={{ marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="https://wa.me/919152525282" target="_blank" rel="noopener noreferrer" className="btn-teal">Book Appointment</a>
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
