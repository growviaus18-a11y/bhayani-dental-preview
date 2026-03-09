// Hero.jsx – Cinematic dark hero

export default function Hero() {
    return (
        <section id="hero" aria-label="Bhayani Dental Hero" style={{ position: 'relative' }}>
            {/* Low opacity clinic image */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'url(https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1920&q=80)',
                backgroundSize: 'cover', backgroundPosition: 'center',
                opacity: 0.12, zIndex: 0, pointerEvents: 'none', mixBlendMode: 'luminosity'
            }} />
            {/* Ambient glows */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
                <div style={{
                    position: 'absolute', width: 800, height: 800,
                    background: 'radial-gradient(circle, rgba(13,155,148,0.14) 0%, transparent 68%)',
                    top: '-15%', left: '50%', transform: 'translateX(-50%)',
                }} />
                <div style={{
                    position: 'absolute', width: 400, height: 400,
                    background: 'radial-gradient(circle, rgba(184,148,61,0.1) 0%, transparent 70%)',
                    bottom: '8%', right: '8%',
                }} />
            </div>

            <div className="hero-content">
                <div className="hero-eyebrow">
                    <span />
                    Surat's Best Implant Clinic
                    <span />
                </div>

                <h1 className="hero-title">
                    <span className="hero-title-line" style={{ display: 'block' }}>One Tooth.</span>
                    <span className="hero-title-line grad-teal" style={{ display: 'block' }}>Infinite</span>
                    <span className="hero-title-line" style={{ display: 'block' }}>Confidence.</span>
                </h1>

                <p className="hero-sub">
                    Advanced Implants & Smile Designing in Surat.
                    Best technology. Best care.
                </p>

                <div className="hero-ctas">
                    <a
                        href="https://wa.me/919152525282?text=Hi%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-teal pulse"
                        id="hero-book-btn"
                        aria-label="Book on WhatsApp"
                    >
                        📅 Book Appointment
                    </a>
                    <a href="tel:+919152525282" className="btn-secondary"
                        style={{ color: 'rgba(255,255,255,0.75)', borderColor: 'rgba(255,255,255,0.25)' }}
                        aria-label="Call Bhayani Dental">
                        📞 +91 91525 25282
                    </a>
                </div>
            </div>

            {/* Mobile tooth fallback */}
            <div className="lottie-fallback" style={{ marginTop: 56 }}>
                <div style={{
                    width: 200, height: 200, margin: '0 auto',
                    background: 'radial-gradient(ellipse, rgba(13,155,148,0.18) 0%, transparent 70%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '5.5rem', borderRadius: '50%',
                    border: '1px solid rgba(13,155,148,0.25)',
                }}>
                    🦷
                </div>
            </div>
        </section>
    );
}
