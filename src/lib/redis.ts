import Redis from "ioredis";

const globalForRedis = globalThis as unknown as {
  redis?: Redis;
};

export function getRedis() {
  if (!process.env.REDIS_URL) {
    return null;
  }

  if (!globalForRedis.redis) {
    globalForRedis.redis = new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: 2,
      lazyConnect: true,
    });
  }

  return globalForRedis.redis;
}

export async function publishAlert(channel: string, payload: unknown) {
  const redis = getRedis();
  if (!redis) {
    return { delivered: false, reason: "REDIS_URL is not configured" };
  }

  await redis.connect().catch(() => undefined);
  await redis.publish(channel, JSON.stringify(payload));
  return { delivered: true };
}
