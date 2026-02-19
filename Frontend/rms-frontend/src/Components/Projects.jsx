import React, { useEffect, useState } from "react";
import axios from "axios";
import "./projects.css";

const API_URL = "http://localhost:8083/api/projects";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    clientName: "",
    startDate: "",
    endDate: "",
    status: "",
  });

  // ============================
  // Fetch Projects
  // ============================
  const fetchProjects = async () => {
    const res = await axios.get(API_URL);
    setProjects(res.data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // ============================
  // Handle Input Change
  // ============================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ============================
  // Open Modal for Add
  // ============================
  const handleAdd = () => {
    setIsEditing(false);
    setFormData({
      name: "",
      clientName: "",
      startDate: "",
      endDate: "",
      status: "",
    });
    setShowModal(true);
  };

  // ============================
  // Open Modal for Edit
  // ============================
  const handleEdit = (project) => {
    setIsEditing(true);
    setSelectedId(project.id);
    setFormData({
      name: project.name,
      clientName: project.clientName,
      startDate: project.startDate,
      endDate: project.endDate,
      status: project.status,
    });
    setShowModal(true);
  };

  // ============================
  // Submit (Add / Update)
  // ============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isEditing) {
      await axios.put(`${API_URL}/${selectedId}`, formData);
    } else {
      await axios.post(API_URL, formData);
    }

    setShowModal(false);
    fetchProjects();
  };

  // ============================
  // Delete (Soft Delete)
  // ============================
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchProjects();
    }
  };

  return (
    <div className="page-container">
      <h2>Projects</h2>

      <button className="add-btn" onClick={handleAdd}>
        + Add Project
      </button>

      {/* ================= TABLE ================= */}
      <table className="styled-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Client</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td>{project.name}</td>
              <td>{project.clientName}</td>
              <td>{project.startDate}</td>
              <td>{project.endDate}</td>
              <td>{project.status}</td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(project)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(project.id)}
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
            <h3>{isEditing ? "Edit Project" : "Add Project"}</h3>

            <form onSubmit={handleSubmit}>
              <label>Project Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Client Name</label>
              <input
                type="text"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
              />

              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />

              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
              />

              <label>Status</label>
              <input
                type="text"
                name="status"
                value={formData.status}
                onChange={handleChange}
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



export default Projects;
