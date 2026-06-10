import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState("");

  const API_URL = "https://doc-back.onrender.com/patients";

  async function fetchPatients() {
    try {
      const response = await axios.get(API_URL);
      setPatients(response.data);
    } catch (err) {
      setError("Failed to fetch patient data");
    }
  }

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <div className="container">
      <h1>Patient List</h1>

      {error && <p className="error">{error}</p>}

      {patients.length === 0 ? (
        <p className="no-data">No patient data available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Disease</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.disease}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Home;