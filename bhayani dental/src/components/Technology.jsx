// Technology.jsx – Premium 2-col service cards with react-icons
import { Link } from 'react-router-dom';
import { GiTooth, GiDna1 } from 'react-icons/gi';
import { MdOutlineFaceRetouchingNatural, MdOutlineMonitor, MdOutlineLightbulb } from 'react-icons/md';
import { TbCrown, TbDental } from 'react-icons/tb';
import { RiMicroscopeLine } from 'react-icons/ri';

const SERVICES = [
    {
        title: 'Dental Implants',
        desc: 'Permanent tooth replacement with a 98% success rate. Looks, feels, and functions exactly like a real tooth — for life.',
        href: '/dental-implants',
        Icon: GiTooth,
        tag: 'Most Popular',
        accent: '#0D9B94',
    },
    {
        title: 'E-max Veneers',
        desc: 'Ultra-thin porcelain shells that fix stained, chipped, or uneven teeth. Natural-looking results in just 2 visits.',
        href: '/veneers',
        Icon: MdOutlineFaceRetouchingNatural,
        tag: 'Cosmetic',
        accent: '#B8943D',
    },
    {
        title: 'Smile Designing',
        desc: 'A full smile makeover combining veneers, crowns & whitening. See a digital preview of your new smile before we begin.',
        href: '/smile-designing',
        Icon: TbDental,
        tag: 'Makeover',
        accent: '#0D9B94',
    },
    {
        title: 'Zirconia Crowns',
        desc: 'Metal-free, biocompatible crowns stronger than real teeth — no dark edges, no sensitivity, no compromise.',
        href: '/contact',
        Icon: TbCrown,
        tag: 'Restorative',
        accent: '#B8943D',
    },
    {
        title: 'All-on-4 / All-on-6',
        desc: 'Replace an entire arch of missing teeth on just 4–6 implants. Walk in with gaps, walk out with a full smile — same day.',
        href: '/dental-implants',
        Icon: RiMicroscopeLine,
        tag: 'Advanced',
        accent: '#0D9B94',
    },
    {
        title: 'Digital Diagnosis',
        desc: '3D cone-beam CT scans and digital X-rays give us a complete picture of your dental health before any treatment begins.',
        href: '/contact',
        Icon: MdOutlineMonitor,
        tag: 'Technology',
        accent: '#B8943D',
    },
    {
        title: 'Bone Grafting',
        desc: 'Advanced bone rebuilding for patients told implants weren\'t possible. We build the foundation — then place the implant.',
        href: '/contact',
        Icon: GiDna1,
        tag: 'Specialist',
        accent: '#0D9B94',
    },
    {
        title: 'Laser Dentistry',
        desc: 'Painless gum contouring, cavity treatment, and precision whitening — all using state-of-the-art laser technology.',
        href: '/contact',
        Icon: MdOutlineLightbulb,
        tag: 'Painless',
        accent: '#B8943D',
    },
];

export default function Technology() {
    return (
        <section
            id="technology"
            aria-label="Treatments and Services"
            style={{ background: 'var(--cream)', padding: '96px 0' }}
        >
            <div className="section-inner">

                {/* Header */}
                <div className="tech-hd" style={{ textAlign: 'center', marginBottom: 64 }}>
                    <span className="section-tag">Our Treatments</span>
                    <div className="divider-center" />
                    <h2 className="headline-lg" style={{ marginTop: 8 }}>
                        Advanced <span className="grad-teal">Dental</span> Care
                    </h2>
                    <p className="subtext" style={{ maxWidth: 540, margin: '16px auto 0' }}>
                        Every treatment is performed by trained specialists using 3D scans and the latest techniques — so you always know exactly what to expect.
                    </p>
                </div>

                {/* 2-col Service Grid */}
                <div
                    className="svc-grid"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '20px',
                    }}
                >
                    {SERVICES.map((s, i) => {
                        const Icon = s.Icon;
                        return (
                            <Link
                                to={s.href}
                                key={i}
                                className="svc-card"
                                aria-label={s.title}
                                style={{
                                    display: 'flex',
                                    gap: 20,
                                    alignItems: 'flex-start',
                                    background: '#fff',
                                    border: '1px solid rgba(11,28,45,0.09)',
                                    borderRadius: 16,
                                    padding: '28px 28px 24px',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    boxShadow: '0 2px 12px rgba(11,28,45,0.07)',
                                    transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s, border-color 0.3s',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    overflow: 'hidden',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(11,28,45,0.13)';
                                    e.currentTarget.style.borderColor = s.accent + '44';
                                    e.currentTarget.querySelector('.svc-arrow').style.opacity = '1';
                                    e.currentTarget.querySelector('.svc-arrow').style.transform = 'translateX(0)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = '';
                                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(11,28,45,0.07)';
                                    e.currentTarget.style.borderColor = 'rgba(11,28,45,0.09)';
                                    e.currentTarget.querySelector('.svc-arrow').style.opacity = '0';
                                    e.currentTarget.querySelector('.svc-arrow').style.transform = 'translateX(-8px)';
                                }}
                            >
                                {/* Left accent strip */}
                                <div style={{
                                    position: 'absolute', left: 0, top: 0, bottom: 0,
                                    width: 4, background: s.accent, borderRadius: '16px 0 0 16px',
                                }} />

                                {/* Icon bubble */}
                                <div style={{
                                    width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                                    background: s.accent + '15',
                                    border: `1px solid ${s.accent}30`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginLeft: 8,
                                }}>
                                    <Icon size={24} color={s.accent} />
                                </div>

                                {/* Text block */}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 7, flexWrap: 'wrap' }}>
                                        <h3 style={{
                                            fontFamily: 'var(--font-head)', fontSize: '1rem',
                                            fontWeight: 700, color: 'var(--navy)', lineHeight: 1.2, margin: 0,
                                        }}>
                                            {s.title}
                                        </h3>
                                        <span style={{
                                            fontSize: '0.6rem', fontFamily: 'var(--font-head)', fontWeight: 700,
                                            letterSpacing: '0.1em', textTransform: 'uppercase',
                                            color: s.accent, background: s.accent + '14',
                                            border: `1px solid ${s.accent}30`,
                                            padding: '2px 8px', borderRadius: 3, whiteSpace: 'nowrap',
                                        }}>
                                            {s.tag}
                                        </span>
                                    </div>
                                    <p style={{
                                        fontSize: '0.88rem', color: 'var(--text-muted)',
                                        lineHeight: 1.7, margin: 0,
                                    }}>
                                        {s.desc}
                                    </p>
                                </div>

                                {/* Arrow */}
                                <span
                                    className="svc-arrow"
                                    aria-hidden="true"
                                    style={{
                                        fontSize: '1.1rem', color: s.accent, fontWeight: 700,
                                        flexShrink: 0, alignSelf: 'center',
                                        opacity: 0, transform: 'translateX(-8px)',
                                        transition: 'opacity 0.22s, transform 0.22s cubic-bezier(0.16,1,0.3,1)',
                                    }}
                                >→</span>
                            </Link>
                        );
                    })}
                </div>

                {/* CTA Row */}
                <div style={{
                    marginTop: 60, textAlign: 'center',
                    display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap',
                }}>
                    <Link to="/contact" className="btn-secondary">View All Treatments</Link>
                    <a
                        href="https://wa.me/919152525282"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-teal"
                    >
                        Book a Consultation
                    </a>
                </div>

            </div>
        </section>
    );
}
