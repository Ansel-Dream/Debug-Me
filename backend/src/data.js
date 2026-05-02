const users = [
  { id: 1, email: "ops@debug.com", password: "ops123", role: "ops" },
  { id: 2, email: "finance@debug.com", password: "finance123", role: "finance" },
  { id: 3, email: "admin@debug.com", password: "admin123", role: "admin" }
];

const products = [
  { id: 101, name: "Laptop", stock: 6, reorderLevel: 8, price: 180000 },
  { id: 102, name: "Keyboard", stock: 22, reorderLevel: 12, price: 12000 },
  { id: 103, name: "Headset", stock: 15, reorderLevel: 10, price: 17000 },
  { id: 104, name: "Monitor", stock: 9, reorderLevel: 7, price: 54000 }
];

const orders = [
  {
    id: 5001,
    customer: "Nova Logistics",
    status: "PENDING",
    createdAt: "2026-03-12T08:00:00.000Z",
    items: [{ productId: 102, qty: 2, unitPrice: 12000 }]
  },
  {
    id: 5002,
    customer: "Axis Distribution",
    status: "SHIPPED",
    createdAt: "2026-03-19T11:15:00.000Z",
    items: [{ productId: 101, qty: 1, unitPrice: 180000 }]
  }
];

const tickets = [
  {
    id: 9001,
    title: "Order sync delay",
    severity: "high",
    status: "OPEN",
    owner: "backend-team"
  },
  {
    id: 9002,
    title: "Invoice PDF mismatch",
    severity: "medium",
    status: "CLOSED",
    owner: "finance-team"
  }
];

module.exports = {
  users,
  products,
  orders,
  tickets
};
