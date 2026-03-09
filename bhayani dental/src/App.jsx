// App.jsx – Multi-page routing with React Router
import { useEffect, useRef, useState, useCallback, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Home sections
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Technology from './components/Technology';
import Transformation from './components/Transformation';
import DoctorSection from './components/DoctorSection';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import FAQ from './components/FAQ';
import Clinic from './components/Clinic';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import useTooth3D from './hooks/useTooth3D';

// Pages – lazy loaded so they don't bloat the home bundle
const DentalImplantsPage = lazy(() => import('./pages/DentalImplantsPage'));
const VeneersPage = lazy(() => import('./pages/VeneersPage'));
const SmileDesignPage = lazy(() => import('./pages/SmileDesignPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

gsap.registerPlugin(ScrollTrigger);

function PageLoader({ onDone }) {
    useEffect(() => {
        const t = setTimeout(onDone, 900);
        return () => clearTimeout(t);
    }, [onDone]);

    return (
        <div className="page-loader">
            <div className="loader-logo-wrap">
                <div className="loader-icon">🦷</div>
                <div className="loader-logo">Bhayani Dental</div>
            </div>
            <div className="loader-sub" style={{ marginTop: -8 }}>
                Clinic &amp; Implant Center · Surat
            </div>
            <div className="loader-bar"><div className="loader-fill" /></div>
            <div className="loader-sub">5.0 · 913+ Reviews · Surat, Gujarat</div>
        </div>
    );
}

function HomePage({ canvasRef, loaded }) {
    useTooth3D(canvasRef);

    // Sync ScrollTrigger with native scroll (no Lenis overhead)
    useEffect(() => {
        if (!loaded) return;
        const onScroll = () => ScrollTrigger.update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [loaded]);

    useEffect(() => {
        if (!loaded) return;
        const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        if (!els.length) return;
        const io = new IntersectionObserver(
            (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
            { threshold: 0.12 }
        );
        els.forEach(el => io.observe(el));
        return () => io.disconnect();
    }, [loaded]);

    return (
        <>
            <canvas id="tooth-canvas" ref={canvasRef} aria-hidden="true" role="presentation" />
            <Navbar />
            <main id="scroll-content" role="main">
                <Hero />
                <Problem />
                <Technology />
                <DoctorSection />
                <Transformation />
                <Testimonials />
                <Clinic />
                <CTA />
                <FAQ />
            </main>
            <Footer />
            <FloatingCTA />
        </>
    );
}

export default function App() {
    const canvasRef = useRef(null);
    const [loaded, setLoaded] = useState(false);
    const onDone = useCallback(() => setLoaded(true), []);

    return (
        <>
            {!loaded && <PageLoader onDone={onDone} />}
            <div style={{ display: loaded ? 'block' : 'none' }}>
                <Suspense fallback={null}>
                    <Routes>
                        <Route path="/" element={<HomePage canvasRef={canvasRef} loaded={loaded} />} />
                        <Route path="/dental-implants" element={<DentalImplantsPage />} />
                        <Route path="/veneers" element={<VeneersPage />} />
                        <Route path="/smile-designing" element={<SmileDesignPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                    </Routes>
                </Suspense>
            </div>
        </>
    );
}
