import React from "react";
import "./ProductCard.css";
import { useState } from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import Cookies from "universal-cookie";

const ProductCard = ({ product }) => {
  const cookie = new Cookies();
  const user_id = cookie.get("user_id");
  const [isFavourite, setisFavourite] = useState();
  const { isLoggedIn } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isLoggedIn) {
      try {
        const fetchFavourite = async () => {
          const res = await fetch("http://127.0.0.1:8000/api/fetchFavourite", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              
            },
            body: JSON.stringify({
              user_id: cookie.get("user_id"),
              product_id: product?.id,
            }),
          });

          if (res.status == 200) {
            const data = await res.json();
            setisFavourite(data.isFavourite);
          }
        };

        fetchFavourite();
      } catch (err) {
        alert("Server Error");
      }
    }
  }, [isLoggedIn, user_id]);

  const handleFavourite = async (e) => {
    e.stopPropagation();
    e.preventDefault();

    try {
      const user_id = cookie.get("user_id");
      const res = await fetch("http://127.0.0.1:8000/api/setfavourite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_id: user_id, product_id: product?.id }),
      });

      if (res.status === 200) {
        const data = await res.json();
        setisFavourite(data.isFavourite);
      }
    } catch (err) {
      alert("Server error");
    }
  };
  return (
    <div key={product?.id} className="fp-product-card">
      <div className="favourite">
        <i
          className={isFavourite ? "bi bi-heart-fill" : "bi bi-heart"}
          onClick={(e) => handleFavourite(e)}
        ></i>
      </div>
      <div className="main-card">
        <div className="card-img">
          <img
            src={`http://localhost:8000${product.product_image}`}
            alt={product?.product_name}
          />
        </div>
        <div className="name-price-div">
          <div className="product-name">
            <p>{product?.product_name}</p>
          </div>
          <div className="product-price">
            <h6>{product?.product_price}₹</h6>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
