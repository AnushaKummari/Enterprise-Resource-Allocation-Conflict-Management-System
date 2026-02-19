import React, { useEffect, useState } from "react";
import axios from "axios";
import "./projects.css";

const ALLOCATION_API = "http://localhost:8083/api/allocations";
const EMPLOYEE_API = "http://localhost:8083/api/employees";
const PROJECT_API = "http://localhost:8083/api/projects";

const Allocations = () => {
  const [allocations, setAllocations] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [formData, setFormData] = useState({
    employeeId: "",
    projectId: "",
    startDate: "",
    endDate: "",
    allocationPercentage: "",
  });

  // ================= FETCH =================
  const fetchAllocations = async () => {
    const res = await axios.get(ALLOCATION_API);
    setAllocations(res.data);
  };

  const fetchEmployees = async () => {
    const res = await axios.get(EMPLOYEE_API);
    setEmployees(res.data);
  };

  const fetchProjects = async () => {
    const res = await axios.get(PROJECT_API);
    setProjects(res.data);
  };

  useEffect(() => {
    fetchAllocations();
    fetchEmployees();
    fetchProjects();
  }, []);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ================= ADD =================
  const handleAdd = () => {
    setIsEditing(false);
    setFormData({
      employeeId: "",
      projectId: "",
      startDate: "",
      endDate: "",
      allocationPercentage: "",
    });
    setShowModal(true);
  };

  // ================= EDIT =================
  const handleEdit = (allocation) => {
    setIsEditing(true);
    setSelectedId(allocation.id);

    // Find employeeId and projectId using names
    const employee = employees.find(
      (e) => e.name === allocation.employeeName
    );

    const project = projects.find(
      (p) => p.name === allocation.projectName
    );

    setFormData({
      employeeId: employee?.id || "",
      projectId: project?.id || "",
      startDate: allocation.startDate,
      endDate: allocation.endDate,
      allocationPercentage: allocation.allocationPercentage,
    });

    setShowModal(true);
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditing) {
        await axios.put(`${ALLOCATION_API}/${selectedId}`, formData);
      } else {
        await axios.post(ALLOCATION_API, formData);
      }

      setShowModal(false);
      fetchAllocations();
    } catch (error) {
      alert(error.response?.data || "Error occurred");
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`${ALLOCATION_API}/${id}`);
      fetchAllocations();
    }
  };

  return (
    <div className="page-container">
      <h2>Allocations</h2>

      <button className="add-btn" onClick={handleAdd}>
        + Add Allocation
      </button>

      {/* ================= TABLE ================= */}
      <table className="styled-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Project</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>%</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {allocations.map((a) => (
            <tr key={a.id}>
              <td>{a.employeeName}</td>
              <td>{a.projectName}</td>
              <td>{a.startDate}</td>
              <td>{a.endDate}</td>
              <td>{a.allocationPercentage}%</td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(a)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(a.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{isEditing ? "Edit Allocation" : "Add Allocation"}</h3>

            <form onSubmit={handleSubmit}>
              <label>Employee</label>
              <select
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              >
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>

              <label>Project</label>
              <select
                name="projectId"
                value={formData.projectId}
                onChange={handleChange}
                required
              >
                <option value="">Select Project</option>
                {projects.map((proj) => (
                  <option key={proj.id} value={proj.id}>
                    {proj.name}
                  </option>
                ))}
              </select>

              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />

              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />

              <label>Allocation %</label>
              <input
                type="number"
                name="allocationPercentage"
                value={formData.allocationPercentage}
                onChange={handleChange}
                min="1"
                max="100"
                required
              />

              <div className="modal-buttons">
                <button type="submit" className="save-btn">
                  {isEditing ? "Update" : "Save"}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Allocations;
