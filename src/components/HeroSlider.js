import { Link as ScrollLink } from "react-scroll";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

function HeroSlider() {
  return (
    <Swiper modules={[Autoplay]} autoplay={{ delay: 3000 }} loop={true}>

      <SwiperSlide>
        <section id="home" style={{height: "500px", backgroundImage: "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085')", backgroundSize: "cover", backgroundPosition: "center", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", color: "white", textAlign: "center"}}>
          <div style={{background: "rgba(0,0,0,0.5)", padding: "40px", borderRadius: "10px", textAlign:"center"}}>
            <h1 style={{fontSize:"42px", marginBottom:"10px"}}> Mobile App Services</h1>
             <p style={{fontSize:"18px", marginBottom:"20px"}}> WE OFFER BEST SERVICES FOR YOU MOBILE APP SERVICES </p>
              <div style={{display:"flex", gap:"15px", justifyContent:"center"}}>
                <ScrollLink  to="services"  smooth={true}  duration={500}  offset={-70}>  <button style={{ background:"#ff6600", color:"white", border:"none", padding:"12px 25px", borderRadius:"6px", cursor:"pointer", fontSize:"16px"}}> Our Services </button> </ScrollLink>
                <button style={{ background:"transparent",color:"white",border:"2px solid white",padding:"12px 25px",borderRadius:"6px",cursor:"pointer",fontSize:"16px"}}> Contact Us </button>
              </div>
          </div>
        </section>
      </SwiperSlide>

      <SwiperSlide>
        <section style={{height:"500px", backgroundImage:"url('https://images.unsplash.com/photo-1555066931-4365d14bab8c')", backgroundSize:"cover", backgroundPosition:"center", color:"white", display:"flex", alignItems:"center", justifyContent:"center"}}>
          <div style={{background:"rgba(0,0,0,0.5)", padding:"40px", borderRadius:"10px", textAlign:"center"}}>
            <h1 style={{fontSize:"42px", marginBottom:"10px"}}> Web Development </h1>
             <p style={{fontSize:"18px", marginBottom:"20px"}}> WE OFFER BEST SERVICES FOR YOU WEB DEVELOPMENT </p>
              <div style={{display:"flex", gap:"15px", justifyContent:"center"}}>
                <ScrollLink  to="services"  smooth={true}  duration={500}  offset={-70}>  <button style={{ background:"#ff6600", color:"white", border:"none", padding:"12px 25px", borderRadius:"6px", cursor:"pointer", fontSize:"16px"}}> Our Services </button> </ScrollLink>
                <button style={{ background:"transparent",color:"white",border:"2px solid white",padding:"12px 25px",borderRadius:"6px",cursor:"pointer",fontSize:"16px"}}> Contact Us </button>
              </div>
          </div>
        </section>
      </SwiperSlide>

      <SwiperSlide>
        <section style={{height:"500px", backgroundImage:"url('https://images.unsplash.com/photo-1552664730-d307ca884978')", backgroundSize:"cover", backgroundPosition:"center", color:"white", display:"flex", alignItems:"center", justifyContent:"center"}}>
          <div style={{background:"rgba(0,0,0,0.5)", padding:"40px", borderRadius:"10px", textAlign:"center"}}>
            <h1>Professional IT Team</h1>
             <p>BUILDING MODERN SOLUTIONS FOR BUSINESSES</p>
              <div style={{display:"flex", gap:"15px", justifyContent:"center"}}>
                <ScrollLink  to="services"  smooth={true}  duration={500}  offset={-70}>  <button style={{ background:"#ff6600", color:"white", border:"none", padding:"12px 25px", borderRadius:"6px", cursor:"pointer", fontSize:"16px"}}> Our Services </button> </ScrollLink>
                <button style={{ background:"transparent",color:"white",border:"2px solid white",padding:"12px 25px",borderRadius:"6px",cursor:"pointer",fontSize:"16px"}}> Contact Us </button>
              </div>
          </div>
        </section>
      </SwiperSlide>

    </Swiper>
  );
}

export default HeroSlider;