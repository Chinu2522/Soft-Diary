"use client";
import { useState } from "react";
import { INCOME_SOURCES } from "@/lib/types";

interface Props {
  onAdd: (
    amount: number,
    description: string,
    source: any,
    date?: string,
  ) => void;
  onClose: () => void;
}

export default function AddIncomeModal({ onAdd, onClose }: Props) {
  const [display, setDisplay] = useState("0");
  const [description, setDescription] = useState("");
  const [source, setSource] = useState<string>("salary");
  const now = new Date();
  const [incomeDate, setIncomeDate] = useState(now.toISOString().split("T")[0]);
  const [incomeTime, setIncomeTime] = useState(now.toTimeString().slice(0, 5));

  const press = (val: string) => {
    if (val === "⌫") {
      setDisplay((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
    } else if (val === ".") {
      if (!display.includes(".")) setDisplay((prev) => prev + ".");
    } else {
      setDisplay((prev) =>
        prev === "0" ? val : prev.length < 8 ? prev + val : prev,
      );
    }
  };

  const amount = parseFloat(display) || 0;
  const src = INCOME_SOURCES.find((s) => s.key === source)!;

  const handleConfirm = () => {
    if (amount <= 0) return;
    const customDate = new Date(`${incomeDate}T${incomeTime}:00`).toISOString();
    onAdd(amount, description, source, customDate);
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-sheet">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 4,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontStyle: "italic",
                fontSize: 15,
                color: "#70b890",
                marginBottom: 2,
              }}
            >
              Money came in ✦
            </div>
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: 20,
                color: "#3a1a28",
              }}
            >
              Add income 💰
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#f0fff5",
              border: "none",
              borderRadius: 10,
              width: 30,
              height: 30,
              fontSize: 16,
              cursor: "pointer",
              color: "#70b890",
            }}
          >
            ×
          </button>
        </div>

        <div className="floral-divider">
          <div className="floral-line" />
          <div className="floral-dot">✿</div>
          <div className="floral-line" />
        </div>

        {/* Source picker */}
        <div className="section-label">where did it come from? 🌷</div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 6,
            marginBottom: 12,
          }}
        >
          {INCOME_SOURCES.map((s) => (
            <div
              key={s.key}
              onClick={() => setSource(s.key)}
              style={{
                borderRadius: 14,
                padding: "8px 4px",
                textAlign: "center",
                border: `2px solid ${source === s.key ? "#70b890" : "#e8f5ee"}`,
                background: source === s.key ? "#f0fff5" : "#fafffe",
                cursor: "pointer",
                transition: "border-color 0.15s",
              }}
            >
              <div style={{ fontSize: 18, marginBottom: 2 }}>{s.icon}</div>
              <div
                style={{
                  fontSize: 8,
                  fontFamily: "var(--font-dm)",
                  fontWeight: 500,
                  color: source === s.key ? "#3a8a5a" : "#a0c0b0",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Amount */}
        <div
          style={{
            background: "#f0fff5",
            border: "1px solid #c8ecd4",
            borderRadius: 20,
            padding: 14,
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          <div
            style={{
              fontSize: 8,
              color: "#70b890",
              fontFamily: "var(--font-dm)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 4,
            }}
          >
            amount received
          </div>
          <div
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: 36,
              color: "#3a1a28",
            }}
          >
            ₹ {display}
          </div>
          <div
            style={{
              fontSize: 11,
              color: "#90c0a0",
              fontFamily: "var(--font-dm)",
              marginTop: 3,
            }}
          >
            {src.icon} From {src.label}
          </div>
        </div>

        {/* Description */}
        <input
          className="diary-input"
          style={{ marginBottom: 10, borderColor: "#c8ecd4" }}
          placeholder="📝 Description... (e.g. April salary, client payment)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Numpad */}
        <div className="numpad" style={{ marginBottom: 10 }}>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"].map(
            (k) => (
              <div
                key={k}
                className={`numkey${k === "⌫" || k === "." ? " special" : ""}`}
                style={
                  k === "⌫" || k === "."
                    ? {
                        background: "#f0fff5",
                        borderColor: "#c8ecd4",
                        color: "#70b890",
                      }
                    : {}
                }
                onClick={() => press(k)}
              >
                {k}
              </div>
            ),
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8,
            marginBottom: 10,
          }}
        >
          <div>
            <div className="section-label" style={{ marginBottom: 4 }}>
              📅 date
            </div>
            <input
              type="date"
              className="diary-input"
              value={incomeDate}
              max={new Date().toISOString().split("T")[0]}
              onChange={(e) => setIncomeDate(e.target.value)}
            />
          </div>
          <div>
            <div className="section-label" style={{ marginBottom: 4 }}>
              🕐 time
            </div>
            <input
              type="time"
              className="diary-input"
              value={incomeTime}
              onChange={(e) => setIncomeTime(e.target.value)}
            />
          </div>
        </div>
        <button
          className="confirm-btn"
          onClick={handleConfirm}
          disabled={amount <= 0}
          style={{ background: "#70b890" }}
        >
          Add ₹{amount.toLocaleString()} Income {src.icon}
        </button>
      </div>
    </div>
  );
}
