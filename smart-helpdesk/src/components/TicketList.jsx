import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./TicketList.css";

export default function TicketList() {
  const { authAxios } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    authAxios.get("/api/tickets")
      .then(res => {
        setTickets(res.data);
        setLoading(false);
      })
      .catch(err => {
        alert("Failed to load tickets: " + (err.response?.data || err.message));
        setLoading(false);
      });
  }, [authAxios]);

  if (loading) return <p>Loading tickets...</p>;

  return (
    <div className="ticket-list-container">
      <h2>Tickets</h2>
      <Link to="/tickets/create" className="btn-create">Create New Ticket</Link>
      <ul>
        {tickets.length ? (
          tickets.map(ticket => (
            <li key={ticket.id} className="ticket-item">
              <Link to={`/tickets/${ticket.id}`}>
                <strong>{ticket.title || "Untitled Ticket"}</strong> &mdash; Status: {ticket.status || "N/A"}
              </Link>
              {ticket.isEscalated && (
                <span className="escalation-badge" title="This ticket has been escalated or near escalation">
                  ⚠️ Escalated
                </span>
              )}
            </li>
          ))
        ) : (
          <p>No tickets available.</p>
        )}
      </ul>
    </div>
  );
}
