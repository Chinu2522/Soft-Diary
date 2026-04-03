"use client";
import { ENVELOPES, EnvelopeKey, Transaction } from "@/lib/types";

interface Props {
  diary: {
    data: {
      transactions: Transaction[];
      allocations: Record<EnvelopeKey, number>;
    };
    getSpent: (k: EnvelopeKey) => number;
    deleteTransaction: (id: string) => void;
  };
}

function groupByDay(txs: Transaction[]) {
  const groups: { label: string; txs: Transaction[] }[] = [];
  const map = new Map<string, Transaction[]>();
  txs.forEach((tx) => {
    const d = new Date(tx.date);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    let label: string;
    if (d.toDateString() === today.toDateString()) label = "☀️ Today";
    else if (d.toDateString() === yesterday.toDateString())
      label = "🌙 Yesterday";
    else label = `🌸 ${d.toLocaleDateString("en-GB")}`;
    if (!map.has(label)) {
      map.set(label, []);
      groups.push({ label, txs: map.get(label)! });
    }
    map.get(label)!.push(tx);
  });
  return groups;
}

export default function DiaryPage({ diary }: Props) {
  const sorted = [...diary.data.transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const groups = groupByDay(sorted);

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
          Every little thing ✦
        </div>
        <div
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: 26,
            color: "#3a1a28",
          }}
        >
          My Expenss 📖
        </div>
      </div>

      <div className="floral-divider">
        <div className="floral-line" />
        <div className="floral-dot">✿</div>
        <div className="floral-line" />
      </div>

      {/* Summary chips */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 6,
          marginBottom: 14,
        }}
      >
        {ENVELOPES.map((env) => {
          const spent = diary.getSpent(env.key);
          const over = spent > diary.data.allocations[env.key];
          return (
            <div
              key={env.key}
              style={{
                background: env.bgLight,
                border: `1px solid ${env.border}`,
                borderRadius: 14,
                padding: "9px 8px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 16, marginBottom: 3 }}>{env.icon}</div>
              <div
                style={{
                  fontSize: 9,
                  color: env.color,
                  fontFamily: "var(--font-dm)",
                  fontWeight: 500,
                  marginBottom: 2,
                }}
              >
                {env.label.split(" ")[0].toLowerCase()}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: over ? "#cc4466" : "#3a1a28",
                  fontFamily: "var(--font-dm)",
                }}
              >
                {over
                  ? `+₹${(spent - diary.data.allocations[env.key]).toLocaleString()}!`
                  : `₹${spent.toLocaleString()}`}
              </div>
            </div>
          );
        })}
      </div>

      {groups.length === 0 ? (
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
          no entries yet, dear
        </div>
      ) : (
        groups.map((group) => (
          <div key={group.label} style={{ marginBottom: 8 }}>
            <div className="section-label" style={{ marginBottom: 6 }}>
              {group.label}
            </div>
            <div className="diary-card" style={{ padding: "4px 14px" }}>
              {group.txs.map((tx) => {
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
                          display: "flex",
                          gap: 6,
                          marginTop: 2,
                          alignItems: "center",
                        }}
                      >
                        <span
                          className="tag-chip"
                          style={{ background: env.bgLight, color: env.color }}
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
                          {new Date(tx.date).toLocaleTimeString("en-IN", {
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
                          color: "#cc4466",
                          fontFamily: "var(--font-dm)",
                        }}
                      >
                        −₹{tx.amount.toLocaleString()}
                      </div>
                      <div
                        onClick={() => diary.deleteTransaction(tx.id)}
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
    </div>
  );
}
