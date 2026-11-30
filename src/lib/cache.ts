import 'server-only';

import { deserialize, serialize } from 'node:v8';
import { Redis } from '@upstash/redis';
import { logger } from '@/lib/logger';

const CACHE_NAMESPACE = 'stacklyst:cache:v1:';
const CACHE_TIMEOUT_MS = 250;
const SCAN_BATCH_SIZE = 100;

let client: Redis | undefined;

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return undefined;
  return (client ??= new Redis({
    url,
    token,
    automaticDeserialization: false,
    retry: false,
    signal: () => AbortSignal.timeout(CACHE_TIMEOUT_MS),
  }));
}

/** Get a cached value by key. Missing, expired and unavailable entries are misses. */
export async function cacheGet<T>(key: string): Promise<T | null> {
  try {
    const value = await getRedis()?.get<string>(CACHE_NAMESPACE + key);
    return value == null ? null : (deserialize(Buffer.from(value, 'base64')) as T);
  } catch {
    logger.warn('Redis cache read failed');
    return null;
  }
}

/** Set a cached value with a TTL in seconds, preserving values such as Date. */
export async function cacheSet<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
  if (ttlSeconds <= 0) return cacheDelete(key);
  try {
    await getRedis()?.set(CACHE_NAMESPACE + key, serialize(value).toString('base64'), {
      px: Math.ceil(ttlSeconds * 1_000),
    });
  } catch {
    logger.warn('Redis cache write failed');
  }
}

/** Invalidate one key across application instances. */
export async function cacheDelete(key: string): Promise<void> {
  try {
    await getRedis()?.del(CACHE_NAMESPACE + key);
  } catch {
    logger.warn('Redis cache delete failed');
  }
}

/** Invalidate keys that start with a literal prefix within the application namespace. */
export async function cacheDeleteByPrefix(prefix: string): Promise<void> {
  try {
    const redis = getRedis();
    if (!redis) return;
    const literal = prefix.replace(/[\\*?[\]]/g, '\\$&');
    let cursor = '0';
    do {
      const [nextCursor, keys] = await redis.scan(cursor, {
        match: CACHE_NAMESPACE + literal + '*',
        count: SCAN_BATCH_SIZE,
      });
      cursor = nextCursor;
      for (let start = 0; start < keys.length; start += SCAN_BATCH_SIZE) {
        await redis.del(...keys.slice(start, start + SCAN_BATCH_SIZE));
      }
    } while (cursor !== '0');
  } catch {
    logger.warn('Redis cache prefix delete failed');
  }
}

export async function withCache<T>(
  key: string,
  ttlSeconds: number,
  fn: () => Promise<T>
): Promise<T> {
  const cached = await cacheGet<T>(key);
  if (cached !== null) return cached;

  const value = await fn();
  await cacheSet(key, value, ttlSeconds);
  return value;
}
