import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/Design_Sheet.css";
import Footer from "../Components/Footer";

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate(); // navigation hook

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll(".fade-in");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    
  
    <div className="projects-page" ref={sectionRef}>
      {/* HERO */}
      <section className="projects-hero">
        <div className="hero-images">
          <img src="/Images/L.webp" alt="Architecture 1" />
          <img src="/Images/O.webp" alt="Architecture 2" />
        </div>
      </section>

      {/* CONSULTING SERVICES */}
      <section className="consulting-section fade-in">
        <h2 className="consulting-title">Services We Provide</h2>

        <div className="consulting-grid">
          {[
            {
              title: "Design",
              desc: "Attention to detail and finding the right reference makes all of the difference when it comes to your home.",
            },
            {
              title: "Architecture",
              desc: "Finding the right team that matches your vision will set yourself and the project up for the most success possible.",
            },
            {
              title: "Vendor Resources",
              desc: "From materials, manufacturers, installation teams, we want to increase your success.",
            },
            {
              title: "Development Consulting",
              desc: "Having worked closely with top developers, we connect you directly with those best suited for your project.",
            },
          ].map((service, index) => (
            <div className="consulting-card" key={index}>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>

        {/* About Us Button */}
        <button
          className="book-button"
          onClick={() => navigate("/about")}
        >
          About Us
        </button>
      </section>

      {/* INTRO */}
      <section className="projects-intro fade-in">
        <h2 className="projects-title">Vision Brought to Life</h2>
        <p className="projects-description">
          Each project reflects our commitment to innovation, sustainability,
          and timeless design. From concept to completion, we create spaces
          that elevate lifestyles and redefine environments.
        </p>
      </section>

      {/* PROJECT GRID */}
      <section className="projects-grid">
        {[
          { title: "Urban Residence", category: "Residential", image: "/Images/K.webp" },
          { title: "Corporate Tower", category: "Commercial", image: "/Images/G.webp" },
          { title: "Cultural Pavilion", category: "Public Space", image: "/Images/M.webp" },
          { title: "Luxury Villas", category: "Hospitality", image: "/Images/H.webp" },
        ].map((project, index) => (
          <div className="project-card fade-in" key={index}>
            <img src={project.image} alt={project.title} />
            <div className="project-overlay">
              <h3>{project.title}</h3>
              <p>{project.category}</p>
            </div>
          </div>
        ))}
      </section>


      <div className="hero-container">
      <video className="hero-video" autoPlay loop muted>
        <source src="Images/F.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay">
        <h1>Let’s Build Something Exceptional</h1>
        <button className="cta-button" onClick={() => navigate("/contact")}> Contact Us </button>
      </div>
      </div>

      <Footer />
    </div>
  );
};

export default Projects;
