import React from "react";

import "./AdminStyling.css";
import { NavLink, useNavigate } from "react-router";
import FileUploader from "../../Common template/FileUploader/FileUploader";
import { useState, useEffect } from "react";
import { useParams } from "react-router";

const ShowMoreImages = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [updateArray, setupdateArray] = useState([]);
  const [update, setupdate] = useState(false);
  const [images, setimages] = useState([
    {
      file: null,
      url: null,
    },
  ]);

  console.log(images);

  const handleMoreImages = async (e, opr) => {
    e.preventDefault();

    const formdata = new FormData();
    images.forEach((image) => {
      formdata.append("file", image.file);
      formdata.append("operation", opr);
      formdata.append("id", id);
      formdata.append("url", image.url);
    });

    console.log(images);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/handle_moreimages", {
        method: "POST",
        body: formdata,
      });
      if (res.status == 200) {
        navigate("/admin/product");
      } else if (res.status == 400) {
        alert("Adding Error");
      }
    } catch (err) {
      alert("Server Error at handle more images...!!");
    }
  };

  const fetch_moreimages = async (product_id) => {
    const formdata = new FormData();
    formdata.append("id", id);
    formdata.append("product_id", product_id);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/fetch_moreimages", {
        method: "POST",
        body: formdata,
      });
      if (res.status == 200) {
        const data = await res.json();
        const fetchImages = data.image.map((url) => ({
          file: null,
          url: `http://localhost:8000${url.url}`,
        }));
        setupdateArray(fetchImages);
        setimages(fetchImages);
      } else if (res.status == 400) {
        alert("Fetching Error");
      }
    } catch (err) {
      alert("Server Error at fetching more images...!!");
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    const url = URL.createObjectURL(file);
    setimages((prev) => [...prev, { file: file, url: url }]);
  };

  const RemoveSelectedImage = (url) => {
    setimages((prev) => prev.filter((image) => image.url !== url));
  };

  useEffect(() => {
    fetch_moreimages("number");
  }, []);

  return (
    <>
      <section className="addcategory-sec">
        <div className="container d-padding">
          <div className="addcategory-main-div">
            <form className="add-category-form">
              <div className="top-sec">
                <div className="return-page">
                  <NavLink to="/admin/product">
                    <h4>
                      <i className="bi bi-arrow-left-circle-fill text-dark"></i>
                    </h4>
                  </NavLink>
                </div>
                <div className="submit-button">
                  <button
                    type="submit"
                    className="cus-button"
                    onClick={(e) => handleMoreImages(e, "update")}
                  >
                    Update Array
                  </button>
                  <button
                    type="submit"
                    className="cus-button"
                    onClick={(e) => handleMoreImages(e, "add")}
                  >
                    Add Image
                  </button>
                </div>
              </div>
              <div className="row">
                <div className="col-6">
                  <div className="add-product-image align">
                    <label htmlFor="product-image " className="p-1 ps-2">
                      Product Images*
                    </label>
                    <FileUploader
                      heading="Click to upload Images"
                      id={"image"}
                      onChange={(e) => handleImageChange(e)}
                      multiple={false}
                    />
                    <div className="image_preview row">
                      {images &&
                        images.map((image, index) => (
                          <div className="col-3 main_image_preview_card more-images">
                            <div className="main_image_preview_card">
                              <img src={image?.url} alt="" />
                              <i
                                className="bi bi-x-lg"
                                onClick={() => RemoveSelectedImage(image?.url)}
                              ></i>
                            </div>
                          </div>
                        ))}
                    </div>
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

export default ShowMoreImages;
