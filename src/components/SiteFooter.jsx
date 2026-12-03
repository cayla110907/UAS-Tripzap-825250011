import { Link, useLocation } from "react-router-dom";
import Brand from "./Brand.jsx";
import Photo from "./Photo.jsx";
import Appear from "./Appear.jsx";
import { bottomLinks, photoStrip } from "../content/siteData.js";
import { isLinkActive } from "../utils/navigation.js";

const socials = ["fa-facebook-f", "fa-pinterest-p", "fa-instagram", "fa-linkedin-in"];

export default function SiteFooter() {
  const { pathname } = useLocation();

  return (
    <footer className="footer">
      <div className="container">
        <div className="row gy-4 footer-top">
          <Appear className="col-lg-3 col-md-6">
            <Brand light />
            <p className="foot-blurb">
              Lorem ipsum dolor sit amet, consec tetur elit eiusmod tempor incididunt labore dolore magna aliqua consec
              tetur adipis cing elite
            </p>
            <div className="social-row">
              {socials.map((s) => (
                <a key={s} href="#" onClick={(e) => e.preventDefault()}>
                  <i className={`fa-brands ${s}`} />
                </a>
              ))}
            </div>
          </Appear>

          <Appear className="col-lg-3 col-md-6" delay={100}>
            <h4>Quicklinks</h4>
            <ul className="foot-links">
              {bottomLinks.map((footerLink) => (
                <li key={footerLink.label}>
                  <Link to={footerLink.to} className={isLinkActive(footerLink, pathname) ? "active" : ""}>
                    {footerLink.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Appear>

          <Appear className="col-lg-3 col-md-6" delay={200}>
            <h4>Get In Touch</h4>
            <ul className="contact-items">
              <li>
                <i className="fa-solid fa-location-dot" />
                <div>
                  <strong>Location:</strong>
                  <span>2976 Sunrise Avenue, Las Vegas</span>
                </div>
              </li>
              <li>
                <i className="fa-regular fa-envelope" />
                <div>
                  <strong>Email:</strong>
                  <span>example@mail.com</span>
                </div>
              </li>
              <li>
                <i className="fa-solid fa-phone" />
                <div>
                  <strong>Phone:</strong>
                  <span>+8 91230 456 789</span>
                </div>
              </li>
            </ul>
          </Appear>

          <Appear className="col-lg-3 col-md-6" delay={300}>
            <h4>Gallery</h4>
            <div className="foot-photos">
              {photoStrip.map((g) => (
                <Link key={g} to="/gallery" aria-label="Open gallery">
                  <Photo name={g} />
                </Link>
              ))}
            </div>
          </Appear>
        </div>

        <div className="foot-base">
          Boat Trip @2025. Boat All Rights Reserved By <a href="#" onClick={(e) => e.preventDefault()}>Dream IT</a>
        </div>
      </div>
    </footer>
  );
}
