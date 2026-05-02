import { useEffect, useState } from "react";
import { getTickets } from "../api";

export default function TicketsPanel() {
  const [severity, setSeverity] = useState("HIGH");
  const [tickets, setTickets] = useState([]);

  const loadTickets = async () => {
    const result = await getTickets({ severity });
    setTickets(result.items);
  };

  useEffect(() => {
    loadTickets();
  }, [severity]);

  return (
    <section className="card">
      <h2>Incident Tickets</h2>
      <div className="row">
        <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
          <option value="">All</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
        </select>
        <button onClick={loadTickets}>Reload</button>
      </div>

      <ul>
        {tickets.map((ticket) => (
          <li key={ticket.id}>
            {ticket.title} - {ticket.severity} - {ticket.status}
          </li>
        ))}
      </ul>
    </section>
  );
}
