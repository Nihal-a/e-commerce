import "./AdminStyling.css";
import { React, useState, useEffect } from "react";
import { useParams, NavLink, useNavigate } from "react-router";
import FileUploader from "../../Common template/FileUploader/FileUploader";
import csrftoken from "../../Common template/CSRF Token/CsrfToken";

const AddCategory = () => {
  const [formData, setformData] = useState({
    name: "",
    image: null,
  });

  const { id } = useParams();
  const navigate = useNavigate();
  const [SelectedImages, setSelectedImages] = useState();

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  useEffect(() => {
    UpdateCatagorydetails();
  }, [id]);

  const AddCatagory = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("image", formData.image);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/add_category", {
        method: "POST",
        headers: {
          // "Content-Type": "application/json",
          "X-CSRFToken": csrftoken,
        },
        body: payload,
      });
      if (res.status == 200) {
        setformData({
          name: "",
          image: "",
        });

        navigate("/admin/category");
        alert("Catagory Added Succesfully!!");
      } else if (res.status == 400) {
        alert("Already Exsting Catagory");
      }
    } catch (err) {
      alert("Server Error...!!");
    }
  };

  const UpdateCatagory = async (e) => {
    e.preventDefault();

    if (confirm("Are you siure want to update ?")) {
      const payload = new FormData();
      payload.append("category_id", id);
      payload.append("name", formData.name);
      payload.append("image", formData.image);
      try {
        const res = await fetch("http://127.0.0.1:8000/api/update_category", {
          method: "POST",
          headers: {
            // "Content-Type": "application/json",
            "X-CSRFToken": csrftoken,
          },
          body: payload,
        });
        if (res.status == 200) {
          setformData({
            name: "",
            image: null,
          });
          navigate("/admin/category");
          alert("category Updated Succesfully!!");
        } else if (res.status == 400) {
          alert("Updation Error Occured");
        }
      } catch (err) {
        alert("Server Error...!!");
      }
    }
  };

  const UpdateCatagorydetails = async () => {
    const res = await fetch(
      "http://127.0.0.1:8000/api/updatecategory_details",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ category_id: id }),
      }
    );
    console.log(res);
    const data = await res.json();
    console.log(data);
    setformData({
      name: data.ser[0].name,
      image: data.ser[0].image,
    });
    setSelectedImages(data.ser[0].image);
  };

  // -------------------------------------------------------------------------------------------------------------------------------------------
  const handleImageChange = async (e) => {
    // let files = e.target.files;
    // let reader;
    // let res = [];

    // for (var i = 0; i < files.length; i++) {
    //   var file = files[i];
    //   reader = new FileReader();
    //   reader.readAsDataURL(file);

    //   reader.onload = (e) => {
    //     // update the array instead of replacing the entire value of preview
    //     preview[i] = e.target.result;
    //     console.log(e.target.result)
    //     setPreview([...preview]);
    //     // spread into a new array to trigger rerender
    //   };
    // }
    const file = e.target.files[0];
    setSelectedImages(file ? URL.createObjectURL(file) : undefined);

    setformData((prev) => ({
      ...prev,
      image: file,
    }));
  };
  const AddMoreImage = (e) => {
    const files = Array.from(e.target.files);
    const images = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setmoreImages((prev) => [...prev, ...images]);
    // const urls = files.map((file) => URL.createObjectURL(file));
    // setmoreImages((prev) => [...prev, ...urls]);
    // console.log(moreImages);
  };

  const RemoveSelectedImage = (e) => {
    setSelectedImages("");
  };

  return (
    <>
      <section className="addcategory-sec">
        <div className="container d-padding">
          <div className="addcategory-main-div">
            <form
              onSubmit={id ? UpdateCatagory : AddCatagory}
              className="add-category-form"
            >
              <div className="top-sec">
                <div className="return-page">
                  <NavLink to="/admin/category">
                    <h4>
                      <i className="bi bi-arrow-left-circle-fill text-dark"></i>
                    </h4>
                  </NavLink>
                </div>
                <div className="submit-button">
                  <button type="submit" className="cus-button">
                    {id ? "Update" : "Submit"}
                  </button>
                </div>
              </div>

              <div className="add-category-name align">
                <label htmlFor="category-name " className="p-1 ps-2">
                  Catagory Name*
                </label>
                <input
                  onChange={handleInputChange}
                  value={formData.name}
                  required
                  id="name"
                  type="text"
                  placeholder="Enter Your Catagory Name...."
                  className="full-input"
                />
              </div>

              <div className="row">
                <div className="col-6">
                  <div className="add-product-image align">
                    <label htmlFor="product-image " className="p-1 ps-2">
                      Category Image*
                    </label>
                    <FileUploader
                      heading="Click to upload Images"
                      id={"image"}
                      onChange={handleImageChange}
                      multiple={false}
                    />
                    <div className="image_preview row">
                      <div className="col-3">
                        {" "}
                        {SelectedImages && (
                          <>
                            <div className="main_image_preview_card">
                              <img
                                src={
                                  SelectedImages?.startsWith("blob:")
                                    ? SelectedImages
                                    : `http://127.0.0.1:8000${SelectedImages}`
                                }
                                alt=""
                              />
                              <i
                                className="bi bi-x-lg"
                                onClick={() => RemoveSelectedImage()}
                              ></i>
                            </div>
                          </>
                        )}
                      </div>
                      <div className="col-6"></div>
                      <div className="col-3"></div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-6"> </div>
                  <div className="col-6"> </div>
                  <div className="images_preview_align"></div>
                </div>
                <div className="col-6"></div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default AddCategory;
