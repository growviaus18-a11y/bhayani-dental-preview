// Transformation.jsx – Close-up teeth before/after slider
import { useRef, useState, useEffect } from 'react';

// Close-up teeth before/after images — before=yellow/stained, after=white
const BEFORE_IMG = '/teeth-before.png';
const AFTER_IMG = '/teeth-after.png';

function BeforeAfterSlider() {
    const trackRef = useRef(null);
    const dividerRef = useRef(null);
    const [pos, setPos] = useState(42);
    const isDragging = useRef(false);

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    const updatePos = (clientX) => {
        const rect = trackRef.current.getBoundingClientRect();
        setPos(clamp(((clientX - rect.left) / rect.width) * 100, 3, 97));
    };

    useEffect(() => {
        const up = () => { isDragging.current = false; };
        const mv = (e) => { if (isDragging.current) updatePos(e.clientX); };
        window.addEventListener('mouseup', up);
        window.addEventListener('mousemove', mv);
        return () => { window.removeEventListener('mouseup', up); window.removeEventListener('mousemove', mv); };
    }, []);

    const onTouchMove = (e) => {
        if (isDragging.current) updatePos(e.touches[0].clientX);
    };

    return (
        <div className="before-after-wrapper">
            <div
                className="ba-track"
                ref={trackRef}
                onMouseDown={() => { isDragging.current = true; }}
                onTouchStart={() => { isDragging.current = true; }}
                onTouchEnd={() => { isDragging.current = false; }}
                onTouchMove={onTouchMove}
                aria-label="Drag to compare teeth before and after"
            >
                {/* BEFORE */}
                <div className="ba-before">
                    <img
                        src={BEFORE_IMG}
                        alt="After treatment — perfect white teeth"

                        draggable="false"
                    />
                    <div style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(135deg, rgba(60,20,20,0.35) 0%, rgba(40,30,20,0.2) 100%)',
                        mixBlendMode: 'multiply'
                    }} />
                </div>

                {/* AFTER */}
                <div className="ba-clip" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                    <div className="ba-after">
                        <img
                            src={AFTER_IMG}
                            alt="Before treatment — stained uneven teeth"
                            draggable="false"
                        />
                    </div>
                </div>

                {/* Divider */}
                <div
                    className="ba-divider"
                    ref={dividerRef}
                    style={{ left: `${pos}%` }}
                    onMouseDown={(e) => { e.preventDefault(); isDragging.current = true; }}
                    onTouchStart={() => { isDragging.current = true; }}
                    role="slider"
                    aria-valuenow={Math.round(pos)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Drag to compare"
                    tabIndex={0}
                >
                    <div className="ba-divider-handle" aria-hidden="true">
                        ↔
                    </div>
                </div>
            </div>

            {/* Labels */}
            <div className="ba-label-strip">
                <span className="ba-label after">⬅ After</span>
                <span className="ba-label before">Before ➡</span>
            </div>
        </div>
    );
}

export default function Transformation() {
    return (
        <section id="transformation" aria-label="Smile Results">
            <div className="section-inner">
                <div className="transformation-inner">
                    {/* Left: Before/After slider */}
                    <div>
                        <BeforeAfterSlider />
                        <p style={{ marginTop: 12, textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                            ← Drag to compare →
                        </p>
                    </div>

                    {/* Right: text */}
                    <div className="transform-text transformation-text">
                        <span className="section-tag">✦ The Result</span>
                        <div className="divider" />
                        <h2 className="headline-lg">
                            Your Smile, <span className="shimmer-text">Transformed.</span>
                        </h2>
                        <p className="subtext">
                            We don't just fix teeth — we give you a smile you'll love. See your new smile on screen before we start.
                        </p>

                        <ul className="sparkle-list">
                            {[
                                'Natural E-max Porcelain Veneers',
                                'Shade matched to your skin tone',
                                'Metal-free zirconia work',
                                'No sensitivity',
                                'See results before treatment',
                                'Done in just 2 visits',
                            ].map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>

                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
                            <a href="https://wa.me/919152525282?text=Hi%2C%20I%20want%20to%20book%20a%20smile%20consultation."
                                target="_blank" rel="noopener noreferrer"
                                className="btn-gold"
                                aria-label="Book smile consultation on WhatsApp">
                                ✦ Book Consultation
                            </a>
                            <a href="tel:+919152525282" className="btn-secondary" aria-label="Call us">
                                📞 Call Us
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
