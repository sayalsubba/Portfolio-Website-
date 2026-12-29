import { useState } from "react";
import { motion } from "framer-motion";
import Css from "./Contact.module.css";

const contactEmail = "work.sayalsubba@gmail.com";
const contactPhone = "9828469175";

export default function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${String(formData.get("message"))}`,
    );

    setStatus(
      "Your email app should open with a draft ready to send. If it doesn't, email me directly at work.sayalsubba@gmail.com.",
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <motion.section
      className={Css.section}
      id="contact-us"
      aria-labelledby="contact-title"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.header
        className={Css.header}
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
        }}
      >
        <p className={Css.eyebrow}>GET IN TOUCH</p>
        <h2 id="contact-title">Let&apos;s start a conversation.</h2>
        <p className={Css.intro}>
          Have a project in mind or just want to say hello? I&apos;d love to hear
          from you.
        </p>
      </motion.header>

      <motion.div
        className={Css.contactGrid}
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, delay: 0.1 },
          },
        }}
      >
        <aside className={Css.details}>
          <p className={Css.detailsEyebrow}>SAY HELLO</p>
          <h3>Good things start with a message.</h3>
          <p className={Css.detailsCopy}>
            Reach out directly or leave a note using the form. I&apos;ll be glad
            to connect.
          </p>
          <div className={Css.contactLinks}>
            <a href={`mailto:${contactEmail}`}>
              <span>Email</span>
              {contactEmail}
            </a>
            <a href={`tel:${contactPhone}`}>
              <span>Phone</span>
              {contactPhone}
            </a>
          </div>
        </aside>

        <form className={Css.form} onSubmit={handleSubmit}>
          <div className={Css.field}>
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Smith"
              required
            />
          </div>
          <div className={Css.field}>
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              required
            />
          </div>
          <div className={Css.field}>
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me a little about what you have in mind..."
              rows="5"
              required
            />
          </div>
          <button className={Css.submit} type="submit">
            Send a message <span aria-hidden="true">&rarr;</span>
          </button>
          <p className={Css.formNote} role="status" aria-live="polite">
            {status ||
              "This form opens your email app with a ready-to-send draft."}
          </p>
        </form>
      </motion.div>
    </motion.section>
  );
}
