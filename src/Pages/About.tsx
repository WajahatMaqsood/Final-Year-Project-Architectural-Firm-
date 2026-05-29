import "../Components/Design_Sheet.css";
import Footer from "../Components/Footer";

export default function About() {
  return (
    <>
    <section className="about-hero">
      <img src="/Images/E.webp"/>
      <div className="about-hero-text">
      <h1>TELLING OUR STORY</h1>
      </div>
    </section>
    
    <section className="about-section">
      <h3>ABOUT US</h3>
      <h1>TELLING OUR STORY</h1>
      <p>
        We believe architecture is more than creating buildings — it’s about
        shaping experiences. Our firm blends creativity, functionality, and
        sustainability to design environments that elevate how people live,
        work, and connect. We approach every project with curiosity and care.
      </p>

      <p>
        Our diverse team of architects, designers, and planners collaborates
        closely with clients to transform vision into reality — crafting spaces
        that reflect identity, purpose, and place.
      </p>

      <p>
        We design with intention. Every line, material, and detail tells a story
        — one that balances aesthetics with performance, innovation with
        context, and modern design with timeless principles.
      </p>

      <h3>Mahdi Amjad</h3>
      <h1>FOUNDER AND EXECUTIVE CHAIRMAN</h1>
      <p>
        Mahdi Amjad, Founder and Executive Chairman of HULM, has dynamically
        transformed Pakistan's architectural landscape. Establishing HULM in
        2005, he prioritized design and art, resulting in large-scale
        collaborations with award-winning designers.
      </p>
    </section>

    <Footer/>
    </>
  );
}
