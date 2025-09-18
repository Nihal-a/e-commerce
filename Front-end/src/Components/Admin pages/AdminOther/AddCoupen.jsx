import "./AdminStyling.css";
import { React, useState, useEffect } from "react";
import { useParams, NavLink, useNavigate } from "react-router";
import FileUploader from "../../Common template/FileUploader/FileUploader";
import csrftoken from "../../Common template/CSRF Token/CsrfToken";

const AddCoupen = () => {
  const [coupenCode, setcoupenCode] = useState();
  const [discountPercentage, setdiscountPercentage] = useState();

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    UpdateCoupendetails();
  }, [id]);

  const AddCoupen = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("coupen", coupenCode);
    payload.append("discount", discountPercentage);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/add_coupen", {
        method: "POST",
        headers: {
          // "Content-Type": "application/json",
          "X-CSRFToken": csrftoken,
        },
        body: payload,
      });
      if (res.status == 200) {
        setcoupenCode("");
        setdiscountPercentage("");
        alert("Coupen Added Succesfully!!");
      } else if (res.status == 400) {
        alert("Already Exsting Coupen");
      }
    } catch (err) {
      alert("Server Error...!!");
    }
  };

  const UpdateCoupen = async (e) => {
    e.preventDefault();

    if (confirm("Are you sure want to update ?")) {
      const payload = new FormData();
      
      payload.append("id", id);
      payload.append("coupen", coupenCode);
      payload.append("discount", discountPercentage);

      try {
        const res = await fetch("http://127.0.0.1:8000/api/update_coupen", {
          method: "POST",
          headers: {
            // "Content-Type": "application/json",
            "X-CSRFToken": csrftoken,
          },
          body: payload,
        });
        if (res.status == 200) {
          navigate("/admin/coupen");
          alert("coupen Updated Succesfully!!");
        } else if (res.status == 400) {
          alert("Updation Error Occured at coupen updation");
        }
      } catch (err) {
        alert("Server Error...!!");
      }
    }
  };

  const UpdateCoupendetails = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/updatecoupen_details", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: id }),
    });
    const data = await res.json();
    console.log(data.ser);
    setcoupenCode(data.ser[0].coupen);
    setdiscountPercentage(data.ser[0].percentage);
  };

  return (
    <>
      <section className="addcategory-sec">
        <div className="container d-padding">
          <div className="addcategory-main-div">
            <form
              onSubmit={id ? UpdateCoupen : AddCoupen}
              className="add-category-form"
            >
              <div className="top-sec">
                <div className="return-page">
                  <NavLink to="/admin/coupen">
                    <h4>
                      <i className="bi bi-arrow-left-circle-fill text-dark"></i>
                    </h4>
                  </NavLink>
                </div>
                <div className="submit-button">
                  <button type="submit" className="cus-button">
                    {id ? "Update" : "Add"}
                  </button>
                </div>
              </div>
              <div className="row">
                <div className="col-4">
                  <div className="add-category-name align">
                    <label htmlFor="category-name " className="p-1 ps-2">
                      Coupen Code*
                    </label>
                    <input
                      onChange={(e) => setcoupenCode(e.target.value)}
                      value={coupenCode}
                      required
                      type="text"
                      placeholder="Enter Your Coupen Code Here...."
                      className="full-input"
                    />
                  </div>
                </div>
                <div className="col-1"></div>
                <div className="col-4">
                  <div className="add-category-name align">
                    <label htmlFor="category-name " className="p-1 ps-2">
                      Percentage of discount*
                    </label>
                    <input
                      onChange={(e) => setdiscountPercentage(e.target.value)}
                      value={discountPercentage}
                      required
                      type="number"
                      placeholder="Enter Your Discount Percentage Here...."
                      className="full-input"
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default AddCoupen;
