import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Brand from "./Brand.jsx";
import { navLinks } from "../content/siteData.js";
import { isLinkActive, isGroupActive } from "../utils/navigation.js";

export default function MainNav() {
  const [scrolled, setScrolled] = useState(false); // navbar jadi sticky + bayangan saat scroll
  const [open, setOpen] = useState(false); // menu mobile (hamburger)
  const [openSub, setOpenSub] = useState(null); // dropdown yang terbuka di mobile
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // tutup menu mobile saat pindah halaman
  useEffect(() => {
    setOpen(false);
    setOpenSub(null);
  }, [location.pathname]);

  const closeMobileMenu = () => setOpen(false);

  // di halaman dalam, navbar transparan di atas banner (sampai halaman discroll)
  const homeRoutes = ["/", "/alternate"];
  const overlayOnBanner = !homeRoutes.includes(location.pathname) && !scrolled;

  return (
    <header className={`nav-shell ${scrolled ? "sticky" : ""} ${overlayOnBanner ? "nav-overlay" : ""}`}>
      <div className="container nav-core">
        <Brand />

        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
        </button>

        <nav className={`menu ${open ? "open" : ""}`}>
          <ul>
            {navLinks.map((item) => {
              const entryIsCurrent = item.sub ? isGroupActive(item, location.pathname) : isLinkActive(item, location.pathname);
              return (
                <li
                  key={item.label}
                  className={`nav-entry ${item.sub ? "has-sub" : ""} ${openSub === item.label ? "entry-open" : ""} ${entryIsCurrent ? "entry-current" : ""}`}
                >
                  {item.sub ? (
                    <>
                      <a
                        href="#"
                        className="nav-anchor"
                        onClick={(e) => {
                          e.preventDefault();
                          setOpenSub(openSub === item.label ? null : item.label);
                        }}
                      >
                        {item.label} <i className="fa-solid fa-angle-down caret" />
                      </a>
                      <ul className="dropdown-list">
                        {item.sub.map((subLink) => (
                          <li key={subLink.label}>
                            <Link
                              to={subLink.to}
                              className={isLinkActive(subLink, location.pathname) ? "active" : ""}
                              aria-current={isLinkActive(subLink, location.pathname) ? "page" : undefined}
                            >
                              {subLink.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link
                      to={item.to}
                      className={`nav-anchor ${entryIsCurrent ? "active" : ""}`}
                      aria-current={entryIsCurrent ? "page" : undefined}
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
