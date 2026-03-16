function Consulting() {
  return (
    <section id="consulting" style={{padding: "80px 40px", background:"#f7f7f7", textAlign:"center"}}>
      <h2 style={{ fontSize: "36px", marginBottom: "50px" }}> Consulting </h2>

      <div style={{display:"flex", justifyContent:"center", gap:"30px", marginTop:"40px"}}>

        <div style={{background:"#fff", padding:"80px", width:"250px", borderRadius:"10px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", transition:"0.3s",cursor:"pointer"}} onMouseEnter={(e)=> e.currentTarget.style.transform="translateY(-10px)"} onMouseLeave={(e)=> e.currentTarget.style.transform="translateY(0px)"} >
          <h3>BPM</h3>
          <p>Business process management solutions.</p>
        </div>

        <div style={{background:"#fff", padding:"80px", width:"250px", borderRadius:"10px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", transition:"0.3s",cursor:"pointer"}} onMouseEnter={(e)=> e.currentTarget.style.transform="translateY(-10px)"} onMouseLeave={(e)=> e.currentTarget.style.transform="translateY(0px)"} >
          <h3>Cloud Consulting</h3>
          <p>AWS, Azure and cloud architecture consulting.</p>
        </div>

        <div style={{background:"#fff", padding:"80px", width:"250px", borderRadius:"10px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", transition:"0.3s",cursor:"pointer"}} onMouseEnter={(e)=> e.currentTarget.style.transform="translateY(-10px)"} onMouseLeave={(e)=> e.currentTarget.style.transform="translateY(0px)"} >
          <h3>QA Testing</h3>
          <p>Automation and manual testing services.</p>
        </div>

      </div>
    </section>
  );
}

export default Consulting;