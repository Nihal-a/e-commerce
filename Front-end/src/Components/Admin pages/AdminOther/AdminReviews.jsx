import React from "react";
import AdminSidebar from "./AdminSidebar";
import "./AdminStyling.css"

const AdminReviews = () => {
  return (
   <>
      <div className="row">
        <div className="col-2">
          {" "}
          <AdminSidebar />
        </div>

        <div className="col-10"></div>
      </div>
    </>
  );
};

export default AdminReviews;
