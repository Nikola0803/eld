/**
 * Looks up a carrier's real public safety record via truckdriverjobs.co's
 * shared server (GET /api/fmcsa/carrier/:dotNumber), which holds the FMCSA
 * QCMobile API web key server-side — eld is a static site and can't hold a
 * secret. See that repo's server/index.ts for the FMCSA_WEBKEY endpoint.
 *
 * FMCSA's API returns only percentiles and violation counts per BASIC
 * category, plus carrier identity/status — never itemized violations,
 * fines, or a single "risk score". Don't invent any of those on top of it.
 */
const API_URL = import.meta.env.VITE_CRM_API_URL || "https://truckdriverjobs.co";

export interface CarrierBasic {
  basicId: string | null;
  basicDesc: string | null;
  percentile: string | number | null;
  totalViolation: number | null;
  totalInspectionWithViolation: number | null;
  exceedsThreshold: boolean;
}

export interface CarrierRecord {
  dotNumber: string;
  legalName: string | null;
  dbaName: string | null;
  allowToOperate: string | null;
  outOfService: string | null;
  statusCity: string | null;
  statusState: string | null;
  basics: CarrierBasic[];
  source: string;
  retrievedAt: string;
}

export interface LookupResult {
  ok: boolean;
  data: CarrierRecord | null;
  status: number;
  message: string;
}

export async function lookupCarrier(dotNumber: string): Promise<LookupResult> {
  try {
    const res = await fetch(`${API_URL}/api/fmcsa/carrier/${encodeURIComponent(dotNumber)}`);
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, data: null, status: res.status, message: body?.message || "Lookup failed" };
    }
    return { ok: true, data: body as CarrierRecord, status: res.status, message: "" };
  } catch {
    return { ok: false, data: null, status: 0, message: "Couldn't reach the lookup service — check your connection and try again" };
  }
}
