// Footer.jsx – Premium dark footer
import { Link } from 'react-router-dom';
import { BsWhatsapp, BsTelephoneFill, BsGeoAltFill, BsStarFill, BsInstagram, BsFacebook } from 'react-icons/bs';
import { MdAccessTime, MdOutlineEmail } from 'react-icons/md';

const TREATMENTS = [
    { label: 'Dental Implants', href: '/dental-implants' },
    { label: 'E-max Veneers', href: '/veneers' },
    { label: 'Smile Designing', href: '/smile-designing' },
    { label: 'Zirconia Crowns', href: '/contact' },
    { label: 'All-on-4 / All-on-6', href: '/dental-implants' },
    { label: 'Bone Grafting', href: '/contact' },
    { label: 'Laser Dentistry', href: '/contact' },
    { label: 'Digital Diagnosis', href: '/contact' },
];

const QUICK = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/contact' },
    { label: 'Treatments', href: '#technology' },
    { label: 'Before & After', href: '#transformation' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQs', href: '#faq' },
    { label: 'Contact', href: '/contact' },
];

const link = {
    display: 'flex', alignItems: 'center', gap: 8,
    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
    fontSize: '0.88rem', fontFamily: 'var(--font-body)',
    transition: 'color 0.2s',
    lineHeight: 1,
};

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer style={{
            position: 'relative',
            zIndex: 15,
            overflow: 'hidden',
            background: 'linear-gradient(160deg, #0b1e30 0%, #060e18 55%, #07131f 100%)',
            color: '#fff',
            fontFamily: 'var(--font-body)',
        }}>

            {/* Teal glow — top left */}
            <div style={{
                position: 'absolute', top: '-80px', left: '-60px',
                width: 480, height: 480, borderRadius: '50%', pointerEvents: 'none',
                background: 'radial-gradient(circle, rgba(13,155,148,0.13) 0%, transparent 70%)',
            }} />

            {/* Gold glow — bottom right */}
            <div style={{
                position: 'absolute', bottom: '-60px', right: '-40px',
                width: 360, height: 360, borderRadius: '50%', pointerEvents: 'none',
                background: 'radial-gradient(circle, rgba(184,148,61,0.1) 0%, transparent 70%)',
            }} />

            {/* Dot grid overlay */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.18,
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.35) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
            }} />

            {/* Thin top accent line */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: 2,
                background: 'linear-gradient(90deg, transparent 0%, #0D9B94 30%, #B8943D 70%, transparent 100%)',
                opacity: 0.7,
            }} />

            {/* ── Top contact bar ── */}
            <div style={{
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                padding: '0 48px',
            }}>
                <div style={{
                    maxWidth: 1200, margin: '0 auto',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    flexWrap: 'wrap', gap: 16, padding: '20px 0',
                }}>
                    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                        <a href="tel:+919152525282" style={{ ...link, color: 'rgba(255,255,255,0.75)' }}
                            onMouseEnter={e => e.currentTarget.style.color = '#0D9B94'}
                            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}>
                            <BsTelephoneFill size={14} color="#0D9B94" />
                            +91 91525 25282
                        </a>
                        <a href="https://wa.me/919152525282" target="_blank" rel="noopener noreferrer"
                            style={{ ...link, color: 'rgba(255,255,255,0.75)' }}
                            onMouseEnter={e => e.currentTarget.style.color = '#25d366'}
                            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}>
                            <BsWhatsapp size={14} color="#25d366" />
                            WhatsApp Us
                        </a>
                        <span style={{ ...link, cursor: 'default', color: 'rgba(255,255,255,0.55)' }}>
                            <MdAccessTime size={15} color="#0D9B94" />
                            Mon–Sat · 10 AM – 8 PM
                        </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                        {[...Array(5)].map((_, i) => <BsStarFill key={i} size={13} color="#f4c430" />)}
                        <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)', marginLeft: 4 }}>5.0 · 913 Reviews</span>
                    </div>
                </div>
            </div>

            {/* ── Main grid ── */}
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 48px 48px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1.2fr 1.2fr 1.4fr',
                    gap: 48,
                }}>

                    {/* Brand column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {/* Logo */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                                <div style={{
                                    width: 38, height: 38, borderRadius: 8, flexShrink: 0,
                                    background: 'linear-gradient(135deg, #0D9B94 0%, #0a7d78 100%)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.2rem', boxShadow: '0 4px 14px rgba(13,155,148,0.4)',
                                }}>🦷</div>
                                <div>
                                    <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1rem', color: '#fff', lineHeight: 1 }}>Bhayani Dental</div>
                                    <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 2 }}>Clinic & Implant Center</div>
                                </div>
                            </div>
                            <p style={{ fontSize: '0.87rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.8, margin: 0, maxWidth: 280 }}>
                                Surat's most trusted destination for dental implants, smile designing, and advanced restorative dentistry. Precision care. Lifetime smiles.
                            </p>
                        </div>

                        {/* Stat badges */}
                        <div style={{ display: 'flex', gap: 10 }}>
                            {[['913+', 'Reviews'], ['15+', 'Years'], ['98%', 'Success']].map(([num, sub], i) => (
                                <div key={i} style={{
                                    padding: '10px 14px', textAlign: 'center',
                                    background: 'rgba(13,155,148,0.08)',
                                    border: '1px solid rgba(13,155,148,0.18)',
                                    borderRadius: 10,
                                }}>
                                    <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1rem', color: '#fff' }}>{num}</div>
                                    <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 2 }}>{sub}</div>
                                </div>
                            ))}
                        </div>

                        {/* Social icons */}
                        <div style={{ display: 'flex', gap: 10 }}>
                            {[
                                { Icon: BsInstagram, href: '#', color: '#e1306c' },
                                { Icon: BsFacebook, href: '#', color: '#1877f2' },
                                { Icon: BsWhatsapp, href: 'https://wa.me/919152525282', color: '#25d366' },
                            ].map(({ Icon, href, color }, i) => (
                                <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                                    style={{
                                        width: 36, height: 36, borderRadius: 8, display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        background: 'rgba(255,255,255,0.06)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        transition: 'background 0.2s, border-color 0.2s',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = color + '22'; e.currentTarget.style.borderColor = color + '55'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                                >
                                    <Icon size={16} color={color} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Treatments column */}
                    <div>
                        <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#0D9B94', marginBottom: 20 }}>
                            Treatments
                        </div>
                        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {TREATMENTS.map(({ label, href }) => (
                                <li key={label}>
                                    <Link to={href} style={link}
                                        onMouseEnter={e => e.currentTarget.style.color = '#0D9B94'}
                                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                                    >
                                        <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#0D9B94', opacity: 0.6, flexShrink: 0 }} />
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick links column */}
                    <div>
                        <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B8943D', marginBottom: 20 }}>
                            Quick Links
                        </div>
                        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {QUICK.map(({ label, href }) => (
                                <li key={label}>
                                    <a href={href} style={link}
                                        onMouseEnter={e => e.currentTarget.style.color = '#B8943D'}
                                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                                    >
                                        <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#B8943D', opacity: 0.6, flexShrink: 0 }} />
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Hours column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                        <div>
                            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#0D9B94', marginBottom: 20 }}>
                                Find Us
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                <a href="tel:+919152525282" style={link}
                                    onMouseEnter={e => e.currentTarget.style.color = '#0D9B94'}
                                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}>
                                    <BsTelephoneFill size={13} color="#0D9B94" style={{ flexShrink: 0 }} />
                                    +91 91525 25282
                                </a>
                                <a href="https://wa.me/919152525282" target="_blank" rel="noopener noreferrer" style={link}
                                    onMouseEnter={e => e.currentTarget.style.color = '#25d366'}
                                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}>
                                    <BsWhatsapp size={14} color="#25d366" style={{ flexShrink: 0 }} />
                                    WhatsApp Appointment
                                </a>
                                <a href="https://maps.google.com/?q=Bhayani+Dental+Clinic+Surat" target="_blank" rel="noopener noreferrer" style={{ ...link, alignItems: 'flex-start' }}
                                    onMouseEnter={e => e.currentTarget.style.color = '#0D9B94'}
                                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}>
                                    <BsGeoAltFill size={14} color="#0D9B94" style={{ flexShrink: 0, marginTop: 2 }} />
                                    Bhayani Dental Clinic,<br />Surat, Gujarat
                                </a>
                            </div>
                        </div>

                        {/* Hours card */}
                        <div style={{
                            padding: '18px 20px',
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.09)',
                            borderRadius: 14,
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                                <MdAccessTime size={15} color="#0D9B94" />
                                <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>
                                    Clinic Hours
                                </span>
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.9 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Mon – Sat</span>
                                    <span style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>10 AM – 8 PM</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Sunday</span>
                                    <span style={{ color: '#e06060', fontWeight: 600 }}>Closed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Bottom bar ── */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '20px 48px' }}>
                <div style={{
                    maxWidth: 1200, margin: '0 auto',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    flexWrap: 'wrap', gap: 12,
                }}>
                    <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
                        © {year} Bhayani Dental Clinic & Implant Center. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: 24 }}>
                        {['Privacy Policy', 'Terms of Service'].map(t => (
                            <a key={t} href="#" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.currentTarget.style.color = '#0D9B94'}
                                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}>
                                {t}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
