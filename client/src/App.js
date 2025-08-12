import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PublicProfile from "./pages/PublicProfile";
import AuthPage from "./pages/AuthPage"; // NEW combined Login/Register page

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* Combined Auth Page */}
      <Route path="/auth" element={<AuthPage />} />

      {/* If you still want direct access to separate pages */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route path="/dashboard/*" element={<Dashboard />} />
      <Route path="/u/:username" element={<PublicProfile />} />
    </Routes>
  );
}

export default App;
