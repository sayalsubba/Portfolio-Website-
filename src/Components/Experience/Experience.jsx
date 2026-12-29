import { motion } from "framer-motion";
import Css from "./Experience.module.css";
import htmlLogo from "../../Assets/image.webp";

const highlights = [
  {
    number: "01",
    title: "Web foundations",
    description:
      "Building clean, responsive pages with the core technologies of the web.",
    skills: ["HTML5", "CSS3", "JavaScript"],
    featured: true,
  },
  {
    number: "02",
    title: "Modern interfaces",
    description:
      "Creating reusable UI with React and adding considered motion to the details.",
    skills: ["React", "Component-based UI", "Framer Motion"],
  },
  {
    number: "03",
    title: "Backend development",
    description:
      "Building server-side skills with Java and Spring Boot.",
    skills: ["Java", "Spring Boot"],
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Experience() {
  return (
    <section className={Css.section} id="experience" aria-labelledby="experience-title">
      <div className={Css.content}>
        <motion.header
          className={Css.header}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p className={Css.eyebrow} variants={item}>
            MY EXPERIENCE
          </motion.p>
          <motion.h2 id="experience-title" variants={item}>
            Growing one project at a time.
          </motion.h2>
          <motion.p className={Css.intro} variants={item}>
            A snapshot of the skills and ideas I bring to building for the web.
          </motion.p>
        </motion.header>

        <motion.div
          className={Css.cards}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {highlights.map(({ number, title, description, skills, featured }) => (
            <motion.article
              className={`${Css.card} ${featured ? Css.featured : ""}`}
              key={number}
              variants={item}
            >
              <div className={Css.cardTop}>
                <span className={Css.number}>{number}</span>
                {featured && (
                  <img className={Css.logo} src={htmlLogo} alt="HTML5" />
                )}
              </div>
              <h3>{title}</h3>
              <p className={Css.description}>{description}</p>
              <ul className={Css.skills} aria-label={`${title} skills`}>
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
