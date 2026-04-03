"use client";
import { useState } from "react";
import { useDiary } from "@/lib/store";
import { ENVELOPES, EnvelopeKey } from "@/lib/types";
import EnvelopeCard from "@/components/EnvelopeCard";
import AddSpendModal from "@/components/AddSpendModal";
import DiaryPage from "@/components/DiaryPage";
import BudgetPage from "@/components/BudgetPage";
import HistoryPage from "@/components/HistoryPage";
import IncomePage from "@/components/IncomePage";
import ResetBanner from "@/components/ResetBanner";

type Tab = "home" | "diary" | "budget" | "history" | "income";

export default function Home() {
  const diary = useDiary();
  const [tab, setTab] = useState<Tab>("home");
  const [showAdd, setShowAdd] = useState(false);

  const now = new Date();
  const monthLabel = now.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
  const daysLeft =
    new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() -
    now.getDate();
  const isEndOfMonth = daysLeft <= 2;

  if (!diary.mounted)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFF5F0",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: 20,
            color: "#e07090",
          }}
        >
          🌸
        </div>
      </div>
    );
  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning, Chinmayee 🌸";
    if (hour < 17) return "Good Afternoon, Chinmayee ☀️";
    if (hour < 21) return "Good Evening, Chinmayee 🌷";
    return "Good Night, Chinmayee 🌙";
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FFF5F0",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 430,
          background: "#FFF5F0",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div style={{ flex: 1, overflowY: "auto", paddingBottom: 80 }}>
          {tab === "home" && (
            <div className="page-enter" style={{ padding: "20px 16px 0" }}>
              {isEndOfMonth && <ResetBanner diary={diary} />}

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
                    {getGreeting()} ✦
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-playfair)",
                      fontSize: 26,
                      color: "#3a1a28",
                    }}
                  >
                    My Expenses 🌸
                  </div>
                </div>
                <div className="sticker">{monthLabel}</div>
              </div>

              <div className="floral-divider">
                <div className="floral-line" />
                <div className="floral-dot">✿</div>
                <div className="floral-line" />
              </div>

              {/* Summary card */}
              <div className="diary-card" style={{ marginBottom: 16 }}>
                <div className="section-label" style={{ marginBottom: 6 }}>
                  this month's budget
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 8,
                    marginBottom: 2,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-playfair)",
                      fontSize: 30,
                      color: "#3a1a28",
                    }}
                  >
                    ₹{diary.totalAllocated.toLocaleString()}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#d0a8b4",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    total
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      color: "#e07090",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    ₹{diary.totalSpent.toLocaleString()} spent
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#70b890",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    ₹{Math.max(0, diary.totalLeft).toLocaleString()} left
                  </div>
                </div>
                <div className="progress-bg">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(100, Math.round((diary.totalSpent / diary.totalAllocated) * 100))}%`,
                      background: "#e07090",
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: 6,
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      color: "#d0b0b8",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    {Math.round(
                      (diary.totalSpent / diary.totalAllocated) * 100,
                    )}
                    % used
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: "#d0b0b8",
                      fontFamily: "var(--font-dm)",
                    }}
                  >
                    {daysLeft} days left 🗓
                  </div>
                </div>
              </div>

              <div className="section-label">my envelopes 🌷</div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  marginBottom: 16,
                }}
              >
                {ENVELOPES.map((env) => (
                  <EnvelopeCard
                    key={env.key}
                    config={env}
                    allocated={diary.data.allocations[env.key]}
                    spent={diary.getSpent(env.key)}
                    rollover={diary.getRollover(env.key)}
                    onClick={() => setShowAdd(true)}
                  />
                ))}
              </div>

              {/* Recent transactions preview */}
              {diary.data.transactions.length > 0 && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 8,
                    }}
                  >
                    <div className="section-label" style={{ marginBottom: 0 }}>
                      recent expenses 📖
                    </div>
                    <div
                      onClick={() => setTab("diary")}
                      style={{
                        fontSize: 11,
                        color: "#e07090",
                        cursor: "pointer",
                        fontFamily: "var(--font-dm)",
                      }}
                    >
                      See all →
                    </div>
                  </div>
                  <div className="diary-card">
                    {[...diary.data.transactions]
                      .sort(
                        (a, b) =>
                          new Date(b.date).getTime() - new Date(a.date).getTime(),
                      )
                      .slice(0, 4)
                      .map((tx) => {
                      const env = ENVELOPES.find((e) => e.key === tx.envelope)!;
                      return (
                        <div key={tx.id} className="tx-row">
                          <div
                            className="tx-icon"
                            style={{ background: env.bgLight }}
                          >
                            {env.icon}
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
                              {tx.note || env.label}
                            </div>
                            <div
                              style={{
                                fontSize: 10,
                                color: "#d0a8b4",
                                fontFamily: "var(--font-dm)",
                              }}
                            >
                              {new Date(tx.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                          <div
                            style={{
                              fontSize: 13,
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
                  </div>
                </>
              )}
            </div>
          )}

          {tab === "diary" && <DiaryPage diary={diary} />}
          {tab === "budget" && <BudgetPage diary={diary} />}
          {tab === "history" && <HistoryPage diary={diary} />}
          {tab === "income" && <IncomePage diary={diary} />}
        </div>

        {/* Bottom nav */}
        <div
          className="bottom-nav"
          style={{ position: "sticky", bottom: 0, zIndex: 10 }}
        >
          <div
            className={`nav-item${tab === "home" ? " active" : ""}`}
            onClick={() => setTab("home")}
          >
            <span style={{ fontSize: 18 }}>🏠</span>
            <span>home</span>
          </div>
          <div
            className={`nav-item${tab === "diary" ? " active" : ""}`}
            onClick={() => setTab("diary")}
          >
            <span style={{ fontSize: 18 }}>📖</span>
            <span>diary</span>
          </div>
          <div className="nav-fab">
            <div className="fab-btn" onClick={() => setShowAdd(true)}>
              +
            </div>
            <span
              style={{
                fontSize: 9,
                color: "#e0a0b0",
                fontFamily: "var(--font-dm)",
              }}
            >
              add
            </span>
          </div>
          <div
            className={`nav-item${tab === "budget" ? " active" : ""}`}
            onClick={() => setTab("budget")}
          >
            <span style={{ fontSize: 18 }}>🎀</span>
            <span>budget</span>
          </div>
          <div
            className={`nav-item${tab === "history" ? " active" : ""}`}
            onClick={() => setTab("history")}
          >
            <span style={{ fontSize: 18 }}>📅</span>
            <span>history</span>
          </div>
          <div
            className={`nav-item${tab === "income" ? " active" : ""}`}
            onClick={() => setTab("income")}
          >
            <span style={{ fontSize: 18 }}>💰</span>
            <span>income</span>
          </div>
        </div>

        {showAdd && (
          <AddSpendModal
            getSpent={diary.getSpent}
            allocations={diary.data.allocations}
            onAdd={diary.addTransaction}
            onClose={() => setShowAdd(false)}
          />
        )}
      </div>
    </div>
  );
}
