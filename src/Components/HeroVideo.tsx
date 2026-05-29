import React from "react";
import "../Components/Design_Sheet.css"


const HeroVideo: React.FC = () => {
  return (
    <div className="hero-container">
      <video className="hero-video" autoPlay loop muted>
        <source src="Images/I.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-overlay">
        <h1>DISCOVER THE IMPOSSIBLE</h1>
        <p>Enquire for more details.</p>
        <a href="/Contact">Request a Callback</a>
      </div>
    </div>
  );
};

export default HeroVideo;
