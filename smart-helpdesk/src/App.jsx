import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider, useAuth } from "./context/AuthContext";

import HomePage from "./components/HomePage";
import Login from "./components/Login";
import Register from "./components/Register";
import TicketList from "./components/TicketList";
import CreateTicket from "./components/CreateTicket";
import TicketDetail from "./components/TicketDetail";
import Profile from "./components/Profile";
import SlaDashboard from "./components/SlaDashboard";
import PrivateRoute from "./routes/PrivateRoute";

function Navbar() {
  const { token, logout } = useAuth();
  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: 10 }}>Home</Link>
      {token ? (
        <>
          <Link to="/tickets" style={{ marginRight: 10 }}>Tickets</Link>
          <Link to="/profile" style={{ marginRight: 10 }}>Profile</Link>
          <Link to="/sla-dashboard" style={{ marginRight: 10 }}>SLA Dashboard</Link>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/tickets" element={<TicketList />} />
            <Route path="/tickets/create" element={<CreateTicket />} />
            <Route path="/tickets/:id" element={<TicketDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/sla-dashboard" element={<SlaDashboard />} />
          </Route>

          {/* Catch-all unmatched route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Toast notifications container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </BrowserRouter>
    </AuthProvider>
  );
}
