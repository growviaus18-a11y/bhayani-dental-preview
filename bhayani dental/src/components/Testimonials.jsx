// Testimonials.jsx

const REVIEWS = [
    { name: 'Aarav Patel', date: 'Feb 2025', initials: 'AP', text: 'Exceptional and affordable dental services. Dr. Bhayani clearly explained my root canal procedure, which really helped alleviate my anxiety.', stars: 5 },
    { name: 'Diya Shah', date: 'Jan 2025', initials: 'DS', text: 'The clinic utilizes very modern technology. My implant surgery was smooth, stress-free, and healed perfectly.', stars: 5 },
    { name: 'Rohan Desai', date: 'Jan 2025', initials: 'RD', text: 'Highly professional doctors. I went in for orthodontic treatment and the results have been fantastic. Friendly staff too.', stars: 5 },
    { name: 'Neha Mehta', date: 'Dec 2024', initials: 'NM', text: 'I had severe dental anxiety, but the welcoming staff made me feel completely comfortable. Painless extraction!', stars: 5 },
    { name: 'Kavya Joshi', date: 'Nov 2024', initials: 'KJ', text: 'Best dental clinic! Dr. Bhayani possesses great expertise and gentle care. My ceramic crowns look completely natural.', stars: 5 },
    { name: 'Aryan Trivedi', date: 'Oct 2024', initials: 'AT', text: 'Top-notch hygiene and very transparent pricing. They explained the entire treatment plan before starting anything.', stars: 5 },
    { name: 'Ishita Bhatt', date: 'Oct 2024', initials: 'IB', text: 'Got my aligners from here. The 3D scanning technology they use is amazing. Highly recommend for any orthodontic work.', stars: 5 },
    { name: 'Devang Chauhan', date: 'Sep 2024', initials: 'DC', text: 'Very satisfied with my partial dentures. The fitting is perfect and the doctor was extremely patient adjustments.', stars: 5 },
    { name: 'Pooja Kothari', date: 'Sep 2024', initials: 'PK', text: 'I visited for a simple teeth cleaning and polishing. The hygienist was thorough and very gentle.', stars: 5 },
    { name: 'Yash Makwana', date: 'Aug 2024', initials: 'YM', text: 'Dr. Bhayani is an excellent doctor. He saved a tooth that another clinic told me had to be pulled out.', stars: 5 },
    { name: 'Anaya Doshi', date: 'Aug 2024', initials: 'AD', text: 'Beautiful ambiance and very polite reception staff. Never had to wait more than 10 minutes for my appointment.', stars: 5 },
    { name: 'Krish Parmar', date: 'Jul 2024', initials: 'KP', text: 'Got a full mouth checkup. The consultation was detailed and not rushed at all. Very genuine advice.', stars: 5 },
    { name: 'Riddhi Dave', date: 'Jul 2024', initials: 'RD', text: 'My mother got her BPS dentures fixed here. She is very happy and eating comfortably now. Thank you team!', stars: 5 },
    { name: 'Vivek Vaghela', date: 'Jun 2024', initials: 'VV', text: 'Impacted wisdom tooth extraction was done flawlessly in under 20 minutes. Minimal swelling the next day.', stars: 5 },
    { name: 'Sanya Chawla', date: 'May 2024', initials: 'SC', text: 'Smile designing done right! The veneers look beautifully natural. I am finally confident in my smile.', stars: 5 },
    { name: 'Mihir Gandhi', date: 'Apr 2024', initials: 'MG', text: 'The clinic feels very premium but the charges are quite reasonable compared to others in the area.', stars: 5 },
    { name: 'Sneha Solanki', date: 'Mar 2024', initials: 'SS', text: 'Took my 6-year-old here for a cavity filling. The doctor handled him so well, he didn’t cry at all.', stars: 5 },
    { name: 'Parth Rawal', date: 'Feb 2024', initials: 'PR', text: 'Excellent post-treatment support. They followed up twice to ensure my pain had subsided after the implant.', stars: 5 },
    { name: 'Kiran Panchal', date: 'Jan 2024', initials: 'KP', text: 'Very precise work. Got two fillings done and the bite felt completely normal immediately after.', stars: 5 },
    { name: 'Nidhi Thacker', date: 'Dec 2023', initials: 'NT', text: 'They use the best materials. My old crown from another dentist fell out, and the new one from here is rock solid.', stars: 5 },
    { name: 'Rahul Rathod', date: 'Nov 2023', initials: 'RR', text: 'Great experience overall. The clinic is spotless and follows strict sterilization protocols.', stars: 5 },
    { name: 'Meera Soni', date: 'Oct 2023', initials: 'MS', text: 'Dr. Bhayani is very knowledgeable. He explained the pros and cons of different implant brands very clearly.', stars: 5 },
    { name: 'Hitesh Mistry', date: 'Sep 2023', initials: 'HM', text: 'Got teeth whitening done before my wedding. The results were immediate and lasted a long time.', stars: 5 },
    { name: 'Aarti Patel', date: 'Aug 2023', initials: 'AP', text: 'Seamless experience from booking to treatment. The front desk staff is very cooperative and efficient.', stars: 5 },
    { name: 'Jayesh Shah', date: 'Jul 2023', initials: 'JS', text: 'I travel from out of town just to visit this clinic for my yearly checkups. Highly trustworthy.', stars: 5 },
    { name: 'Bhavika Desai', date: 'Jun 2023', initials: 'BD', text: 'Pain-free root canal in a single sitting! I was amazed at how quick and comfortable it was.', stars: 5 },
    { name: 'Chirag Mehta', date: 'May 2023', initials: 'CM', text: 'They have an in-house X-ray facility which saves so much time. Very convenient for patients.', stars: 5 },
    { name: 'Riya Joshi', date: 'Apr 2023', initials: 'RJ', text: 'The aesthetic treatments are top quality. Replaced my old silver fillings with tooth-colored ones.', stars: 5 },
    { name: 'Kunal Trivedi', date: 'Mar 2023', initials: 'KT', text: 'Honest doctors. If a treatment isn’t necessary, they will explicitly tell you to wait. Very rare nowadays.', stars: 5 },
    { name: 'Shruti Bhatt', date: 'Feb 2023', initials: 'SB', text: 'Outstanding service and care! From the comfortable waiting room to the gentle treatment, everything is 5 stars.', stars: 5 }
];

const MARQUEE_REVIEWS = [...REVIEWS, ...REVIEWS, ...REVIEWS];

export default function Testimonials() {
    return (
        <section id="testimonials" aria-label="Patient Testimonials">
            <div className="section-inner" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                <div className="testimonials-header">
                    <p className="hero-eyebrow" style={{ justifyContent: 'center', marginBottom: 12 }}>
                        <span style={{ width: 40, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
                        Real People. Real Results.
                        <span style={{ width: 40, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
                    </p>
                    <h2 className="headline-lg">What Our Patients Say</h2>

                    <div className="rating-display" aria-label="5 star rated with 913 reviews">
                        <div className="stars" aria-hidden="true">
                            <span style={{ color: 'var(--gold)' }}>★</span>
                            <span style={{ color: 'var(--gold)' }}>★</span>
                            <span style={{ color: 'var(--gold)' }}>★</span>
                            <span style={{ color: 'var(--gold)' }}>★</span>
                            <span style={{ color: 'var(--gold)' }}>★</span>
                        </div>
                        <div className="rating-score">5.0</div>
                        <div className="rating-count">913+ Verified Google Reviews</div>
                    </div>
                </div>
            </div>

            <div className="marquee-wrapper">
                <div className="marquee-track">
                    {MARQUEE_REVIEWS.map((r, i) => (
                        <article className="review-m-card" key={`row1-${i}`} role="listitem">
                            <div className="review-quote-icon">“</div>
                            <div className="review-stars">
                                {Array(r.stars).fill('★').map((star, idx) => (
                                    <span key={idx} style={{ color: 'var(--gold)', fontSize: '1.2rem' }}>{star}</span>
                                ))}
                            </div>
                            <blockquote className="review-text">"{r.text}"</blockquote>
                            <div className="review-author">
                                <div className="review-avatar">{r.initials}</div>
                                <div>
                                    <div className="review-name">{r.name}</div>
                                    <div className="review-date">{r.date} · Google Review</div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <div className="marquee-wrapper marquee-secondary" style={{ marginTop: '24px', paddingBottom: '40px' }}>
                <div className="marquee-track reverse">
                    {MARQUEE_REVIEWS.slice().reverse().map((r, i) => (
                        <article className="review-m-card" key={`row2-${i}`} role="listitem">
                            <div className="review-quote-icon">“</div>
                            <div className="review-stars">
                                {Array(r.stars).fill('★').map((star, idx) => (
                                    <span key={idx} style={{ color: 'var(--gold)', fontSize: '1.2rem' }}>{star}</span>
                                ))}
                            </div>
                            <blockquote className="review-text">"{r.text}"</blockquote>
                            <div className="review-author">
                                <div className="review-avatar">{r.initials}</div>
                                <div>
                                    <div className="review-name">{r.name}</div>
                                    <div className="review-date">{r.date} · Google Review</div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
