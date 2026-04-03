"use client";
import { useState, useEffect, useCallback } from "react";
import {
  MonthData,
  EnvelopeKey,
  DEFAULT_ALLOCATIONS,
  DEFAULT_MONTHLY_INCOME,
  SPENDABLE_ENVELOPES,
  Income,
} from "./types";

export function getMonthKey(date: Date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function getPrevMonthKey(key: string) {
  const [y, m] = key.split("-").map(Number);
  const d = new Date(y, m - 2, 1);
  return getMonthKey(d);
}

function loadMonth(key: string): MonthData {
  if (typeof window === "undefined") return makeEmpty(key, {});
  const raw = localStorage.getItem(`diary-${key}`);
  if (raw) return JSON.parse(raw);

  // First time opening this month — calculate rollovers from previous month
  const prevKey = getPrevMonthKey(key);
  const prevRaw = localStorage.getItem(`diary-${prevKey}`);

  const rollovers: Partial<Record<EnvelopeKey, number>> = {};

  if (prevRaw) {
    const prev: MonthData = JSON.parse(prevRaw);

    // For each envelope, calculate how much was unspent last month
    SPENDABLE_ENVELOPES.forEach((envKey) => {
      const spent = prev.transactions
        .filter((t) => t.envelope === envKey)
        .reduce((s, t) => s + t.amount, 0);
      const leftover = prev.allocations[envKey] - spent;
      if (leftover > 0) rollovers[envKey] = leftover;
    });

    // Extra savings: its own rollover + any unspent from extrasavings
    const extraSpent = prev.transactions
      .filter((t) => t.envelope === "extrasavings")
      .reduce((s, t) => s + t.amount, 0);
    const extraLeftover = prev.allocations["extrasavings"] - extraSpent;
    rollovers["extrasavings"] =
      (prev.extraSavingsCarryOver ?? 0) + Math.max(0, extraLeftover);
  }

  return makeEmpty(key, rollovers);
}

function makeEmpty(
  key: string,
  rollovers: Partial<Record<EnvelopeKey, number>>,
): MonthData {
  // Each envelope's limit = default allocation + last month's leftover
  const allocations = { ...DEFAULT_ALLOCATIONS };
  Object.keys(rollovers).forEach((k) => {
    const envKey = k as EnvelopeKey;
    allocations[envKey] =
      (DEFAULT_ALLOCATIONS[envKey] ?? 0) + (rollovers[envKey] ?? 0);
  });

  return {
    monthKey: key,
    monthlyIncome: DEFAULT_MONTHLY_INCOME,
    allocations,
    transactions: [],
    incomes: [],
    extraSavingsCarryOver: rollovers["extrasavings"] ?? 0,
    rollovers: rollovers as Record<EnvelopeKey, number>,
  };
}

function saveMonth(data: MonthData) {
  localStorage.setItem(`diary-${data.monthKey}`, JSON.stringify(data));
}

export function useDiary() {
  const [monthKey, setMonthKey] = useState(getMonthKey());
  const [data, setData] = useState<MonthData>(() =>
    makeEmpty(getMonthKey(), {}),
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setData(loadMonth(monthKey));
  }, [monthKey]);

  const addIncome = useCallback(
    (
      amount: number,
      description: string,
      source: Income["source"],
      date?: string,
    ) => {
      setData((prev) => {
        const income: Income = {
          id: Date.now().toString(),
          amount,
          description,
          source,
          date: date ?? new Date().toISOString(), // 👈 use passed date or fallback to now
        };
        const next = {
          ...prev,
          incomes: [income, ...(prev.incomes ?? [])],
          monthlyIncome: (prev.monthlyIncome ?? 0) + amount,
        };
        saveMonth(next);
        return next;
      });
    },
    [],
  );

  const deleteIncome = useCallback((id: string) => {
    setData((prev) => {
      const removed = prev.incomes.find((i) => i.id === id);
      const next = {
        ...prev,
        incomes: prev.incomes.filter((i) => i.id !== id),
        monthlyIncome: Math.max(
          0,
          (prev.monthlyIncome ?? 0) - (removed?.amount ?? 0),
        ),
      };
      saveMonth(next);
      return next;
    });
  }, []);

  const addTransaction = useCallback(
    (envelope: EnvelopeKey, amount: number, note: string, date?: string) => {
      setData((prev) => {
        const tx = {
          id: Date.now().toString(),
          envelope,
          amount,
          note,
          date: date ?? new Date().toISOString(), // 👈 use passed date or fallback to now
        };
        const next = { ...prev, transactions: [tx, ...prev.transactions] };
        saveMonth(next);
        return next;
      });
    },
    [],
  );

  const deleteTransaction = useCallback((id: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        transactions: prev.transactions.filter((t) => t.id !== id),
      };
      saveMonth(next);
      return next;
    });
  }, []);

  const updateAllocations = useCallback(
    (allocs: Record<EnvelopeKey, number>, income?: number) => {
      setData((prev) => {
        const spendableTotal = SPENDABLE_ENVELOPES.reduce(
          (s, k) => s + allocs[k],
          0,
        );
        const newIncome = income ?? prev.monthlyIncome;
        const autoExtra = Math.max(0, newIncome - spendableTotal);
        const next = {
          ...prev,
          monthlyIncome: newIncome,
          allocations: {
            ...allocs,
            extrasavings: (prev.extraSavingsCarryOver ?? 0) + autoExtra,
          },
        };
        saveMonth(next);
        return next;
      });
    },
    [],
  );

  const getSpent = useCallback(
    (envelope: EnvelopeKey) =>
      data.transactions
        .filter((t) => t.envelope === envelope)
        .reduce((s, t) => s + t.amount, 0),
    [data.transactions],
  );

  const getRollover = useCallback(
    (envelope: EnvelopeKey) => data.rollovers?.[envelope] ?? 0,
    [data.rollovers],
  );

  const totalAllocated = SPENDABLE_ENVELOPES.reduce(
    (s, k) => s + data.allocations[k],
    0,
  );
  const totalSpent = data.transactions
    .filter((t) => t.envelope !== "extrasavings")
    .reduce((s, t) => s + t.amount, 0);
  const totalLeft = totalAllocated - totalSpent;

  return {
    data,
    mounted,
    monthKey,
    setMonthKey,
    addTransaction,
    deleteTransaction,
    updateAllocations,
    getSpent,
    getRollover,
    totalAllocated,
    totalSpent,
    totalLeft,
    addIncome,
    deleteIncome,
  };
}
