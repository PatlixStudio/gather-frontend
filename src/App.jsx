import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from './components/Navbar/Navbar';
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Dashboard from "./components/Dashboard/dashboard";
import UserProfile from "./components/User/UserProfile/UserProfile";
import Discover from "./components/Discover/Discover";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // true if token exists
  }, []);

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      {!isLoggedIn && (
        <>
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
        </>
      )}

      <Routes>
        {/* Public Routes */}
        {!isLoggedIn ? (
          <>
            <Route path="/" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/register" element={<Register setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : (
          // Authenticated Routes with Dashboard Layout
          <>
            <Route path="/dashboard/*" element={<Dashboard />}>
              <Route path="user-profile" element={<UserProfile />} />
              <Route path="discover" element={<Discover />} />
              {/* Add more nested dashboard routes here */}
            </Route>
            <Route path="/" element={<Navigate to="/dashboard/user-profile" />} />
            <Route path="*" element={<Navigate to="/dashboard/user-profile" />} />
          </>
        )}
      </Routes>
    </Router>
  )
}

export default App;
