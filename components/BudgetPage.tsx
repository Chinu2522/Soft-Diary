"use client";
import { useState } from "react";
import { ENVELOPES, SPENDABLE_ENVELOPES, EnvelopeKey } from "@/lib/types";

export default function BudgetPage({ diary }: any) {
  const [income, setIncome] = useState(diary.data.monthlyIncome);
  const [allocs, setAllocs] = useState({ ...diary.data.allocations });
  const [saved, setSaved] = useState(false);

  const spendableTotal = SPENDABLE_ENVELOPES.reduce((s, k) => s + allocs[k], 0);
  const autoExtra = Math.max(0, income - spendableTotal);
  const totalExtra = diary.data.extraSavingsCarryOver + autoExtra;

  const handleSave = () => {
    diary.updateAllocations(allocs, income);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-enter" style={{ padding: "20px 16px 0" }}>
      <div style={{ marginBottom: 4 }}>
        <div
          style={{
            fontFamily: "var(--font-playfair)",
            fontStyle: "italic",
            fontSize: 15,
            color: "#e0a0b0",
            marginBottom: 2,
          }}
        >
          How much for each? ✦
        </div>
        <div
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: 26,
            color: "#3a1a28",
          }}
        >
          Budget 🎀
        </div>
      </div>
      <div className="floral-divider">
        <div className="floral-line" />
        <div className="floral-dot">✿</div>
        <div className="floral-line" />
      </div>

      {/* Monthly income */}
      <div className="diary-card" style={{ marginBottom: 14 }}>
        <div className="section-label" style={{ marginBottom: 6 }}>
          your monthly income 💰
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontSize: 18,
              color: "#3a1a28",
              fontFamily: "var(--font-dm)",
              fontWeight: 500,
            }}
          >
            ₹
          </span>
          <input
            type="number"
            className="diary-input"
            value={income}
            onChange={(e) =>
              setIncome(Math.max(0, parseInt(e.target.value) || 0))
            }
            style={{ fontSize: 20, fontWeight: 500 }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 10,
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "#c090a0",
              fontFamily: "var(--font-dm)",
            }}
          >
            Allocated to envelopes
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: spendableTotal > income ? "#cc4466" : "#3a1a28",
              fontFamily: "var(--font-dm)",
            }}
          >
            ₹{spendableTotal.toLocaleString()}
          </div>
        </div>
        <div
          style={{
            height: 5,
            background: "#fde8ee",
            borderRadius: 4,
            overflow: "hidden",
            margin: "6px 0",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.min(100, Math.round((spendableTotal / income) * 100))}%`,
              background: spendableTotal > income ? "#cc4466" : "#e07090",
              borderRadius: 4,
            }}
          />
        </div>
        <div
          style={{
            fontSize: 11,
            color: "#70b890",
            fontFamily: "var(--font-dm)",
            fontWeight: 500,
          }}
        >
          🪙 ₹{autoExtra.toLocaleString()} goes to Extra Savings automatically
        </div>
      </div>

      {/* Envelope allocations — spendable only */}
      <div className="section-label">set envelope limits 🌷</div>
      {ENVELOPES.filter((e) => e.key !== "extrasavings").map((env) => {
        const spent = diary.getSpent(env.key);
        const pct = Math.min(
          100,
          Math.round((spent / (allocs[env.key] || 1)) * 100),
        );
        return (
          <div
            key={env.key}
            className="diary-card"
            style={{ marginBottom: 10 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 13,
                  background: env.bgLight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                }}
              >
                {env.icon}
              </div>
              <div
                style={{
                  flex: 1,
                  fontFamily: "var(--font-dm)",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#3a1a28",
                }}
              >
                {env.label}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: env.color,
                  fontFamily: "var(--font-dm)",
                }}
              >
                ₹{spent.toLocaleString()} Spent
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  color: "#3a1a28",
                  fontFamily: "var(--font-dm)",
                  fontWeight: 500,
                }}
              >
                ₹
              </span>
              <input
                type="number"
                className="diary-input"
                value={allocs[env.key]}
                onChange={(e) =>
                  setAllocs((prev: any) => ({
                    ...prev,
                    [env.key]: Math.max(0, parseInt(e.target.value) || 0),
                  }))
                }
                style={{ fontSize: 16, fontWeight: 500 }}
              />
            </div>
            <div className="progress-bg" style={{ background: env.bgLight }}>
              <div
                className="progress-fill"
                style={{ width: `${pct}%`, background: env.barColor }}
              />
            </div>
            <div
              style={{
                fontSize: 10,
                color: "#c090a0",
                fontFamily: "var(--font-dm)",
                marginTop: 4,
              }}
            >
              {pct}% used this month
            </div>
          </div>
        );
      })}

      {/* Extra savings — read only, auto calculated */}
      <div
        className="diary-card"
        style={{
          marginBottom: 14,
          background: "#fffbf0",
          border: "1px solid #f5e4b8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 13,
              background: "#fff8e0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
            }}
          >
            🪙
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: "var(--font-dm)",
                fontSize: 14,
                fontWeight: 500,
                color: "#3a1a28",
              }}
            >
              Extra Savings
            </div>
            <div
              style={{
                fontSize: 10,
                color: "#c0a060",
                fontFamily: "var(--font-dm)",
                marginTop: 2,
              }}
            >
              auto-calculated · carries forward 🌸
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: 20,
              color: "#e8a030",
            }}
          >
            ₹{totalExtra.toLocaleString()}
          </div>
        </div>
        {diary.data.extraSavingsCarryOver > 0 && (
          <div
            style={{
              marginTop: 10,
              background: "#fff",
              borderRadius: 10,
              padding: "8px 10px",
              border: "1px solid #f5e4b8",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: "#c0a060",
                fontFamily: "var(--font-dm)",
              }}
            >
              🌷 ₹{diary.data.extraSavingsCarryOver.toLocaleString()} carried
              over from last month
            </div>
            <div
              style={{
                fontSize: 10,
                color: "#c0a060",
                fontFamily: "var(--font-dm)",
                marginTop: 2,
              }}
            >
              🪙 + ₹{autoExtra.toLocaleString()} new this month
            </div>
          </div>
        )}
      </div>

      <button
        className="confirm-btn"
        onClick={handleSave}
        style={{ marginBottom: 16 }}
      >
        {saved ? "✓ Saved! 🌸" : "Save my budget 🎀"}
      </button>
    </div>
  );
}
