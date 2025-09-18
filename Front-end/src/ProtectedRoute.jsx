import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

const ProtectedRoute = ({ children, openLoginModal }) => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const location = useLocation();

  useEffect(() => {
    if (!isLoggedIn && openLoginModal) {
      openLoginModal();
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return null; // Render nothing (or maybe a loader) while modal is open
  }

  return children;
};

export default ProtectedRoute;
