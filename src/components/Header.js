import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMenuOpen(false);

    if (window.location.pathname !== "/") {
      window.location.href = "/";
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header glass">
      <h2 className="logo">Naina LLC</h2>

      {/* MOBILE MENU BUTTON */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <nav className={`nav ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

        <div
          className="dropdown"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <span className="nav-link">Services ▾</span>

          <div className={`dropdown-menu ${open ? "show" : ""}`}>
            <Link to="/services/web-development">Web Development</Link>
            <Link to="/services/mobile-app">Mobile App</Link>
            <Link to="/services/seo">SEO</Link>
          </div>
        </div>

        <span className="nav-link" onClick={() => scrollToSection("consulting")}>
          Consulting
        </span>

        <span className="nav-link" onClick={() => scrollToSection("portfolio")}>
          Portfolio
        </span>

        <span className="nav-link" onClick={() => scrollToSection("contact")}>
          Contact
        </span>

        <button className="pay-btn glow-btn">Pay Now</button>
      </nav>
    </header>
  );
}

export default Header;