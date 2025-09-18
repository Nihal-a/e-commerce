import React, { useState } from "react";
import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log("Subscribing email:", email);
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="d-padding">
          <div className="row">
            <div className="col-md-4 footer-col">
              <h4>Newsletter</h4>
              <p>
                Subscribe to our newsletter to receive updates about new products,
                special offers, and gardening tips.
              </p>
              <div className="footer-email">
                <h5>Join Our Mailing List</h5>
                
              </div>
            </div>
            
            <div className="col-md-2 footer-col footer-links">
              <h5>Pages</h5>
              <p>Catalog</p>
              <p>About Us</p>
              <p>Delivery</p>
              <p>Subscription</p>
            </div>
            
            <div className="col-md-2 footer-col footer-links">
              <h5>Legal</h5>
              <p>Terms of Service</p>
              <p>Privacy Policy</p>
              <p>Shipping Policy</p>
              <p>Return Policy</p>
            </div>
            
            <div className="col-md-4 footer-col">
              <h5>Connect With Us</h5>
              <p>Follow us on social media for gardening tips, promotions, and floral inspiration!</p>
              <div className="social-icons">
                <a href="#" aria-label="Facebook">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="#" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" aria-label="Pinterest">
                  <i className="fab fa-pinterest"></i>
                </a>
                <a href="#" aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="copyright-footer">
        <div className="copyright-name">
          <p>&copy; 2025 Flower and Go</p>
        </div>
        <div className="brand-logo">Flower and Go</div>
      </div>
    </footer>
  );
};

export default Footer;