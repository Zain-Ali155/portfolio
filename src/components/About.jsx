import { FaGraduationCap, FaCode, FaLaptopCode, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import "../styles/about.css";

function About() {
  return (
    <section id="about" className="about py-5">

      <div className="container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
        >
          About <span className="text-primary">Me</span>
        </motion.h2>

        <div className="row align-items-center">

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            <h3 className="mb-3">
              MERN Stack &amp; Agentic AI Developer
            </h3>

            <p>
              I am a full-stack developer with hands-on industry experience
              building web applications with MongoDB, Express.js, React.js,
              Node.js, Next.js and TypeScript. I enjoy creating useful products,
              integrating REST APIs and cloud storage, and exploring Agentic AI.
            </p>

          </motion.div>

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

              <div className="about-card">
                  <FaGraduationCap className="about-icon"/>
                  <div>
                      <h5>Education</h5>
                      <p>Diploma in Software Engineering (ADSE), Aptech Learning</p>
                  </div>
              </div>

              <div className="about-card">
                  <FaLaptopCode className="about-icon"/>
                  <div>
                      <h5>Projects</h5>
                      <p>Full-stack and frontend applications</p>
                  </div>
              </div>

              <div className="about-card">
                  <FaCode className="about-icon"/>
                  <div>
                      <h5>Specialization</h5>
                      <p>MERN stack, Next.js &amp; Agentic AI</p>
                  </div>
              </div>

              <div className="about-card">
                  <FaMapMarkerAlt className="about-icon"/>
                  <div>
                      <h5>Location</h5>
                      <p>Pakistan</p>
                  </div>
              </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default About;
