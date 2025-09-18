import React from "react";
import "./AdminStyling.css";
import AdminSidebar from "./AdminSidebar";
import { Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import ImagePreviewModal from "../../Common template/ImagePreviewModal/ImagePreviewModal";

const AdminProduct = () => {
  const [Products, setProducts] = useState([]);
  const [ProductCount, setProductCount] = useState();
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setselectedImage] = useState(null);

  useEffect(() => {
    FetchProducts();
  }, []);

  const FetchProducts = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/getall_products", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();
    setProducts(data.ser);
    setProductCount(data.count);
    console.log(data.ser);
  };

  const DeleteProduct = async (product_id) => {
    if (confirm("Are you sire want to delet?")) {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/delete_product", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ product_id: product_id }),
        });
        if (res.status == 200) {
          alert("Deletion Done");
          const data = await res.json();
          setProducts(data);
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

  const ShowImages = () => {};

  return (
    <>
      <section className="admin-product-sec">
        
        <div className="row">
          <div className="col-2">
            <AdminSidebar />
          </div>
          <div className="col-10">
            <div className="heading">
              <h1>Product Insight</h1>
              <div className="addbutton">
                <Link to="/admin/product/addproduct">
                  <div className="cus-button">
                    <h6>Add Product</h6>
                  </div>
                </Link>
              </div>
            </div>
            <div className="product-view">
              <h5>Total Number of Product : {ProductCount} </h5>
              <div className="product-table">
                <table>
                  <tbody>
                    <tr>
                      <th>No.</th>
                      <th>Product Name</th>
                      <th>product Category</th>
                      <th>product image</th>
                      <th>Product Price</th>
                      <th>Product Stock</th>
                    </tr>
                    {Products.map((product, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{product.product_name}</td>
                        <td>{product.product_category}</td>

                        <td>
                          <img
                            // src={
                            //   product.product_image?.startsWith("blob:")
                            //     ? product.product_image
                            //     : `http://127.0.0.1:8000${product.product_image}`
                            // }
                            src={`http://localhost:8000${product.product_image}`}
                            alt=""
                            onClick={() => openModal(product.product_image)}
                            className="table_img_preview"
                          />
                        </td>
                        <td>{product.product_price}</td>
                        <td>{product.product_stock}</td>

                        <td>
                          <i
                            className="bi bi-images"
                            onClick={() =>
                              navigate(`/admin/product/${product.id}`)
                            }
                          ></i>
                        </td>
                        <td>
                          <i
                            className="bi bi-trash3 delete"
                            onClick={() => DeleteProduct(product.id)}
                          ></i>
                        </td>

                        <td>
                          <i
                            className="bi bi-pencil edit"
                            onClick={() =>
                              navigate(
                                `/admin/product/updateproduct/${product.id}`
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

export default AdminProduct;
