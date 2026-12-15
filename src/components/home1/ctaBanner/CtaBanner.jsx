import React from 'react';
import styles from './CtaBanner.module.css';
import doctorImg from '../../../assets/img/doctor.png';

const CtaBanner = () => {
    return (
        <section className={styles.wrapper}>
            <div className={styles.banner}>
                <div className={styles.box1}>
                    <h2 className={styles.title}>
                        Enhance Your Quality of Life Through a Healthy Smile With Us.
                    </h2>
                    <p className={styles.desc}>
                        We are committed to providing the best dental care that prioritizes your oral
                        health. With our experience and dedication, we are always ready to assist you in
                        achieving a healthy smile and improving your quality of life.
                    </p>
                    <div className={styles.actions}>
                        <button className={styles.btn}>Book an appointment now</button>
                        <span className={styles.phone}>
                            or &nbsp; Call <a href="tel:+6289432929555">+62 894 3292 9555</a>
                        </span>
                    </div>
                </div>

                <div className={styles.box2}>
                    <div className={styles.circle1}></div>
                    <div className={styles.circle2}></div>
                    <img src={doctorImg} alt="Doctor" className={styles.doctorImg} />
                </div>
            </div>
        </section>
    );
};

export default CtaBanner;