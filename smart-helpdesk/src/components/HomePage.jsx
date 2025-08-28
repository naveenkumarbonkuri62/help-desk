import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  const { authAxios, token } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (token) {
      authAxios.get("/api/profile")
        .then(res => setProfile(res.data))
        .catch(() => setProfile(null));
    }
  }, [authAxios, token]);

  return (
    <div className="container">
      <div className="hero">
        <img 
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80" 
          alt="Helpdesk Support" 
        />
      </div>

      {profile ? (
        <div className="user-info">
          <img 
            src={profile.profilePicUrl || "default-avatar.png"} 
            alt={`${profile.username}'s avatar`} 
            className="profile-pic"
          />
          <h2>Welcome back, {profile.username}!</h2>
        </div>
      ) : (
        <>
          <h1>Welcome to the Smart Help Desk</h1>
          <nav>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </nav>
          <p>Please login or register to access the ticket system.</p>
        </>
      )}
    </div>
  );
}
