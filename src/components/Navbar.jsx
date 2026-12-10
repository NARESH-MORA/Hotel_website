
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const WHATSAPP = "919100258268";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    "Hello, I would like to enquire about a stay at Hotel RR Residency."
  )}`;

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Rooms", path: "/rooms" },
    { name: "Facilities", path: "/facilities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="site-header">
      <div className="nav-wrap">

        <Link
          className="brand"
          to="/"
          onClick={closeMenu}
          aria-label="Hotel RR Residency home"
        >
          <span className="brand-mark">RR</span>

          <span className="brand-copy">
            <strong>RR RESIDENCY</strong>
            <small>HOTEL · KHAMMAM</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMenu}
            >
              {item.name}
            </NavLink>
          ))}

          <a
            className="nav-cta"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            Enquire now <ArrowUpRight size={15} />
          </a>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
