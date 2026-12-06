import { createSign } from 'node:crypto'

// Total visitors since Google Analytics started tracking the site.
// Reads the GA4 Data API with a service account and caches the answer for an hour,
// so page loads never hit Google directly.

function base64url(input: string | Buffer) {
  return Buffer.from(input).toString('base64url')
}

// Hosting panels store the key on one line with literal "\n", sometimes still wrapped in quotes.
export function normalizePrivateKey(key: string) {
  return key.trim().replace(/^["']|["']$/g, '').replace(/\\n/g, '\n')
}

async function getAccessToken(clientEmail: string, privateKey: string) {
  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = base64url(JSON.stringify({
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/analytics.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }))
  const signature = createSign('RSA-SHA256').update(`${header}.${claims}`).sign(privateKey, 'base64url')

  const res = await $fetch<{ access_token: string }>('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claims}.${signature}`,
    }),
  })
  return res.access_token
}

export default defineCachedEventHandler(async () => {
  const { gaPropertyId, gaClientEmail, gaPrivateKey } = useRuntimeConfig()
  if (!gaPropertyId || !gaClientEmail || !gaPrivateKey) {
    throw createError({ statusCode: 503, statusMessage: 'Visitor count is not configured' })
  }

  try {
    const token = await getAccessToken(gaClientEmail, normalizePrivateKey(gaPrivateKey))
    const report = await $fetch<{ rows?: { metricValues: { value: string }[] }[] }>(
      `https://analyticsdata.googleapis.com/v1beta/properties/${gaPropertyId}:runReport`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        // 2015-08-14 is the earliest date the GA4 Data API accepts.
        body: { dateRanges: [{ startDate: '2015-08-14', endDate: 'today' }], metrics: [{ name: 'totalUsers' }] },
      },
    )
    return { visitors: Number(report.rows?.[0]?.metricValues[0]?.value ?? 0) }
  }
  catch (error: any) {
    // Logged on the server only; Google's message says what is wrong (bad key, no access, ...).
    console.error('[visitors] Google Analytics request failed:', error?.data?.error_description ?? error?.data?.error?.message ?? error?.message)
    throw createError({ statusCode: 502, statusMessage: 'Visitor count is unavailable' })
  }
}, { maxAge: 60 * 60, name: 'ga-visitors' })
