import styles from "./Services.module.css";

// componentlar
import ServicesTop from "./ServicesTop";
import ServicesInfo from "./ServicesInfo";
import Reviews from "./Reviews";

const Services = () => {
  return (
    <div className={styles.services}>
      <ServicesTop />
      <ServicesInfo />
      <Reviews />
    </div>
  );
};

export default Services;