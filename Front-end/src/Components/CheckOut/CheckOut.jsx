import React from "react";
import "./CheckOut.css";
import { useParams } from "react-router";
import Navbar from "../Navbar/Navbar";
import { NavLink, Link } from "react-router";
import Cookies from "universal-cookie";
import { useNavigate } from "react-router";
import { Toast } from "primereact/toast";
import { useState, useEffect, useRef } from "react";

const CheckOut = () => {
  const [addresses, setaddresses] = useState([]);
  const [buyDeatials, setbuyDeatials] = useState(null);
  const [productDetails, setproductDetails] = useState(null);
  const [selectAddress, setselectAddress] = useState(false);
  const [coupenCode, setcoupenCode] = useState();
  const [paymentMethod, setpaymentMethod] = useState();
  const [defualtAddress, setdefualtAddress] = useState();
  const [after_discount, setafter_discount] = useState({
    discount_price: "",
    final_price: "",
    is_valid: "",
    coupen_code: "",
  });

  const { id } = useParams();
  const cookie = new Cookies();
  const user_id = cookie.get("user_id");
  const navigate = useNavigate();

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
    FetchAddress();
    fetchBuyProducts();
  }, []);

  useEffect(() => {
    const selectedExists = addresses.some((address) => address.selected);
    setselectAddress(selectedExists);
    addresses.map((address) => {
      address.selected ? setdefualtAddress(address.address) : "";
    });
  }, [addresses]);

  const fetchBuyProducts = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/fetchbuy_products", {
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
        setbuyDeatials(data.cart);
        setproductDetails(data.product[0]);
      } else {
        console.log("Error at product fetching");
      }
    } catch (err) {
      console.log("Server Error at product fetching");
    }
  };

  const FetchAddress = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/handle_address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: user_id,
          opr: "get",
        }),
      });

      if (res.status == 200) {
        const data = await res.json();
        console.log(data);
        setaddresses(data.addresses);
      } else {
        console.log("Error at handling address");
      }
    } catch (err) {
      console.log("Server Error at address   feteching handling");
    }
  };

  const handleAdressChange = async (id, opr) => {
    confirm(
      opr == "delete"
        ? "Are you Sure Want To delete ?"
        : "Set Address as defualt?"
    );
    {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/handle_address", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            address: id,
            opr: opr,
          }),
        });

        if (res.status == 200) {
          if (opr == "delete") {
            showMessage(toastTopRight, "Deletion done succesfully ", "success");
            FetchAddress();
          } else {
            FetchAddress();
          }
        } else {
          console.log("Error at any handling address");
        }
      } catch (err) {
        alert("Server Error at address handling or address defualt");
      }
    }
  };

  const handlePromoCode = async () => {
    try {
      console.log("okok coupen");
      const res = await fetch("http://127.0.0.1:8000/api/handle_promocode", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          coupen: coupenCode,
          cart_product_id: id,
        }),
      });

      if (res.status == 200) {
        const data = await res.json();
        console.log(data);
        setafter_discount((prev) => ({
          ...prev,
          is_valid: true,
          final_price: data.final_price,
          discount_price: data.discount_amount,
          coupen_code: data.coupen,
        }));
        showMessage(toastTopRight, "Coupen code valid", "success");
        alert("coupen code valid");
      } else if (res.status == 400) {
        showMessage(toastTopRight, "Coupen code doesn't exists", "warn");
      }
    } catch (err) {
      console.log("Server Error at coupen handling");
    }
  };

  const handleBuyProduct = async () => {
    if (!paymentMethod) {
      showMessage(toastTopRight, "Please select a payment method", "warn");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/buy_products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user_id,
          delivery_address: defualtAddress,
          payment_mode: paymentMethod,
          coupen: after_discount.coupen_code,
          total_price: buyDeatials.total_price,
          discount_amount: after_discount.discount_price,
          final_price: after_discount.final_price,
        }),
      });

      if (res.status == 200) {
        const data = await res.json();
        try {
          const res = await fetch("http://127.0.0.1:8000/api/setOrderDetails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              order_id: data.order_id,
              product_id: buyDeatials.product,
              quantity: buyDeatials.quantity,
              cart_id: id,
              payment: paymentMethod,
            }),
          });
          if (res.status == 200) {
            showMessage(
              toastTopCenter,
              "product purchased succesfully",
              "success"
            );
            navigate("/cart");
          }
        } catch (err) {
          console.log("Server Error at Adding buy details");
        }
      }
    } catch (err) {
      console.log("Server Error at Buy Products");
    }
  };

  const handleCOD = () => {
    if (!selectAddress) {
      showMessage(toastTopRight, "Please Select a address to COD", "warn");
    } else {
      setpaymentMethod("cod");
    }
  };
  const handleRazorPay = () => {
    setpaymentMethod("razorpay");
  };

  return (
    <>
      <Navbar />
      <section className="checkout-sec">
        <div className="container d-padding">
          <div className="catalog-router">
            <NavLink to="/" className="nav-link">
              HOME
            </NavLink>
            <i className="bi bi-chevron-right"></i>
            <NavLink to="/cart" className="nav-link">
              CART
            </NavLink>
            <i className="bi bi-chevron-right"></i>
            <span className="catalog-selected"> CHECKOUT</span>
          </div>
          <div className="checkout-detials">
            <div className="row">
              <div className="col-6">
                <div className="address-box">
                  <div className="head">
                    <h5> DELIVERY ADDRESS</h5>
                  </div>
                  <div className="full-address">
                    {addresses.map((address) => (
                      <div key={address?.id}>
                        <div
                          className={
                            address?.selected
                              ? "address-div defualtadderess"
                              : "address-div"
                          }
                        >
                          <div className="single-addess">
                            <p>{address.address}</p>
                          </div>

                          <div className="delete-update-address">
                            <i
                              className={
                                address.selected
                                  ? "bi bi-check-circle-fill"
                                  : "bi bi-check-circle"
                              }
                              onClick={() => {
                                handleAdressChange(
                                  address?.id,
                                  "defualtaddress"
                                );
                              }}
                            ></i>
                            <i
                              className="bi bi-trash3"
                              onClick={() =>
                                handleAdressChange(address.id, "delete")
                              }
                            ></i>
                            <Link
                              to={`/cart/${id}/updateaddress/${address.id}`}
                            >
                              <i className="bi bi-pencil"></i>
                            </Link>
                          </div>
                        </div>

                        <div className="underline"></div>
                      </div>
                    ))}
                  </div>
                  <div className="add-address">
                    <Link to={`/cart/${id}/addaddress`}>
                      <button className="cus-button">
                        <i className="bi bi-plus-circle-dotted"> </i>
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-3">
                {" "}
                <div className="product-box">
                  <div className="head">
                    <h5> PRODUCT DETAILS</h5>
                  </div>
                  <div className="full-product">
                    <div className="image-preview">
                      <img
                        src={`http://localhost:8000${productDetails?.image}`}
                        alt=""
                      />
                      <h5>{productDetails?.name}</h5>
                    </div>
                    <div className="underline"></div>
                    <div className="product-details">
                      <div className="row">
                        <div className="col-9">Quantity</div>
                        <div className="col-3">
                          <p>{buyDeatials?.quantity}</p>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-9">Price</div>
                        <div className="col-3">
                          <p>{productDetails?.price}</p>
                        </div>
                      </div>
                      <div className="underline"></div>
                      <div className="row">
                        <div className="col-9">Total Price</div>
                        <div className="col-3">
                          <p>{buyDeatials?.total_price}</p>
                        </div>
                      </div>
                      {after_discount.is_valid && (
                        <>
                          <div className="row">
                            <div className="col-9">Discounted Price</div>
                            <div className="col-3">
                              <p style={{ color: "green" }}>
                                -{after_discount.discount_price}
                              </p>
                            </div>

                            <div className="underline"></div>
                          </div>
                          <div className="row">
                            <div className="col-9">Final Price</div>
                            <div className="col-3">
                              <p style={{ color: "green" }}>
                                {after_discount.final_price}
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-3">
                <div className="promo-box">
                  <div className="head">
                    <h5>ORDER SUMMARY</h5>
                  </div>
                  <div className="paymentselect">
                    <h5>Promo Code</h5>
                    <div className="promocode-input">
                      <input
                        type="text"
                        placeholder="Enter your promo code"
                        value={coupenCode}
                        onChange={(e) => setcoupenCode(e.target.value)}
                      />
                      <button className="apply" onClick={handlePromoCode}>
                        Apply
                      </button>
                    </div>

                    {after_discount.is_valid && (
                      <div className="display_coupen row">
                        <div className="col-8">
                          {after_discount.coupen_code}
                        </div>
                        <div className="col-2">
                          <p>delete</p>
                        </div>
                        <div className="col-1"></div>
                      </div>
                    )}

                    <div className="payment-option cod">
                      <input
                        type="radio"
                        name="pay"
                        checked={paymentMethod == "cod"}
                        onClick={() => handleCOD()}
                      />
                      <label htmlFor="COD">COD</label>
                    </div>

                    <div className="payment-option razerpay">
                      <input
                        type="radio"
                        name="pay"
                        checked={paymentMethod == "razorpay"}
                        onClick={() => handleRazorPay()}
                      />
                      <label htmlFor="Razerpay">Razor pay</label>
                    </div>
                    <div className="buy">
                      <button onClick={handleBuyProduct}>BUY</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Toast ref={toastTopCenter} position="top-center" />
      <Toast ref={toastTopRight} position="top-right" />
    </>
  );
};

export default CheckOut;
