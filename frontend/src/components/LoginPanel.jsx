import { useState } from "react";
import { login } from "../api";

export default function LoginPanel({ onLogin }) {
  const [email, setEmail] = useState("ops@debug.com");
  const [password, setPassword] = useState("ops123");
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    const result = await login({ email, password });
    onLogin(result);
    setMessage(`Logged in as ${result.profile.role}`);
  };

  return (
    <section className="card">
      <h2>Login</h2>
      <form onSubmit={submit} className="grid">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>{message}</p>
    </section>
  );
}
