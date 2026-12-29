import Css from "./NavBar.module.css"
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function NavBar() {
  return (
    <div className={Css["allMain"]}>
      <div className={Css["main"]}>
        <div className={Css["mainNav"]} aria-label="Social profiles">
          <a aria-label="Facebook" target="_blank" rel="noreferrer" href="https://www.facebook.com/sayal24"><FontAwesomeIcon icon={faFacebook} /></a>
          <a aria-label="Instagram" target="_blank" rel="noreferrer" href="https://www.instagram.com/dayswithsayal/"><FontAwesomeIcon icon={faInstagram} /></a>
          <a aria-label="LinkedIn" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/sayal-subba-3766a2342/"><FontAwesomeIcon icon={faLinkedin} /></a>
        </div>
        <div className={Css["right"]}>
          <a className={Css.phone} href="tel:9828469175">9828469175</a>
          <span aria-hidden="true">|</span>
          <a href="mailto:work.sayalsubba@gmail.com">work.sayalsubba@gmail.com</a>
        </div>
      </div>
    </div>
  );
}
