import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import TicketComments from "./TicketComments";
import "./TicketDetail.css";

export default function TicketDetail() {
  const { id } = useParams();
  const { authAxios } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  // For updating comments list after adding new comment
  const [comments, setComments] = useState([]);

  useEffect(() => {
    // Load ticket details including comments
    authAxios
      .get(`/api/tickets/${id}`)
      .then((res) => {
        setTicket(res.data);
        setComments(res.data.comments || []);
        setLoading(false);
      })
      .catch((err) => {
        alert("Failed to load ticket: " + (err.response?.data || err.message));
        setLoading(false);
      });
  }, [authAxios, id]);

  // Handler to add comment with attachments
  const handleAddComment = async (newCommentText, newAttachments) => {
    if (!newCommentText.trim() && newAttachments.length === 0) {
      alert("Please add comment text or at least one attachment.");
      return;
    }

    const formData = new FormData();
    formData.append("text", newCommentText);
    newAttachments.forEach((file, idx) => formData.append(`attachments[${idx}]`, file));

    try {
      await authAxios.post(`/api/tickets/${id}/comments`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      // Reload ticket comments after successful post
      const res = await authAxios.get(`/api/tickets/${id}`);
      setComments(res.data.comments || []);
    } catch (err) {
      alert("Failed to add comment: " + (err.response?.data || err.message));
    }
  };

  if (loading) return <p>Loading ticket details...</p>;
  if (!ticket) return <p>Ticket not found.</p>;

  return (
    <div className="ticket-detail-container">
      <h2>{ticket.title || "Untitled Ticket"}</h2>
      <p><strong>Status:</strong> {ticket.status}</p>
      <p><strong>Priority:</strong> {ticket.priority}</p>
      <p><strong>Category:</strong> {ticket.category}</p>
      <p><strong>Description:</strong> {ticket.description}</p>

      {/* Comments and attachments */}
      <TicketComments comments={comments} onAddComment={handleAddComment} />

      <Link to="/tickets" className="btn-back">Back to Tickets</Link>
    </div>
  );
}
