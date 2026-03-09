// FAQ.jsx
import { useState } from 'react';

const FAQS = [
    {
        q: 'What is the cost of dental implants in Surat?',
        a: 'Dental implant costs at Bhayani Dental Clinic vary based on your specific case — bone density, number of implants, and material choices. We offer free consultations to provide you an accurate, transparent quote. Contact us at +91 91525 25282 to schedule yours.',
    },
    {
        q: 'How long does a dental implant procedure take?',
        a: 'The surgical placement is typically completed in 1–2 hours. The full process, including osseointegration (bone fusion), takes 3–6 months. With our All-on-4 protocol, you can walk out with a full arch of teeth the same day.',
    },
    {
        q: 'Is smile designing painful?',
        a: 'Not at all. Smile designing at Bhayani Dental is a comfortable, minimally invasive process. We use advanced digital smile design software so you preview your new smile before we begin. Most procedures involve no drilling at all.',
    },
    {
        q: 'What makes Bhayani Dental different from other clinics in Surat?',
        a: 'We combine world-class technology (3D CBCT imaging, digital smile design, laser dentistry) with an experienced specialist team. Our 5.0 rating across 913+ reviews reflects our commitment to clinical excellence and patient comfort.',
    },
    {
        q: 'Do you offer EMI for dental treatments?',
        a: 'Yes! We offer 0% EMI options through leading payment partners to ensure premium dental care is accessible to everyone. Ask our team about the available plans during your consultation.',
    },
    {
        q: 'How do I book an appointment at Bhayani Dental?',
        a: 'You can call us at +91 91525 25282, WhatsApp the same number, or click the "Book Appointment" button anywhere on this page. We typically confirm appointments within 2 hours.',
    },
    {
        q: 'Do you treat patients who have traveled from outside Surat or from abroad?',
        a: 'Absolutely. We regularly treat NRI patients flying in from UAE, UK, USA, Canada, and Australia. We help plan your treatment to fit within your travel schedule, often completing full smile transformations in 1–2 trips.',
    },
];

function FaqItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div className={`faq-item${open ? ' open' : ''}`} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
            <button className="faq-q" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={`faq-ans-${q.slice(0, 12)}`}>
                <span itemProp="name">{q}</span>
                <div className="faq-icon" aria-hidden="true">+</div>
            </button>
            <div className="faq-a" id={`faq-ans-${q.slice(0, 12)}`} itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <span itemProp="text">{a}</span>
            </div>
        </div>
    );
}

export default function FAQ() {
    return (
        <section id="faq" aria-label="Frequently Asked Questions" itemScope itemType="https://schema.org/FAQPage">
            <div className="faq-inner">
                <div className="faq-header">
                    <div className="tech-tag" style={{ display: 'inline-flex', marginBottom: 16 }}>❓ FAQ</div>
                    <h2 className="headline-lg">Frequently Asked <span className="grad-teal">Questions</span></h2>
                    <p className="subtext" style={{ marginTop: 12 }}>Everything you need to know about treatment at Bhayani Dental.</p>
                </div>
                <div className="faq-list" role="list">
                    {FAQS.map((item, i) => (
                        <FaqItem key={i} q={item.q} a={item.a} />
                    ))}
                </div>
            </div>
        </section>
    );
}
