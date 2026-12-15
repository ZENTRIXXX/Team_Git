
import React from "react";
import "./BTestimonials.css";

import patient1 from "../../../assets/Abdulloh/img4.png";
import patient2 from "../../../assets/Abdulloh/img5.png";

const BTestimonials = () => {
  return (
    <section className="testimonials">
      <span className="testimonialsSubtitle">TESTIMONIALS</span>

      <h2>
        "Patient Satisfaction: Their Smiles are the Proof of Our
        <br />
        Success."
      </h2>

      <p className="testimonialsDescription">
        "We are committed to providing satisfactory dental services and prioritizing patient satisfaction. With the
        <br />
        support of an experienced team and genuine care, we aim to create happy and healthy smiles for each of our
        <br />
        patients."
      </p>

      <div className="testimonialCards">
        <div className="testimonialCard">
          <div className="testimonialImage">
            <img src={patient1} alt="Patient" />
          </div>

          <div className="testimonialContent">
            <p>
              This dental clinic is truly amazing! I came here with a bit of apprehension, but the friendly staff and highly experienced dentist patiently explained every step of the treatment to me. They pay attention to details and create a comfortable environment. As a result, my smile is now healthier and more confident. Thank you, this clinic, for making a visit to the dentist such a pleasant experience.
            </p>

            <div className="testimonialInfo">
              <h3>Siti Aisyah</h3>
              <span>Jakarta, Indonesia</span>
            </div>
          </div>
        </div>

        <div className="testimonialCard">
          <div className="testimonialImage">
            <img src={patient2} alt="Patient" />
          </div>

          <div className="testimonialContent">
            <p>
              I am very pleased with the service at this dental clinic. They are highly professional and attentive to patient needs. I recently underwent complex restorative treatment here, and the dentist and their team are experts in performing the procedures. They always answered my questions clearly and provided treatment that is not only effective but also comfortable. Now, I feel more confident with my new smile. Thank you, dental clinic, for providing the best service.
            </p>

            <div className="testimonialInfo">
              <h3>Aiman</h3>
              <span>Medan, Indonesia</span>
            </div>
          </div>
        </div>
      </div>

      <div className="testimonialDots">
        <span className="active"></span>
        <span></span>
        <span></span>
      </div>
    </section>
  );
};

export default BTestimonials;
