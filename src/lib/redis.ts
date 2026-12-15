import "server-only";
import { createClient } from "redis";

function make(url: string) {
  return createClient({
    url,
    socket: {
      connectTimeout: 5000,
      reconnectStrategy: (retries) => (retries > 5 ? new Error("Redis unavailable") : Math.min(retries * 250, 2000)),
    },
  });
}
type Client = ReturnType<typeof make>;

const g = globalThis as unknown as { __rtdRedis?: Promise<Client> | null };

/**
 * Shared Redis connection, reused across requests and hot reloads.
 * Returns null when REDIS_URL is not configured, so the site still works without it.
 */
export function getRedis(): Promise<Client> | null {
  const url = process.env.REDIS_URL;
  if (!url) return null;
  if (!g.__rtdRedis) {
    const client = make(url);
    client.on("error", (err) => console.error("[redis]", err.message));
    g.__rtdRedis = client.connect().catch((err) => {
      g.__rtdRedis = null;
      throw err;
    });
  }
  return g.__rtdRedis ?? null;
}
