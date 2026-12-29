import Css from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={Css.main}>
      <p>{currentYear} © Sayal — All Rights Reserved</p>
    </footer>
  );
}

