import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { submitEnquiry } from '@/lib/crm';
import { lookupCarrier, type CarrierRecord, type CarrierBasic } from '@/lib/fmcsa';

const BASIC_LABELS: Record<string, string> = {
  '1': 'Unsafe Driving',
  '2': 'Hours-of-Service Compliance',
  '3': 'Driver Fitness',
  '4': 'Controlled Substances/Alcohol',
  '5': 'Vehicle Maintenance',
  '6': 'Hazardous Materials Compliance',
  '7': 'Crash Indicator',
};

function basicLabel(b: CarrierBasic): string {
  return b.basicDesc || (b.basicId ? BASIC_LABELS[b.basicId] : null) || `BASIC ${b.basicId ?? ''}`;
}

function formatPercentile(p: string | number | null): string {
  if (p === null || p === undefined || p === '') return 'No data';
  if (typeof p === 'number') return `${p}th percentile`;
  const normalized = p.toLowerCase();
  if (normalized === 'insufficient data' || normalized === 'inconclusive' || normalized === 'no violations') {
    return p;
  }
  return `${p}th percentile`;
}

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="relative w-14 h-14 mb-5">
        <div className="absolute inset-0 border-4 border-slate-700 rounded-full" />
        <div className="absolute inset-0 border-4 border-[#F97316] rounded-full border-t-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="ri-loader-4-line text-[#F97316] text-lg" />
        </div>
      </div>
      <p className="text-white text-sm font-semibold mb-1">Querying FMCSA</p>
      <p className="text-slate-400 text-xs">Pulling your public safety record...</p>
    </div>
  );
}

function downloadReport(record: CarrierRecord) {
  const basicRows = record.basics.map((b) => `
    <tr style="border-bottom:1px solid #1E293B">
      <td style="padding:8px 10px;font-size:11px;color:#E2E8F0">${basicLabel(b)}</td>
      <td style="padding:8px 10px;text-align:center;font-size:11px;color:${b.exceedsThreshold ? '#EF4444' : '#E2E8F0'}">${formatPercentile(b.percentile)}</td>
      <td style="padding:8px 10px;text-align:center;font-size:11px;color:#94A3B8">${b.totalViolation ?? '—'}</td>
      <td style="padding:8px 10px;text-align:center;font-size:11px;color:#94A3B8">${b.totalInspectionWithViolation ?? '—'}</td>
    </tr>`).join('');

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>FMCSA Safety Record — DOT ${record.dotNumber}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap');
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Inter',sans-serif; background:#0F172A; color:#E2E8F0; padding:40px; }
    .header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:32px; padding-bottom:24px; border-bottom:1px solid #1E293B; }
    .logo { font-size:22px; font-weight:900; color:#fff; }
    .logo span { color:#F97316; }
    .carrier { font-size:24px; font-weight:900; color:#fff; margin-bottom:4px; }
    .dot-num { font-size:12px; color:#64748B; text-transform:uppercase; letter-spacing:1px; }
    table { width:100%; border-collapse:collapse; margin-bottom:28px; }
    thead tr { background:#1E293B; }
    thead th { padding:10px; font-size:10px; color:#64748B; text-transform:uppercase; letter-spacing:1px; text-align:left; }
    thead th:not(:first-child) { text-align:center; }
    .cta-box { background:#F97316; border-radius:12px; padding:20px; text-align:center; }
    .cta-title { font-size:16px; font-weight:900; color:#fff; margin-bottom:6px; }
    .cta-sub { font-size:12px; color:#FED7AA; }
    .footer { margin-top:32px; padding-top:20px; border-top:1px solid #1E293B; font-size:10px; color:#475569; text-align:center; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">Fleet<span>Sentry</span></div>
      <div style="font-size:11px;color:#64748B;margin-top:4px">FMCSA Public Safety Record</div>
    </div>
    <div style="text-align:right">
      <div style="font-size:10px;color:#475569">Retrieved ${new Date(record.retrievedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
    </div>
  </div>

  <div style="margin-bottom:24px">
    <div class="dot-num">DOT # ${record.dotNumber}${record.allowToOperate ? ` · Allowed to operate: ${record.allowToOperate}` : ''}${record.outOfService === 'Y' ? ' · OUT OF SERVICE' : ''}</div>
    <div class="carrier">${record.legalName ?? 'Unknown carrier'}</div>
  </div>

  <table>
    <thead><tr><th>BASIC Category</th><th>Percentile</th><th>Violations</th><th>Inspections w/ Violation</th></tr></thead>
    <tbody>${basicRows || '<tr><td colspan="4" style="padding:12px;text-align:center;color:#64748B">No BASIC data returned for this carrier</td></tr>'}</tbody>
  </table>

  <div class="cta-box">
    <div class="cta-title">Want help resolving flagged BASICs?</div>
    <div class="cta-sub">Visit fleetsentry.co/contact or call 1-541-216-5007 to get started today</div>
  </div>

  <div class="footer">Source: FMCSA QCMobile API (public SMS data), retrieved ${new Date(record.retrievedAt).toLocaleString('en-US')}. Fleet Sentry is not affiliated with FMCSA. Percentiles reflect FMCSA's own published thresholds, not a Fleet Sentry assessment. &copy; ${new Date().getFullYear()} Fleet Sentry Logistics.</div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FMCSA-Safety-Record-DOT-${record.dotNumber}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function FollowUpForm({ record, onDone }: { record: CarrierRecord; onDone: () => void }) {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const flagged = record.basics.filter((b) => b.exceedsThreshold).map(basicLabel);
    submitEnquiry({
      name: (data.get('name') as string) || '',
      email: (data.get('email') as string) || undefined,
      phone: (data.get('phone') as string) || undefined,
      company: record.legalName ?? undefined,
      message: `Safety Score Checker follow-up for DOT ${record.dotNumber}${flagged.length ? ` — flagged BASICs: ${flagged.join(', ')}` : ' — no flagged BASICs'}`,
    });
    setStatus('sent');
    setTimeout(onDone, 1800);
  };

  if (status === 'sent') {
    return <p className="text-emerald-400 text-xs font-semibold text-center py-3">Thanks — we'll be in touch shortly.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input name="name" required placeholder="Your name" className="bg-slate-800 border border-slate-700 text-white text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-[#F97316]" />
      <input name="email" type="email" placeholder="Email" className="bg-slate-800 border border-slate-700 text-white text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-[#F97316]" />
      <input name="phone" type="tel" placeholder="Phone (optional)" className="bg-slate-800 border border-slate-700 text-white text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-[#F97316]" />
      <button type="submit" className="bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold py-2.5 rounded-lg transition-all cursor-pointer">
        Request a Compliance Review
      </button>
    </form>
  );
}

function CarrierReport({ record, onReset }: { record: CarrierRecord; onReset: () => void }) {
  const [showFollowUp, setShowFollowUp] = useState(false);
  const flaggedCount = record.basics.filter((b) => b.exceedsThreshold).length;

  return (
    <div className="flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-wider">DOT {record.dotNumber}</p>
          <p className="text-white text-sm font-bold">{record.legalName ?? 'Unknown carrier'}</p>
          {record.statusCity && (
            <p className="text-slate-500 text-[10px]">{record.statusCity}, {record.statusState}</p>
          )}
        </div>
        {record.outOfService === 'Y' ? (
          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded border bg-red-500/20 text-red-400 border-red-500/40">
            Out of Service
          </span>
        ) : flaggedCount > 0 ? (
          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded border bg-amber-500/20 text-amber-400 border-amber-500/40">
            {flaggedCount} BASIC{flaggedCount > 1 ? 's' : ''} flagged
          </span>
        ) : (
          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded border bg-emerald-500/20 text-emerald-400 border-emerald-500/40">
            No BASICs flagged
          </span>
        )}
      </div>

      <div className="mb-4 space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
        {record.basics.length === 0 && (
          <p className="text-slate-500 text-[11px] px-1">No BASIC data returned for this carrier.</p>
        )}
        {record.basics.map((b) => (
          <div key={`${b.basicId}-${basicLabel(b)}`} className="flex items-center justify-between gap-2 bg-slate-800/30 border border-slate-700/30 rounded-lg px-2.5 py-1.5">
            <div className="min-w-0">
              <p className="text-white text-[11px] font-medium truncate">{basicLabel(b)}</p>
              <p className="text-slate-500 text-[9px]">
                {b.totalViolation !== null ? `${b.totalViolation} violation${b.totalViolation === 1 ? '' : 's'}` : 'No violation count'}
              </p>
            </div>
            <span className={`text-[10px] font-bold whitespace-nowrap ${b.exceedsThreshold ? 'text-red-400' : 'text-slate-300'}`}>
              {formatPercentile(b.percentile)}
            </span>
          </div>
        ))}
      </div>

      <p className="text-slate-500 text-[10px] mb-4">
        Source: FMCSA's public SMS data, retrieved just now. "Flagged" means FMCSA's own published intervention threshold for that BASIC — this is FMCSA's data, not a Fleet Sentry score.
      </p>

      {showFollowUp ? (
        <FollowUpForm record={record} onDone={() => setShowFollowUp(false)} />
      ) : (
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setShowFollowUp(true)}
            className="bg-[#F97316] hover:bg-orange-600 text-white text-center px-5 py-3 rounded-full text-sm font-bold transition-all hover:scale-105 cursor-pointer whitespace-nowrap"
          >
            Request a Compliance Review
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => downloadReport(record)}
              className="flex items-center justify-center gap-1.5 border border-slate-600 hover:border-slate-400 text-slate-400 hover:text-white px-3 py-2.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              <i className="ri-download-2-line text-xs" />
              Download Report
            </button>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-1.5 border border-slate-600 hover:border-[#F97316]/60 text-slate-400 hover:text-[#F97316] px-3 py-2.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              <i className="ri-mail-send-line text-xs" />
              Contact Us
            </Link>
          </div>
          <button
            onClick={onReset}
            className="text-slate-500 hover:text-slate-300 text-xs font-medium transition-colors cursor-pointer"
          >
            Check Another DOT Number
          </button>
        </div>
      )}
    </div>
  );
}

function ComingSoonState() {
  return (
    <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 w-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 flex items-center justify-center bg-[#F97316]/20 rounded-lg">
          <i className="ri-shield-check-line text-[#F97316] text-base" />
        </div>
        <div>
          <p className="text-white text-sm font-bold">Safety Score Checker</p>
          <p className="text-slate-500 text-[10px]">Real FMCSA public safety record</p>
        </div>
      </div>
      <p className="text-slate-400 text-xs leading-relaxed mb-4">
        We're connecting this to FMCSA's real safety database. It's not live yet — check back soon, or talk to us directly in the meantime.
      </p>
      <Link
        to="/contact"
        className="block bg-[#F97316] hover:bg-orange-600 text-white text-center px-5 py-3 rounded-full text-sm font-bold transition-all hover:scale-105 cursor-pointer whitespace-nowrap"
      >
        Contact Us
      </Link>
    </div>
  );
}

function SafetyScoreCheckerLive() {
  const [dotNumber, setDotNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [record, setRecord] = useState<CarrierRecord | null>(null);
  const [error, setError] = useState('');

  const handleCheck = useCallback(async () => {
    const cleaned = dotNumber.trim().replace(/\D/g, '');
    if (cleaned.length < 5 || cleaned.length > 8) {
      setError('Enter a valid USDOT number (5-8 digits)');
      return;
    }
    setError('');
    setLoading(true);
    setRecord(null);

    const result = await lookupCarrier(cleaned);
    setLoading(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setRecord(result.data);
  }, [dotNumber]);

  const handleReset = useCallback(() => {
    setRecord(null);
    setDotNumber('');
    setError('');
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleCheck();
  };

  return (
    <div className="flex flex-col gap-2 w-full">
    <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 w-full">
      {!record && !loading && (
        <>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 flex items-center justify-center bg-[#F97316]/20 rounded-lg">
              <i className="ri-shield-check-line text-[#F97316] text-base" />
            </div>
            <div>
              <p className="text-white text-sm font-bold">Safety Score Checker</p>
              <p className="text-slate-500 text-[10px]">Real FMCSA public safety record</p>
            </div>
          </div>

          <div className="mb-3">
            <label className="text-slate-400 text-[10px] uppercase tracking-wider mb-1.5 block">
              Enter Your DOT Number
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center">
                  <i className="ri-hashtag text-slate-500 text-xs" />
                </div>
                <input
                  type="text"
                  value={dotNumber}
                  onChange={(e) => {
                    setDotNumber(e.target.value.replace(/\D/g, '').slice(0, 8));
                    setError('');
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="e.g. 1234567"
                  className="w-full bg-slate-800 border border-slate-700 text-white text-sm pl-9 pr-3 py-2.5 rounded-lg focus:outline-none focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316]/30 transition-all placeholder:text-slate-600"
                />
              </div>
              <button
                onClick={handleCheck}
                className="bg-[#F97316] hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold transition-all hover:scale-105 cursor-pointer whitespace-nowrap shrink-0"
              >
                Check
              </button>
            </div>
            {error && (
              <p className="text-red-400 text-[11px] mt-1.5 flex items-center gap-1">
                <i className="ri-error-warning-line" />
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 text-slate-600 text-[10px]">
            <i className="ri-lock-line" />
            <span>Data sourced live from FMCSA's public SMS records</span>
          </div>
        </>
      )}

      {loading && <LoadingState />}

      {record && <CarrierReport record={record} onReset={handleReset} />}
    </div>
    </div>
  );
}

/**
 * Hidden by default — set VITE_SAFETY_CHECKER_LIVE=true (and redeploy) once
 * FMCSA_WEBKEY is set and confirmed working end-to-end. Until then, every
 * visitor (including anyone following a cold-outreach email link straight
 * to /safety-check) sees a plain "coming soon" card instead of either the
 * old fabricated results or a raw "not configured yet" error.
 */
export default function SafetyScoreChecker() {
  const live = import.meta.env.VITE_SAFETY_CHECKER_LIVE === 'true';
  return live ? <SafetyScoreCheckerLive /> : <ComingSoonState />;
}
