import styles from './Footer.module.css';
import { RiInstagramFill, RiFacebookCircleFill } from 'react-icons/ri';
import { FaYoutube } from 'react-icons/fa';
import { BsFillTelephoneFill } from 'react-icons/bs';

const workingHours = [
    { day: 'Monday - Friday', time: '09:00 - 18:00' },
    { day: 'Saturday', time: '09:00 - 12:00' },
    { day: 'Sunday', time: 'Close' },
];

const Footer = () => {
    return (
        <div className={styles.container}>
            <footer className={styles.footer}>
                <div className={styles.society}>
                    <a href="#" className={styles.logo}>
                        <img src="./icons/logo.svg" alt="dentist img" className={styles.logo_photo} />
                        <span className={styles.name}>Dentish</span>
                    </a>
                    <p className={styles.soP}>
                        Enhance Your Quality of Life Through a <br />
                        Healthy Smile With Us.
                    </p>
                    <div className={styles.medias}>
                        <a href="#" aria-label="Facebook" className={styles.media_link}>
                            <RiFacebookCircleFill />
                        </a>
                        <a href="#" aria-label="Instagram" className={styles.media_link}>
                            <RiInstagramFill />
                        </a>
                        <a href="#" aria-label="YouTube" className={styles.media_link}>
                            <FaYoutube />
                        </a>
                    </div>
                </div>

                <div className={styles.menu}>
                    <h2 className={styles.menus}>Menus</h2>
                    <ul className={styles.ul}>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#service">Services</a></li>
                        <li><a href="#blogs">Blogs</a></li>
                        <li><a href="#price">Price</a></li>
                    </ul>
                </div>

                <div className={styles.hours}>
                    <h2 className={styles.hour}>Working hours</h2>
                    <div className={styles.hours_list}>
                        {workingHours.map((item) => (
                            <div key={item.day} className={styles.hours_row}>
                                <p>{item.day}</p>
                                <span>{item.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.contact}>
                    <h2 className={styles.contact_title}>Contact</h2>
                    <div className={styles.box}>
                        <BsFillTelephoneFill className={styles.tel} />
                        <a href="tel:+6289432929555" className={styles.phone}>
                            +62 894 3292 9555
                        </a>
                    </div>

                    <button type="button" className={styles.button}>
                        Book an appointment now
                    </button>
                </div>
            </footer>

            <hr className={styles.divider} />
            <p className={styles.rights}>All Rights Reserved Dentish 2023</p>
        </div>
    );
};

export default Footer;