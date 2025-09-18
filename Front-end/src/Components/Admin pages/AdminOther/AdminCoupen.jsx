import React from "react";
import "./AdminStyling.css";
import AdminSidebar from "./AdminSidebar";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";

const AdminCoupen = () => {
  const [coupens, setcoupen] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    FetchCoupen();
  }, []);

  const FetchCoupen = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/fetch_coupen", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.status == 200) {
      const data = await res.json();
      setcoupen(data);
    }
  };

  const DeleteCoupen = async (id) => {
    if (confirm("Are You Sure Want To Delete..?")) {
      const res = await fetch("http://127.0.0.1:8000/api/delete_coupen", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: id }),
      });
      if (res.status == 200) {
        alert("deletion done succesfully");
        FetchCoupen();
      }
    }
  };
  return (
    <>
      <section className="admin-product-sec">
        <div className="row">
          <div className="col-2">
            <AdminSidebar />
          </div>
          <div className="col-10">
            <div className="heading">
              <h1>Coupen</h1>
              <div className="addbutton">
                <Link to="/admin/coupen/addcoupen">
                  <div className="cus-button">
                    <h6>Add Coupen</h6>
                  </div>
                </Link>
              </div>
            </div>
            <div className="category-view">
              <div className="product-table">
                <table>
                  <tbody>
                    <tr>
                      <th>No.</th>
                      <th>Coupen Code</th>
                      <th>Discount Amount</th>
                    </tr>
                    {coupens.map((coupen, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{coupen?.coupen_code}</td>
                        <td>{coupen?.percentage}</td>

                        <td>
                          <i
                            className="bi bi-trash3 delete"
                            onClick={() => DeleteCoupen(coupen?.id)}
                          ></i>
                        </td>

                        <td>
                          <i
                            className="bi bi-pencil edit"
                            onClick={() =>
                              navigate(
                                `/admin/coupen/updatecoupen/${coupen?.id}`
                              )
                            }
                          ></i>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AdminCoupen;
