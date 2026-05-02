import { useEffect, useState } from "react";
import { getDashboard } from "../api";

export default function SummaryPanel({ token }) {
  const [summary, setSummary] = useState({
    openTickets: 0,
    pendingOrders: 0,
    revenue: 0
  });

  const loadSummary = async () => {
    const result = await getDashboard(token);
    setSummary(result);
  };

  useEffect(() => {
    loadSummary();
  }, []);

  return (
    <section className="card">
      <h2>Dashboard Summary</h2>
      <button onClick={loadSummary}>Refresh</button>
      <div className="summary-grid">
        <article>
          <strong>Open Tickets</strong>
          <p>{summary.openTickets}</p>
        </article>
        <article>
          <strong>Pending Orders</strong>
          <p>{summary.pendingOrders}</p>
        </article>
        <article>
          <strong>Revenue</strong>
          <p>Rs {summary.revenue.toLocaleString()}</p>
        </article>
      </div>
    </section>
  );
}
