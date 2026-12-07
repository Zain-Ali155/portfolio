import "../styles/projects.css";
import projects from "../data/projects";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  return (
    <section id="projects" className="projects py-5">
      <div className="container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="text-primary">Projects</span>
        </motion.h2>

        <div className="row g-4">

          {projects.map((project, index) => (

            <motion.div
              key={project.id}
              className="col-lg-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >

              <div className="project-card">

                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                />

                <div className="project-content">

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="tech-stack">

                    {project.technologies.map((tech, i) => (
                      <span key={i}>{tech}</span>
                    ))}

                  </div>

                  <div className="project-buttons">

                    <a
                      href={project.live}
                      className="btn btn-primary"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>

                    {project.github && <a
                      href={project.github}
                      className="btn btn-outline-light"
                    >
                      <FaGithub />
                      GitHub
                    </a>}

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;