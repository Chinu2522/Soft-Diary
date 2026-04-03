"use client";
import { useState } from "react";
import { ENVELOPES, EnvelopeKey } from "@/lib/types";

interface Props {
  getSpent: (k: EnvelopeKey) => number;
  allocations: Record<EnvelopeKey, number>;
  onAdd: (
    envelope: EnvelopeKey,
    amount: number,
    note: string,
    date: string, 
  ) => void;
  onClose: () => void;
}

export default function AddSpendModal({
  getSpent,
  allocations,
  onAdd,
  onClose,
}: Props) {
  const [selected, setSelected] = useState<EnvelopeKey>("food");
  const [display, setDisplay] = useState("0");
  const [note, setNote] = useState("");
  const now = new Date();
  const [spendDate, setSpendDate] = useState(now.toISOString().split("T")[0]);
  const [spendTime, setSpendTime] = useState(
    now.toTimeString().slice(0, 5), // gives "14:30" format
  );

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

  const handleConfirm = () => {
    if (amount <= 0) return;
    const customDate = new Date(`${spendDate}T${spendTime}:00`).toISOString();
    onAdd(selected, amount, note, customDate); // 👈 pass customDate
    onClose();
  };

  const cfg = ENVELOPES.find((e) => e.key === selected)!;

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
                color: "#e0a0b0",
                marginBottom: 2,
              }}
            >
              Where did it go? ✦
            </div>
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: 20,
                color: "#3a1a28",
              }}
            >
              Add a spend
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#fff0f5",
              border: "none",
              borderRadius: 10,
              width: 30,
              height: 30,
              fontSize: 16,
              cursor: "pointer",
              color: "#c06080",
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

        <div className="section-label">pick your envelope 🌷</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            marginBottom: 12,
          }}
        >
          {ENVELOPES.map((env) => {
            const spent = getSpent(env.key);
            const left = allocations[env.key] - spent;
            const isSel = selected === env.key;
            return (
              <div
                key={env.key}
                onClick={() => setSelected(env.key)}
                style={{
                  border: `2px solid ${isSel ? env.color : env.border}`,
                  borderRadius: 16,
                  padding: "10px 12px",
                  background: env.bgLight,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  cursor: "pointer",
                  transition: "border-color 0.15s",
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 12,
                    background: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                  }}
                >
                  {env.icon}
                </div>
                <div
                  style={{
                    flex: 1,
                    fontFamily: "var(--font-dm)",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#3a1a28",
                  }}
                >
                  {env.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: 11,
                    fontWeight: 500,
                    color: left < 0 ? "#cc4466" : env.color,
                  }}
                >
                  {isSel && "✓ "}
                  {left < 0 ? `over!` : `₹${left.toLocaleString()} left`}
                </div>
              </div>
            );
          })}
        </div>

        <div className="amount-display">
          <div className="section-label" style={{ marginBottom: 4 }}>
            you're spending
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
              color: "#d0a0b0",
              fontFamily: "var(--font-dm)",
              marginTop: 4,
            }}
          >
            from {cfg.label} {cfg.icon}
          </div>
        </div>

        <input
          className="diary-input"
          style={{ marginBottom: 8 }}
          placeholder="📝 Add a note... (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        {/* Date and time picker */}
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
              value={spendDate}
              max={new Date().toISOString().split("T")[0]}
              onChange={(e) => setSpendDate(e.target.value)}
            />
          </div>
          <div>
            <div className="section-label" style={{ marginBottom: 4 }}>
              🕐 time
            </div>
            <input
              type="time"
              className="diary-input"
              value={spendTime}
              onChange={(e) => setSpendTime(e.target.value)}
            />
          </div>
        </div>

        <div className="numpad" style={{ marginBottom: 10 }}>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"].map(
            (k) => (
              <div
                key={k}
                className={`numkey${k === "⌫" || k === "." ? " special" : ""}`}
                onClick={() => press(k)}
              >
                {k}
              </div>
            ),
          )}
        </div>

        <button
          className="confirm-btn"
          onClick={handleConfirm}
          disabled={amount <= 0}
        >
          Deduct from {cfg.label} {cfg.icon}
        </button>
      </div>
    </div>
  );
}
