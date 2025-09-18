import React from "react";
import "./CheckOut.css";

import { NavLink } from "react-router";
import { useParams } from "react-router";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import Cookies from "universal-cookie";
import { Toast } from "primereact/toast";

const AddAdress = () => {
  const [address, setaddress] = useState();
  const [name, setname] = useState();
  const [pincode, setpincode] = useState();
  const [state_dist, setstate_dist] = useState();

  const { id } = useParams();
  const navigate = useNavigate();
  const { addressid } = useParams();
  const cookie = new Cookies();
  const user_id = cookie.get("user_id");

  const toastTopCenter = useRef(null);
  const toastTopRight = useRef(null);

  const showMessage = (ref, message, severity) => {
    ref.current.show({
      severity: severity,
      summary: severity,
      detail: message,
      life: 1500,
    });
  };

  useEffect(() => {
    if (addressid) {
      handleAddress("fetch");
    }
  }, []);

  const handleAddress = async (operation) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/handle_address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          address_id: addressid,
          id: user_id,
          name: name,
          pincode: pincode,
          address: address,
          state_dist: state_dist,
          opr: operation,
        }),
      });

      if (res.status == 200) {
        if (operation == "fetch") {
          const temp = await res.json();
          console.log(temp.data);
          setaddress(temp.data.address);
          setname(temp.data.name)
          setpincode(temp.data.pincode)
          setstate_dist(temp.data.state_dist)
        }
        if (operation == "add") {
          showMessage(
            toastTopRight,
            "Address Added Successfully..!",
            "success"
          );
          setaddress("");
          setname("");
          setpincode("");
          setstate_dist("");
        }
        if (operation == "update") {
          navigate(`/cart/${id}`);
        }
      } else {
        showMessage(toastTopRight, "Server Error at address adding ", "warn");
      }
    } catch (err) {
      console.log("Server Error at address handling");
    }
  };

  return (
    <>
      <section className="addaddress-sec">
        <div className="container d-padding">
          <div className="top-sec">
            <div className="return-page">
              <NavLink to={`/cart/${id} `}>
                <h4>
                  <i className="bi bi-arrow-left-circle-fill text-dark"></i>
                </h4>
              </NavLink>
            </div>
            <div className="submit-button">
              <button
                type="submit"
                className="cus-button"
                onClick={
                  addressid
                    ? () => handleAddress("update")
                    : () => handleAddress("add")
                }
              >
                {addressid ? "Update Address" : "Add Address"}
              </button>
            </div>
          </div>
          <div className="row">
            <div className="col-6">
              {" "}
              <div className="addaddress-inputs">
                <label htmlFor="name" className="p-1 ps-2">
                  Enter Your Name*
                </label>
                <input
                  name="name"
                  required="true"
                  id="name"
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                />
                <label htmlFor="address" className="p-1 ps-2">
                  Enter Full Address*
                </label>
                <textarea
                  name="address"
                  required="true"
                  id="fulladdress"
                  value={address}
                  onChange={(e) => setaddress(e.target.value)}
                ></textarea>
                <label htmlFor="pincode" className="p-1 ps-2">
                  Enter Your Pincode*
                </label>
                <input
                  name="pincode"
                  required="true"
                  type="number"
                  id="pincode"
                  value={pincode}
                  onChange={(e) => setpincode(e.target.value)}
                />
                <label htmlFor="state_dist" className="p-1 ps-2">
                  Enter Your district and state*
                </label>
                <input
                  name="state_dist"
                  required="true"
                  id="state_dist"
                  value={state_dist}
                  onChange={(e) => setstate_dist(e.target.value)}
                />
              </div>
            </div>
            <div className="col-6"> </div>
          </div>
        </div>
      </section>
      <Toast ref={toastTopCenter} position="top-center" />
      <Toast ref={toastTopRight} position="top-right" />
    </>
  );
};

export default AddAdress;
