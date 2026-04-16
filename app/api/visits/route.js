import { NextResponse } from "next/server";
import { getVisitCounts } from "../../lib/tracking";

export async function GET() {
  try {
    const counts = await getVisitCounts();
    return NextResponse.json({ ok: true, ...counts });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
