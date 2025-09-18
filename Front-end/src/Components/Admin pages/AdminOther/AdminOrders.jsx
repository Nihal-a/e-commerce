import React from "react";
import AdminSidebar from "./AdminSidebar";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";

const AdminOrders = () => {
  const [orders, setorders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    FetchOrders();
  }, []);

  const FetchOrders = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/fetch_orders", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.status == 200) {
      const data = await res.json();
      setorders(data);
      console.log(data);
    }
  };

  const ApproveOrder = async (orderdetails, order_id, product, quantity) => {
    console.log(orderdetails);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/approve_order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderdetails: orderdetails,
          order_id: order_id,
          product_id: product,
          quantity: quantity,
        }),
      });
      if (res.status == 200) {
        alert("okok");
        FetchOrders();
      }
    } catch (err) {
      alert("Server error at confirm order");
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
              <h1>Orders</h1>
              <div className="addbutton">
                <Link to="/admin/coupen/addcoupen">
                  <div className="cus-button">
                    <h6>Add order</h6>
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
                      <th>Order </th>
                      <th>Placed on</th>
                    </tr>
                    {orders.map((orderdetails, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{orderdetails?.id}</td>
                        <td>{orderdetails?.order?.payment}</td>
                        <td>{orderdetails?.is_approved}</td>
                        <td>
                          <i
                            className={
                              orderdetails?.is_approved
                                ? "bi bi-shield-fill-check"
                                : "bi bi-shield-check"
                            }
                            onClick={() =>
                              ApproveOrder(
                                orderdetails?.id,
                                orderdetails?.order?.id,
                                orderdetails?.product?.id,
                                orderdetails?.quantity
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

export default AdminOrders;
