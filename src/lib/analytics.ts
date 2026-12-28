/**
 * Lightweight site-wide analytics tracker.
 *
 * This site has no backend of its own, so events are posted cross-origin to
 * truckdriverjobs.co's shared admin (CORS there is open) tagged
 * site: "eld" — that's how this site shows up as its own workspace in that
 * admin's Analytics tabs, alongside truckdriverjobs.co itself. See
 * truck-driver-jobs' src/lib/analytics.ts, which this mirrors, and its
 * server/index.ts POST /api/track.
 */

const CRM_API_URL = import.meta.env.VITE_CRM_API_URL || "https://truckdriverjobs.co";

const SESSION_KEY = "eld_analytics_session";
const REFERRER_KEY = "eld_analytics_referrer_sent";
const OPT_OUT_KEY = "eld_analytics_optout";

/**
 * A permanent, per-browser opt-out. This site has no login of its own (see
 * the file header), so there's no "admin session" to key off of the way
 * truckdriverjobs.co does — this is the only lever here. Visit any page once
 * with ?eld_optout=1 and that browser stops sending analytics events
 * entirely, until ?eld_optout=0 is visited. Has to be set on each
 * device/browser individually, and is deliberately not IP-based — this
 * tracker never sees or stores visitor IPs.
 */
function isOptedOut(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    const flag = params.get("eld_optout");
    if (flag === "1") localStorage.setItem(OPT_OUT_KEY, "1");
    else if (flag === "0") localStorage.removeItem(OPT_OUT_KEY);
    return localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

export function getSessionId(): string {
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

function getUtmParams(): { utm_source: string | null; utm_medium: string | null; utm_campaign: string | null } {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
  };
}

/** Only the *first* referrer of the browser session is meaningful — in-app navigation isn't a "referrer". */
function getAttributedReferrer(): string | null {
  const alreadySent = sessionStorage.getItem(REFERRER_KEY);
  if (alreadySent) return null;
  sessionStorage.setItem(REFERRER_KEY, "1");
  return document.referrer || null;
}

export function track(eventType: string, metadata: Record<string, unknown> = {}) {
  if (isOptedOut()) return;

  const payload = {
    event_type: eventType,
    session_id: getSessionId(),
    path: window.location.pathname,
    referrer: getAttributedReferrer(),
    ...getUtmParams(),
    metadata,
    site: "eld",
  };

  try {
    fetch(`${CRM_API_URL}/api/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => { /* analytics failures should never break the app */ });
  } catch {
    // ignore — analytics should never throw
  }
}

export function trackPageview() {
  track("pageview");
}
