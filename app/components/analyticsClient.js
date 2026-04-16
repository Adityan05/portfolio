"use client";

export const VISITED_KEY = "portfolio_visited_v1";
export const VISITOR_ID_KEY = "portfolio_visitor_id_v1";
export const PUBLIC_IP_CACHE_KEY = "portfolio_public_ip_v1";

function makeVisitorId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getOrCreateVisitorState() {
  if (typeof window === "undefined") {
    return { visitorId: null, isUnique: false };
  }

  const existingId = window.localStorage.getItem(VISITOR_ID_KEY);
  const visitorId = existingId || makeVisitorId();
  const hasVisited = window.localStorage.getItem(VISITED_KEY) === "1";

  if (!existingId) {
    window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
  }

  if (!hasVisited) {
    window.localStorage.setItem(VISITED_KEY, "1");
  }

  return {
    visitorId,
    isUnique: !hasVisited,
  };
}

export function sendTrackingEvent(url, payload) {
  const data = JSON.stringify(payload);

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.sendBeacon === "function"
  ) {
    const blob = new Blob([data], { type: "application/json" });
    const sent = navigator.sendBeacon(url, blob);
    if (sent) {
      return;
    }
  }

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: data,
    keepalive: true,
  }).catch(() => undefined);
}

export async function getClientPublicIp() {
  if (typeof window === "undefined") {
    return undefined;
  }

  const cached = window.sessionStorage.getItem(PUBLIC_IP_CACHE_KEY);
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch("https://api64.ipify.org?format=json", {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      return undefined;
    }

    const data = await response.json();
    if (typeof data?.ip === "string" && data.ip.trim()) {
      window.sessionStorage.setItem(PUBLIC_IP_CACHE_KEY, data.ip.trim());
      return data.ip.trim();
    }
  } catch {
    return undefined;
  }

  return undefined;
}
