import "../styles/skills.css";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaReact,
  FaCode,
  FaNodeJs,
  FaDatabase,
  FaServer,
  FaRobot,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa";

const skills = [
  { icon: <FaHtml5 />, title: "HTML5" },
  { icon: <FaCss3Alt />, title: "CSS3" },
  { icon: <FaJs />, title: "JavaScript" },
  { icon: <FaBootstrap />, title: "Bootstrap" },
  { icon: <FaReact />, title: "React.js" },
  { icon: <FaCode />, title: "Next.js & TypeScript" },
  { icon: <FaNodeJs />, title: "Node.js" },
  { icon: <FaServer />, title: "Express.js & REST APIs" },
  { icon: <FaDatabase />, title: "MongoDB & Mongoose" },
  { icon: <FaDatabase />, title: "Supabase Storage" },
  { icon: <FaRobot />, title: "Agentic AI" },
  { icon: <FaGitAlt />, title: "Git" },
  { icon: <FaGithub />, title: "GitHub" },
  { icon: <FaFigma />, title: "Figma" },
];

function Skills() {
  return (
    <section id="skills" className="skills py-5">
      <div className="container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My <span className="text-primary">Skills</span>
        </motion.h2>

        <div className="row g-4">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="col-md-4 col-lg-3"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="skill-card">
                <div className="skill-icon">
                  {skill.icon}
                </div>

                <h5>{skill.title}</h5>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
