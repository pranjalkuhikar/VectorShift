// src/submit.js

import React, { useState } from "react";
import { useStore } from "./store";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

export const SubmitButton = () => {
  const { nodes, edges } = useStore((state) => ({
    nodes: state.nodes,
    edges: state.edges,
  }));
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/pipelines/parse`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Submission failed:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="submit-container">
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="btn-primary"
        style={{
          background: "var(--color-onyx-800)",
          color: "white",
          fontWeight: "700",
          fontSize: "13px",
          borderRadius: "8px",
          padding: "12px 32px",
          border: "none",
          cursor: loading ? "wait" : "pointer",
          transition: "all 0.2s ease",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {loading ? "Verifying..." : "Verify Pipeline"}
      </button>

      {error && (
        <div style={{ color: "#f87171", fontSize: "12px", marginTop: "8px" }}>
          Error: {error}
        </div>
      )}

      {result && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div
              className={`status-pill ${result.is_dag ? "success" : "error"}`}
            >
              {result.is_dag ? "VALID PIPELINE" : "CYCLE DETECTED"}
            </div>

            <div className="modal-stats">
              <div className="stat-item">
                <span className="stat-value">{result.num_nodes}</span>
                <span className="stat-label">Nodes</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-value">{result.num_edges}</span>
                <span className="stat-label">Edges</span>
              </div>
            </div>

            <button onClick={() => setResult(null)} className="btn-dismiss">
              Dismiss Report
            </button>
          </div>
        </div>
      )}

      <style>{`
              .submit-container {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 20px;
                background: var(--color-onyx-900);
                border-top: 1px solid var(--color-graphite-800);
                z-index: 100;
              }
              .modal-backdrop {
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.4);
                backdrop-filter: blur(8px);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
              }
              .modal-card {
                background: rgba(23, 24, 28, 0.8);
                border: 1px solid var(--color-charcoal-700);
                padding: 32px;
                border-radius: 20px;
                max-width: 360px;
                width: 90%;
                box-shadow: 0 32px 64px -12px rgba(0, 0, 0, 0.5);
                text-align: center;
                animation: modalPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
              }
              .status-pill {
                display: inline-block;
                padding: 6px 12px;
                border-radius: 100px;
                font-size: 10px;
                font-weight: 800;
                letter-spacing: 0.1em;
                margin-bottom: 24px;
              }
              .status-pill.success { background: rgba(79, 142, 247, 0.1); color: var(--accent-blue); border: 1px solid rgba(79, 142, 247, 0.2); }
              .status-pill.error { background: rgba(248, 113, 113, 0.1); color: #f87171; border: 1px solid rgba(248, 113, 113, 0.2); }
              
              .modal-stats {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 24px;
                margin-bottom: 32px;
              }
              .stat-item { flex: 1; }
              .stat-divider { width: 1px; height: 32px; background: var(--color-charcoal-800); }
              .stat-value { display: block; font-size: 28px; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
              .stat-label { font-size: 11px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
              
              .btn-dismiss {
                width: 100%;
                background: var(--color-charcoal-800);
                color: var(--text-primary);
                padding: 12px;
                border-radius: 10px;
                border: 1px solid var(--color-charcoal-700);
                cursor: pointer;
                font-weight: 600;
                font-size: 13px;
                transition: all 0.2s;
              }
              .btn-dismiss:hover { background: var(--color-charcoal-700); transform: translateY(-1px); }
              
              @keyframes modalPop {
                from { transform: scale(0.9); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
              }
            `}</style>
    </div>
  );
};
