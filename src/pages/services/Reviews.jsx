import styles from "./Reviews.module.css";
import siti from "../../assets/siti.png";
import aiman from "../../assets/aiman.png";

const Reviews = () => {
  return (
    <section className={styles.reviews}>
      <p className={styles.label}>TESTIMONIALS</p>
      <h2>"Patient Satisfaction: Their Smiles are the Proof of Our Success."</h2>
      <p className={styles.text}>
        "We are committed to providing satisfactory dental services and
        prioritizing patient satisfaction. With the support of an experienced
        team and genuine care, we aim to create happy and healthy smiles for
        each of our patients."
      </p>

      <div className={styles.cards}>
        <div className={styles.card}>
          <img src={siti} alt="Siti Aisyah" />
          <div className={styles.body}>
            <p>
              "This dental clinic is truly amazing! I came here with a bit of apprehension, but the friendly staff and highly experienced dentist patiently explained every step of the treatment to me. They pay attention to details and create a comfortable environment. As a result, my smile is now healthier and more confident. Thank you, this clinic, for making a visit to the dentist such a pleasant experience."
            </p>
            <h4>Siti Aisyah</h4>
            <span>Jakarta, Indonesia</span>
          </div>
        </div>

        <div className={styles.card}>
          <img src={aiman} alt="Aiman" />
          <div className={styles.body}>
            <p>
              "I am very pleased with the service at this dental clinic. They are highly professional and attentive to patient needs. I recently underwent complex restorative treatment here, and the dentist and their team are experts in performing the procedures. They always answered my questions clearly and provided treatment that is not only effective but also comfortable. Now, I feel more confident with my new smile. Thank you, dental clinic, for providing the best service."
            </p>
            <h4>Aiman</h4>
            <span>Medan, Indonesia</span>
          </div>
        </div>
      </div>

      <div className={styles.dots}>
        <span className={styles.active}></span>
        <span></span>
        <span></span>
      </div>
    </section>
  );
};

export default Reviews;