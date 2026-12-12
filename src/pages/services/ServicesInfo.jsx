import styles from "./ServicesInfo.module.css";

const ServicesInfo = () => {
  return (
    <section className={styles.info}>
      <h2>Prevention and Dental Maintenance</h2>
      <p>
        Preventive and Dental Maintenance Services at a dental clinic are
        crucial components in maintaining the oral health of patients. Below
        is a more detailed explanation of the key aspects of these services:
      </p>

      <div className={styles.block}>
        <h3>Routine Examinations (Check-Up):</h3>
        <ul>
          <li>Dentists conduct routine examinations to assess the dental and oral health of patients.</li>
          <li>This involves visual examination, dental probing using specialized instruments, and X-ray examinations when necessary.</li>
          <li>The primary objective is to detect dental health issues early before they develop into more serious problems.</li>
        </ul>
      </div>

      <div className={styles.block}>
        <h3>Professional Teeth Cleaning (Scaling and Cleaning):</h3>
        <ul>
          <li>Professional teeth cleaning is a procedure designed to remove plaque and tartar that cannot be addressed by regular toothbrushing.</li>
          <li>It helps prevent gum disease and dental damage.</li>
          <li>Typically performed by a dental hygienist or dental assistant.</li>
        </ul>
      </div>

      <div className={styles.block}>
        <h3>Nutritional Counseling and Dental Care:</h3>
        <ul>
          <li>Dentists can provide advice on dietary patterns and habits that can impact dental health.</li>
          <li>This includes education on foods and beverages to avoid or consume in moderation to prevent dental damage.</li>
        </ul>
      </div>

      <div className={styles.block}>
        <h3>Fluoride Application:</h3>
        <ul>
          <li>Fluoride is a mineral that helps prevent dental decay by strengthening tooth enamel.</li>
          <li>Dentists can apply topical fluoride to a patient's teeth to enhance their strength and resistance to decay.</li>
        </ul>
      </div>

      <div className={styles.block}>
        <h3>Caries Prevention:</h3>
        <ul>
          <li>Dentists can offer guidance on maintaining daily dental hygiene, including proper toothbrushing techniques and the use of dental floss.</li>
          <li>They can also advise on selecting appropriate toothpaste.</li>
        </ul>
      </div>

      <div className={styles.block}>
        <h3>Early Detection of Dental and Oral Problems:</h3>
        <ul>
          <li>Dentists search for signs of dental and oral issues, such as cavities, gum diseases, or other problems.</li>
          <li>Early detection allows for simpler and more effective treatment options.</li>
        </ul>
      </div>

      <div className={styles.block}>
        <h3>Planning for Advanced Treatment:</h3>
        <ul>
          <li>If more significant dental issues requiring further treatment are identified, dentists will plan appropriate care and discuss treatment options with patients.</li>
        </ul>
      </div>

      <div className={styles.block}>
        <h3>Patient Education:</h3>
        <ul>
          <li>Preventive and Dental Maintenance Services also include educating patients about the importance of dental care and practices they can follow at home.</li>
        </ul>
      </div>

      <p>
        These services aim to preserve patients' dental and oral health,
        prevent the progression of dental diseases, and promote good dental
        care practices. Prevention is the key to maintaining a healthy smile
        and preventing serious dental problems in the future.
      </p>
    </section>
  );
};

export default ServicesInfo;