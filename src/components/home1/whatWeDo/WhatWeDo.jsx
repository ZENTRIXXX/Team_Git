import React from 'react';
import styles from './WhatWeDo.module.css';
import dentalCareImg from '../../../assets/img/dontal-care.png';

const WhatWeDo = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.box1}>
          <span className={styles.label}>WHAT WE DO</span>
          <h2 className={styles.title}>
            Quality Dental Health and a Holistic Approach
          </h2>
          <p className={styles.desc}>
            At our dental clinic, we are committed to providing comprehensive
            and high-quality dental and oral healthcare to every patient. Our
            team consists of experienced and trained dentists who are ready to
            address various dental and oral issues.
          </p>
          <button className={styles.btn}>Read More</button>
        </div>

        <div className={styles.box2}>
          <img
            src={dentalCareImg}
            alt="Quality Dental Health"
            className={styles.img}
          />
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;