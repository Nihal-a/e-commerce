import React, { useState, useEffect } from "react";
import "./Catalog.css";
import Navbar from "../Navbar/Navbar";
import { NavLink, Link } from "react-router-dom";
import Footer from "../Footer/Footer";
import { Panel } from "primereact/panel";
import { Slider } from "primereact/slider";
import ProductCard from "../Common template/Product card/ProductCard";

const Catalog = () => {
  // States
  const [Products, setProducts] = useState([]);
  const [filteredProducts, setfilteredProducts] = useState([]);
  const [priceRange, setPriceRange] = useState([0]);
  const [maxprice, setmaxprice] = useState();
  const [categories, setcategories] = useState([]);
  const [FlowerName, setFlowerName] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedFlowerNames, setselectedFlowerNames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchVal, setsearchVal] = useState();
  const [error, setError] = useState(null);

  useEffect(() => {
    if (Products.length === 0) return;

    const applyFilters = () => {
      let results = [...Products];

      // Filter by categories
      if (selectedCategories.length > 0) {
        results = results.filter((product) =>
          selectedCategories.includes(product.product_category || "Product")
        );
      }

      // Filter by flower types
      if (selectedFlowerNames.length > 0) {
        results = results.filter((plant) =>
          selectedFlowerNames.includes(plant.product_name || "Other")
        );
      }

      results = results.filter((product) => {
        const price = product.product_price;
        return price >= priceRange[0] && price <= priceRange[1];
      });

      setfilteredProducts(results);
    };

    applyFilters();
  }, [Products, selectedCategories, selectedFlowerNames, priceRange]);

  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setSelectedCategories([...selectedCategories, value]);
    } else {
      setSelectedCategories(selectedCategories.filter((v) => v !== value));
    }
  };
  const handleNameChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setselectedFlowerNames([...selectedFlowerNames, value]);
    } else {
      setselectedFlowerNames(selectedFlowerNames.filter((v) => v !== value));
    }
  };

  // ---------------------------------------------------------------------------------------------------------

  useEffect(() => {
    FetchCatagory();
    FetchProducts();
    FetchMaxMinPrice();
  }, []);

  const FetchMaxMinPrice = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/maxmin_price", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();

    if (res.status == 200) {
      const max_pricerange = data.max;
      setmaxprice(max_pricerange);
      const min_pricerange = data.min;
      // setPriceRange(min_pricerange);
      setPriceRange([0, max_pricerange]);
    }
  };

  // useEffect(() => {}, [maxprice]);
  const handleMaxprice = (value) => {
    setmaxprice(value);
  };

  const FetchProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/getall_products", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      const result = await res.json();
      const object_data = result.ser;
      if (result.ser) {
        setProducts(result.ser);
        const flowerName = object_data.map((object) => object.product_name);
        setFlowerName(flowerName);
        setfilteredProducts(result.ser);
      }
    } catch (error) {
      console.error("Error fetching plants:", error);
      setError("Failed to load plants. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const FetchCatagory = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/getall_category", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    const object_data = data.ser;
    const categoryNames = object_data.map((object) => object.name);
    setcategories(categoryNames);
  };

  // Render checkbox options
  const renderCheckboxOptions = (options, selectedOptions, handleChange) => {
    return options.map((option) => (
      <div className="catagory-options" key={option}>
        <input
          type="checkbox"
          value={option}
          checked={selectedOptions.includes(option)}
          onChange={handleChange}
          id={option}
        />
        <label htmlFor={option} className="mb-0">
          {option}
        </label>
      </div>
    ));
  };

  const handleSearch = (e) => {
    console.log(e.target.value);
    setsearchVal(e.target.value);
    if (searchVal == "") {
      setfilteredProducts(Products);
      return;
    }
    const filterBySearch = Products.filter((product) => {
      if (
        product?.product_name
          ?.toLowerCase()
          .includes(searchVal.toLowerCase()) ||
        product?.product_description
          ?.toLowerCase()
          .includes(searchVal.toLowerCase())
      ) {
        return product;
      }
    });
    setfilteredProducts(filterBySearch);
  };
  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <section className="catlog-top">
        <div className="container">
          <div className="d-padding">
            <div className="catalog-top-img">
              <img
                src="https://img.freepik.com/free-photo/flat-lay-flower-press-with-white-background_23-2150443482.jpg?t=st=1745583526~exp=1745587126~hmac=213bb8801c9f881a8763b47821315b41620cc3fcd170804edae78b75aaee28bd&w=740"
                alt="Flower catalog header"
              />
            </div>
            <div className="catalog-router">
              <NavLink to="/" className="nav-link">
                HOME
              </NavLink>
              <i className="bi bi-chevron-right"></i>{" "}
              <span className="catalog-selected">CATALOG</span>
            </div>

            <div className="catalog-head">
              <h1>CATALOG</h1>
              <div className="product-search">
                <input
                  type="text"
                  placeholder="Serach Products.."
                  value={searchVal}
                  onChange={(e) => handleSearch(e)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="catalog-content">
        <div className="container">
          <div className="row">
            {/* Filter Sidebar */}
            <div className="col-lg-3 col-md-4 col-sm-12">
              <div className="filter-sidebar">
                <div className="catalog-filter-head">
                  <h3>FILTERS</h3>
                </div>
                <div className="catalog-filters-dropdown">
                  <Panel
                    header="Category"
                    toggleable
                    collapsed
                    className="panel-drop"
                  >
                    {renderCheckboxOptions(
                      categories,
                      selectedCategories,
                      handleCategoryChange
                    )}
                  </Panel>

                  <Panel
                    header="Flower Name"
                    toggleable
                    collapsed
                    className="panel-drop"
                  >
                    {renderCheckboxOptions(
                      FlowerName,
                      selectedFlowerNames,
                      handleNameChange
                    )}
                  </Panel>

                  {/* <div className="card flex justify-content-center slider">
                    <Slider
                      value={priceRange}
                      onChange={(e) => handleMaxprice(e.value)}
                      className="w-14rem"
                      range
                      min={0}
                      max={maxprice}
                      step={5}
                    />
                    <div className="price-range-display">
                      <p className="mb-0 mt-3">
                        Price Range: ₹{priceRange[0]} - ₹{maxprice}
                      </p>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>

            {/* Products Display */}
            <div className="col-lg-9 col-md-8 col-sm-12">
              <div className="filter-result">
                <h4>
                  {isLoading
                    ? "Loading products..."
                    : `Showing ${filteredProducts.length} products`}
                </h4>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <div className="product-cards">
                {isLoading ? (
                  <div className="loading-spinner text-center w-100">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <Link
                      to={`/catalog/${product.product_name}`}
                      key={product.id}
                      className="product-card-link"
                    >
                      <ProductCard product={product} />
                    </Link>
                  ))
                ) : (
                  <div className="no-results text-center w-100">
                    <p>
                      No products match your selected filters. Try adjusting
                      your filters.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Catalog;
