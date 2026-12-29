import Css from "./Home.module.css";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import profile from "../../Assets/Sayal.jpeg";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/sayal24",
    icon: faFacebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/dayswithsayal/",
    icon: faInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sayal-subba-3766a2342/",
    icon: faLinkedin,
  },
];

const content = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  return (
    <section className={Css.section} id="home" aria-labelledby="home-title">
      <div className={Css.content}>
        <motion.div
          className={Css.introduction}
          variants={content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p className={Css.eyebrow} variants={item}>
            <span aria-hidden="true" />
            Hello, I&apos;m Sayal
          </motion.p>
          <motion.h1 id="home-title" variants={item}>
            Curious by nature.
            <span>Building for the web.</span>
          </motion.h1>
          <motion.p className={Css.intro} variants={item}>
            I&apos;m learning by building, one project at a time. I enjoy turning
            new ideas into thoughtful web experiences and exploring what I can
            create next.
          </motion.p>
          <motion.div className={Css.actions} variants={item}>
            <motion.a
              className={Css.contactLink}
              href="#contact-us"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", damping: 15 }}
            >
              Let&apos;s talk <span aria-hidden="true">&rarr;</span>
            </motion.a>
            <a className={Css.skillsLink} href="#experience">
              Explore my skills <span aria-hidden="true">&darr;</span>
            </a>
          </motion.div>
          <motion.div
            className={Css.socials}
            variants={item}
            aria-label="Social profiles"
          >
            <span className={Css.socialLabel}>Find me on</span>
            {socialLinks.map(({ name, href, icon }) => (
              <a
                key={name}
                aria-label={name}
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={icon} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.figure
          className={Css.portrait}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className={Css.portraitGlow} aria-hidden="true" />
          <img src={profile} alt="Portrait of Sayal Subba" />
          <figcaption>
            <span aria-hidden="true" />
            A little more about me
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
