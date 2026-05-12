// A simple in-memory token bucket rate limiter
const rateLimitMap = new Map();

export function checkRateLimit(ip, limit = 5, windowMs = 60000) { // 5 requests per minute
  const now = Date.now();
  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return { success: true, remaining: limit - 1 };
  }

  const record = rateLimitMap.get(ip);
  
  if (now > record.resetTime) {
    record.count = 1;
    record.resetTime = now + windowMs;
    return { success: true, remaining: limit - 1 };
  }

  if (record.count >= limit) {
    return { success: false, remaining: 0 };
  }

  record.count += 1;
  return { success: true, remaining: limit - record.count };
}

export function getTokenBucketRateLimiter(ip, limit = 10, refillRate = 1) {
  // alternative token bucket method if needed
  const now = Date.now();
  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, { tokens: limit - 1, lastRefill: now });
    return true;
  }

  const record = rateLimitMap.get(ip);
  const timePassed = (now - record.lastRefill) / 1000;
  const tokensToAdd = timePassed * refillRate;

  record.tokens = Math.min(limit, record.tokens + tokensToAdd);
  record.lastRefill = now;

  if (record.tokens >= 1) {
    record.tokens -= 1;
    rateLimitMap.set(ip, record);
    return true;
  }

  return false;
}
