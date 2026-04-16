import { NextResponse } from "next/server";
import {
  formatVisitMessage,
  getRequestMeta,
  sendTelegramMessage,
  trackVisit,
} from "../../../lib/tracking";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const isUnique = Boolean(body?.isUnique);
    const hintedIp =
      typeof body?.clientPublicIp === "string"
        ? body.clientPublicIp
        : undefined;

    const meta = await getRequestMeta(request, hintedIp);
    const visitStats = await trackVisit({ isUnique });

    if (visitStats.isNewUniqueVisit) {
      const message = formatVisitMessage({
        meta,
        visits: visitStats.visits,
      });
      await sendTelegramMessage(message);
    }

    return NextResponse.json({ ok: true, ...visitStats });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
