import React, { useEffect, useState, useRef } from "react";
import "./product-page.css";
import { useParams, NavLink } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import Cookies from "universal-cookie";
import { Toast } from "primereact/toast";
import { useSelector } from "react-redux";

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);
  const [isFavourite, setisFavourite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [plant, setPlant] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [Reviews, setReviews] = useState([]);
  const [optionalComment, setoptionalComment] = useState();
  const [hover, setHover] = useState(0);
  const [rating, setRating] = useState(0);
  const [avgReview, setavgReview] = useState();
  const [warning, setwarning] = useState(false);
  const [stockLeft, setstockLeft] = useState();
  const [beforeClickImage, setbeforeClickImage] = useState(null);
  const [images, setimages] = useState([
    {
      file: null,
      url: null,
    },
  ]);

  const { isLoggedIn } = useSelector((state) => state.auth);
  const cookie = new Cookies();
  const { id } = useParams();
  const user_id = cookie.get("user_id");

  const toastTopCenter = useRef(null);
  const toastTopRight = useRef(null);
  const showMessage = (ref, message, severity) => {
    ref.current.show({
      severity: severity,
      summary: severity,
      detail: message,
      life: 1500,
    });
  };

  const fetch_moreimages = async (product_id) => {
    const formdata = new FormData();
    formdata.append("id", id);
    formdata.append("product_id", product_id);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/fetch_moreimages", {
        method: "POST",
        body: formdata,
      });
      if (res.status == 200) {
        const data = await res.json();
        console.log(data);
        const fetchImages = data.image.map((url) => ({
          file: null,
          url: `http://localhost:8000${url.url}`,
        }));
        setimages(fetchImages);
      } else if (res.status == 400) {
        alert("Fetching Error");
      }
    } catch (err) {
      alert("Server Error at fetching more images...!!");
    }
  };

  const fetchFavourite = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/fetchFavourite", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: cookie.get("user_id"),
        product_id: plant?.id,
      }),
    });

    if (res.status == 200) {
      const data = await res.json();
      setisFavourite(data.isFavourite);
    }
  };

  useEffect(() => {
    const fetchPlantDetails = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("http://127.0.0.1:8000/api/getone_products", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ product_name: id }),
        });

        if (!res.ok) {
          throw new Error("Failed to fetch plant data");
        }

        const data = await res.json();
        if (res.status == 200) {
          setPlant(data.ser);
          console.log(data.ser);
          setActiveImage(`http://localhost:8000${data.ser.product_image}`);
          setbeforeClickImage(`http://localhost:8000${data.ser.product_image}`);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Error fetching plant details:", error);
        setError("Unable to load plant details. Please try again later.");
        setIsLoading(false);
      }
    };
    fetch_moreimages("name");
    fetchPlantDetails();
  }, [id]);

  const addToCart = async (opr) => {
    if (opr == "avail") {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/addto_cart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_id: plant?.id,
            quantity: quantity,
            user_id: user_id,
            price: plant?.product_price,
          }),
        });
        if (res.status == 200) {
          showMessage(
            toastTopCenter,
            `Added ${quantity} ${plant?.product_name} to cart!`,
            "success"
          );
          setQuantity(1);
          fetchRealStock();
        } else {
          showMessage(toastTopCenter, "Product not added to cart ", "warn");
        }
      } catch (err) {
        console.log("Server Error");
      }
    } else if (opr == "out") {
      setQuantity(0);
      showMessage(toastTopCenter, "Out of Stock", "warn");
    }
  };

  const handleQuantityIncrement = () => {
    const nextQty = quantity + 1;
    if (nextQty > stockLeft) {
      showMessage(toastTopCenter, "No more stock available", "warn");
      return;
    }

    setQuantity(nextQty);

    const remaining = stockLeft - nextQty;
    // setwarning(remaining < 5 && remaining > 0);
  };

  const handleQuantityDecrement = () => {
    if (quantity > 1) {
      const newQty = quantity - 1;
      setQuantity(newQty);

      const remainingStock = stockLeft - newQty;
      if (remainingStock < 5) {
        setwarning(true);
      } else {
        setwarning(false);
      }
    }
  };

  const fetchRealStock = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/handle_stock", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: id,
        }),
      });
      if (res.status == 200) {
        const data = await res.json();
        setstockLeft(data.stock);
        if (data.stock < 5) {
          setwarning(true);
        }
      } else {
        showMessage(toastTopCenter, "Product not added to cart ", "warn");
      }
    } catch (err) {
      console.log("Server Error");
    }
  };

  const toggleFavorite = async (e) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/setfavourite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_id: user_id, product_id: plant?.id }),
      });

      if (res.status === 200) {
        const data = await res.json();
        setisFavourite(data.isFavourite);
      }
    } catch (err) {
      console.log("Server error  favou");
    }
  };

  const addReview = async () => {
    if (rating < 1) {
      showMessage(toastTopRight, "Please choose your star rating..", "warn");
    } else {
      const res = await fetch("http://127.0.0.1:8000/api/add_review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user_id,
          product_id: id,
          rating: rating,
          comment: optionalComment,
        }),
      });

      if (res.status == 200) {
        showMessage(toastTopRight, "Thanks for your review!", "success");
        setoptionalComment("");
        setRating(0);
        FetchReview();
      } else {
        showMessage(
          toastTopRight,
          "Something went wrong at add review.",
          "warn"
        );
      }
    }
  };

  const FetchReview = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/fetch_review", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_id: id,
      }),
    });
    if (res.status == 200) {
      const data = await res.json();
      setavgReview(data?.avg?.rating__avg);
      setReviews(data.ser);
    } else {
      console.log("Something went wrong at fetching review. ");
    }
  };

  useEffect(() => {
    if (plant?.id) {
      fetchFavourite();
    }
  }, [plant]);

  useEffect(() => {
    try {
      fetchRealStock();
      FetchReview();
    } catch (err) {
      console.log("Server Error at Favourite or review");
    }
  }, []);

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="container py-5 text-center">
          <div className="spinner-border text-danger" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading plant details...</p>
        </div>
        <Footer />
      </>
    );
  }

  // Display error state
  if (error) {
    return (
      <>
        <Navbar />
        <div className="container py-5 text-center">
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
          <NavLink to="/catalog" className="btn btn-outline-danger mt-3">
            Return to Catalog
          </NavLink>
        </div>
        <Footer />
      </>
    );
  }

  // Display empty state if no plant data
  if (!plant) {
    return (
      <>
        <Navbar />
        <div className="container py-5 text-center">
          <div className="alert alert-warning" role="alert">
            <i className="bi bi-info-circle me-2"></i>
            No plant information available.
          </div>
          <NavLink to="/catalog" className="btn btn-outline-danger mt-3">
            Return to Catalog
          </NavLink>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <section className="product-page">
        <div className="container">
          <div className="d-padding">
            <div className="catalog-router">
              <NavLink to="/" className="nav-link">
                HOME
              </NavLink>
              <div className="gt-sign">
                <i className="bi bi-chevron-right"></i>
              </div>
              <NavLink to="/catalog" className="nav-link">
                CATALOG
              </NavLink>
              <div className="gt-sign">
                <i className="bi bi-chevron-right"></i>
              </div>
              <span className="catalog-selected">
                {plant?.product_name?.toUpperCase() || "PLANT"}
              </span>
            </div>

            <div className="product-informations">
              <div className="row">
                <div className="col-lg-4 col-md-6">
                  <div className="product-img-shown">
                    <div className="product-main-shown-img">
                      <img
                        src={activeImage}
                        alt={plant?.product_name || "Plant image"}
                      />
                    </div>
                    <div className="product-sub-img">
                      <div className="row">
                        <div
                          className="col-4"
                          onClick={() => {
                            setActiveImage(
                              `http://localhost:8000${plant.product_image}`
                            );
                            setbeforeClickImage(
                              `http://localhost:8000${plant.product_image}`
                            );
                          }}
                          onMouseEnter={() =>
                            setActiveImage(
                              `http://localhost:8000${plant.product_image}`
                            )
                          }
                          onMouseLeave={() => setActiveImage(beforeClickImage)}
                        >
                          <img
                            src={`http://localhost:8000${plant.product_image}`}
                            alt="Main plant"
                          />
                        </div>
                        {images.map((img, index) => (
                          <div
                            className="col-4"
                            onClick={() => {
                              setbeforeClickImage(img.url);
                              setActiveImage(img.url);
                            }}
                            onMouseEnter={() => setActiveImage(img.url)}
                            onMouseLeave={() =>
                              setActiveImage(beforeClickImage)
                            }
                          >
                            <img
                              src={img.url}
                              alt={`Plant view ${index + 1}`}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Product Description */}
                </div>

                {/* Product Details */}
                <div className="col-lg-8 col-md-6">
                  <div className="product-details">
                    <div className="product-name">
                      <h1>{plant?.product_name || "Plant"}</h1>
                    </div>
                    <div className="product-price">
                      <h3>₹{plant?.product_price.toFixed(2)}</h3>
                    </div>

                    {/* Quantity Counter and Add to Cart */}
                    <div className="quanity-counter-add-cart">
                      <div className="quatity-counter">
                        <button onClick={handleQuantityDecrement}>−</button>
                        <p>{quantity}</p>
                        <button onClick={handleQuantityIncrement}>+</button>
                      </div>

                      <div className="add-tocart-button">
                        <button
                          onClick={
                            stockLeft - quantity < 0
                              ? () => addToCart("out")
                              : () => addToCart("avail")
                          }
                        >
                          <i className="bi bi-cart3"></i>Add to Cart
                        </button>
                      </div>
                      <div className="add-favourite-button">
                        <button onClick={toggleFavorite}>
                          <i
                            className={
                              isFavourite ? "bi bi-heart-fill" : "bi bi-heart"
                            }
                          ></i>
                        </button>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => {
                          const starValue = i + 1;
                          return (
                            <i
                              key={starValue}
                              className="bi bi-star-fill me-1"
                              style={{
                                fontSize: "1.1rem",
                                cursor: "pointer",
                                color:
                                  starValue <= avgReview ? "#ffc107" : "#ccc",
                                transition: "color 0.2s",
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="last-piece-warning">
                      {stockLeft - quantity <= 0 ? (
                        <p style={{ color: "red" }}>Out of stock!</p>
                      ) : (
                        ""
                      )}
                      {stockLeft - quantity < 5 && stockLeft - quantity > 0 && (
                        <p style={{ color: "red" }}>
                          Only {stockLeft - quantity} left in stock!
                        </p>
                      )}
                    </div>

                    {/* Delivery and Shipping Information */}
                    <div className="delivery-shipping-returns">
                      <div className="product-description">
                        <h1>Product Description</h1>
                        <p>{plant?.product_description}</p>
                      </div>

                      <div className="product-delivery">
                        <h4>Delivery</h4>
                        <p>
                          We deliver plants carefully packaged to ensure they
                          arrive in perfect condition. Local delivery takes 1-2
                          business days, while nationwide shipping takes 3-5
                          business days. All plants come with a 14-day plant
                          health guarantee.
                        </p>
                      </div>
                      <div className="shipping-return">
                        <h3>Shipping and Returns</h3>
                        <p>
                          Free shipping on orders over ₹500. If your plant
                          arrives damaged, please contact us within 24 hours
                          with photos for a replacement or refund. Returns of
                          healthy plants are accepted within 7 days, with a 15%
                          restocking fee.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-detailed-reviews">
        <div className="container">
          <div className="d-padding">
            {Reviews?.length > 0 && (
              <>
                <div className="reiew-heading">
                  <h3>Customer Reviews</h3>
                </div>
                <div className="customer-review-card">
                  <div className="row">
                    {Reviews.map((review) => (
                      <div className="col-4">
                        <div className="review-card" key={review?.id}>
                          <div className="review-card-top">
                            <div className="review-avatar">
                              {" "}
                              {review?.user_name?.charAt(0)?.toUpperCase()}
                            </div>
                            <div className="name-stars">
                              <div className="reviewer-name">
                                <h5>{review.user_name}</h5>
                              </div>
                              <div className="reviewer-stars">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => {
                                    const starValue = i + 1;
                                    return (
                                      <i
                                        key={starValue}
                                        className="bi bi-star-fill me-1"
                                        style={{
                                          fontSize: "1.5rem",
                                          cursor: "pointer",
                                          color:
                                            starValue <= review.rating
                                              ? "#ffc107"
                                              : "#ccc",
                                          transition: "color 0.2s",
                                        }}
                                      />
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="review-card-bottom">
                            <p>{review.comment}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            {isLoggedIn ? (
              <div className="customer-review">
                <div className="review-star-comment">
                  <textarea
                    name=""
                    id=""
                    value={optionalComment}
                    onChange={(e) => {
                      setoptionalComment(e.target.value);
                    }}
                    placeholder="Enter your Review..."
                  ></textarea>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => {
                      const starValue = i + 1;
                      return (
                        <i
                          key={starValue}
                          className="bi bi-star-fill me-1"
                          style={{
                            fontSize: "1.5rem",
                            cursor: "pointer",
                            color:
                              starValue <= (hover || rating)
                                ? "#ffc107"
                                : "#ccc",
                            transition: "color 0.2s",
                          }}
                          onClick={() => {
                            setRating(starValue);
                          }}
                          onMouseEnter={() => setHover(starValue)}
                          onMouseLeave={() => setHover(0)}
                        />
                      );
                    })}
                  </div>
                </div>
                <div className="add-review">
                  <button onClick={() => addReview()}>Add Review</button>
                </div>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </section>

      <Toast ref={toastTopCenter} position="top-right" />
      <Toast ref={toastTopRight} position="top-center" />
      <Footer />
    </>
  );
};

export default ProductPage;
