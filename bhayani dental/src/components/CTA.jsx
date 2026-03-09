import { Link } from 'react-router-dom';
import { BsWhatsapp, BsTelephoneFill, BsGeoAltFill, BsStarFill, BsCheckCircleFill } from 'react-icons/bs';
import { MdAccessTime } from 'react-icons/md';
import Silk from './Silk';

const STATS = [
    { num: '913+', label: 'Happy Patients' },
    { num: '15+', label: 'Years Experience' },
    { num: '5.0', label: 'Google Rating' },
    { num: '98%', label: 'Success Rate' },
];

const TRUST = [
    { icon: BsCheckCircleFill, label: 'Free Consultation' },
    { icon: BsCheckCircleFill, label: 'No Hidden Charges' },
    { icon: BsCheckCircleFill, label: '0% EMI Available' },
    { icon: BsCheckCircleFill, label: 'NRI Patients Welcome' },
];

export default function CTA() {
    return (
        <section
            id="cta"
            aria-label="Book Appointment"
            style={{ position: 'relative', overflow: 'hidden', background: '#07131f', padding: '0' }}
        >
            {/* Silk animated background */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.35 }}>
                <Silk speed={4} scale={1.2} color="#0D9B94" noiseIntensity={1.2} rotation={15} />
            </div>

            {/* Diagonal accent line */}
            <div style={{
                position: 'absolute', top: 0, left: '45%', width: 1,
                height: '100%', background: 'rgba(255,255,255,0.06)',
                transform: 'rotate(8deg)', transformOrigin: 'top center',
                zIndex: 1, pointerEvents: 'none',
            }} />

            {/* Glow orb */}
            <div style={{
                position: 'absolute', right: '-10%', top: '20%',
                width: 500, height: 500, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(13,155,148,0.18) 0%, transparent 70%)',
                zIndex: 1, pointerEvents: 'none',
            }} />

            {/* Main layout */}
            <div style={{
                position: 'relative', zIndex: 2,
                maxWidth: 1200, margin: '0 auto',
                padding: 'clamp(64px,10vw,100px) 48px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 80,
                alignItems: 'center',
            }}>

                {/* ── LEFT – Headline + Stats ── */}
                <div className="cta-left" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

                    {/* Eyebrow */}
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 10, alignSelf: 'flex-start',
                        padding: '7px 18px',
                        background: 'rgba(13,155,148,0.15)',
                        border: '1px solid rgba(13,155,148,0.35)',
                        borderRadius: 100,
                    }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#0fb9b1', display: 'inline-block', animation: 'pulse 2s ease-in-out infinite' }} />
                        <span style={{ fontFamily: 'var(--font-head)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#0fb9b1' }}>
                            Limited Slots This Week
                        </span>
                    </div>

                    {/* Headline */}
                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(2.6rem, 5vw, 3.8rem)',
                        fontWeight: 800,
                        lineHeight: 1.05,
                        color: '#fff',
                        letterSpacing: '-0.02em',
                        margin: 0,
                    }}>
                        Your New{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #0D9B94 0%, #12C4BC 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>Smile</span>{' '}
                        Starts<br />Today.
                    </h2>

                    {/* Sub */}
                    <p style={{
                        fontFamily: 'var(--font-body)', fontSize: '1.05rem',
                        color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, margin: 0, maxWidth: 400,
                    }}>
                        Surat's most trusted dental clinic for implants, veneers & smile makeovers. Book a free consultation and take the first step.
                    </p>

                    {/* Stats row */}
                    <div className="cta-stats-row" style={{
                        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: 16, paddingTop: 8,
                    }}>
                        {STATS.map((s, i) => (
                            <div key={i} className="cta-stat" style={{
                                display: 'flex', flexDirection: 'column', gap: 4,
                                padding: '16px 12px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.09)',
                                borderRadius: 12,
                                textAlign: 'center',
                            }}>
                                <span style={{
                                    fontFamily: 'var(--font-head)', fontSize: '1.6rem',
                                    fontWeight: 900, color: '#fff', lineHeight: 1,
                                }}>{s.num}</span>
                                <span style={{
                                    fontSize: '0.68rem', fontFamily: 'var(--font-head)',
                                    fontWeight: 600, letterSpacing: '0.08em',
                                    textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)',
                                }}>{s.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Trust pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                        {TRUST.map(({ icon: Icon, label }, i) => (
                            <div key={i} style={{
                                display: 'flex', alignItems: 'center', gap: 7,
                                padding: '7px 14px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: 100,
                                fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)',
                                fontFamily: 'var(--font-head)', fontWeight: 500,
                            }}>
                                <Icon size={12} color="#0D9B94" />
                                {label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── RIGHT – Action Card ── */}
                <div className="cta-right">
                    <div style={{
                        background: 'rgba(255,255,255,0.04)',
                        backdropFilter: 'blur(28px)',
                        WebkitBackdropFilter: 'blur(28px)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: 24,
                        padding: '44px 40px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 20,
                        boxShadow: '0 32px 80px rgba(0,0,0,0.35)',
                    }}>

                        {/* Card header */}
                        <div>
                            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.25rem', color: '#fff', marginBottom: 6 }}>
                                Book Your Free Consultation
                            </div>
                            <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                                No obligation. No pressure. Just honest advice from our senior dentist.
                            </div>
                        </div>

                        {/* Divider */}
                        <div style={{ height: 1, background: 'rgba(255,255,255,0.1)' }} />

                        {/* Primary CTA */}
                        <a
                            href="https://wa.me/919152525282?text=Hi%2C%20I%20would%20like%20to%20book%20a%20free%20dental%20consultation."
                            target="_blank"
                            rel="noopener noreferrer"
                            id="main-book-btn"
                            aria-label="Book via WhatsApp"
                            style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                                padding: '18px 28px',
                                background: 'linear-gradient(135deg, #0D9B94 0%, #0bb8b0 100%)',
                                color: '#fff',
                                fontFamily: 'var(--font-head)', fontWeight: 800,
                                fontSize: '0.95rem', letterSpacing: '0.06em', textTransform: 'uppercase',
                                borderRadius: 14, textDecoration: 'none',
                                boxShadow: '0 8px 28px rgba(13,155,148,0.45)',
                                transition: 'transform 0.25s, box-shadow 0.25s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 40px rgba(13,155,148,0.6)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 28px rgba(13,155,148,0.45)'; }}
                        >
                            <BsWhatsapp size={20} />
                            Book on WhatsApp
                        </a>

                        {/* Secondary CTA */}
                        <a
                            href="tel:+919152525282"
                            aria-label="Call clinic"
                            style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
                                padding: '16px 28px',
                                background: 'rgba(255,255,255,0.07)',
                                color: '#fff',
                                fontFamily: 'var(--font-head)', fontWeight: 700,
                                fontSize: '0.95rem', letterSpacing: '0.04em',
                                borderRadius: 14, textDecoration: 'none',
                                border: '1px solid rgba(255,255,255,0.15)',
                                transition: 'background 0.25s, border-color 0.25s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
                        >
                            <BsTelephoneFill size={16} />
                            +91 91525 25282
                        </a>

                        {/* Divider */}
                        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)' }} />

                        {/* Location strip */}
                        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                            <div style={{
                                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                                background: 'rgba(13,155,148,0.2)',
                                border: '1px solid rgba(13,155,148,0.3)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <BsGeoAltFill size={16} color="#0D9B94" />
                            </div>
                            <div>
                                <a
                                    href="https://maps.google.com/?q=Bhayani+Dental+Clinic+Surat"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: '#fff', fontSize: '0.9rem', textDecoration: 'none', display: 'block', marginBottom: 3 }}
                                >
                                    Bhayani Dental Clinic, Surat →
                                </a>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
                                    <MdAccessTime size={13} />
                                    Mon–Sat · 10 AM – 8 PM
                                </div>
                            </div>
                        </div>

                        {/* Google rating pill */}
                        <div style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                            padding: '11px 18px',
                            background: 'rgba(184,148,61,0.12)',
                            border: '1px solid rgba(184,148,61,0.25)',
                            borderRadius: 12,
                        }}>
                            <div style={{ display: 'flex', gap: 3 }}>
                                {[...Array(5)].map((_, i) => <BsStarFill key={i} size={13} color="#f4c430" />)}
                            </div>
                            <span style={{ fontFamily: 'var(--font-head)', fontSize: '0.82rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>
                                5.0 · 913 reviews on Google
                            </span>
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.5; transform: scale(0.85); }
                }
                @media (max-width: 860px) {
                    #cta > div:nth-child(4) {
                        grid-template-columns: 1fr !important;
                        gap: 48px !important;
                    }
                    #cta .cta-stats-row {
                        grid-template-columns: repeat(2,1fr) !important;
                    }
                }
            `}</style>
        </section>
    );
}
