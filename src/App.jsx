import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Home from "./Home";
import Addpatient from "./Addpatient";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-patient" element={<Addpatient />} />
      </Routes>
    </>
  );
}

export default App;