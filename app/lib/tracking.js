import { Redis } from "@upstash/redis";

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? Redis.fromEnv()
    : null;

const KEYS = {
  visits: "portfolio:visits",
};

function normalizeIp(ip) {
  if (!ip || typeof ip !== "string") {
    return "unknown";
  }

  let value = ip.trim();
  if (!value) {
    return "unknown";
  }

  if (value.startsWith("::ffff:")) {
    value = value.replace("::ffff:", "");
  }

  return value;
}

function isPublicIp(ip) {
  ip = normalizeIp(ip);

  if (ip === "unknown") {
    return false;
  }

  if (ip.includes(":")) {
    const lowered = ip.toLowerCase();
    return !(lowered === "::1" || lowered.startsWith("fe80:"));
  }

  const parts = ip.split(".").map((part) => Number(part));
  if (parts.length !== 4 || parts.some((part) => Number.isNaN(part))) {
    return false;
  }

  const [a, b] = parts;

  return !(
    a === 127 ||
    a === 10 ||
    a === 0 ||
    (a === 192 && b === 168) ||
    (a === 172 && b >= 16 && b <= 31)
  );
}

function getClientIp(request, hintedIp) {
  const candidates = [];

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    for (const chunk of forwardedFor.split(",")) {
      candidates.push(normalizeIp(chunk));
    }
  }

  candidates.push(normalizeIp(request.headers.get("x-real-ip")));
  candidates.push(normalizeIp(request.headers.get("cf-connecting-ip")));
  candidates.push(normalizeIp(hintedIp));

  const publicCandidate = candidates.find((value) => isPublicIp(value));
  if (publicCandidate) {
    return publicCandidate;
  }

  const firstKnown = candidates.find((value) => value !== "unknown");
  return firstKnown || "unknown";
}

function getCoarseLocationFromHeaders(request) {
  const city = request.headers.get("x-vercel-ip-city") || "unknown";
  const country =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    "unknown";

  if (city === "unknown" && country === "unknown") {
    return null;
  }

  return {
    city,
    country,
  };
}

function summarizePlatform(userAgent) {
  if (!userAgent || userAgent === "unknown") {
    return "unknown";
  }

  const ua = userAgent.toLowerCase();

  const os = ua.includes("windows")
    ? "Windows"
    : ua.includes("mac os") || ua.includes("macintosh")
      ? "macOS"
      : ua.includes("android")
        ? "Android"
        : ua.includes("iphone") || ua.includes("ipad")
          ? "iOS"
          : ua.includes("linux")
            ? "Linux"
            : "Other";

  const device =
    ua.includes("mobile") || ua.includes("android") || ua.includes("iphone")
      ? "Mobile"
      : "Desktop";

  return `${os} (${device})`;
}

async function getIspByIp(ip) {
  if (!isPublicIp(ip)) {
    return "unknown";
  }

  try {
    const response = await fetch(`https://ipwho.is/${ip}`, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      return "unknown";
    }

    const data = await response.json();
    if (!data.success) {
      return "unknown";
    }

    return data.connection?.isp || data.connection?.org || "unknown";
  } catch {
    return "unknown";
  }
}

function formatTimestamp(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).formatToParts(date);

  const partValue = (type) =>
    parts.find((part) => part.type === type)?.value || "";

  const hours = partValue("hour");
  const minutes = partValue("minute");
  const day = partValue("day");
  const month = partValue("month");
  const year = partValue("year");

  return `${hours}:${minutes} ${day} ${month} ${year}`;
}

export async function getRequestMeta(request, hintedIp) {
  const ip = getClientIp(request, hintedIp);
  const userAgent = request.headers.get("user-agent") || "unknown";
  const location = getCoarseLocationFromHeaders(request);
  const isp = await getIspByIp(ip);

  return {
    ip,
    location,
    platform: summarizePlatform(userAgent),
    isp,
    timestamp: formatTimestamp(),
  };
}

export async function getVisitCounts() {
  if (!redis) {
    return { visits: 0, enabled: false };
  }

  const visits = await redis.get(KEYS.visits);

  return {
    visits: Number(visits || 0),
    enabled: true,
  };
}

export async function trackVisit({ isUnique }) {
  if (!redis) {
    return { visits: 0, isNewUniqueVisit: false };
  }

  const shouldCountVisit = Boolean(isUnique);

  const visits = shouldCountVisit
    ? Number(await redis.incr(KEYS.visits))
    : Number((await redis.get(KEYS.visits)) || 0);

  return { visits, isNewUniqueVisit: shouldCountVisit };
}

export async function sendTelegramMessage(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return false;
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
      },
    );

    return response.ok;
  } catch {
    return false;
  }
}

export function formatVisitMessage({ meta, path, visits }) {
  const lines = [
    "New Visitor -",
    `IP Address: ${meta.ip}`,
    `Platform: ${meta.platform}`,
    `Time: ${meta.timestamp}`,
  ];

  if (meta.isp && meta.isp !== "unknown") {
    lines.push(`ISP: ${meta.isp}`);
  }

  lines.push(`Total Visits: ${visits}`);

  return lines.join("\n");
}
