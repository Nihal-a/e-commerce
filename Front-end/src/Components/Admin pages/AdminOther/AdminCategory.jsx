import React from "react";
import "./AdminStyling.css"
import AdminSidebar from "./AdminSidebar";
import { Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import ImagePreviewModal from "../../Common template/ImagePreviewModal/ImagePreviewModal";

const AdminCategory = () => {
  const [categories, setcategories] = useState([]);
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setselectedImage] = useState(null);

  useEffect(() => {
    FetchCatagory();
  }, []);

  const FetchCatagory = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/getall_category", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    setcategories(data.ser);
    // setcategoryCount(data.ser);
  };

  const Deletecategory = async (category_id) => {
    if (confirm("Are you sure want to delete?")) {
      //
      try {
        const res = await fetch("http://127.0.0.1:8000/api/delete_category", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ category_id: category_id }),
        });
        if (res.status == 200) {
          alert("Deletion Done");
          const data = await res.json();
          setcategories(data.ser);
        }
      } catch (err) {
        alert("Deletion not done");
      }
    }
  };
  const openModal = (imageUrl) => {
    setselectedImage(imageUrl);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setselectedImage(null);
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
              <h1>Catagory Insight</h1>
              <div className="addbutton">
                <Link to="/admin/category/addCategory">
                  <div className="cus-button">
                    <h6>Add Catagory</h6>
                  </div>
                </Link>
              </div>
            </div>
            <div className="category-view">
              {/* <h5>Total Number of Catagory : {categoryCount} </h5> */}
              <div className="product-table">
                <table>
                  <tbody>
                    <tr>
                      <th>No.</th>
                      <th>Catagory Name</th>
                      <th>Catagory Image</th>
                    </tr>
                    {categories.map((category, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{category.name}</td>
                        <td
                        // type="button"
                        // data-bs-toggle="modal"
                        // data-bs-target="#AuthModalForImagePreview"
                        >
                          <img
                            src={`http://localhost:8000${category.image}`}
                            alt=""
                            onClick={() => openModal(category.image)}
                            className="table_img_preview"
                          />
                        </td>
                        <td>
                          <i
                            className="bi bi-trash3 delete"
                            onClick={() => Deletecategory(category.id)}
                          ></i>
                        </td>

                        <td>
                          <i
                            className="bi bi-pencil edit"
                            onClick={() =>
                              navigate(
                                `/admin/category/updatecategory/${category.id}`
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
        <ImagePreviewModal
          src={selectedImage ? `http://localhost:8000${selectedImage}` : ""}
          isOpen={modalOpen}
          onClose={closeModal}
        />
      </section>
    </>
  );
};

export default AdminCategory;
