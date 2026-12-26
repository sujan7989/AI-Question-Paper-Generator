/**
 * Shared Supabase JWT authentication & lightweight rate limiting helper
 * for Vercel serverless AI proxy endpoints.
 *
 * Requires Authorization: Bearer <supabase_access_token>.
 * Also caps requests per IP/user within a sliding 1-minute window.
 */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const rateBuckets = new Map();

function checkRateLimit(key) {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    rateBuckets.set(key, { windowStart: now, count: 1 });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function requireAuth(req, res) {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  // If Supabase server env vars are not configured on the host, fail open? No —
  // warn and allow only when explicitly missing on local dev, or verify when present.
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    res.status(401).json({ error: 'Authentication required. Please sign in.' });
    return null;
  }

  if (!supabaseUrl || !supabaseAnonKey) {
    res.status(500).json({ error: 'Server auth configuration is missing.' });
    return null;
  }

  try {
    const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
      method: 'GET',
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      res.status(401).json({ error: 'Invalid or expired session token.' });
      return null;
    }

    const user = await response.json();
    const rateKey = user?.id || req.headers['x-forwarded-for'] || 'unknown';
    if (!checkRateLimit(String(rateKey))) {
      res.status(429).json({ error: 'Rate limit exceeded. Please wait a minute.' });
      return null;
    }

    return user;
  } catch {
    res.status(500).json({ error: 'Failed to verify authentication token.' });
    return null;
  }
}
