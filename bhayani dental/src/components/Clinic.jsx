// Clinic.jsx – CircularGallery + pillars + services
import CircularGallery from './CircularGallery';

const CLINIC_ITEMS = [
    {
        image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
        text: 'Modern Treatment Suite',
    },
    {
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
        text: 'Expert Consultation',
    },
    {
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
        text: 'Sterilization Center',
    },
    {
        image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=900&q=80',
        text: 'Advanced Technology',
    },
    {
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80',
        text: 'Welcoming Reception',
    },
    {
        image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80',
        text: 'Digital Diagnostics',
    },
    {
        image: 'https://images.unsplash.com/photo-1588776814546-1ffbb083f5c8?auto=format&fit=crop&w=900&q=80',
        text: 'Implant Precision',
    },
];

export default function Clinic() {
    return (
        <section id="clinic" aria-label="Clinic Experience" style={{ paddingBottom: 64 }}>
            <div className="section-inner">
                {/* Header */}
                <div className="clinic-header" style={{ textAlign: 'center', marginBottom: 0 }}>
                    <span className="section-tag">🏥 The Experience</span>
                    <div className="divider-center" />
                    <h2 className="headline-lg">
                        Comfort Meets <span className="grad-teal">Quality</span>
                    </h2>
                    <p className="subtext" style={{ marginTop: 16, maxWidth: 540, margin: '16px auto 0' }}>
                        A modern clinic built for your comfort. Clean, safe, and equipped with the latest technology.
                    </p>
                </div>
            </div>

            {/* Circular Gallery – full width, outside section-inner */}
            <div style={{ height: '500px', position: 'relative', marginTop: 48 }}>
                <CircularGallery
                    items={CLINIC_ITEMS}
                    bend={1}
                    textColor="#ffffff"
                    borderRadius={0.05}
                    scrollSpeed={2.6}
                    scrollEase={0.04}
                />
            </div>
        </section>
    );
}
