import React, { useRef } from "react";
import "./Cart.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { NavLink, Link } from "react-router";
import { Toast } from "primereact/toast";
import { useState, useEffect } from "react";

const Cart = () => {
  const [cartProducts, setcartProducts] = useState([]);
  const [total, settotal] = useState();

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

  useEffect(() => {
    fetchCartProducts();
  }, []);

  const fetchCartProducts = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/fetch_cart", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (res.status == 200) {
      const data = await res.json();
      settotal(data.total);
      setcartProducts(data.cart);
    } else if (res.status == 400) {
      settotal(0);
      setcartProducts([]);
      console.log("not have an data ");
    } else {
      console.log("server Error");
    }
  };

  const handleQuantityChange = async (id, operation, quantity) => {
    if (operation === "del") {
      const confirmed = confirm("are you sure want to delete");
      if (!confirmed) return;
    }
    if (operation === "-" && quantity === 1) return;

    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/handlequantity_change",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: id,
            opr: operation,
          }),
        }
      );

      if (res.status == 200) {
        if (operation == "del") {
          showMessage(toastTopRight, "Deletion done succesfully ", "success");
        }
        fetchCartProducts();
      } else if (res.status == 304) {
        if (operation == "+") {
          showMessage(toastTopRight, "Out of Stock", "warn");
        }
      } else {
        showMessage(toastTopRight, "Error at handling quantity ", "error");
        console.log("Error at handling quantity");
      }
    } catch (err) {
      console.log("Server Error at handling quantity change");
    }
  };

  return (
    <>
      <Navbar />
      <section className="cart-sec">
        <div className="container d-padding">
          <div className="cart-top">
            <div className="catalog-router">
              <NavLink to="/" className="nav-link">
                HOME
              </NavLink>
              <i className="bi bi-chevron-right"></i>
              <span className="catalog-selected"> CART</span>
            </div>

            <div className="checkout-cart">
              <h5>{total}</h5>
              <button className="cus-button">CHECKOUT </button>
            </div>
          </div>

          <div className="cart-table">
            <table>
              <tbody>
                <tr>
                  <th className="width-20">Product Name</th>
                  <th className="width-20">Quantity</th>
                  <th className="width-20">image </th>
                  <th className="width-10">price</th>
                  <th className="width-10">Total price</th>
                  <th className="width-10">Delete</th>
                  <th className="width-10">Buy</th>
                </tr>

                {cartProducts.map((product, index) => (
                  <tr key={""}>
                    <td>{product?.name}</td>
                    <td>
                      <div className="cart-counter">
                        <button
                          onClick={() =>
                            handleQuantityChange(
                              product?.id,
                              "-",
                              product?.quantity
                            )
                          }
                        >
                          −
                        </button>
                        <p>{product?.quantity}</p>
                        <button
                          onClick={() => handleQuantityChange(product?.id, "+")}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>
                      <img
                        src={`http://localhost:8000${product?.image}`}
                        alt=""
                      />
                    </td>
                    <td>{product?.price}</td>
                    <td>{product?.total}</td>
                    <td>
                      <i
                        className="bi bi-trash"
                        onClick={() => handleQuantityChange(product?.id, "del")}
                      ></i>
                    </td>
                    <td>
                      <Link to={`/cart/${product?.id}`}>
                        <i class="bi bi-bag-fill"></i>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Footer />
      <Toast ref={toastTopCenter} position="top-center" />
      <Toast ref={toastTopRight} position="top-right" />
    </>
  );
};

export default Cart;
