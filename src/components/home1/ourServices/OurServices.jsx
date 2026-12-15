import React from 'react';
import styles from './OurServices.module.css';
import servicesBanner from '../../../assets/img/img3.png';

const servicesData = [
  {
    id: 1,
    title: 'Prevention and Dental Maintenance',
    desc: 'which includes regular teeth cleaning, routine check-ups, as well as risk assessment and preventive care planning such as dental sealants and fluoride application to maintain dental health.',
  },
  {
    id: 2,
    title: 'Restorative Care',
    desc: 'which involves treating damaged teeth, such as filling cavities, root canal treatment, tooth extraction, and the placement of dental crowns or bridges to restore the function and aesthetics of damaged teeth.',
  },
  {
    id: 3,
    title: 'Cosmetic Dental Care',
    desc: 'which includes procedures aimed at enhancing the appearance of teeth, such as teeth whitening, veneer placement, correction of dental imperfections, and orthodontic treatments such as braces or clear aligners to improve the alignment of teeth.',
  },
];

const ToothIcon = () => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
    <path
      d="M11.5 5C7.8 5 5 7.9 5 11.7C5 15.1 6.7 17.5 7.8 21.2C8.8 24.5 9.6 31 12.6 31C14.8 31 15.3 25.5 18 25.5C20.7 25.5 21.2 31 23.4 31C26.4 31 27.2 24.5 28.2 21.2C29.3 17.5 31 15.1 31 11.7C31 7.9 28.2 5 24.5 5C21.8 5 19.8 6.4 18 6.4C16.2 6.4 14.2 5 11.5 5Z"
      fill="#F5F9FA"
    />
    <path
      d="M7.6 20.5C7.7 20.7 7.7 21 7.8 21.2C8.8 24.5 9.6 31 12.6 31C14.8 31 15.3 25.5 18 25.5C20.7 25.5 21.2 31 23.4 31C26.4 31 27.2 24.5 28.2 21.2C28.3 21 28.3 20.7 28.4 20.5H7.6Z"
      fill="#FF9B8A"
    />
  </svg>
);

const OurServices = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>OUR SERVICES</span>
          <h2 className={styles.title}>
            We provide high-quality dental services
          </h2>
          <p className={styles.subtitle}>
            We prioritize quality in every aspect of dental care and always strive to provide the best service to each patient. With an experienced team of dentists, advanced technology, and attention to detail, we ensure that every patient receives the high-quality care they deserve
          </p>
        </div>

        <div className={styles.box1}>
          <img
            src={servicesBanner}
            alt="Dental clinic services"
            className={styles.bannerImg}
          />
        </div>

        <div className={styles.box2}>
          {servicesData.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.iconBox}>
                <ToothIcon />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
              <a href="#service" className={styles.readMore}>
                Read more <span className={styles.arrow}>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;