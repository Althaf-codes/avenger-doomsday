import { NextResponse, connection } from "next/server";
import { getRedis } from "@/lib/redis";

const KEY = "rtd:visitors";

async function handle(increment: boolean) {
  await connection();
  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ visitors: null, configured: false }, { status: 503 });
  }
  try {
    const client = await redis;
    const visitors = increment ? await client.incr(KEY) : Number((await client.get(KEY)) ?? 0);
    return NextResponse.json(
      { visitors },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error("[visitors]", err);
    return NextResponse.json({ visitors: null }, { status: 503 });
  }
}

/** Read the current count. */
export function GET() {
  return handle(false);
}

/** Count a new browser. The client calls this once per browser (tracked in localStorage). */
export async function POST(req: Request) {
  // Reject cross-site posts so other sites can't inflate the counter
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  return handle(true);
}
