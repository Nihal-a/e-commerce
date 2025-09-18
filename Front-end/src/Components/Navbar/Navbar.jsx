import React from "react";
import "./Navbar.css";
import { useEffect, useState, useRef } from "react";
import AuthModal from "../Login&Signup/AuthModal";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../Redux/AuthReducer";
import Profile from "./Profile";
import Cookies from "universal-cookie";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { userName } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const cookie = new Cookies();
  const dispatch = useDispatch();
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 5;
      setScrolled(isScrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoutFunction = () => {
    ["access", "refresh", "user_id"].forEach((c) =>
      cookie.remove(c, { path: "/" })
    );
    dispatch(logout());

    navigate("/");
  };

  const loginModalShow = () => {
    console.log("okokokkkkkkkk");
    if (buttonRef.current) {
      buttonRef.current.click();
    }
  };

  // const isLogged
  return (
    <>
      <nav
        className="navbar navbar-expand-xl fixed-top "
        style={{
          transition: "0.3s ease",
          backgroundColor: scrolled ? "#f7e9daa5" : "transparent",
        }}
      >
        <div className="container">
          <Link to="/">Brand Name or icon</Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav gap-3 align-items-center">
              <NavLink to="/" className="nav-link">
                <li className="nav-item">HOME</li>
              </NavLink>
              {isLoggedIn ? (
                <NavLink to="/catalog" className="nav-link">
                  <li className="nav-item">CATALOG</li>
                </NavLink>
              ) : (
                <button
                  className="nav-link btn btn-link"
                  onClick={loginModalShow}
                >
                  <li className="nav-item">CATALOG</li>
                </button>
              )}
              <NavLink to="/service" className="nav-link">
                <li className="nav-item">SERVICES</li>
              </NavLink>
              {/* <NavLink to="/shop" className="nav-link">
                <li className="nav-item">SHOP</li>
              </NavLink> */}
              <NavLink to="/aboutus" className="nav-link">
                <li className="nav-item">ABOUT US</li>
              </NavLink>
            </ul>
            <div className="login-cart-div d-flex gap-3 align-items-center">
              {!isLoggedIn ? (
                <>
                  <button
                    type="button"
                    className="login-button"
                    data-bs-toggle="modal"
                    data-bs-target="#AuthModal"
                  >
                    <i className="bi bi-person"></i>
                    Login
                  </button>
                </>
              ) : (
                <>
                  <div className="dropdown">
                    <button
                      className="dropdown-button"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <i className="bi bi-person"></i>
                      {userName}
                    </button>
                    <ul className="dropdown-menu">
                      <li>
                        <button
                          type="button"
                          className="profile-button"
                          data-bs-toggle="modal"
                          data-bs-target="#ProfileModal"
                        >
                          <i class="bi bi-person-circle"></i>Profile
                        </button>
                      </li>

                      <li>
                        <Link to="/cart">
                          <i className="pi pi-shopping-cart"></i>Cart
                        </Link>
                      </li>
                      <li>
                        <button className="" onClick={logoutFunction}>
                          <i className="bi bi-box-arrow-left"></i>Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        {/* </div> */}
      </nav>
      <button
        ref={buttonRef}
        type="button"
        className="d-none"
        data-bs-toggle="modal"
        data-bs-target="#AuthModal"
      ></button>
      <AuthModal />
      <Profile />
    </>
  );
};

export default Navbar;
