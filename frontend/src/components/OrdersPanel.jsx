import { useState } from "react";
import { createOrder, getOrders } from "../api";

export default function OrdersPanel({ token }) {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("PENDING");
  const [customer, setCustomer] = useState("");
  const [productId, setProductId] = useState("101");
  const [qty, setQty] = useState(1);

  const loadOrders = async () => {
    const result = await getOrders({ search, status, sort: "asc" });
    setOrders(result.items);
  };

  const submitOrder = async (event) => {
    event.preventDefault();
    await createOrder(
      {
        customer,
        status: "SHIPPED",
        items: [{ productId, qty, unitPrice: 180000 }]
      },
      token
    );
    loadOrders();
  };

  return (
    <section className="card">
      <h2>Orders</h2>
      <div className="row">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer"
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="PENDING">Pending</option>
          <option value="SHIPPED">Shipped</option>
        </select>
        <button onClick={loadOrders}>Load</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr key={index}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.status}</td>
              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Create Order</h3>
      <form onSubmit={submitOrder} className="row">
        <input
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          placeholder="Customer"
          required
        />
        <input
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          type="number"
          min="100"
        />
        <input
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          type="number"
          min="1"
        />
        <button type="submit">Create</button>
      </form>
    </section>
  );
}
