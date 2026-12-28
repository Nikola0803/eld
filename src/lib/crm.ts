/**
 * Captures a contact-form submission into truckdriverjobs.co's shared admin
 * (CORS there is open), tagged site: "eld", so this site's enquiries show
 * up in that admin's Business > Enquiries tab alongside truckdriverjobs.co's
 * own. This site keeps posting to Readdy Forms as before — this is an
 * additional, best-effort capture and must never block or fail the user's
 * actual form submission. See truck-driver-jobs' server/index.ts
 * POST /api/business/contact.
 */

const CRM_API_URL = import.meta.env.VITE_CRM_API_URL || "https://truckdriverjobs.co";

export interface EnquiryPayload {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
}

export function submitEnquiry(payload: EnquiryPayload) {
  try {
    fetch(`${CRM_API_URL}/api/business/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, type: "enquiry", channel: "website", site: "eld" }),
      keepalive: true,
    }).catch(() => { /* best-effort — never blocks the real form submission */ });
  } catch {
    // ignore
  }
}
