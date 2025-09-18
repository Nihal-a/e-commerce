import { Routes, Route } from "react-router-dom";

import Home from "./Components/Home/Home";
import Catalog from "./Components/Catalog/Catalog";
import ProductPage from "./Components/Productdetail/Productpage";
import Cart from "./Components/Cart/Cart";
import Service from "./Components/Service/Service";
import Admin from "./Components/Admin pages/Admin-login/Admin";
import AdminHome from "./Components/Admin pages/AdminOther/AdminHome";
import AdminReviews from "./Components/Admin pages/AdminOther/AdminReviews";
import AdminCoupen from "./Components/Admin pages/AdminOther/AdminCoupen";
import AdminOrders from "./Components/Admin pages/AdminOther/AdminOrders";
import AdminProduct from "./Components/Admin pages/AdminOther/AdminProduct";
import AdminUsers from "./Components/Admin pages/AdminOther/AdminUsers";
import Addproducts from "./Components/Admin pages/AdminOther/addproducts";
import AddCategory from "./Components/Admin pages/AdminOther/AddCategory";
import AdminCategory from "./Components/Admin pages/AdminOther/AdminCategory";
import ShowMoreImages from "./Components/Admin pages/AdminOther/ShowMoreImages";
import AuthModal from "./Components/Login&Signup/AuthModal";
import Cookies from "universal-cookie";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "./Components/Redux/AuthReducer";
import CheckOut from "./Components/CheckOut/CheckOut";
import AddAdress from "./Components/CheckOut/AddAdress";
import AddCoupen from "./Components/Admin pages/AdminOther/AddCoupen";

const App = () => {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const cookie = new Cookies();

  const getRefreshToken = async () => {
    const refreshToken = cookie.get("refresh");

    if (!refreshToken) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/api/token/refresh/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refresh: refreshToken }),
      });
      if (res.status == 200) {
        const data = await res.json();

        if (data.access) {
          cookie.set("access", data.access, {
            path: "/",
            secure: true,
            sameSite: "strict",
          });
        }

        if (data.refresh) {
          cookie.set("refresh", data.refresh, {
            path: "/",
            // secure: true,
            sameSite: "strict",
          });
        }
        if (!cookie.get("user_id") && data.user_id) {
          cookie.set("user_id", data.user_id, {
            path: "/",
            // secure: true,
            sameSite: "strict",
          });
        }

        dispatch(login());
      } else {
        clearSession();
      }
    } catch (err) {
      clearSession();
    }
  };

  const clearSession = () => {
    ["access", "refresh", "user_id"].forEach((c) =>
      cookie.remove(c, { path: "/" })
    );
    dispatch(logout());
  };

  useEffect(() => {
    getRefreshToken();
  }, []);

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/:id"
          element={isLoggedIn ? <ProductPage /> : <AuthModal />}
        />

        <Route path="/catalog" element={<Catalog />} />
        <Route path="/catalog/:id" element={<ProductPage />} />

        <Route
          path="/service"
          element={isLoggedIn ? <Service /> : <AuthModal />}
        />

        {/* <Route path="/aboutus" element={<Catalog />} /> */}

        <Route path="/cart" element={<Cart />} />
        <Route path="/cart/:id" element={<CheckOut />} />
        <Route path="/cart/:id/addaddress" element={<AddAdress />} />
        <Route
          path="/cart/:id/updateaddress/:addressid"
          element={<AddAdress />}
        />

        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/home" element={<AdminHome />} />

        <Route path="/admin/category" element={<AdminCategory />} />
        <Route path="/admin/category/addcategory" element={<AddCategory />} />
        <Route
          path="/admin/category/updatecategory/:id"
          element={<AddCategory />}
        />

        <Route path="/admin/Product" element={<AdminProduct />} />
        <Route path="/admin/product/addproduct" element={<Addproducts />} />
        <Route
          path="/admin/product/updateproduct/:id"
          element={<Addproducts />}
        />
        <Route path="/admin/product/:id" element={<ShowMoreImages />} />

        <Route path="/admin/coupen" element={<AdminCoupen />} />
        <Route path="/admin/coupen/addcoupen" element={<AddCoupen />} />
        <Route path="/admin/coupen/updatecoupen/:id" element={<AddCoupen />} />

        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/reviews" element={<AdminReviews />} />

        <Route path="/admin/users" element={<AdminUsers />} />
      </Routes>
    </div>
  );
};

export default App;
