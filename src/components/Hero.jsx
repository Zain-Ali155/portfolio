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
            Frontend Developer
          </h3>

          <p className="text-light">
            Passionate Frontend Developer with knowledge of HTML, CSS,
            JavaScript, Bootstrap, React.js, WordPress and Figma.
            I enjoy building responsive and user-friendly websites.
          </p>

          <div className="mt-4">

            <a
              href="/cv.pdf"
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