import React from 'react';
import styles from './PriceSection.module.css';

const pricingPlans = [
    {
        id: 1,
        price: '$45,00',
        title: 'Preventive and Dental Maintenance Services',
        featured: false,
        features: [
            'Routine Examinations (Check-Up)',
            'Professional Teeth Cleaning (Scaling and Cleaning)',
            'Fluoride Application',
            'Nutritional Counseling and Dental Care',
            'Caries Prevention',
            'Early Detection of Dental and Oral Problems',
            'Planning for Advanced Treatment',
            'Patient Education',
        ],
    },
    {
        id: 2,
        price: '$45,00',
        title: 'Preventive and Dental Maintenance Services',
        featured: true,
        features: [
            'Routine Examinations (Check-Up)',
            'Professional Teeth Cleaning (Scaling and Cleaning)',
            'Fluoride Application',
            'Nutritional Counseling and Dental Care',
            'Caries Prevention',
            'Early Detection of Dental and Oral Problems',
            'Planning for Advanced Treatment',
            'Patient Education',
        ],
    },
    {
        id: 3,
        price: '$45,00',
        title: 'Preventive and Dental Maintenance Services',
        featured: false,
        features: [
            'Routine Examinations (Check-Up)',
            'Professional Teeth Cleaning (Scaling and Cleaning)',
            'Fluoride Application',
            'Nutritional Counseling and Dental Care',
            'Caries Prevention',
            'Early Detection of Dental and Oral Problems',
            'Planning for Advanced Treatment',
            'Patient Education',
        ],
    },
];

export default function PriceSection() {
    return (
        <section className={styles.priceSection}>
            <div className={styles.container}>
                <div className={styles.sectionHeader}>
                    <span className={styles.subtitle}>PRICE</span>
                    <h2 className={styles.title}>
                        Quality Service, Affordable Prices: Healthy
                        <br />
                        Smiles for Everyone.
                    </h2>
                    <p className={styles.description}>
                        We are committed to providing high-quality dental services at affordable prices, for healthy smiles for everyone. In our
                        clinic, excellence in care and affordability are our top priorities, allowing us to serve a diverse range of patients regardless
                        of their financial situation.
                    </p>
                </div>

                <div className={styles.pricingCards}>
                    {pricingPlans.map((plan) => (
                        <div
                            key={plan.id}
                            className={`${styles.priceCard} ${plan.featured ? styles.featured : ''}`}
                        >
                            <div className={styles.priceAmount}>{plan.price}</div>
                            <h3 className={styles.cardTitle}>
                                Preventive and Dental Maintenance
                                <br />
                                Services
                            </h3>
                            <ul className={styles.featuresList}>
                                {plan.features.map((feature, index) => (
                                    <li key={index} className={styles.featureItem}>
                                        <span className={styles.checkIcon}></span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}