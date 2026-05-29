import "../Components/Design_Sheet.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">

        <div className="footer-brand">
          <h3>HULM Architectural Design</h3>
          <p>
          Crafting spaces with vision, precision, and timeless design.
          <br></br>
          Creating dream into reality. 
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/Projects">Projects</a></li>
            <li><a href="/Contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: info@Hulm_Architectural_Company</p>
          <p>Phone: +92 324 6787824</p>
          <p>Ask Any Questions From Hulm Chatbot</p>
        </div>

      </div>

      <div className="footer-bottom">
        <br></br>
        <p>© 2025 Hulm. All rights reserved.</p>
        <br></br>
      </div>
    </footer>
  );
};

export default Footer;
