"use client";
import { useState } from "react";
import { INCOME_SOURCES, Income } from "@/lib/types";
import AddIncomeModal from "./AddIncomeModal";

interface Props {
  diary: {
    data: { incomes: Income[]; monthlyIncome: number };
    monthKey: string;
    addIncome: (amount: number, desc: string, source: any) => void;
    deleteIncome: (id: string) => void;
    totalSpent: number;
  };
}

function groupByDay(incomes: Income[]) {
  const groups: { label: string; items: Income[] }[] = [];
  const map = new Map<string, Income[]>();
  incomes.forEach((inc) => {
    const d = new Date(inc.date);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    let label: string;
    if (d.toDateString() === today.toDateString()) label = "☀️ today";
    else if (d.toDateString() === yesterday.toDateString())
      label = "🌙 yesterday";
    else label = `🌸 ${d.toLocaleDateString("en-GB")}`;
    if (!map.has(label)) {
      map.set(label, []);
      groups.push({ label, items: map.get(label)! });
    }
    map.get(label)!.push(inc);
  });
  return groups;
}

export default function IncomePage({ diary }: Props) {
  const [showAdd, setShowAdd] = useState(false);
  const incomes = diary.data.incomes ?? [];
  const totalIncome = diary.data.monthlyIncome;
  const totalSpent = diary.totalSpent;
  const totalSaved = Math.max(0, totalIncome - totalSpent);
  const groups = groupByDay(incomes);

  // Breakdown by source
  const bySource = INCOME_SOURCES.map((src) => ({
    ...src,
    total: incomes
      .filter((i) => i.source === src.key)
      .reduce((s, i) => s + i.amount, 0),
  })).filter((s) => s.total > 0);

  return (
    <div className="page-enter" style={{ padding: "20px 16px 0" }}>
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
            Money coming in ✦
          </div>
          <div
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: 26,
              color: "#3a1a28",
            }}
          >
            Income 💰
          </div>
        </div>
        <div
          onClick={() => setShowAdd(true)}
          style={{
            background: "#70b890",
            color: "white",
            borderRadius: 14,
            padding: "8px 14px",
            fontSize: 12,
            fontFamily: "var(--font-dm)",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Add
        </div>
      </div>

      <div className="floral-divider">
        <div className="floral-line" />
        <div className="floral-dot">✿</div>
        <div className="floral-line" />
      </div>

      {/* Summary */}
      <div
        className="diary-card"
        style={{
          marginBottom: 14,
          background: "#f5fffb",
          border: "1px solid #c8ecd4",
        }}
      >
        <div className="section-label" style={{ marginBottom: 8 }}>
          this month at a glance 🌱
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              background: "#f0fff5",
              borderRadius: 14,
              padding: "10px 8px",
              textAlign: "center",
              border: "1px solid #c8ecd4",
            }}
          >
            <div
              style={{
                fontSize: 9,
                color: "#3a8a5a",
                fontFamily: "var(--font-dm)",
                fontWeight: 500,
                marginBottom: 3,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              earned
            </div>
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: 16,
                color: "#3a1a28",
              }}
            >
              ₹{totalIncome.toLocaleString()}
            </div>
          </div>
          <div
            style={{
              background: "#fff0f5",
              borderRadius: 14,
              padding: "10px 8px",
              textAlign: "center",
              border: "1px solid #f5c8d4",
            }}
          >
            <div
              style={{
                fontSize: 9,
                color: "#c06080",
                fontFamily: "var(--font-dm)",
                fontWeight: 500,
                marginBottom: 3,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              spent
            </div>
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: 16,
                color: "#3a1a28",
              }}
            >
              ₹{totalSpent.toLocaleString()}
            </div>
          </div>
          <div
            style={{
              background: "#fffbf0",
              borderRadius: 14,
              padding: "10px 8px",
              textAlign: "center",
              border: "1px solid #f5e4b8",
            }}
          >
            <div
              style={{
                fontSize: 9,
                color: "#c09030",
                fontFamily: "var(--font-dm)",
                fontWeight: 500,
                marginBottom: 3,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Saved
            </div>
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: 16,
                color: totalSaved > 0 ? "#3a8a5a" : "#cc4466",
              }}
            >
              ₹{totalSaved.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Saved vs spent bar */}
        <div
          style={{
            height: 8,
            background: "#fde8ee",
            borderRadius: 6,
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div
            style={{
              width: `${totalIncome > 0 ? Math.min(100, Math.round((totalSpent / totalIncome) * 100)) : 0}%`,
              background: "#e07090",
              borderRadius: "6px 0 0 6px",
              transition: "width 0.4s",
            }}
          />
          <div style={{ flex: 1, background: "#70b890" }} />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 5,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 2,
                background: "#e07090",
              }}
            />
            <div
              style={{
                fontSize: 9,
                color: "#c090a0",
                fontFamily: "var(--font-dm)",
              }}
            >
              Spent{" "}
              {totalIncome > 0
                ? Math.round((totalSpent / totalIncome) * 100)
                : 0}
              %
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 2,
                background: "#70b890",
              }}
            />
            <div
              style={{
                fontSize: 9,
                color: "#70b890",
                fontFamily: "var(--font-dm)",
              }}
            >
              Saved{" "}
              {totalIncome > 0
                ? Math.round((totalSaved / totalIncome) * 100)
                : 0}
              %
            </div>
          </div>
        </div>
      </div>

      {/* By source breakdown */}
      {bySource.length > 0 && (
        <>
          <div className="section-label">by source 🌷</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
              marginBottom: 14,
            }}
          >
            {bySource.map((src) => (
              <div
                key={src.key}
                style={{
                  background: "white",
                  borderRadius: 14,
                  padding: "10px 12px",
                  border: "1px solid #f0fdf5",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 12,
                    background: "#f0fff5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                >
                  {src.icon}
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
                  {src.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: 15,
                    color: "#3a8a5a",
                  }}
                >
                  ₹{src.total.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Income log */}
      <div className="section-label">income log 📋</div>

      {groups.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "30px 0",
            color: "#d0a8b4",
            fontFamily: "var(--font-playfair)",
            fontStyle: "italic",
          }}
        >
          <div style={{ fontSize: 28, marginBottom: 8 }}>💰</div>
          No income recorded yet
          <div style={{ marginTop: 12 }}>
            <div
              onClick={() => setShowAdd(true)}
              style={{
                display: "inline-block",
                background: "#70b890",
                color: "white",
                borderRadius: 14,
                padding: "10px 20px",
                fontSize: 12,
                fontFamily: "var(--font-dm)",
                cursor: "pointer",
              }}
            >
              Add your first income
            </div>
          </div>
        </div>
      ) : (
        groups.map((group) => (
          <div key={group.label} style={{ marginBottom: 8 }}>
            <div className="section-label" style={{ marginBottom: 6 }}>
              {group.label}
            </div>
            <div className="diary-card" style={{ padding: "4px 14px" }}>
              {group.items.map((inc) => {
                const src = INCOME_SOURCES.find((s) => s.key === inc.source)!;
                return (
                  <div key={inc.id} className="tx-row">
                    <div className="tx-icon" style={{ background: "#f0fff5" }}>
                      {src.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 500,
                          color: "#3a1a28",
                          fontFamily: "var(--font-dm)",
                        }}
                      >
                        {inc.description || src.label}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: 6,
                          marginTop: 2,
                          alignItems: "center",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 9,
                            background: "#f0fff5",
                            color: "#3a8a5a",
                            border: "1px solid #c8ecd4",
                            borderRadius: 8,
                            padding: "1px 6px",
                            fontFamily: "var(--font-dm)",
                            fontWeight: 500,
                          }}
                        >
                          {src.icon} {src.label}
                        </span>
                        <span
                          style={{
                            fontSize: 9,
                            color: "#d0a8b4",
                            fontFamily: "var(--font-dm)",
                          }}
                        >
                          {new Date(inc.date).toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        gap: 4,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 500,
                          color: "#3a8a5a",
                          fontFamily: "var(--font-dm)",
                        }}
                      >
                        +₹{inc.amount.toLocaleString()}
                      </div>
                      <div
                        onClick={() => diary.deleteIncome(inc.id)}
                        style={{
                          fontSize: 10,
                          color: "#ce5271",
                          cursor: "pointer",
                          fontFamily: "var(--font-dm)",
                        }}
                      >
                        Remove
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}

      <div style={{ height: 20 }} />

      {showAdd && (
        <AddIncomeModal
          onAdd={diary.addIncome}
          onClose={() => setShowAdd(false)}
        />
      )}
    </div>
  );
}
