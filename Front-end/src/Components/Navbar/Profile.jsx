import React from "react";
import "./Navbar.css";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "universal-cookie";

const Profile = () => {
  const [userData, setuserData] = useState({});

  const [isViewOrders, setViewOrders] = useState(false);
  const [isEditProfile, setisEditProfile] = useState(false);
  const [orders, setorders] = useState([]);
  const [userName, setuserName] = useState();
  const cookie = new Cookies();
  const user_id = cookie.get("user_id");
  const { isLoggedIn } = useSelector((state) => state.auth);

  const FetchUserData = async () => {
    try {
      const access = cookie.get("access");
      const res = await fetch("http://127.0.0.1:8000/api/fetchuser_data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_id: user_id }),
      });
      if (res.status == 200) {
        const data = await res.json();
        console.log(data);
        setuserData(data);
        setuserName(data.name);
      } else alert("not ok at fetchon gdata");
    } catch (err) {
      console.log("server error at fetching user data at profile modal");
    }
  };

  const FetchOrderDetails = async () => {
    try {
      const access = cookie.get("access");
      const res = await fetch(
        "http://127.0.0.1:8000/api/fetchuser_orderdetails",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ user_id: user_id }),
        }
      );
      if (res.status == 200) {
        const data = await res.json();
        console.log(data);
        setorders(data.ser);
      } else alert("not ok at fetching order details");
    } catch (err) {
      console.log("server error at fetching user data at profile modal");
    }
  };

  const update_profile = async () => {
    console.log("ok");
    if (userData.name.length < 3) {
      alert("must be 3 letter");
    }
    if (!userData?.email) {
      alert("Email is required");
    } else if (!/\S+@\S+\.\S+/.test(userData?.email)) {
      alert("Email is invalid");
    }
    try {
      const access = cookie.get("access");
      const res = await fetch("http://127.0.0.1:8000/api/update_profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userdata: userData, user_id: user_id }),
      });

      const data = await res.json();
      if (res.status == 200) {
        alert(data.msg);
        FetchUserData();
      } else if (res.status == 400) {
        alert(data.msg);
      } else alert("not ok at update profilr");
    } catch (err) {
      console.log("server error at fetching user data at profile modal");
    }
  };

  const handleViewOrders = async () => {
    setViewOrders(true);
    FetchOrderDetails();
  };

  useEffect(() => {
    {
      isLoggedIn ? FetchUserData() : "";
    }
  }, [user_id]);
  return (
    <>
      <div
        className="modal fade"
        id="ProfileModal"
        tabIndex="-1"
        aria-labelledby="ProfileModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog profile-modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body p-0">
              {!isViewOrders ? (
                <div className="row auth-modal-row  profile-row-first g-0">
                  <div className="col-4 profile-avatar">
                    <div className="profile-pic">okok</div>
                    <div className="profile-user-name">
                      <p>{userName}</p>
                    </div>

                    <button
                      className="edit-profile"
                      onClick={() => setisEditProfile(true)}
                    >
                      Edit Profile
                    </button>
                    <button className="edit-profile" onClick={handleViewOrders}>
                      View orders
                    </button>
                  </div>
                  <div className="col-8 profile-content">
                    <button
                      id="closeModalBtn"
                      type="button"
                      className="btn-close float-end "
                      data-bs-dismiss="modal"
                      onClick={() => {
                        setisEditProfile(false),
                          setuserData({}),
                          setuserName("");
                      }}
                    ></button>
                    <div className="profile-details ">
                      {!isEditProfile ? (
                        <div className="profile-user-names">
                          <label htmlFor="name">
                            <small>Name*</small>
                          </label>
                          <input
                            className="first-name"
                            value={userData.name}
                            disabled
                          />
                        </div>
                      ) : (
                        <div className="profile-user-names">
                          <label htmlFor="name">
                            <small>Name*</small>
                          </label>
                          <input
                            className="first-name"
                            value={userData.name}
                            onChange={(e) =>
                              setuserData((prev) => ({
                                ...prev,
                                name: e.target.value,
                              }))
                            }
                          />
                        </div>
                      )}
                      {!isEditProfile ? (
                        <div className="user-email">
                          <label htmlFor="email">
                            <small>Email*</small>
                          </label>
                          <input type="text" value={userData.email} disabled />
                        </div>
                      ) : (
                        <div className="user-email">
                          <label htmlFor="email">
                            <small>Email*</small>
                          </label>
                          <input
                            type="text"
                            value={userData.email}
                            onChange={(e) =>
                              setuserData((prev) => ({
                                ...prev,
                                email: e.target.value,
                              }))
                            }
                          />
                        </div>
                      )}
                      {isEditProfile ? (
                        <div className="confim-change">
                          <button onClick={() => update_profile()}>
                            confim changes
                          </button>
                          <button
                            onClick={() => {
                              setisEditProfile(false);
                              FetchUserData();
                            }}
                          >
                            discard changes
                          </button>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="row auth-modal-row  profile-row-first g-0">
                  <div className="view-orders">
                    <button onClick={() => setViewOrders(false)}>
                      return to profile
                    </button>
                    <table>
                      <tr>
                        <th>Order ID</th>
                        <th>Product Name</th>
                        <th>quantity</th>
                        <th>Total Price</th>
                      </tr>
                      {orders.map((order) => (
                        <tr>
                          <td>{order.order_no}</td>
                          <td>{order.product}</td>
                          <td>{order.quantity}</td>
                          <td>{order.final_amount}</td>
                        </tr>
                      ))}
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
