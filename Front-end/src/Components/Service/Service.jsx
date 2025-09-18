import React, { useState, useEffect } from "react";
import "./Service.css";
import Navbar from "../Navbar/Navbar";
import { NavLink } from "react-router-dom";
import Footer from "../Footer/Footer";

const Services = () => {
  // State for services data
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Mock services data (replace with API call when available)
  useEffect(() => {
    const fetchServices = async () => {
      setIsLoading(true);
      try {
        setTimeout(() => {
          const servicesData = [
            {
              id: 1,
              name: "Wedding Flower Arrangements",
              description:
                "Beautiful custom floral designs for your special day. We create stunning bouquets, centerpieces, and venue decorations.",
              image:
                "https://img.freepik.com/free-photo/wedding-bouquet-table_1304-4038.jpg",
              price: "₹15,000 onwards",
              category: "Wedding",
            },
            {
              id: 2,
              name: "Event Decoration",
              description:
                "Transform your event space with our creative floral decorations. Perfect for corporate events, parties, and celebrations.",
              image:
                "https://img.freepik.com/free-photo/beautiful-wedding-restaurant-decoration_1157-9663.jpg",
              price: "₹10,000 onwards",
              category: "Event",
            },
            {
              id: 3,
              name: "Subscription Flower Delivery",
              description:
                "Regular delivery of fresh seasonal flowers to your home or office. Choose weekly, bi-weekly, or monthly plans.",
              image:
                "https://img.freepik.com/free-photo/flat-lay-pink-tulips-arrangement_23-2149437375.jpg",
              price: "₹2,500 per month",
              category: "Subscription",
            },
            {
              id: 4,
              name: "Corporate Arrangements",
              description:
                "Professional floral designs for your business environment. Regular service available for offices, hotels, and restaurants.",
              image:
                "https://img.freepik.com/free-photo/vase-flowers-table_23-2147694857.jpg",
              price: "₹3,000 onwards",
              category: "Corporate",
            },
            {
              id: 5,
              name: "Funeral & Sympathy Flowers",
              description:
                "Thoughtful and respectful floral arrangements to express your condolences during difficult times.",
              image:
                "https://img.freepik.com/free-photo/white-flowers-funeral_23-2148954221.jpg",
              price: "₹5,000 onwards",
              category: "Sympathy",
            },
            {
              id: 6,
              name: "Same-Day Flower Delivery",
              description:
                "Quick and reliable delivery of fresh flowers and arrangements within hours of ordering.",
              image:
                "https://img.freepik.com/free-photo/florist-holding-bouquet-flowers_23-2148302864.jpg",
              price: "₹800 onwards",
              category: "Delivery",
            },
            {
              id: 7,
              name: "Floral Workshops",
              description:
                "Learn the art of flower arrangement in our hands-on workshops. Great for team building or personal skill development.",
              image:
                "https://img.freepik.com/free-photo/woman-making-bouquet-table_23-2147945933.jpg",
              price: "₹1,500 per person",
              category: "Workshop",
            },
            {
              id: 8,
              name: "Custom Floral Installations",
              description:
                "Statement floral designs for special events, retail spaces, or home decor. Created to your specifications.",
              image:
                "https://img.freepik.com/free-photo/close-up-decoration-with-flowers_23-2149067869.jpg",
              price: "₹20,000 onwards",
              category: "Custom",
            },
          ];
          setServices(servicesData);
          setIsLoading(false);
        }, 800); // Simulate network delay
      } catch (error) {
        console.error("Error fetching services:", error);
        setError("Failed to load services. Please try again later.");
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);
  const filteredServices =
    selectedCategory === "All"
      ? services
      : services.filter((service) => service.category === selectedCategory);

  const categories = [
    "All",
    ...new Set(services.map((service) => service.category)),
  ];

  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <section className="services-top">
        <div className="container">
          <div className="d-padding">
            <div className="services-top-img">
              <img
                src="https://img.freepik.com/free-photo/wedding-preparation-bride-hold-beautiful-bouquet_8353-9861.jpg"
                alt="Floral Services"
              />
            </div>
            <div className="services-router">
              <NavLink to="/" className="nav-link">
                HOME
              </NavLink>
              <div className="gt-sign">
                <i className="bi bi-chevron-right"></i>{" "}
                <span className="services-selected">SERVICES</span>
              </div>
            </div>
            <div className="services-head">
              <h1>OUR SERVICES</h1>
              <p className="services-subtitle mb-0">
                Discover our range of floral services for all your special
                occasions
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-content">
        <div className="container">
      

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="loading-spinner text-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="services-grid">
              {filteredServices.map((service) => (
                <div className="service-card" key={service.id}>
                  <div className="service-img">
                    <img src={service.image} alt={service.name} />
                  </div>
                  <div className="service-details">
                    <h3>{service.name}</h3>
                    <p className="service-description">{service.description}</p>
                 
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="service-process">
        <div className="container">
          <div className="service-process-header">
            <h2>How It Works</h2>
            <p>Our simple process to bring your floral vision to life</p>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Consultation</h3>
              <p>Discuss your needs and preferences with our floral experts</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Design</h3>
              <p>Our team creates a custom floral plan for your approval</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Creation</h3>
              <p>We carefully craft each arrangement with fresh flowers</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Delivery</h3>
              <p>Timely setup and delivery to your specified location</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <div className="testimonials-header">
            <h2>What Our Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote-icon">
                <i className="bi bi-quote"></i>
              </div>
              <p className="testimonial-text">
                "The wedding flowers exceeded our expectations. Everyone
                complimented the beautiful arrangements!"
              </p>
              <div className="client-info">
                <p className="client-name">Priya & Rahul</p>
                <p className="client-event">Wedding in Mumbai</p>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="quote-icon">
                <i className="bi bi-quote"></i>
              </div>
              <p className="testimonial-text">
                "Our corporate event looked stunning with their floral designs.
                Professional service from start to finish."
              </p>
              <div className="client-info">
                <p className="client-name">Ajay Sharma</p>
                <p className="client-event">Corporate Gala</p>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="quote-icon">
                <i className="bi bi-quote"></i>
              </div>
              <p className="testimonial-text">
                "The workshop was informative and fun! I learned so much about
                flower arranging in just a few hours."
              </p>
              <div className="client-info">
                <p className="client-name">Meera Patel</p>
                <p className="client-event">Floral Workshop</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Discuss Your Floral Needs?</h2>
            <p>
              Our team is here to bring your vision to life with beautiful
              flowers
            </p>
            <button className="cta-btn">Contact Us Today</button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Services;
