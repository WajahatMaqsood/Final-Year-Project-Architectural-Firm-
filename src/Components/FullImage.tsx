import { useEffect, useRef } from "react";
import "../Components/Design_Sheet.css";

const FullImage = () => {
  const videoRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.3 }
    );

    if (videoRef.current) observer.observe(videoRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
      if (imageRef.current) observer.unobserve(imageRef.current);
    };
  }, []);

  return (
    <>
      {/* ===== VIDEO SECTION ===== */}
      <section ref={videoRef} className="full-image-container">
        <video
          className="full-media"
          src="/Images/J.mp4"   // ✅ put your video here
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="image-overlay">
          <h1>Designs That Feel Like A Part Of Nature Itself</h1>
        </div>
      </section>

      {/* ===== IMAGE SECTION ===== */}
      <section ref={imageRef} className="full-image-container">
        <img
          src="/Images/H.webp"
          className="full-media"
          alt="Architectural Retreat"
        />
        <div className="image-overlay">
          <h1>A Retreat Within The City</h1>
        </div>
      </section>
    </>
  );
};

export default FullImage;

