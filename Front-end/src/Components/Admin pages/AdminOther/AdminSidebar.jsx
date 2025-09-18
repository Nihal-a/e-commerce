import React from "react";
import "./AdminStyling.css";

import { NavLink } from "react-router-dom";

const AdminHome = () => {
  return (
    <>
      <section className="admin-home-section">
        <div className="admin-main-div">
          <div className=" sidebar">
            <h6>Flower and go</h6>
            <div className="row-line"></div>
            <div className="sidebar-selections">
              <div className="ad-home ">
                <NavLink to="/admin/home" className="nav-select">
                  <h6 className="nav-item">
                    <i className="bi bi-house"></i> Home
                  </h6>
                </NavLink>
              </div>
              {/* <div className="ad-reviews">
                <NavLink to="/admin/reviews" className="nav-select">
                  <h6 className="nav-item">
                    <i className="bi bi-cup-straw"></i> Reviews
                  </h6>
                </NavLink>
              </div> */}
              <div className="ad-Productpage">
                <NavLink to="/admin/product" className="nav-select">
                  <h6 className="nav-item">
                    <i className="bi bi-app"></i> Product Page
                  </h6>
                </NavLink>
              </div>
              <div className="ad-category">
                <NavLink to="/admin/category" className="nav-select">
                  <h6 className="nav-item">
                    <i className="bi bi-basket"></i> Catagory
                  </h6>
                </NavLink>
              </div>

              <div className="ad-orders">
                <NavLink to="/admin/orders" className="nav-select">
                  <h6 className="nav-item">
                    <i className="bi bi-cart-fill"></i> Orders
                  </h6>
                </NavLink>
              </div>
              <div className="ad-users">
                <NavLink to="/admin/users" className="nav-select">
                  <h6 className="nav-item">
                    <i className="bi bi-people"></i> Users
                  </h6>
                </NavLink>
              </div>
              <div className="ad-coupencode">
                <NavLink to="/admin/coupen" className="nav-select">
                  <h6 className="nav-item">
                    <i className="bi bi-card-checklist"></i> Coupen Code
                  </h6>
                </NavLink>
              </div>
            </div>
            <div className="row-line"></div>
            <div className="admin-logout">
              <h6>
                <i className="bi bi-box-arrow-left"></i> LOGOUT
              </h6>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AdminHome;
