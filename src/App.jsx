
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
const API = `${import.meta.env.VITE_API_URL}/users`;

function App() {
  const [users, setUsers] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    role: "student",
  });

  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);

  // 1. GET ALL USERS
  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 3. CREATE / UPDATE USER
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("age", formData.age);
    data.append("role", formData.role);

    if (image) {
      data.append("image", image);
    }

    if (editId) {
      // UPDATE
      await axios.put(`${API}/${editId}`, data);
      alert("User updated");
    } else {
      // CREATE
      await axios.post(API, data);
      alert("User created");
    }

    resetForm();
    fetchUsers();
  };

  // 4. EDIT USER
  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      age: user.age,
      role: user.role,
    });

    setEditId(user._id);
    setImage(null);
  };

  // 5. DELETE USER
  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);

    alert("User deleted");
    fetchUsers();
  };

  // 6. RESET FORM
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      age: "",
      role: "student",
    });

    setImage(null);
    setEditId(null);
  };

  return (
    <div>
      <h1>Student Management</h1>

      {/* FORM */}

      <form onSubmit={handleSubmit}>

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
          name="age"
          type="number"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>

        {editId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}

      </form>

      {/* DISPLAY USERS */}

      <h2>All Students</h2>

      {users.map((user) => (
        <div key={user._id}>

          <h3>{user.name}</h3>

          <p>{user.email}</p>
          <p>{user.age}</p>
          <p>{user.role}</p>

          {user.imageUrl && (
            <img
              src={user.imageUrl}
              alt={user.name}
              width="100"
            />
          )}

          <button onClick={() => handleEdit(user)}>
            Edit
          </button>

          <button onClick={() => handleDelete(user._id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default App;
