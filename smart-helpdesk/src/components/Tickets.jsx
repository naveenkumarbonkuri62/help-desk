import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Tickets() {
  const { authAxios } = useAuth();
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    authAxios.get("/api/tickets")
      .then(res => setTickets(res.data))
      .catch(err => alert("Failed to load tickets: " + (err.response?.data || err.message)));
  }, [authAxios]);

  return (
    <div>
      <h2>Tickets</h2>
      <ul>
        {tickets.map(ticket => (
          <li key={ticket.id}>{ticket.description || ticket.title || JSON.stringify(ticket)}</li>
        ))}
      </ul>
    </div>
  );
}
