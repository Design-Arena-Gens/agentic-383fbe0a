"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Login failed");
      } else {
        setMessage("Login successful. Welcome to Crown IIMS.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="container">
      <div className="card">
        <div className="brand">
          <img src="/crown.svg" alt="Crown IIMS" className="logo" />
          <h1>Crown IIMS</h1>
          <p className="subtitle">Institutional Information Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <label>
            <span>Email</span>
            <input
              type="email"
              placeholder="name@crown-iims.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              placeholder="????????"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </label>

          <button className="submit" disabled={isLoading}>
            {isLoading ? "Signing in?" : "Sign in"}
          </button>
        </form>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <p className="help">Crown IIMS access only. Use your corporate account.</p>
      </div>

      <div className="hero">
        <div className="hero-inner">
          <h2>Secure. Reliable. Purpose-built.</h2>
          <p>Manage institutional data with confidence.</p>
        </div>
      </div>
    </main>
  );
}
