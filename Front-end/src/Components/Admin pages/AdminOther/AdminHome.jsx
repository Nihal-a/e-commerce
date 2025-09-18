import React from "react";
import "./AdminStyling.css";
import AdminSidebar from "./AdminSidebar";
import { Chart } from "chart.js/auto";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { useState, useEffect } from "react";

const AdminHomePage = () => {
  const [revenue, setrevenue] = useState();
  const get_revenue = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/get_revenue", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.status == 200) {
      const data = await res.json();
      setrevenue(data);
    }
  };
  useEffect(() => {
    // get_revenue();
  }, []);
  return (
    <>
      <div className="row">
        <div className="col-2">
          <AdminSidebar />
        </div>
        <div className="col-10">
          <div className="heading">
            <h1>HOME</h1>
          </div>
          <div className="overall">
            <div className="datacard">
              <Line
                data={{
                  labels: ["A", "B", "C"],
                  datasets: [
                    {
                      label: "Revenue",
                      data: [100, 190, 300],
                    },
                    {
                      label: "loss",
                      data: [30, 80, 20],
                    },
                  ],
                }}
              />
            </div>
            <div className="insight-card"></div>
            <div className="insight-card"></div>
            <div className="insight-card"></div>
          </div>
          <div className="chart"></div>
        </div>
      </div>
    </>
  );
};

export default AdminHomePage;
