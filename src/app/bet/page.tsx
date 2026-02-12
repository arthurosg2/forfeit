"use client";

import { useEffect, useState } from "react";

type BetEvent = {
  id: number;
  title: string;
};

export default function BetCS2Page() {
  const [events, setEvents] = useState<BetEvent[]>([]);
  const [betId, setBetId] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        const res = await fetch("/api/bets/betCS2/");
        const data = await res.json();
        console.log("Eventos carregados:", data);
        setEvents(data);
      } catch {
        setMessage("⚠️ Erro ao carregar eventos disponíveis.");
      } finally {
        setLoadingEvents(false);
      }
    }

    loadEvents();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/testbet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          betId: Number(betId),
          amount: Number(amount),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("🔥 Aposta realizada com sucesso!");
        setAmount("");
        setBetId("");
      } else {
        setMessage(data.error || "❌ Erro ao realizar aposta.");
      }
    } catch {
      setMessage("⚠️ Erro ao conectar com o servidor.");
    }

    setLoading(false);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #0f172a, #020617)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        color: "#e5e7eb",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "linear-gradient(180deg, #020617, #020617cc)",
          borderRadius: 16,
          padding: 24,
          boxShadow: "0 0 40px rgba(34,211,238,0.15)",
          border: "1px solid rgba(34,211,238,0.3)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: 24,
            marginBottom: 24,
            color: "#22d3ee",
            letterSpacing: 1,
          }}
        >
          🎯 Nova Aposta CS2
        </h2>

        {loadingEvents ? (
          <p style={{ textAlign: "center" }}>⏳ Carregando eventos...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 14, opacity: 0.9 }}>
                Evento disponível
              </label>
              <select
                value={betId}
                onChange={e => setBetId(e.target.value)}
                required
                style={{
                  width: "100%",
                  marginTop: 6,
                  padding: "10px 12px",
                  borderRadius: 8,
                  background: "#020617",
                  border: "1px solid #1e293b",
                  color: "#e5e7eb",
                }}
              >
                <option value="">Selecione um evento</option>
                {events.map(event => (
                  <option key={event.id} value={event.id}>
                    #{event.id} — {event.title}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 14, opacity: 0.9 }}>
                Valor da Aposta
              </label>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                required
                min={1}
                step="any"
                placeholder="Ex: 50.00"
                style={{
                  width: "100%",
                  marginTop: 6,
                  padding: "10px 12px",
                  borderRadius: 8,
                  background: "#020617",
                  border: "1px solid #1e293b",
                  color: "#e5e7eb",
                  outline: "none",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: 10,
                border: "none",
                fontSize: 16,
                fontWeight: 600,
                cursor: loading ? "not-allowed" : "pointer",
                background: loading
                  ? "#0f172a"
                  : "linear-gradient(90deg, #22d3ee, #38bdf8)",
                color: "#020617",
                boxShadow: loading
                  ? "none"
                  : "0 0 20px rgba(34,211,238,0.6)",
              }}
            >
              {loading ? "⏳ Enviando..." : "💰 Apostar"}
            </button>
          </form>
        )}

        {message && (
          <p
            style={{
              marginTop: 20,
              textAlign: "center",
              fontSize: 14,
              color: message.includes("sucesso") ? "#22c55e" : "#f87171",
            }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
