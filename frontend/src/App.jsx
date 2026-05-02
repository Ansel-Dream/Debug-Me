import { useState } from "react";
import "./App.css";
import LoginPanel from "./components/LoginPanel";
import SummaryPanel from "./components/SummaryPanel";
import OrdersPanel from "./components/OrdersPanel";
import InventoryPanel from "./components/InventoryPanel";
import TicketsPanel from "./components/TicketsPanel";

function App() {
  const [session, setSession] = useState({
    token: "",
    profile: null
  });

  return (
    <main className="container">
      <h1>OpsFlow - Operations Monitoring Suite</h1>
      <p className="subtitle">
        Debug practice system with order, inventory, and incident workflows.
      </p>

      <LoginPanel onLogin={setSession} />
      <SummaryPanel token={session.token} />
      <div className="two-col">
        <InventoryPanel />
        <TicketsPanel />
      </div>
      <OrdersPanel token={session.token} />
    </main>
  );
}

export default App;
