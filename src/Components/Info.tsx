import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Design_Sheet.css";

const Info = () => {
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
      <p className="info-subtitle">MASTERPIECES</p>

      <h2 className="info-title">CREATING LIVING WORKS OF ART</h2>

      <p className="info-description">
        <span className="highlight">Art</span> is more than a symbol of luxury;
        it’s an expression of rarity, creativity, and quality. Our unique
        masterpieces and destinations are legacies for the future.
      </p>

      <div className="info-stats">
        <div className="stat-item">
          <div className="stat-line" />
          <div>
            <h3>03</h3>
            <p>Destinations</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-line" />
          <div>
            <h3>18</h3>
            <p>Masterpieces</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-line" />
          <div>
            <h3>$10bn</h3>
            <p>Portfolio</p>
          </div>
        </div>
      </div>

      <a
        className="info-button"
        onClick={() => {
          window.scrollTo(0, 0);
          navigate("/about");
        }}
      >
        Discover Our Story
      </a>
    </section>
  );
};

export default Info;
