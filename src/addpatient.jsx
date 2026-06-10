import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddPatient() {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    disease: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const API_URL = "https://doc-back.onrender.com/patients";

  function handleChange(e) {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await axios.post(API_URL, patient);

      setMessage("Patient added successfully!");
      setError("");

      setPatient({
        name: "",
        age: "",
        gender: "",
        disease: "",
      });

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      setError("Failed to add patient");
      setMessage("");
    }
  }

  return (
    <div className="form-container">
      <h1>Add New Patient</h1>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter patient name"
          value={patient.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Enter age"
          value={patient.age}
          onChange={handleChange}
          required
        />

        <select
          name="gender"
          value={patient.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          name="disease"
          placeholder="Enter disease"
          value={patient.disease}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Patient</button>
      </form>
    </div>
  );
}

export default AddPatient;