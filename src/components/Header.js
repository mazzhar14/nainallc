import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { useState } from "react";

function Header() {

  const [showServices, setShowServices] = useState(false);

  return (
    <header style={headerStyle}>

      <h2 style={{cursor:"pointer"}}>Naina LLC</h2>

      <nav style={navStyle}>

        <Link to="/" style={linkStyle}> Home </Link>
      
        <div style={dropdownContainer} onMouseEnter={() => setShowServices(true)} onMouseLeave={() => setShowServices(false)}>
            {/* CLICK → Scroll to Services section */}
            <ScrollLink to="services" smooth={true} duration={500} offset={-70} style={linkStyle}> Services ▾  </ScrollLink>
          
            {/* Hover Dropdown */}
            {showServices && (<div style={dropdownMenu}> <Link to="/services/web-development" style={dropdownItem}> Web Development </Link>
            <Link to="/services/mobile-app" style={dropdownItem}> Mobile App Development </Link>
            <Link to="/services/seo" style={dropdownItem}> SEO Services </Link> </div>)}

        </div>

        <a href="#consulting" style={linkStyle}>Consulting</a>
        <a href="#portfolio" style={linkStyle}>Portfolio</a>
        <a href="#contact" style={linkStyle}>Contact Us</a>

        <button style={payButton}>Pay Now</button>

      </nav>

    </header>
  );
}

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 40px",
  background: "white",
  position: "sticky",
  top: 0,
  zIndex: 1000,
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

const navStyle = {
  display: "flex",
  alignItems: "center",
  gap: "25px"
};

const linkStyle = {
  textDecoration: "none",
  color: "#333",
  cursor: "pointer",
  fontWeight: "500"
};

const dropdownContainer = {
  position: "relative",
  cursor: "pointer"
};

const dropdownMenu = {
  position: "absolute",
  top: "22px",
  left: 0,
  background: "white",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  borderRadius: "6px",
  padding: "10px 0",
  minWidth: "180px"
};

const dropdownItem = {
  display: "block",
  padding: "10px 20px",
  textDecoration: "none",
  color: "#333"
};

const payButton = {
  background: "#ff6600",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Header;