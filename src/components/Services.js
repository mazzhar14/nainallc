import { FaCode, FaMobileAlt, FaCloud } from "react-icons/fa";

function Services() {
  return (
    <section id="services" style={{ padding: "80px 40px", textAlign: "center", background:"#f5f7fb" }}>
      
      <h2 style={{ fontSize: "36px", marginBottom: "50px" }}> Our Services </h2>

      <div style={containerStyle}>

        <div style={{background:"#fff", padding:"50px", width:"300px", borderRadius:"20px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", transition:"0.3s",cursor:"pointer"}} onMouseEnter={(e)=> e.currentTarget.style.transform="translateY(-10px)"} onMouseLeave={(e)=> e.currentTarget.style.transform="translateY(0px)"} >
          <FaCode size={40} color="#00b4d8" />
          <h3>Web Development</h3>
          <p>Modern and scalable website development.</p>
        </div>

        <div style={{background:"#fff", padding:"50px", width:"300px", borderRadius:"20px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", transition:"0.3s",cursor:"pointer"}} onMouseEnter={(e)=> e.currentTarget.style.transform="translateY(-10px)"} onMouseLeave={(e)=> e.currentTarget.style.transform="translateY(0px)"} >
          <FaMobileAlt size={40} color="#00b4d8" />
          <h3>Mobile Apps</h3>
          <p>Android & iOS application development.</p>
        </div>

       <div style={{background:"#fff", padding:"50px", width:"300px", borderRadius:"20px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", transition:"0.3s",cursor:"pointer"}} onMouseEnter={(e)=> e.currentTarget.style.transform="translateY(-10px)"} onMouseLeave={(e)=> e.currentTarget.style.transform="translateY(0px)"} >
          <FaCloud size={40} color="#00b4d8" />
          <h3>Cloud Services</h3>
          <p>AWS, Azure and DevOps solutions.</p>
        </div>

      </div>

    </section>
  );
}

const containerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "30px"
};

const cardStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "10px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  transition: "transform 0.3s ease",
  cursor: "pointer"
};

export default Services;