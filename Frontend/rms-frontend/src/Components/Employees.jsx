import React, { useEffect, useState } from "react";
import axios from "axios";

const Employees = () => {

  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    designation: ""
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const response = await axios.get("http://localhost:8083/api/employees");
    setEmployees(response.data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openAddModal = () => {
    setEditingEmployee(null);
    setFormData({ name: "", email: "", designation: "" });
    setShowModal(true);
  };

  const openEditModal = (employee) => {
  setEditingEmployee(employee);
  setFormData({
    name: employee.name,
    email: employee.email,
    designation: employee.designation || ""
  });
  setShowModal(true);
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingEmployee) {
      await axios.put(
        `http://localhost:8083/api/employees/${editingEmployee.id}`,
        formData
      );
    } else {
      await axios.post(
        "http://localhost:8083/api/employees",
        formData
      );
    }

    fetchEmployees();
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8083/api/employees/${id}`);
    fetchEmployees();
  };

  return (
    <div>

      <h2>Employees</h2>

      <button style={styles.addButton} onClick={openAddModal}>
        + Add Employee
      </button>

     <table style={styles.table}>
  <thead>
    <tr>
      <th style={styles.th}>Name</th>
      <th style={styles.th}>Email</th>
      <th style={styles.th}>Designation</th>
      <th style={styles.th}>Actions</th>
    </tr>
  </thead>
  <tbody>
    {employees.map((emp) => (
      <tr key={emp.id}>
        <td style={styles.td}>{emp.name}</td>
        <td style={styles.td}>{emp.email}</td>
        <td style={styles.td}>
  {emp.designation || "N/A"}
</td>

        <td style={styles.td}>
          <button
            style={styles.editBtn}
            onClick={() => openEditModal(emp)}
          >
            Edit
          </button>

          <button
            style={styles.deleteBtn}
            onClick={() => handleDelete(emp.id)}
          >
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>


      {/* MODAL */}
      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>{editingEmployee ? "Edit Employee" : "Add Employee"}</h3>

            <form onSubmit={handleSubmit} style={styles.form}>
              <input
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleChange}
                required
              />

              <div style={styles.modalButtons}>
                <button type="submit" style={styles.saveBtn}>
                  Save
                </button>

                <button
                  type="button"
                  style={styles.cancelBtn}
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

const styles = {
  addButton: {
    marginBottom: "20px",
    padding: "10px 15px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },

  table: {
  width: "100%",
  borderCollapse: "collapse",
  backgroundColor: "white"
},

th: {
  border: "1px solid #ddd",
  padding: "12px",
  textAlign: "left",
  backgroundColor: "#f3f4f6"
},

td: {
  border: "1px solid #ddd",
  padding: "12px",
  textAlign: "left"
},


  editBtn: {
    marginRight: "10px",
    padding: "5px 10px",
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },

  deleteBtn: {
    padding: "5px 10px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },

  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  modal: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "8px",
    width: "400px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  modalButtons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px"
  },

  saveBtn: {
    backgroundColor: "#2563eb",
    color: "white",
    padding: "8px",
    border: "none",
    borderRadius: "5px"
  },

  cancelBtn: {
    backgroundColor: "#6b7280",
    color: "white",
    padding: "8px",
    border: "none",
    borderRadius: "5px"
  }
};

export default Employees;
