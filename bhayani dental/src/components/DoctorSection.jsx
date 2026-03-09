
export default function DoctorSection() {
    return (
        <section id="doctor-section" style={{ background: '#fff', padding: 'clamp(80px, 12vh, 140px) 24px' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center' }}>

                {/* Image / Card side */}
                <div className="doc-card" style={{ position: 'relative' }}>
                    <div style={{
                        borderRadius: 24,
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-lg)',
                        background: 'var(--cream)',
                        position: 'relative',
                        aspectRatio: '4/5',
                        border: '1px solid var(--border)'
                    }}>
                        {/* Placeholder for Doctor Image */}
                        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, var(--teal-light) 0%, var(--teal) 100%)', opacity: 0.05, position: 'absolute' }} />
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', color: 'var(--teal)', opacity: 0.2 }}>
                            👨‍⚕️
                        </div>
                    </div>

                    {/* Floating Badge */}
                    <div style={{
                        position: 'absolute',
                        bottom: -30,
                        right: -20,
                        background: '#fff',
                        padding: '24px 32px',
                        borderRadius: 16,
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid var(--border)',
                        textAlign: 'center',
                        zIndex: 2
                    }}>
                        <div className="grad-gold" style={{ fontFamily: 'var(--font-head)', fontWeight: 900, fontSize: '2.5rem', lineHeight: 1 }}>11+</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: 8 }}>Years Experience</div>
                    </div>
                </div>

                {/* Content Side */}
                <div className="doc-anim">
                    <span className="section-tag">Meet the Founder</span>
                    <div className="divider" />
                    <h2 className="headline-lg" style={{ marginBottom: 16 }}>Dr. Kalpesh Bhayani</h2>
                    <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--teal)', fontSize: '1.2rem', letterSpacing: '0.02em', marginBottom: 24 }}>
                        BDS, Expert in Implantology & Cosmetology
                    </p>

                    <p className="subtext" style={{ marginBottom: 16 }}>
                        Dr. Kalpesh Bhayani is a highly respected dental surgeon with over 11 years of clinical excellence. Known for his precision and gentle approach, he has transformed thousands of smiles in Surat.
                    </p>
                    <p className="subtext" style={{ marginBottom: 32 }}>
                        As a proud member of the Varachha Dental Association, he stays at the forefront of modern dentistry, specializing in painless implants, E-max veneers, and full-mouth rehabilitations. His philosophy is simple: every patient deserves a world-class smile tailored to their unique features.
                    </p>

                    {/* Stats/Credentials Row */}
                    <div className="doc-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 40 }}>
                        {[
                            { icon: '🎓', label: 'BDS Degree', desc: 'Top Tier University' },
                            { icon: '🦷', label: 'Implantology', desc: 'Advanced Training' },
                            { icon: '🏆', label: 'VDA Member', desc: 'Active Council' },
                            { icon: '✨', label: '10,000+', desc: 'Happy Smiles' }
                        ].map((s, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, background: 'var(--cream-warm)', padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                                <div style={{ fontSize: '1.5rem' }}>{s.icon}</div>
                                <div>
                                    <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem' }}>{s.label}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{s.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                        <a href="https://wa.me/919152525282?text=Hi%2C%20I%20want%20to%20book%20a%20consultation%20with%20Dr.%20Kalpesh." target="_blank" rel="noopener noreferrer" className="btn-teal">
                            Consult Dr. Kalpesh
                        </a>
                    </div>
                </div>

            </div>

            {/* Dr. Krishna P Bhayani Profile - Mirrored */}
            <div style={{ maxWidth: 1200, margin: '100px auto 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center' }}>

                {/* Content Side (Left for mirror) */}
                <div className="doc-anim" style={{ order: 1 }}>
                    <span className="section-tag">Meet the Expert</span>
                    <div className="divider" />
                    <h2 className="headline-lg" style={{ marginBottom: 16 }}>Dr. Krishna P Bhayani</h2>
                    <p style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--teal)', fontSize: '1.2rem', letterSpacing: '0.02em', marginBottom: 24 }}>
                        B.H.M.S, Expert in Cosmetology
                    </p>

                    <p className="subtext" style={{ marginBottom: 16 }}>
                        Dr. Krishna P Bhayani brings her expertise in homeopathy and advanced cosmetology to provide holistic, aesthetic care. Her dedication to subtle, natural enhancements helps patients feel confident in their own skin.
                    </p>
                    <p className="subtext" style={{ marginBottom: 32 }}>
                        She specializes in facial aesthetics, skin rejuvenation, and bespoke cosmetic treatments designed around individual needs, ensuring comfortable and radiant results.
                    </p>

                    {/* Stats/Credentials Row */}
                    <div className="doc-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 40 }}>
                        {[
                            { icon: '🎓', label: 'B.H.M.S Degree', desc: 'Expert Medical Training' },
                            { icon: '✨', label: 'Cosmetology', desc: 'Advanced Facial Aesthetics' },
                            { icon: '🌿', label: 'Holistic Care', desc: 'Natural Enhancements' },
                            { icon: '⭐', label: 'Dedicated Focus', desc: 'Patient-First Approach' }
                        ].map((s, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, background: 'var(--cream-warm)', padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                                <div style={{ fontSize: '1.5rem' }}>{s.icon}</div>
                                <div>
                                    <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem' }}>{s.label}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{s.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                        <a href="https://wa.me/919152525282?text=Hi%2C%20I%20want%20to%20book%20a%20consultation%20with%20Dr.%20Krishna." target="_blank" rel="noopener noreferrer" className="btn-gold">
                            Consult Dr. Krishna
                        </a>
                    </div>
                </div>

                {/* Image / Card side (Right for mirror) */}
                <div className="doc-card" style={{ position: 'relative', order: 2 }}>
                    <div style={{
                        borderRadius: 24,
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-lg)',
                        background: 'var(--cream)',
                        position: 'relative',
                        aspectRatio: '4/5',
                        border: '1px solid var(--border)'
                    }}>
                        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, var(--gold-light) 0%, var(--gold) 100%)', opacity: 0.05, position: 'absolute' }} />
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', color: 'var(--gold)', opacity: 0.2 }}>
                            👩‍⚕️
                        </div>
                    </div>

                    {/* Floating Badge */}
                    <div style={{
                        position: 'absolute',
                        bottom: -30,
                        left: -20, /* Flipped badge pos */
                        background: '#fff',
                        padding: '24px 32px',
                        borderRadius: 16,
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid var(--border)',
                        textAlign: 'center',
                        zIndex: 2
                    }}>
                        <div className="grad-teal" style={{ fontFamily: 'var(--font-head)', fontWeight: 900, fontSize: '2.5rem', lineHeight: 1 }}>Cosmetics</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: 8 }}>& Skin Care</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
