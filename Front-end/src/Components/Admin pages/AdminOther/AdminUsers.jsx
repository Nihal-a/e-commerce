import React from "react";
import "./AdminStyling.css";
import AdminSidebar from "./AdminSidebar";
import { Link } from "react-router";
import { useState, useEffect } from "react";

const AdminUsers = () => {
  const [users, setusers] = useState([]);

  useEffect(() => {
    FetchUsers();
  }, []);

  const FetchUsers = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/getall_users", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();

    setusers(data.ser);
    // setcategoryCount(data.ser);
  };

  const Block_unBlockUser = async (user_id, is_blocked) => {
    if (
      confirm(
        is_blocked
          ? "Are you sure want to unblock the user"
          : "Are you sure want to block the user "
      )
    ) {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/block_unblockuser", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ user_id: user_id }),
        });
        if (res.status == 200) {
          FetchUsers();
          alert(is_blocked ? "User unblocked.!!" : "User Blocked.!! ");
        } else {
          alert("Process not done.");
        }
      } catch (err) {
        alert("Server Error");
      }
    }
  };

  return (
    <>
      <div className="row">
        <div className="col-2">
          <AdminSidebar />
        </div>

        <div className="col-10">
          <div className="heading">
            <h1>User Profiles</h1>
            <div className="addbutton"></div>
          </div>
          <div className="category-view">
            {/* <h5>Total Number of Catagory : {categoryCount} </h5> */}
            <div className="product-table">
              <table>
                <tbody>
                  <tr>
                    <th>No.</th>
                    <th>User Name</th>
                    <th>User Avatar</th>
                    <th>User Email</th>
                    <th></th>
                  </tr>
                  {users.map((user, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{user.name}</td>
                      <td>User Avatar</td>
                      <td>{user.email}</td>
                      <td>
                        {user.is_blocked ? (
                          <i
                            className="bi bi-person-check"
                            onClick={() =>
                              Block_unBlockUser(user.id, user.is_blocked)
                            }
                          >
                            <small>
                              {user.is_blocked
                                ? " Unblock User "
                                : " Block User"}
                            </small>
                          </i>
                        ) : (
                          <i
                            className="bi bi-person-fill-slash"
                            onClick={() =>
                              Block_unBlockUser(user.id, user.is_blocked)
                            }
                          >
                            <small>
                              {user.is_blocked
                                ? " Unblock User "
                                : " Block User"}
                            </small>
                          </i>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminUsers;
