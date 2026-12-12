import styles from "./ServicesTop.module.css";
import doctor from "../../assets/doctor.png";


const ServicesTop = () => {
  return (
    <section className={styles.top}>
      <p className={styles.label}>OUR SERVICES</p>
      <h1>We provide high-quality dental services</h1>
      <p className={styles.text}>
        We prioritize quality in every aspect of dental care and always strive
        to provide the best service to each patient. With an experienced team
        of dentists, advanced technology, and attention to detail, we ensure
        that every patient receives the high-quality care they deserve
      </p>
      <img src={doctor} alt="Tish shifokorlari" />
    </section>
  );
};

export default ServicesTop;