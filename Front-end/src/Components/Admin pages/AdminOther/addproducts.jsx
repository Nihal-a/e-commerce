import React from "react";
import "./AdminStyling.css";
import { NavLink } from "react-router";
import { useState, useEffect } from "react";
import FileUploader from "../../Common template/FileUploader/FileUploader";
import csrftoken from "../../Common template/CSRF Token/CsrfToken";
import { useParams } from "react-router";
import { useNavigate } from "react-router";

const Addproducts = () => {
  const [formData, setformData] = useState({
    name: "",
    category: "",
    image: null,
    price: "",
    description: "",
    stock: "",
  });

  const [SelectedImages, setSelectedImages] = useState();

  const [categories, setcategories] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      UpdateProductdetails();
    }
  }, []);

  useEffect(() => {
    FetchCategoryOptions();
  }, []);

  const addproduct = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("product_id", id);
    payload.append("name", formData.name);
    payload.append("category", formData.category);
    payload.append("price", formData.price);
    payload.append("description", formData.description);
    payload.append("image", formData.image);
    payload.append("stock", formData.stock);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/add_product", {
        method: "POST",
        headers: {
          "X-CSRFToken": csrftoken,
        },
        body: payload,
      });
      if (res.status == 200) {
        setformData({
          name: "",
          category: "",
          image: null,
          price: "",
          description: "",
          stock: "",
        });
        navigate("/admin/product");
        alert("Product Added Succesfully!!");
      } else if (res.status == 400) {
        alert("Already Exsting Product");
      }
    } catch (err) {
      alert("Server Error...!!");
    }
  };

  const updateproduct = async (e) => {
    e.preventDefault();

    if (confirm("Are you sure want to update ?")) {
      const payload = new FormData();
      payload.append("product_id", id);
      payload.append("name", formData.name);
      payload.append("category", formData.category);
      payload.append("price", formData.price);
      payload.append("description", formData.description);
      payload.append("image", formData.image);
      payload.append("stock", formData.stock);

      try {
        const res = await fetch("http://127.0.0.1:8000/api/update_product", {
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
            category: "",
            image: "",
            price: "",

            description: "",
            stock: "",
          });
          navigate("/admin/product");
          alert("Product Updated Succesfully!!");
        } else if (res.status == 400) {
          alert("Updation Error Occured");
        }
      } catch (err) {
        alert("Server Error...!!");
      }
    }
  };

  const UpdateProductdetails = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/updateproduct_details", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product_id: id }),
    });

    const data = await res.json();
    setformData({
      name: data.product_name,
      category: data.product_category,
      image: data.product_image,
      price: data.product_price,
      description: data.product_description,
      stock: data.product_stock,
    });
    setSelectedImages(data.product_image);
  };

  const FetchCategoryOptions = async () => {
    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/fetchcategory_options",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (res.status == 200) {
        const data = await res.json();
        setcategories(data.ser);
      } else if (res.status == 400) {
        alert("Updation Error Occured");
      }
    } catch (err) {
      alert("Server Error...!!");
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // const [preview, setPreview] = useState([]);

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
    console.log(file);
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
    console.log(moreImages);
  };

  const RemoveSelectedImage = (e) => {
    setSelectedImages("");
  };

  return (
    <>
      <section className="addproduct-sec">
        <div className="container d-padding">
          <div className="addproduct-main-div">
            <form
              onSubmit={id ? updateproduct : addproduct}
              className="add-product-form"
            >
              <div className="top-sec">
                <div className="return-page">
                  <NavLink to="/admin/Product ">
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

              <div className="add-product-name align">
                <label htmlFor="product-name " className="p-1 ps-2">
                  Product Name*
                </label>
                <input
                  onChange={handleInputChange}
                  value={formData.name}
                  required
                  id="name"
                  type="text"
                  placeholder="Enter Your Product Name...."
                  className="full-input"
                />
              </div>
              <div className="row">
                <div className="col-6">
                  <div className="add-product-description align">
                    <label htmlFor="product description" className="p-1 ps-2">
                      Product description*
                    </label>
                    <textarea
                      onChange={handleInputChange}
                      value={formData.description}
                      name="product-description"
                      id="description"
                      required
                      placeholder="Enter Your Product description Here...."
                      className="des-input"
                    ></textarea>
                  </div>
                </div>
                <div className="col-3">
                  <div className="add-product-price align">
                    <label htmlFor="product-name " className="p-1 ps-2">
                      Product Price*
                    </label>
                    <input
                      onChange={handleInputChange}
                      value={formData.price}
                      id="price"
                      required
                      type="number"
                      step=".01"
                      placeholder="Enter Your Product Price Here.........."
                      className="full-input "
                    />
                  </div>
                  <div className="add-product-stock">
                    {" "}
                    <label htmlFor="product-name " className="p-1 ps-2">
                      Product Stock*
                    </label>
                    <input
                      onChange={handleInputChange}
                      value={formData.stock}
                      id="stock"
                      required
                      type="number"
                      // step=".01"
                      placeholder="Add Stocks...."
                      className="full-input "
                    />
                  </div>
                </div>
                <div className="col-3">
                  {" "}
                  <div className="add-product-type align">
                    <label htmlFor="product-type " className="p-1 ps-2">
                      Product Category*
                    </label>
                    <select
                      name="product_type"
                      id="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.name}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="row">
                  <div className="col-6">
                    <div className="add-product-image align">
                      <label htmlFor="product-image " className="p-1 ps-2">
                        Product Image*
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
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Addproducts;
