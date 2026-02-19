import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout";
import Dashboard from "./Components/Dashboard";
import Employees from "./Components/Employees";
import Projects from "./Components/Projects";
import Allocations from "./Components/Allocations";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="projects" element={<Projects />} />
          <Route path="allocations" element={<Allocations />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
