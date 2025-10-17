"use client";
import { useEffect, useState } from "react";

export default function Page() {
  const [endpoint, setEndpoint] = useState("");
  const [state, setState] = useState({
    emergencia: false,
    emergenciaAtivada: false,
    comutadorAutomatico: true,
    condicaoIniciar: false,
  });
  const [status, setStatus] = useState("Aguardando dados...");
  const [intervalId, setIntervalId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("apiEndpoint");
    if (saved) setEndpoint(saved);
  }, []);

  const fetchState = async (url) => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setState(data);
      setStatus(JSON.stringify(data, null, 2));
      localStorage.setItem("apiEndpoint", url);

      if (intervalId) clearInterval(intervalId);
      const id = setInterval(() => fetchState(url), 2000);
      setIntervalId(id);
    } catch (err) {
      setStatus(`Erro: ${err.message}`);
      clearInterval(intervalId);
    }
  };

  return (
    <div
      style={{
        background: "#161b22",
        borderRadius: "16px",
        padding: "40px",
        width: "850px",
        boxShadow: "0 0 20px rgba(0,0,0,0.5)",
        position: "relative",
      }}
    >
      {/* Campo de Endpoint */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "25px",
          justifyContent: "center",
        }}
      >
        <input
          type="text"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          placeholder="Digite o endpoint da API..."
          style={{
            padding: "10px",
            width: "320px",
            borderRadius: "6px",
            border: "1px solid #555",
            background: "#0d1117",
            color: "white",
          }}
        />
        <button
          onClick={() => {
            if (endpoint.trim()) fetchState(endpoint.trim());
            else alert("Digite um endpoint válido.");
          }}
          style={{
            padding: "10px 20px",
            background: "#238636",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Consultar
        </button>
      </div>

      {/* Grade de botões */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "25px",
          justifyItems: "center",
          alignItems: "center",
        }}
      >
        {[
          { label: "SETUP", active: false, color: "#aaa" },
          {
            label: "START",
            active: !state.emergenciaAtivada && state.condicaoIniciar,
            color: "green",
          },
          {
            label: "STOP",
            active: !state.emergenciaAtivada && state.condicaoIniciar,
            color: "red",
          },
          {
            label: "RESET",
            active: !state.emergenciaAtivada && !state.condicaoIniciar,
            color: "blue",
          },
          {
            label: "SEG OK",
            active: !state.emergenciaAtivada && state.condicaoIniciar,
            color: "#00ccaa",
          },
          {
            label: "SEG AC",
            active: state.emergenciaAtivada,
            color: "#ff3333",
          },
        ].map((btn, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                border: "3px solid #444",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: btn.active ? btn.color : "#333",
                color: btn.active ? "white" : "#777",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: btn.active
                  ? "0 0 12px " + btn.color
                  : "0 0 6px #111",
              }}
            >
              {btn.label}
            </div>
            <div style={{ fontSize: "12px", marginTop: "6px" }}>{btn.label}</div>
          </div>
        ))}
      </div>

      {/* Emergência */}
      <div
        style={{
          position: "absolute",
          top: "30px",
          right: "30px",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          border: "4px solid yellow",
          background: state.emergencia ? "darkred" : "#444",
          color: state.emergencia ? "white" : "#aaa",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontWeight: "bold",
          transform: "rotate(45deg)",
          cursor: "pointer",
          transition: "0.3s",
        }}
      >
        EMERGÊNCIA
      </div>

      {/* JSON */}
      <div
        style={{
          marginTop: "30px",
          padding: "15px",
          background: "#0d1117",
          borderRadius: "8px",
          fontFamily: "monospace",
          fontSize: "14px",
          border: "1px solid #333",
          whiteSpace: "pre-wrap",
        }}
      >
        <strong>JSON Atual:</strong>
        <pre style={{ color: "#9ecbff" }}>{status}</pre>
      </div>
    </div>
  );
}
