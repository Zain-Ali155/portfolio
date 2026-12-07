import { motion } from "framer-motion";
import { FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/experience.css";

function Experience() {
  return (
    <section id="experience" className="experience py-5">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Work <span className="text-primary">Experience</span>
        </motion.h2>

        <motion.article
          className="experience-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="experience-card-top">
            <div className="experience-icon"><FaBriefcase /></div>
            <div>
              <p className="experience-period">August 2026 – November 2026</p>
              <h3>MERN Stack &amp; Agentic AI Intern</h3>
              <p className="experience-company">Coderatory <span><FaMapMarkerAlt /> Karachi, Pakistan</span></p>
            </div>
          </div>
          <ul className="experience-highlights">
            <li>Developed and maintained full-stack web modules using MongoDB, Express.js, React.js, and Node.js.</li>
            <li>Contributed to Agentic AI projects, helping build automated workflows and AI integrations under technical mentorship.</li>
            <li>Tested REST APIs, debugged issues, and worked with the technical team to deliver reliable production features.</li>
          </ul>
        </motion.article>
      </div>
    </section>
  );
}

export default Experience;
