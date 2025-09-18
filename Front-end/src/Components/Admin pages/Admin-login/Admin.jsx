import React from "react";
import "./Admin.css";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { admin_login, admin_logout } from "../../Redux/AuthReducer";
import { useNavigate } from "react-router";

const Admin = () => {
  const navigate = useNavigate();
  const [formData, setformData] = useState({
    email: "",
    password: "",
  });

  const dispatch = useDispatch();
  const { isAdminLoggedIn } = useSelector((state) => state.auth);
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAdminLoggedIn) {
      const res = await fetch(" http://127.0.0.1:8000/api/admin_login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ formData }),
      });

      if (res.status == 200) {
        dispatch(admin_login());
         navigate("/admin/home");
      } else if (res.status == 404) {
        alert("email not found");
      } else if (res.status == 403) {
        alert("only admin can ");
      } else {
        alert("invalid credintials");
      }

      // setadminLoggedIn(isAdminLoggedIn);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <section className="admin">
          <div className="container">
            <div className="maindiv">
              <div className="row">
                <div className="col-6">
                  <div className="headdiv">
                    <p>{isAdminLoggedIn}</p>
                    <h2>Admin Panel</h2>
                  </div>
                </div>
                <div className="col-6">
                  <div className="secounddiv">
                    <h1>Admin Login</h1>
                    <p>Enter credentials to login</p>
                    <input
                      type="text"
                      placeholder="Enter ur user name"
                      className="mb-4"
                      value={formData.email}
                      onChange={(e) => {
                        const { value } = e.target;
                        setformData((prev) => ({
                          ...prev,
                          email: value,
                        }));
                      }}
                    />
                    <input
                      type="password"
                      placeholder="Enter ur password"
                      className="mb-4"
                      value={formData.password}
                      onChange={(e) => {
                        const { value } = e.target;
                        setformData((prev) => ({
                          ...prev,
                          password: value,
                        }));
                      }}
                    />
                    <button>Submit</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </form>
    </>
  );
};

export default Admin;
