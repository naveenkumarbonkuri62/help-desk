import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import PasswordStrengthIndicator from "./PasswordStrengthIndicator";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Username is required";
    if (password.length < 8) newErrors.password = "Password must be at least 8 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await axios.post("http://localhost:8092/api/auth/register", { username, password });
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      toast.error("Registration failed: " + (err.response?.data || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      {errors.username && <small style={{ color: "red" }}>{errors.username}</small>}

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <PasswordStrengthIndicator password={password} />
      {errors.password && <small style={{ color: "red" }}>{errors.password}</small>}

      <button type="submit">Register</button>

      <p>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </form>
  );
}