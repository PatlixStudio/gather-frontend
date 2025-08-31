import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar/Navbar';
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import UserProfile from "./components/User/UserProfile/UserProfile";

function App() {
  
  return (
    <div>
      <Router>
        <Navbar />
        <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
          Welcome to Gather2Gether 🌱
        </h2>
        <p style={{
          textAlign: "left",
          maxWidth: "750px",
          margin: "1rem auto",
          fontSize: "1.2rem",
          color: "#555"
        }}>
          Gather2Gether is your community platform for intentional living. Connect with like-minded families, couples, and individuals to build sustainable homes, grow gardens, share skills, and create a harmonious life together. Join a network of people dedicated to a healthier, happier, and more connected world.
        </p>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/user-profile" element={<UserProfile user={sampleUser} />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
