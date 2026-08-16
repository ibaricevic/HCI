import { useSyncExternalStore } from "react";
import type { Order } from "@/lib/types";

const LAST_ORDER_KEY = "honey-heaven:last-order";

/** Generates an order number like HH-20260816-4821. Not cryptographically
 * unique — good enough for a simulated checkout with no backend. */
export function generateOrderNumber(date = new Date()) {
  const stamp = date.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(1000 + Math.random() * 9000);
  return `HH-${stamp}-${random}`;
}

export function saveLastOrder(order: Order) {
  window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
}

// Cached so useSyncExternalStore gets a stable reference when the underlying
// localStorage value hasn't actually changed between reads.
let cachedRaw: string | null | undefined;
let cachedOrder: Order | null = null;

function readSnapshot(): Order | null {
  const raw = window.localStorage.getItem(LAST_ORDER_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedOrder = raw ? (JSON.parse(raw) as Order) : null;
    } catch {
      cachedOrder = null;
    }
  }
  return cachedOrder;
}

function getServerSnapshot(): Order | null {
  return null;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

/** The most recently placed order, read from localStorage. Used by the
 * order confirmation page since there's no backend to fetch it from. */
export function useLastOrder() {
  return useSyncExternalStore(subscribe, readSnapshot, getServerSnapshot);
}
