"use client";
import { useEffect, useState } from "react";
import { ENVELOPES, EnvelopeKey, MonthData } from "@/lib/types";

function getAllSavedMonths(): MonthData[] {
  const months: MonthData[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith("diary-")) {
      try {
        const data: MonthData = JSON.parse(localStorage.getItem(key)!);
        months.push(data);
      } catch {}
    }
  }
  return months.sort((a, b) => b.monthKey.localeCompare(a.monthKey));
}

function formatMonthKey(key: string) {
  const [y, m] = key.split("-");
  return new Date(parseInt(y), parseInt(m) - 1, 1).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
}

export default function HistoryPage({ diary }: { diary: any }) {
  const [months, setMonths] = useState<MonthData[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setMonths(getAllSavedMonths());
  }, [diary.data]);

  // Cumulative totals
  const cumulativeIncome = months.reduce(
    (sum, m) => sum + (m.monthlyIncome ?? 0),
    0,
  );
  const cumulativeSpent = months.reduce(
    (sum, m) => sum + m.transactions.reduce((s, t) => s + t.amount, 0),
    0,
  );
  const cumulativeSaved = cumulativeIncome - cumulativeSpent;

  const savingsRate =
    cumulativeIncome > 0
      ? Math.round((cumulativeSaved / cumulativeIncome) * 100)
      : 0;

  if (months.length === 0)
    return (
      <div className="page-enter" style={{ padding: "20px 16px 0" }}>
        <div
          style={{
            fontFamily: "var(--font-playfair)",
            fontStyle: "italic",
            fontSize: 15,
            color: "#e0a0b0",
            marginBottom: 2,
          }}
        >
          Your journey so far ✦
        </div>
        <div
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: 26,
            color: "#3a1a28",
            marginBottom: 20,
          }}
        >
          History 📅
        </div>
        <div className="floral-divider">
          <div className="floral-line" />
          <div className="floral-dot">✿</div>
          <div className="floral-line" />
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "40px 0",
            color: "#d0a8b4",
            fontFamily: "var(--font-playfair)",
            fontStyle: "italic",
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 10 }}>🌸</div>
          no past months yet, dear
        </div>
      </div>
    );

  return (
    <div className="page-enter" style={{ padding: "20px 16px 0" }}>
      {/* Header */}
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
          Your journey so far ✦
        </div>
        <div
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: 26,
            color: "#3a1a28",
          }}
        >
          History 📅
        </div>
      </div>

      <div className="floral-divider">
        <div className="floral-line" />
        <div className="floral-dot">✿</div>
        <div className="floral-line" />
      </div>

      {/* All-time summary */}
      <div className="diary-card" style={{ marginBottom: 14 }}>
        <div className="section-label" style={{ marginBottom: 10 }}>
          all time summary 🌸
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
                fontSize: 14,
                color: "#3a1a28",
              }}
            >
              ₹{cumulativeIncome.toLocaleString()}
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
                fontSize: 14,
                color: "#3a1a28",
              }}
            >
              ₹{cumulativeSpent.toLocaleString()}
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
              saved
            </div>
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: 14,
                color: cumulativeSaved > 0 ? "#3a8a5a" : "#cc4466",
              }}
            >
              ₹{cumulativeSaved.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Savings rate bar */}
        <div
          style={{
            marginBottom: 4,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: "#c090a0",
              fontFamily: "var(--font-dm)",
            }}
          >
            Overall savings rate
          </div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 500,
              color: "#70b890",
              fontFamily: "var(--font-dm)",
            }}
          >
            {savingsRate}%
          </div>
        </div>
        <div className="progress-bg">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(100, savingsRate)}%`,
              background: "#70b890",
            }}
          />
        </div>

        {/* Total months tracked */}
        <div
          style={{
            marginTop: 10,
            textAlign: "center",
            fontSize: 10,
            color: "#d0a8b4",
            fontFamily: "var(--font-dm)",
          }}
        >
          Tracking across {months.length} month{months.length > 1 ? "s" : ""} 🌷
        </div>
      </div>

      {/* Month-by-month */}
      <div className="section-label">month by month 🗓</div>

      {months.map((month) => {
        const totalSpent = month.transactions.reduce((s, t) => s + t.amount, 0);
        const earned = month.monthlyIncome ?? 0;
        const saved = earned - totalSpent;
        const savingsPct = earned > 0 ? Math.round((saved / earned) * 100) : 0;
        const isExpanded = expanded === month.monthKey;
        const isCurrent = month.monthKey === diary.monthKey;

        // Sort transactions by date newest first
        const sortedTx = [...month.transactions].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );

        // Sort incomes by date newest first
        const sortedIncomes = [...(month.incomes ?? [])].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );

        return (
          <div
            key={month.monthKey}
            className="diary-card"
            style={{
              marginBottom: 10,
              border: isCurrent ? "1.5px solid #f5c8d4" : "1px solid #f5dce0",
            }}
          >
            {/* Month header row — tap to expand */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                cursor: "pointer",
              }}
              onClick={() => setExpanded(isExpanded ? null : month.monthKey)}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 3,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-playfair)",
                      fontSize: 15,
                      color: "#3a1a28",
                    }}
                  >
                    {formatMonthKey(month.monthKey)}
                  </div>
                  {isCurrent && (
                    <span
                      style={{
                        fontSize: 8,
                        background: "#fff0f5",
                        color: "#e07090",
                        border: "1px solid #f5c8d4",
                        borderRadius: 10,
                        padding: "1px 6px",
                        fontFamily: "var(--font-dm)",
                        fontWeight: 500,
                      }}
                    >
                      current
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <span
                    style={{
                      fontSize: 10,
                      color: "#cc4466",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    Spent ₹{totalSpent.toLocaleString()}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      color: "#70b890",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    Saved ₹{saved.toLocaleString()}
                  </span>
                  {(month.incomes ?? []).length > 0 && (
                    <span
                      style={{
                        fontSize: 10,
                        color: "#3a8a5a",
                        fontFamily: "var(--font-dm)",
                      }}
                    >
                      Earned ₹{(month.monthlyIncome ?? 0).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              {/* Savings % badge */}
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: 18,
                    color:
                      savingsPct >= 20
                        ? "#70b890"
                        : savingsPct >= 10
                          ? "#e8a030"
                          : "#cc4466",
                  }}
                >
                  {savingsPct}%
                </div>
                <div
                  style={{
                    fontSize: 9,
                    color: "#d0a8b4",
                    fontFamily: "var(--font-dm)",
                  }}
                >
                  Saved
                </div>
              </div>

              <div style={{ fontSize: 11, color: "#d0a8b4" }}>
                {isExpanded ? "▲" : "▼"}
              </div>
            </div>


            {/* Expanded section */}
            {isExpanded && (
              <div
                style={{
                  marginTop: 14,
                  borderTop: "1px solid #fdf0f4",
                  paddingTop: 14,
                }}
              >
                {/* Envelope breakdown */}
                <div className="section-label" style={{ marginBottom: 8 }}>
                  envelope breakdown 🌷
                </div>
                {ENVELOPES.map((env) => {
                  const spent = month.transactions
                    .filter((t) => t.envelope === env.key)
                    .reduce((s, t) => s + t.amount, 0);
                  const alloc = month.allocations[env.key] ?? 0;
                  const left = alloc - spent;
                  const pct =
                    alloc > 0
                      ? Math.min(100, Math.round((spent / alloc) * 100))
                      : 0;
                  const rollover = month.rollovers?.[env.key] ?? 0;

                  return (
                    <div key={env.key} style={{ marginBottom: 10 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          marginBottom: 4,
                        }}
                      >
                        <div
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 9,
                            background: env.bgLight,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 13,
                            flexShrink: 0,
                          }}
                        >
                          {env.icon}
                        </div>
                        <div
                          style={{
                            flex: 1,
                            fontSize: 12,
                            fontWeight: 500,
                            color: "#3a1a28",
                            fontFamily: "var(--font-dm)",
                          }}
                        >
                          {env.label}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 500,
                            color: left < 0 ? "#cc4466" : "#70b890",
                            fontFamily: "var(--font-dm)",
                          }}
                        >
                          {left < 0
                            ? `−₹${Math.abs(left).toLocaleString()}`
                            : `+₹${left.toLocaleString()}`}
                        </div>
                      </div>
                      <div
                        className="progress-bg"
                        style={{ background: env.bgLight }}
                      >
                        <div
                          className="progress-fill"
                          style={{
                            width: `${pct}%`,
                            background: left < 0 ? "#cc4466" : env.barColor,
                          }}
                        />
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginTop: 3,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 9,
                            color: "#c090a0",
                            fontFamily: "var(--font-dm)",
                          }}
                        >
                          ₹{spent.toLocaleString()} of ₹{alloc.toLocaleString()}
                        </div>
                        {rollover > 0 && (
                          <div
                            style={{
                              fontSize: 9,
                              color: env.color,
                              fontFamily: "var(--font-dm)",
                            }}
                          >
                            🌷 incl. ₹{rollover.toLocaleString()} rollover
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Income log for this month */}
                {sortedIncomes.length > 0 && (
                  <>
                    <div
                      className="floral-divider"
                      style={{ margin: "10px 0" }}
                    >
                      <div className="floral-line" />
                      <div className="floral-dot">✿</div>
                      <div className="floral-line" />
                    </div>
                    <div className="section-label" style={{ marginBottom: 8 }}>
                      income received 💰
                    </div>
                    {sortedIncomes.map((inc) => (
                      <div
                        key={inc.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "7px 0",
                          borderBottom: "1px solid #fdf0f4",
                        }}
                      >
                        <div
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 9,
                            background: "#f0fff5",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 13,
                            flexShrink: 0,
                          }}
                        >
                          💰
                        </div>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 500,
                              color: "#3a1a28",
                              fontFamily: "var(--font-dm)",
                            }}
                          >
                            {inc.description || inc.source}
                          </div>
                          <div
                            style={{
                              fontSize: 9,
                              color: "#d0a8b4",
                              fontFamily: "var(--font-dm)",
                              marginTop: 1,
                            }}
                          >
                            {new Date(inc.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                            })}
                            {" · "}
                            {new Date(inc.date).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            fontWeight: 500,
                            color: "#3a8a5a",
                            fontFamily: "var(--font-dm)",
                          }}
                        >
                          +₹{inc.amount.toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {/* Transaction log for this month sorted by time */}
                {sortedTx.length > 0 && (
                  <>
                    <div
                      className="floral-divider"
                      style={{ margin: "10px 0" }}
                    >
                      <div className="floral-line" />
                      <div className="floral-dot">✿</div>
                      <div className="floral-line" />
                    </div>
                    <div className="section-label" style={{ marginBottom: 8 }}>
                      all transactions · {sortedTx.length} entries 📖
                    </div>
                    {sortedTx.map((tx) => {
                      const env = ENVELOPES.find((e) => e.key === tx.envelope)!;
                      return (
                        <div
                          key={tx.id}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "7px 0",
                            borderBottom: "1px solid #fdf0f4",
                          }}
                        >
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: 9,
                              background: env.bgLight,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 13,
                              flexShrink: 0,
                            }}
                          >
                            {env.icon}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                fontSize: 12,
                                fontWeight: 500,
                                color: "#3a1a28",
                                fontFamily: "var(--font-dm)",
                              }}
                            >
                              {tx.note || env.label}
                            </div>
                            <div
                              style={{
                                display: "flex",
                                gap: 5,
                                marginTop: 1,
                                alignItems: "center",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 8,
                                  background: env.bgLight,
                                  color: env.color,
                                  border: `1px solid ${env.border}`,
                                  borderRadius: 6,
                                  padding: "1px 5px",
                                  fontFamily: "var(--font-dm)",
                                  fontWeight: 500,
                                }}
                              >
                                {env.icon} {env.label}
                              </span>
                              <span
                                style={{
                                  fontSize: 9,
                                  color: "#d0a8b4",
                                  fontFamily: "var(--font-dm)",
                                }}
                              >
                                {new Date(tx.date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                })}
                                {" · "}
                                {new Date(tx.date).toLocaleTimeString("en-IN", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 500,
                              color: "#cc4466",
                              fontFamily: "var(--font-dm)",
                            }}
                          >
                            −₹{tx.amount.toLocaleString()}
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}

                {/* Empty state */}
                {sortedTx.length === 0 && sortedIncomes.length === 0 && (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "20px 0",
                      color: "#d0a8b4",
                      fontFamily: "var(--font-playfair)",
                      fontStyle: "italic",
                      fontSize: 13,
                    }}
                  >
                    no entries this month 🌸
                  </div>
                )}

                {/* Summary footer */}
                <div
                  style={{
                    marginTop: 10,
                    background: "#fff8fa",
                    borderRadius: 12,
                    padding: "10px 12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      color: "#c090a0",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    {sortedTx.length} spend{sortedTx.length !== 1 ? "s" : ""} ·{" "}
                    {sortedIncomes.length} income
                    {sortedIncomes.length !== 1 ? "s" : ""}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 500,
                      color: saved > 0 ? "#70b890" : "#cc4466",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    {saved > 0
                      ? `saved ₹${saved.toLocaleString()} 🌷`
                      : `over by ₹${Math.abs(saved).toLocaleString()} 🕳`}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      <div style={{ height: 20 }} />
    </div>
  );
}
