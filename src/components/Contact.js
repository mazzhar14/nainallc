function Contact() {
  return (
    <section id="contact" style={{ padding: "80px 40px", background: "#f5f7fb", textAlign: "center" }}>
      <h2 style={{ fontSize: "36px", marginBottom: "40px" }}> Contact US </h2>

      {/* TOP SECTION */}
      <div style={topSection}>

        {/* LEFT INFO */}
        <div>
          <h3 style={{fontSize:"25px", marginBottom:"10px"}}> We Are Available 24/7 </h3>
          <p style={{marginBottom:"25px", color:"#555"}}> Our combined expertise ensures your project is delivered to the highest standards. </p>
            <div style={infoBlock}> <h4 style={infoTitle}>Address</h4> <p>Naina LLC <br/> PO BOX - 152 <br/> Monroeville <br/> PA-15146 <br/> United States.</p> </div>
            <div style={infoBlock}> <h4 style={infoTitle}>Email</h4> <p>info@nainallc.com</p> </div>
            <div style={infoBlock}> <h4 style={infoTitle}>Phone</h4> <p>888-322-2201</p> </div>
        </div>

        {/* MAP CARD */}
        <div style={mapCard}> <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.993842094602!2d-79.7979896242829!3d40.43113525476293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8834ebd754c57425%3A0xee278fd9bdee845a!2s152%20Mall%20Cir%20Dr%2C%20Monroeville%2C%20PA%2015146!5e0!3m2!1sen!2sus!4v1773654639610!5m2!1sen!2sus" width="100%" height="350" style={{ border: 0, borderRadius: "10px" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Naina LLC Location"></iframe> </div>
      </div>


      {/* CONTACT FORM */}
      <div style={formCard}>

        <h2 style={{textAlign:"center", marginBottom:"30px"}}> Get In Touch </h2>
        <form style={formGrid}>

          <input placeholder="First Name" style={inputStyle}/> <input placeholder="Last Name" style={inputStyle}/>

          <input placeholder="Phone Number" style={inputStyle}/> <input placeholder="Email Address" style={inputStyle}/>

          <input placeholder="Subject" style={{...inputStyle, gridColumn:"span 2"}} />

          <textarea rows="5" placeholder="Message" style={{...inputStyle, gridColumn:"span 2"}} />

          <div style={{gridColumn:"span 2", textAlign:"center"}}> <button style={buttonStyle}>Submit</button> </div>

        </form>

      </div>

    </section>
  );
}


/* ===== STYLES ===== */

const topSection = {
  display:"grid",
  gridTemplateColumns:"1fr 1fr",
  gap:"50px",
  marginBottom:"70px",
  alignItems:"center"
};

const infoBlock = {
  marginBottom:"18px"
};

const infoTitle = {
  color:"#ff6600",
  marginBottom:"4px"
};

const mapCard = {
  borderRadius:"12px",
  overflow:"hidden",
  boxShadow:"0 8px 20px rgba(0,0,0,0.1)"
};

const formCard = {
  maxWidth:"850px",
  margin:"auto",
  background:"white",
  padding:"40px",
  borderRadius:"12px",
  boxShadow:"0 10px 25px rgba(0,0,0,0.1)"
};

const formGrid = {
  display:"grid",
  gridTemplateColumns:"1fr 1fr",
  gap:"15px"
};

const inputStyle = {
  padding:"12px",
  borderRadius:"6px",
  border:"1px solid #ddd",
  fontSize:"15px"
};

const buttonStyle = {
  background:"#ff6600",
  color:"white",
  border:"none",
  padding:"12px 30px",
  borderRadius:"25px",
  cursor:"pointer",
  fontSize:"16px"
};

export default Contact;