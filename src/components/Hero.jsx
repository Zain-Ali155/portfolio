import { FaDownload, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";
import "../styles/hero.css";

function Hero() {
  return (
    <section id="home" className="container py-5">
      <div className="row align-items-center min-vh-95">

        <motion.div
          className="col-lg-8"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary fw-bold">HELLO, I'M</p>

          <h1 className="display-3 fw-bold">
            Zain Ali
          </h1>

          <h3 className="text-secondary mb-3">
            MERN Stack &amp; Agentic AI Developer
          </h3>

          <p className="text-light">
            Full-stack developer with hands-on industry experience building web
            applications with the MERN stack, Next.js and TypeScript. I build REST
            APIs, cloud storage features and responsive user interfaces, and have
            contributed to Agentic AI workflows.
          </p>

          <div className="mt-4">

            <a
              href="/cv.pdf"
              download="Zain_Ali_CV.pdf"
              className="btn btn-primary me-3 px-4 py-2"
            >
              <FaDownload className="me-2" />
              Download CV
            </a>

            <a
              href="#contact"
              className="btn btn-outline-light px-4 py-2"
            >
              <FaEnvelope className="me-2" />
              Contact Me
            </a>

          </div>

        </motion.div>

        <motion.div
          className="col-lg-4 text-center mt-5 mt-lg-0"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/images/profile.jpg"
            className="img-fluid rounded-circle shadow"
            style={{
              width: "350px",
              height: "350px",
              objectFit: "cover",
              border: "5px solid #3B82F6"
            }}
            alt="Profile"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
