// Problem.jsx – Common dental concerns with real dental imagery
import { Link } from 'react-router-dom';

const PROBLEMS = [
    {
        title: 'Missing Teeth',
        desc: "Missing one or more teeth makes it hard to chew and can make you feel self-conscious. An 'Implant' is like a permanent artificial tooth root and crown that looks and feels exactly like a real tooth.",
        img: '/problem-missing.png',
        href: '/dental-implants',
        cta: 'Explore Implants',
    },
    {
        title: 'Yellow or Stained Teeth',
        desc: "Teeth naturally yellow over time, or from coffee and tea. If regular whitening isn't enough, 'Veneers' (thin porcelain shells placed over your teeth) offer a permanently bright, white smile.",
        img: '/problem-stained.png',
        href: '/veneers',
        cta: 'Explore Veneers',
    },
    {
        title: 'Crooked or Gapped Teeth',
        desc: "Have gaps or teeth that aren't straight? Instead of wearing braces for years, 'Smile Designing' uses custom veneers or aligners to reshape your smile completely in just a few comfortable visits.",
        img: '/problem-uneven.png',
        href: '/smile-designing',
        cta: 'Explore Smile Design',
    },
];

export default function Problem() {
    return (
        <section id="problem" aria-label="Common Dental Problems">
            <div className="section-inner">
                <div className="problem-hd" style={{ textAlign: 'center', marginBottom: 56 }}>
                    <span className="section-tag">Common Problems</span>
                    <div className="divider-center" />
                    <h2 className="headline-lg">
                        Do You Have <span className="grad-teal">These Issues?</span>
                    </h2>
                    <p className="subtext" style={{ maxWidth: 520, margin: '16px auto 0' }}>
                        Every dental problem has a fix. The sooner you act, the easier and cheaper the treatment.
                    </p>
                </div>

                <div className="problem-cards" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: 24,
                }}>
                    {PROBLEMS.map((p, i) => (
                        <article className="problem-card" key={i} style={{
                            background: '#fff',
                            borderRadius: 14,
                            overflow: 'hidden',
                            border: '1px solid var(--border)',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'transform 0.3s var(--ease-out), box-shadow 0.3s',
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
                        >
                            <div style={{ overflow: 'hidden', height: 220 }}>
                                <img
                                    src={p.img}
                                    alt={p.title}
                                    loading="lazy"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', display: 'block' }}
                                    onMouseEnter={e => e.target.style.transform = 'scale(1.04)'}
                                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                                />
                            </div>
                            <div style={{ padding: '24px 24px 28px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                                <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy)' }}>
                                    {p.title}
                                </h3>
                                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.72, flex: 1 }}>
                                    {p.desc}
                                </p>
                                <Link
                                    to={p.href}
                                    style={{
                                        marginTop: 8,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        fontSize: '0.82rem',
                                        fontWeight: 700,
                                        fontFamily: 'var(--font-head)',
                                        letterSpacing: '0.08em',
                                        textTransform: 'uppercase',
                                        color: 'var(--teal)',
                                        textDecoration: 'none',
                                        transition: 'gap 0.25s',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                                    onMouseLeave={e => e.currentTarget.style.gap = '6px'}
                                >
                                    {p.cta} →
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
