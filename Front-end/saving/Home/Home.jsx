import React, { useState, useEffect } from "react";
import "./Home.css";
import Navbar from "../../src/Components/Navbar/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="mainsection">
        <section className="h-main">
          <img
            src="https://cdn.prod.website-files.com/6072c2f8dd77f04aa2e238ef/6141c1c90062dc89baaea5a0_GOLD%20LEAF%20-%202-p-1080.webp"
            alt=""
            className="banner-img"
          />
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h1 className="banner-head">Say It With Petals...</h1>
              </div>
              <div className="col-8">
                <h3 className="h-maindescription">
                  Rare, Beautiful & Unquestionably gorgeous. Flowers & foliage
                  from across the world. Now in India.
                </h3>
              </div>
              <div className="col-4">
                <div className="h-main-button">
                  <button className="">
                    Browse our products <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="h-variety">
          <div className="container">
            <div className="row ">
              <div className="col-12 verity-title">
                <h1>variety of flowers</h1>{" "}
              </div>
            </div>
            <div className="row h-variety-row">
              <div className="col-6 h-variety-f-col">
                <h1>sdcsdcsfd gj fcjy wsadcads</h1>
              </div>
              <div className="col-6 h-variety-s-col">
                <h1>eadfvcefdsc</h1>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
