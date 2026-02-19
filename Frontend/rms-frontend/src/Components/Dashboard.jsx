import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {

  const [totalEmployees, setTotalEmployees] = useState(0);
  const [totalProjects, setTotalProjects] = useState(0);
  const [totalAllocations, setTotalAllocations] = useState(0);
  const [chartData, setChartData] = useState({});
  const [employeeChartData, setEmployeeChartData] = useState({});

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {

      const empRes = await axios.get("http://localhost:8083/api/employees");
      const projRes = await axios.get("http://localhost:8083/api/projects");
      const allocRes = await axios.get("http://localhost:8083/api/allocations");

      setTotalEmployees(empRes.data.length);
      setTotalProjects(projRes.data.length);
      setTotalAllocations(allocRes.data.length);

      // ==============================
      // Project Allocation Chart
      // ==============================

      const projectAllocationCount = {};

      allocRes.data.forEach(allocation => {
        const projectName = allocation.projectName || "Unknown";
        projectAllocationCount[projectName] =
          (projectAllocationCount[projectName] || 0) + 1;
      });

      const projectLabels = Object.keys(projectAllocationCount);
      const projectValues = Object.values(projectAllocationCount);
      

      const blueShades = [
  "#1e3a8a",
  "#1d4ed8",
  "#2563eb",
  "#3b82f6",
  "#60a5fa",
  "#93c5fd"
];

setChartData({
  labels: projectLabels.length ? projectLabels : ["No Data"],
  datasets: [
    {
      label: "Allocations per Project",
      data: projectValues.length ? projectValues : [0],
      backgroundColor: projectLabels.map(
        (_, index) => blueShades[index % blueShades.length]
      )
    }
  ]
});


      // ==============================
      // Employee Allocation % Chart
      // ==============================

      const employeeAllocationPercent = {};

      allocRes.data.forEach(allocation => {
        const employeeName = allocation.employeeName|| "Unknown";
        const percent = allocation.allocationPercentage || 0;

        employeeAllocationPercent[employeeName] =
          (employeeAllocationPercent[employeeName] || 0) + percent;
      });

      const empLabels = Object.keys(employeeAllocationPercent);
      const empValues = Object.values(employeeAllocationPercent);
      const blueShade = [
  "#1e3a8a",
  "#1d4ed8",
  "#2563eb",
  "#3b82f6",
  "#60a5fa",
  "#93c5fd"
];

      setEmployeeChartData({
  labels: empLabels.length ? empLabels : ["No Data"],
  datasets: [
    {
      label: "Allocation %",
      data: empValues.length ? empValues : [0],
      backgroundColor: empLabels.map(
        (_, index) => blueShade[index % blueShades.length]
      )
    }
  ]
});

    } catch (error) {
      console.error("Error fetching dashboard data", error);
    }
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>RMS Dashboard</h2>

      <div style={styles.cardContainer}>

        <div style={styles.card}>
          <h3>Total Employees</h3>
          <p style={styles.number}>{totalEmployees}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Projects</h3>
          <p style={styles.number}>{totalProjects}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Allocations</h3>
          <p style={styles.number}>{totalAllocations}</p>
        </div>

      </div>

      <div style={styles.chartContainer}>
        <h3>Project Allocation Overview</h3>
        {chartData.labels && <Bar data={chartData} />}
      </div>

      <div style={{ ...styles.chartContainer, marginTop: "30px" }}>
        <h3>Employee Allocation %</h3>
        {employeeChartData.labels && <Bar data={employeeChartData} />}
      </div>

    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh"
  },
  heading: {
    marginBottom: "30px",
    color: "#333"
  },
  cardContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "40px"
  },
  card: {
    flex: "1",
    minWidth: "250px",
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  number: {
    fontSize: "28px",
    fontWeight: "bold",
    marginTop: "10px",
    color: "#3b82f6"
  },
  chartContainer: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
  }
};

export default Dashboard;
