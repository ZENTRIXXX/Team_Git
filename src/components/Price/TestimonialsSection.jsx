import React, { useState } from 'react';
import styles from './TestimonialsSection.module.css';

const testimonialsData = [
    [
        {
            id: 1,
            name: 'Siti Aisyah',
            location: 'Jakarta, Indonesia',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
            quote:
                '"This dental clinic is truly amazing! I came here with a bit of apprehension, but the friendly staff and highly experienced dentist patiently explained every step of the treatment to me. They pay attention to details and create a comfortable environment. As a result, my smile is now healthier and more confident. Thank you, this clinic, for making a visit to the dentist such a pleasant experience."',
        },
        {
            id: 2,
            name: 'Aiman',
            location: 'Medan, Indonesia',
            image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
            quote:
                '"I am very pleased with the service at this dental clinic. They are highly professional and attentive to patient needs. I recently underwent complex restorative treatment here, and the dentist and their team are experts in performing the procedures. They always answered my questions clearly and provided treatment that is not only effective but also comfortable. Now, I feel more confident with my new smile. Thank you, dental clinic, for providing the best service."',
        },
    ],
    [
        {
            id: 3,
            name: 'Nadia Putri',
            location: 'Bandung, Indonesia',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
            quote:
                '"The best dental care experience I have ever had. Everything was spotless, modern, and well-organized. The doctor took time to explain all my options clearly without any pressure. My teeth cleaning and whitening session was completely painless!"',
        },
        {
            id: 4,
            name: 'Rizky Pratama',
            location: 'Surabaya, Indonesia',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
            quote:
                '"Highly recommended for anyone who feels nervous about visiting the dentist. From the front desk to the treatment room, everyone made me feel welcome and relaxed. Great pricing and truly top-notch service."',
        },
    ],
    [
        {
            id: 5,
            name: 'Ayu Lestari',
            location: 'Bali, Indonesia',
            image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
            quote:
                '"Wonderful clinic with very caring professionals. They helped me restore my smile comfortably and within my budget. I always look forward to my routine check-ups here now."',
        },
        {
            id: 6,
            name: 'Dimas Saputra',
            location: 'Yogyakarta, Indonesia',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
            quote:
                '"Transparent pricing, zero hidden fees, and extraordinary care. The dentist explained every detail clearly and made sure I was comfortable throughout the entire procedure."',
        },
    ],
];

export default function TestimonialsSection() {
    const [activeSlide, setActiveSlide] = useState(0);

    return (
        <section className={styles.testimonialsSection}>
            <div className={styles.container}>
                <div className={styles.sectionHeader}>
                    <span className={styles.subtitle}>TESTIMONIALS</span>
                    <h2 className={styles.title}>
                        "Patient Satisfaction: Their Smiles are the Proof of Our
                        <br />
                        Success."
                    </h2>
                    <p className={styles.description}>
                        "We are committed to providing satisfactory dental services and prioritizing patient satisfaction. With the
                        support of an experienced team and genuine care, we aim to create happy and healthy smiles for each of our
                        patients."
                    </p>
                </div>

                <div className={styles.testimonialsGrid}>
                    {testimonialsData[activeSlide].map((item) => (
                        <div key={item.id} className={styles.testimonialCard}>
                            <div className={styles.clientPhoto}>
                                <img src={item.image} alt={item.name} />
                            </div>
                            <div className={styles.clientContent}>
                                <p className={styles.quote}>{item.quote}</p>
                                <div className={styles.clientInfo}>
                                    <h4>{item.name}</h4>
                                    <span>{item.location}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.paginationDots}>
                    {testimonialsData.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            aria-label={`Slide ${index + 1}`}
                            onClick={() => setActiveSlide(index)}
                            className={`${styles.dot} ${activeSlide === index ? styles.activeDot : ''}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}