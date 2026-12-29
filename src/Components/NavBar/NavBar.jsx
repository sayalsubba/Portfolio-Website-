import React from 'react'
import Css from "./NavBar.module.css"
import { Route, Routes } from 'react-router-dom';
import { faFacebook, faInstagram, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function NavBar() {


  return (
    <>
      <div className={Css["allMain"]}>

        <div className={Css["main"]}>
          <div className={Css["mainNav"]}>
            <a target='blank' href="https://www.facebook.com/sayal24"><FontAwesomeIcon icon={faFacebook} /></a>
            <a target='blank' href="https://www.instagram.com/dayswithsayal/"><FontAwesomeIcon icon={faInstagram} /></a>
            <a target='blank' href="https://www.linkedin.com/in/sayal-subba-3766a2342/"><FontAwesomeIcon icon={faLinkedin} /></a>
          </div>
          <div className={Css["right"]}>
            <p>9828469175</p>
            <span> | </span>
            <p>work.sayalsubba@gmail.com</p>
          </div>
        </div>
      </div>
    </>
  )
}

export { NavBar };
