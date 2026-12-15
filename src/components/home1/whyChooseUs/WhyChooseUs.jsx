import React from 'react';
import styles from './WhyChooseUs.module.css';
import mainImg from '../../../assets/img/img.png';
import subImg from '../../../assets/img/img2.png';

const WhyChooseUs = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.box1}>
          <div className={styles.mainImgBox}>
            <img
              src={mainImg}
              alt="Dentist examining patient"
              className={styles.mainImg}
            />
          </div>
          <div className={styles.subImgBox}>
            <img
              src={subImg}
              alt="Dental care procedure"
              className={styles.subImg}
            />
          </div>
        </div>

        <div className={styles.box2}>
          <span className={styles.label}>WHY CHOOSE WE</span>
          <h2 className={styles.title}>
            Choose us for expert, personalized dental care in a comfortable environment.
          </h2>
          <p className={styles.desc}>
            We are the perfect choice for your dental care because we combine
            extensive experience with a deep commitment to dental health and
            patient satisfaction. Our team of skilled and knowledgeable dentists
            is ready to provide high-quality care that you can trust.
          </p>
          <button className={styles.btn}>Read More</button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;