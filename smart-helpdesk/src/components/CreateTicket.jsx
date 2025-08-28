import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./CreateTicket.css";

export default function CreateTicket() {
  const { authAxios } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [category, setCategory] = useState("General");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ticketData = { title, description, priority, category };

    try {
      await authAxios.post("/api/tickets", ticketData);
      toast.success("Ticket created successfully!");
      navigate("/tickets");
    } catch (err) {
      toast.error("Failed to create ticket: " + (err.response?.data || err.message));
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="create-ticket-form">
        <h2>Create New Ticket</h2>
        <label>
          Title
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            placeholder="Brief summary"
          />
        </label>
        <label>
          Description
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            placeholder="Detailed description"
            rows={5}
          />
        </label>
        <label>
          Priority
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </label>
        <label>
          Category
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option>General</option>
            <option>Hardware</option>
            <option>Software</option>
            <option>Network</option>
            <option>Other</option>
          </select>
        </label>
        <button type="submit">Submit Ticket</button>
      </form>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </>
  );
}
