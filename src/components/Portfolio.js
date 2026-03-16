import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

function Portfolio() {
  const projects = [
    {
      title: "Web Development",
      desc: "Modern responsive website development.",
      img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
    },
    {
      title: "Mobile App",
      desc: "Android & iOS mobile applications.",
      img: "https://images.unsplash.com/photo-1559028012-481c04fa702d"
    },
    {
      title: "SEO",
      desc: "Boost your online visibility and ranking.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
    },
    {
      title: "Cloud Dashboard",
      desc: "Enterprise cloud solutions.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
    }
  ];

  return (
    <section id="portfolio" style={{ padding: "80px 40px", background: "#f5f7fb", textAlign: "center" }}>
      <h2 style={{ fontSize: "36px", marginBottom: "40px" }}> Our Portfolio </h2>

      <Swiper modules={[Autoplay]} spaceBetween={30} slidesPerView={3} loop={true} autoplay={{delay: 0, disableOnInteraction: false}} speed={4000}>
        {projects.map((project, index) => (
          <SwiperSlide key={index}>
             <div style={cardStyle}> <img src={project.img} alt="" style={imgStyle} /> <h3>{project.title}</h3>  <p>{project.desc}</p>   </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

const cardStyle = {background: "white", borderRadius: "10px", overflow: "hidden", boxShadow: "0 5px 15px rgba(0,0,0,0.1)", paddingBottom: "20px"};

const imgStyle = {width: "100%", height: "180px", objectFit: "cover"};

export default Portfolio;