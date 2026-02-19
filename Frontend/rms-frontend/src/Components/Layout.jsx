import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaProjectDiagram, FaTasks } from "react-icons/fa";

const Layout = () => {
  return (
    <div style={styles.appContainer}>

      {/* Navbar */}
      <div style={styles.navbar}>
        <h2 style={{ margin: 0 }}>RMS System</h2>
      </div>

      <div style={styles.contentContainer}>

        {/* Sidebar */}
        <div style={styles.sidebar}>

          <NavLink to="/" end style={styles.link}>
            {({ isActive }) => (
              <div style={{ ...styles.menuItem, ...(isActive ? styles.active : {}) }}>
                <FaTachometerAlt /> Dashboard
              </div>
            )}
          </NavLink>

          <NavLink to="/employees" style={styles.link}>
            {({ isActive }) => (
              <div style={{ ...styles.menuItem, ...(isActive ? styles.active : {}) }}>
                <FaUsers /> Employees
              </div>
            )}
          </NavLink>

          <NavLink to="/projects" style={styles.link}>
            {({ isActive }) => (
              <div style={{ ...styles.menuItem, ...(isActive ? styles.active : {}) }}>
                <FaProjectDiagram /> Projects
              </div>
            )}
          </NavLink>

          <NavLink to="/allocations" style={styles.link}>
            {({ isActive }) => (
              <div style={{ ...styles.menuItem, ...(isActive ? styles.active : {}) }}>
                <FaTasks /> Allocations
              </div>
            )}
          </NavLink>

        </div>

        {/* Main Content */}
        <div style={styles.mainContent}>
          <Outlet />
        </div>

      </div>
    </div>
  );
};

const styles = {
  appContainer: {
    fontFamily: "Arial, sans-serif"
  },
  navbar: {
    backgroundColor: "#1f2937",
    color: "white",
    padding: "15px 30px"
  },
  contentContainer: {
    display: "flex",
    height: "calc(100vh - 60px)"
  },
  sidebar: {
    width: "220px",
    backgroundColor: "#111827",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  link: {
    textDecoration: "none",
    color: "white"
  },
  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "0.3s"
  },
  active: {
    backgroundColor: "#2563eb"
  },
  mainContent: {
    flex: 1,
    padding: "30px",
    backgroundColor: "#f3f4f6",
    overflowY: "auto"
  }
};

export default Layout;
