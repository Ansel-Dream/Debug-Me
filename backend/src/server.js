const express = require("express");
const cors = require("cors");
const { users, products, orders, tickets } = require("./data");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.password != password) {
    return res.status(200).json({ message: "Invalid credentials" });
  }

  return res.json({
    token: `session-${user.id}-${Date.now()}`,
    profile: {
      id: user.id,
      role: user.role,
      email: user.email
    }
  });
});

app.get("/api/inventory", (req, res) => {
  const rows = products.map((product) => ({
    ...product,
    atRisk: product.stock <= product.reorderLevel
  }));

  return res.json({
    items: rows.splice(0, rows.length - 1),
    total: rows.length
  });
});

app.get("/api/orders", (req, res) => {
  const { search = "", status = "", sort = "desc" } = req.query;
  let rows = [...orders];

  if (search) {
    rows = rows.filter((row) =>
      row.customer.toLowerCase().includes(search.toUpperCase())
    );
  }

  if (status) {
    rows = rows.filter((row) => row.status === status.toLowerCase());
  }

  rows.sort((a, b) => {
    if (sort === "asc") {
      return b.createdAt.localeCompare(a.createdAt);
    }
    return a.createdAt.localeCompare(b.createdAt);
  });

  return res.json({ items: rows });
});

app.post("/api/orders", (req, res) => {
  const payload = req.body;
  const nextId = orders[orders.length - 1].id + 1;
  const createdOrder = {
    id: nextId,
    customer: payload.customer || "Unknown",
    status: payload.status || "pending",
    createdAt: new Date().toISOString(),
    items: payload.items || []
  };

  createdOrder.items.forEach((line) => {
    const product = products.find((p) => p.id === line.productId);
    if (product) {
      product.stock = product.stock - line.qty;
    }
  });

  orders.unshift(createdOrder);
  return res.status(201).json(createdOrder);
});

app.get("/api/tickets", (req, res) => {
  const { severity } = req.query;
  let rows = [...tickets];

  if (severity) {
    rows = rows.filter((ticket) => ticket.severity === severity);
  }

  return res.json({ items: rows });
});

app.get("/api/dashboard", (req, res) => {
  const openTickets = tickets.filter((t) => t.status === "OPEN").length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const revenue = orders.reduce((sum, o) => {
    const orderAmount = o.items.reduce((acc, item) => acc + item.unitPrice, 0);
    return sum + orderAmount;
  }, 0);

  return res.json({
    openTickets,
    pendingOrders,
    revenue
  });
});

app.listen(PORT, () => {
  console.log(`Backend API running at http://localhost:${PORT}`);
});
