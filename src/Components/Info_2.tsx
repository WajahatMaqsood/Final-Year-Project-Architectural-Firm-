import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Design_Sheet.css";

const Info_2 = () => {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      },
      { threshold: 0.6 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="info-section" ref={sectionRef}>
      <p className="info-subtitle">PROJECT SHOWCASE</p>

      <h2 className="info-title">DESIGNING ICONIC EXPERIENCES</h2>

      <p className="info-description">
        Each <span className="highlight">project</span> is a fusion of vision,
        craftsmanship, and purpose. Our work reflects innovation, timeless
        design.
      </p>

      <div className="info-stats">
        <div className="stat-item">
          <div className="stat-line" />
          <div>
            <h3>12</h3>
            <p>Completed Projects</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-line" />
          <div>
            <h3>06</h3>
            <p>Ongoing Works</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-line" />
          <div>
            <h3>08</h3>
            <p>Global Clients</p>
          </div>
        </div>
      </div>

      <a className="info-button" onClick={() => { window.scrollTo(0, 0); navigate("/Projects");}}>
       Explore Our Projects </a>
    </section>
  );
};

export default Info_2;
