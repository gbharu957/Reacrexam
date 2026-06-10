import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Patient Management System</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add-patient">Add Patient</Link>
      </div>
    </nav>
  );
}

export default Navbar;