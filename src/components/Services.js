import { FaCode, FaMobileAlt, FaCloud } from "react-icons/fa";

function Services() {
  return (
    <section className="section" id="services">
      <h2 className="section-title">Our Services</h2>

      <div className="card-container">
        <div className="card">
          <FaCode size={40} color="#ff6600" />
          <h3>Web Development</h3>
          <p>Modern and scalable website development.</p>
        </div>

        <div className="card">
          <FaMobileAlt size={40} color="#ff6600" />
          <h3>Mobile Apps</h3>
          <p>Android & iOS application development.</p>
        </div>

        <div className="card">
          <FaCloud size={40} color="#ff6600" />
          <h3>Cloud Services</h3>
          <p>AWS, Azure and DevOps solutions.</p>
        </div>
      </div>
    </section>
  );
}

export default Services;