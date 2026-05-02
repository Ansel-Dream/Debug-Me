import { useState } from "react";
import { getInventory } from "../api";

export default function InventoryPanel() {
  const [items, setItems] = useState([]);

  const loadInventory = async () => {
    const result = await getInventory();
    setItems(result.items);
  };

  return (
    <section className="card">
      <h2>Inventory</h2>
      <button onClick={loadInventory}>Load Inventory</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Stock</th>
            <th>Reorder Level</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.stock}</td>
              <td>{item.reorderLevel}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
