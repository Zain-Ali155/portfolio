import "../styles/contact.css";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact py-5">
      <div className="container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Contact <span className="text-primary">Me</span>
        </motion.h2>

        <div className="row justify-content-center">

          <div className="col-lg-8">

            <div className="contact-card">

              <div className="contact-item">
                <FaEnvelope className="contact-icon"/>
                <div>
                  <h5>Email</h5>
                  <p>zainraheel155@gmail.com</p>
                </div>
              </div>

              <div className="contact-item">
                <FaPhoneAlt className="contact-icon"/>
                <div>
                  <h5>Phone</h5>
                  <p>+92 3212982705</p>
                </div>
              </div>

              <div className="contact-item">
                <FaLinkedin className="contact-icon"/>
                <div>
                  <h5>LinkedIn</h5>
                  <p>https://www.linkedin.com/in/zain-ali-a96971389/</p>
                </div>
              </div>

              <div className="contact-item">
                <FaGithub className="contact-icon"/>
                <div>
                  <h5>GitHub</h5>
                  <p><a href="https://github.com/Zain-Ali155" target="_blank" rel="noreferrer">github.com/Zain-Ali155</a></p>
                </div>
              </div>

              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon"/>
                <div>
                  <h5>Location</h5>
                  <p>Karachi, Sindh, Pakistan</p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
