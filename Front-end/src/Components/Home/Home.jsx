import React, { useEffect, useState } from "react";
import "./Home.css";
import Navbar from "../Navbar/Navbar";
import { Button } from "primereact/button";
import { Carousel } from "primereact/carousel";
import Footer from "../Footer/Footer";
import ReviewTemplate from "../Common template/Review template/ReviewTemplate";
import { Review } from "../Common template/Review template/Review";
import ProductCard from "../Common template/Product card/ProductCard";
import { Link } from "react-router";

const Home = () => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(4);
  const [Products, setProducts] = useState([]);

  useEffect(() => {
    FetchProducts();
  }, []);

  const FetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://127.0.0.1:8000/api/getall_products", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      setProducts(data.ser);
    } catch (err) {
      console.error("Error fetching plants:", err);
    } finally {
      setLoading(false);
    }
  };

  // Product card template

  return (
    <>
      <Navbar />

      {/* Banner Section */}
      <section className="banner">
        <div className="container">
          <div className="d-padding">
            <div className="row">
              <div className="col-md-3 col-12">
                <div className="banner-left-p">
                  <p>Unique floral creation crafted with passion</p>
                </div>
              </div>
              <div className="col-md-6 col-12">
                <div className="banner-heading">
                  <h1>Discover Unique Floral Art</h1>
                </div>
                <div className="banner-img">
                  <img
                    src="https://cdn.prod.website-files.com/6072c2f8dd77f04aa2e238ef/61251f92c4a8076dc731b4a1_Right-min.webp"
                    alt="Floral arrangement"
                    className="banner-img-1"
                  />
                  <img
                    src="https://cdn.prod.website-files.com/6072c2f8dd77f04aa2e238ef/61251f953eeff46367598151_Top-min.webp"
                    alt="Floral arrangement"
                    className="banner-img-2"
                  />
                  <img
                    src="https://cdn.prod.website-files.com/6072c2f8dd77f04aa2e238ef/61251f98ccd7fe637e072568_Left-min.webp"
                    alt="Floral arrangement"
                    className="banner-img-3"
                  />
                </div>
              </div>
              <div className="col-md-3 col-12">
                <div className="banner-right-p">
                  <p>Re-designing floral beauty with every arrangement</p>
                </div>
                <div className="banner-button">
                  <Link to="/catalog ">
                    {" "}
                    <Button label="Shop now" className="shop-now-btn" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-product">
        <div className="container">
          <div className="d-padding">
            <div className="featured-product-head">
              <h4>Featured Products</h4>
            </div>

            {loading ? (
              <div className="text-center p-5">
                <i
                  className="pi pi-spin pi-spinner"
                  style={{ fontSize: "2rem" }}
                ></i>
                <p>Loading products...</p>
              </div>
            ) : (
              <div className="row row-cols-5">
                {Products.map((product) => (
                  <div className="col " key={product?.id}>
                    <div className=" product-cards">
                      <Link 
                        to={`${product.product_name}`}
                        key={product?.id}
                      >
                        <ProductCard product={product} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="product-view-all-button">
              <Link to="/catalog ">
                <Button label="View All" className="view-all-btn" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-us">
        <div className="container">
          <div className="d-padding">
            <div className="row">
              <div className="col-md-6 col-12 mb-4 mb-md-0">
                <h1 className="about-us-main-head">About Us</h1>
              </div>
              <div className="col-md-6 col-12">
                <h3 className="about-us-sub-head">
                  We bring nature's beauty to your doorstep with artistic floral
                  arrangements.
                </h3>
                <p>
                  At Flow & Go, we're passionate about creating unique floral
                  designs that bring joy and beauty to every occasion. Our team
                  of skilled florists combines creativity with a deep knowledge
                  of flowers to craft arrangements that stand out. We source
                  only the freshest blooms to ensure your flowers stay beautiful
                  for longer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="count-card">
        <div className="container">
          <div className="d-padding">
            <div className="row row-cols-md-5 row-cols-2 g-4">
              <div className="col">
                <h6>Years of Experience</h6>
                <h1>5</h1>
              </div>
              <div className="col">
                <h6>Unique Designs</h6>
                <h1>50+</h1>
              </div>
              <div className="col">
                <h6>Support to Assist You</h6>
                <h1>24/7</h1>
              </div>
              <div className="col">
                <h6>Positive Customer Reviews</h6>
                <h1>300+</h1>
              </div>
              <div className="col">
                <h6>Freshness Guaranteed</h6>
                <h1>100%</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Order Section */}
      <section className="order">
        <div className="container">
          <div className="d-padding">
            <div className="row mb-5">
              <div className="col-md-6 col-12 mb-3 mb-md-0">
                <h1>Why Order from Flow & Go</h1>
              </div>
              <div className="col-md-6 col-12">
                <p>
                  We pride ourselves on delivering not just flowers, but
                  experiences. Each arrangement is crafted with attention to
                  detail, using only the freshest flowers. Our unique designs,
                  convenient ordering process, and commitment to quality make us
                  the perfect choice for all your floral needs.
                </p>
              </div>
            </div>

            <div className="order-second-portion">
              <div className="row g-4">
                <div className="col-md-3 col-6">
                  <div className="img-card">
                    <img
                      src="https://cdn.cosmos.so/089d7e33-7558-48a3-8cfe-9371c28f2d11?format=jpeg"
                      alt="Fresh flowers"
                    />
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="img-card feature-text">
                    <h3>2. Unique Arrangements</h3>
                  </div>
                </div>
                <div className="col-md-4 col-8">
                  <div className="img-card">
                    <img
                      src="https://cdn.cosmos.so/089d7e33-7558-48a3-8cfe-9371c28f2d11?format=jpeg"
                      alt="Unique arrangement"
                    />
                  </div>
                </div>
                <div className="col-md-2 col-4">
                  <div className="img-card">
                    <img
                      src="https://cdn.cosmos.so/089d7e33-7558-48a3-8cfe-9371c28f2d11?format=jpeg"
                      alt="Convenience"
                    />
                  </div>
                </div>
              </div>

              <div className="row g-4 mt-md-5 mt-3">
                <div className="col-md-3 col-6">
                  <div className="img-card feature-text">
                    <h3>1. Freshness & Quality</h3>
                  </div>
                </div>
                <div className="col-md-6 col-12">
                  <div className="img-card">
                    <img
                      src="https://cdn.cosmos.so/089d7e33-7558-48a3-8cfe-9371c28f2d11?format=jpeg"
                      alt="Quality flowers"
                    />
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="img-card feature-text">
                    <h3>3. Convenient</h3>
                    <img
                      src="https://cdn.cosmos.so/089d7e33-7558-48a3-8cfe-9371c28f2d11?format=jpeg"
                      alt="Convenience"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="quality-and-quantity">
        <div className="container">
          <div className="d-padding">
            <div className="quality-head">
              <h1>
                Brighten someone's day with our elegant floral arrangements,
                perfect for any occasion
              </h1>
              <div className="quality-button">
                <Link to="/service">
                  <Button
                    label="Explore Our Services"
                    className="shop-now-btn"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="review">
        <div className="container">
          <div className="d-padding">
            <div className="review-head mb-5">
              <div className="row">
                <div className="col-md-4 col-12 mb-3 mb-md-0">
                  <h1>Hear From Our Happy Customers</h1>
                </div>
                <div className="col-md-4 col-0"></div>
                <div className="col-md-4 col-12">
                  <p>
                    Don't just take our word for it - see what our customers
                    have to say about their experiences with our floral
                    arrangements and service.
                  </p>
                </div>
              </div>
            </div>

            <div className="review-carousel">
              <div className="row">
                <div className="col-6">
                  {" "}
                  <Carousel
                    value={Review}
                    numVisible={1}
                    numScroll={1}
                    itemTemplate={(item) => <ReviewTemplate review={item} />}
                    responsiveOptions={[
                      {
                        breakpoint: "1024px",
                        numVisible: 1,
                        numScroll: 1,
                      },
                    ]}
                  />
                </div>
                <div className="col-6">
                  {" "}
                  <Carousel
                    value={Review}
                    numVisible={1}
                    numScroll={1}
                    itemTemplate={(item) => <ReviewTemplate review={item} />}
                    responsiveOptions={[
                      {
                        breakpoint: "1024px",
                        numVisible: 1,
                        numScroll: 1,
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
