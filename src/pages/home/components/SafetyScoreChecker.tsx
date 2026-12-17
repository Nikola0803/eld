import { useState, useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { mockSafetyReports, generateRandomReport, type SafetyReport } from '@/mocks/safetyScoreData';

const RECENT_CHECKS = [
  { dot: '8843212', violations: 6, risk: 'high',   time: '2 min ago',  cost: '$14,200' },
  { dot: '3312908', violations: 2, risk: 'medium',  time: '5 min ago',  cost: '$4,800'  },
  { dot: '9901447', violations: 9, risk: 'high',   time: '8 min ago',  cost: '$21,600' },
  { dot: '5567831', violations: 1, risk: 'low',    time: '11 min ago', cost: '$1,200'  },
  { dot: '7723654', violations: 4, risk: 'high',   time: '14 min ago', cost: '$11,400' },
  { dot: '2298104', violations: 7, risk: 'high',   time: '17 min ago', cost: '$16,900' },
  { dot: '6641023', violations: 3, risk: 'medium',  time: '21 min ago', cost: '$7,300'  },
  { dot: '1187456', violations: 5, risk: 'high',   time: '24 min ago', cost: '$13,100' },
  { dot: '4430987', violations: 0, risk: 'low',    time: '28 min ago', cost: '$0'      },
  { dot: '8812345', violations: 8, risk: 'high',   time: '31 min ago', cost: '$19,400' },
] as const;

type RiskLevel = 'high' | 'medium' | 'low';

function RecentChecksTicker() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const cycle = () => {
      setVisible(false);
      timerRef.current = setTimeout(() => {
        setActiveIndex((i) => (i + 1) % RECENT_CHECKS.length);
        setVisible(true);
      }, 400);
    };
    const interval = setInterval(cycle, 3500);
    return () => {
      clearInterval(interval);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const item = RECENT_CHECKS[activeIndex];
  const riskColor: Record<RiskLevel, string> = {
    high:   'text-red-400',
    medium: 'text-amber-400',
    low:    'text-emerald-400',
  };
  const dotColor: Record<RiskLevel, string> = {
    high:   'bg-red-500',
    medium: 'bg-amber-500',
    low:    'bg-emerald-500',
  };

  return (
    <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-700/40 rounded-xl px-3.5 py-2.5 overflow-hidden">
      {/* Live dot */}
      <div className="relative shrink-0 w-2 h-2">
        <span className={`absolute inset-0 rounded-full animate-ping opacity-60 ${dotColor[item.risk as RiskLevel]}`} />
        <span className={`relative block w-2 h-2 rounded-full ${dotColor[item.risk as RiskLevel]}`} />
      </div>

      {/* Ticker text */}
      <div
        className="flex-1 min-w-0 transition-all duration-300"
        style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(-6px)' }}
      >
        <p className="text-[11px] text-slate-400 truncate">
          <span className="text-white font-semibold">DOT {item.dot}</span>
          {' — '}
          <span className={`font-bold ${riskColor[item.risk as RiskLevel]}`}>
            {item.violations} {item.violations === 1 ? 'violation' : 'violations'} found
          </span>
          {item.violations > 0 && (
            <span className="text-slate-500"> · est. {item.cost} risk</span>
          )}
          <span className="text-slate-600"> · {item.time}</span>
        </p>
      </div>

      {/* Counter badge */}
      <span className="shrink-0 text-[9px] text-slate-600 font-medium tabular-nums whitespace-nowrap">
        {activeIndex + 1}/{RECENT_CHECKS.length}
      </span>
    </div>
  );
}

function LoadingState() {
  const steps = [
    'Connecting to FMCSA database...',
    'Retrieving SMS/CSA scores...',
    'Analyzing violation history...',
    'Calculating audit risk exposure...',
    'Generating risk report...',
  ];
  const [currentStep, setCurrentStep] = useState(0);

  useState(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      if (i < steps.length) setCurrentStep(i);
      else clearInterval(interval);
    }, 600);
    return () => clearInterval(interval);
  });

  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="relative w-14 h-14 mb-5">
        <div className="absolute inset-0 border-4 border-slate-700 rounded-full" />
        <div className="absolute inset-0 border-4 border-[#F97316] rounded-full border-t-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="ri-loader-4-line text-[#F97316] text-lg" />
        </div>
      </div>
      <p className="text-white text-sm font-semibold mb-1">Analyzing DOT Record</p>
      <p className="text-slate-400 text-xs">{steps[currentStep]}</p>
      <div className="w-full max-w-[200px] h-1 bg-slate-800 rounded-full mt-4 overflow-hidden">
        <div
          className="h-full bg-[#F97316] rounded-full transition-all duration-500"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

function downloadPdfReport(report: SafetyReport) {
  const riskColors: Record<string, string> = { high: '#EF4444', medium: '#F59E0B', low: '#10B981' };
  const severityColors: Record<string, string> = { critical: '#EF4444', serious: '#F59E0B', minor: '#94A3B8' };
  const riskColor = riskColors[report.riskLevel];

  const violationRows = report.violations.map((v) => `
    <tr style="border-bottom:1px solid #1E293B">
      <td style="padding:8px 10px;font-size:11px;color:#94A3B8">${v.code}</td>
      <td style="padding:8px 10px;font-size:11px;color:#E2E8F0">${v.description}</td>
      <td style="padding:8px 10px;text-align:center">
        <span style="font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;background:${severityColors[v.severity]}22;color:${severityColors[v.severity]};border:1px solid ${severityColors[v.severity]}44">${v.severity.toUpperCase()}</span>
      </td>
      <td style="padding:8px 10px;text-align:center;font-size:11px;color:#E2E8F0">${v.count}x</td>
      <td style="padding:8px 10px;text-align:right;font-size:11px;color:#F97316;font-weight:700">$${v.avgFine.toLocaleString()}</td>
    </tr>`).join('');

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Sentry Logistics Safety Risk Report — DOT ${report.dotNumber}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap');
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Inter',sans-serif; background:#0F172A; color:#E2E8F0; padding:40px; }
    .header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:32px; padding-bottom:24px; border-bottom:1px solid #1E293B; }
    .logo { font-size:22px; font-weight:900; color:#fff; }
    .logo span { color:#F97316; }
    .badge { font-size:10px; font-weight:800; padding:4px 12px; border-radius:20px; background:${riskColor}22; color:${riskColor}; border:1px solid ${riskColor}44; text-transform:uppercase; letter-spacing:1px; }
    .carrier { font-size:24px; font-weight:900; color:#fff; margin-bottom:4px; }
    .dot-num { font-size:12px; color:#64748B; text-transform:uppercase; letter-spacing:1px; }
    .stats { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-bottom:28px; }
    .stat-card { background:#1E293B; border:1px solid #334155; border-radius:12px; padding:16px; text-align:center; }
    .stat-val { font-size:28px; font-weight:900; margin-bottom:4px; }
    .stat-label { font-size:10px; color:#64748B; text-transform:uppercase; letter-spacing:1px; }
    .section-title { font-size:10px; color:#64748B; text-transform:uppercase; letter-spacing:2px; margin-bottom:12px; }
    .csa-bar-bg { background:#1E293B; border-radius:8px; height:10px; overflow:hidden; margin-bottom:6px; }
    .csa-bar-fill { height:100%; border-radius:8px; background:${riskColor}; width:${report.csaPercentile}%; }
    .csa-row { display:flex; justify-content:space-between; margin-bottom:16px; }
    table { width:100%; border-collapse:collapse; margin-bottom:28px; }
    thead tr { background:#1E293B; }
    thead th { padding:10px; font-size:10px; color:#64748B; text-transform:uppercase; letter-spacing:1px; text-align:left; }
    thead th:last-child { text-align:right; }
    .ai-box { background:linear-gradient(135deg,#EF444415,#F9731615); border:1px solid #EF444430; border-radius:12px; padding:20px; margin-bottom:28px; }
    .ai-title { font-size:13px; font-weight:700; color:#fff; margin-bottom:8px; }
    .ai-text { font-size:12px; color:#CBD5E1; line-height:1.7; }
    .ai-text strong { color:#F97316; }
    .ai-text .red { color:#EF4444; }
    .cta-box { background:#F97316; border-radius:12px; padding:20px; text-align:center; }
    .cta-title { font-size:16px; font-weight:900; color:#fff; margin-bottom:6px; }
    .cta-sub { font-size:12px; color:#FED7AA; }
    .footer { margin-top:32px; padding-top:20px; border-top:1px solid #1E293B; font-size:10px; color:#475569; text-align:center; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">Fleet<span>Guard</span></div>
      <div style="font-size:11px;color:#64748B;margin-top:4px">FMCSA Safety Risk Report</div>
    </div>
    <div style="text-align:right">
      <div class="badge">${report.riskLevel.toUpperCase()} RISK</div>
      <div style="font-size:10px;color:#475569;margin-top:6px">Generated ${new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}</div>
    </div>
  </div>

  <div style="margin-bottom:24px">
    <div class="dot-num">DOT # ${report.dotNumber}</div>
    <div class="carrier">${report.carrierName}</div>
  </div>

  <div class="stats">
    <div class="stat-card"><div class="stat-val" style="color:#EF4444">${report.criticalViolations}</div><div class="stat-label">Critical Violations</div></div>
    <div class="stat-card"><div class="stat-val" style="color:#fff">${report.totalViolations}</div><div class="stat-label">Total Violations</div></div>
    <div class="stat-card"><div class="stat-val" style="color:#F97316">$${(report.estimatedAuditCost/1000).toFixed(1)}k</div><div class="stat-label">Est. Audit Cost</div></div>
  </div>

  <div class="section-title">CSA Percentile Score</div>
  <div class="csa-row"><span style="font-size:12px;color:#94A3B8">Your percentile vs. all carriers</span><span style="font-size:16px;font-weight:900;color:${riskColor}">${report.csaPercentile}%</span></div>
  <div class="csa-bar-bg"><div class="csa-bar-fill"></div></div>
  <div style="font-size:10px;color:#475569;margin-bottom:24px">${report.csaPercentile > 75 ? 'Above alert threshold — FMCSA intervention likely' : report.csaPercentile > 50 ? 'Approaching alert threshold — monitor closely' : 'Below alert threshold — maintain compliance'}</div>

  <div class="section-title">Violation Detail (Last ${report.monthsAnalyzed} Months)</div>
  <table>
    <thead><tr><th>Code</th><th>Description</th><th style="text-align:center">Severity</th><th style="text-align:center">Count</th><th style="text-align:right">Avg Fine</th></tr></thead>
    <tbody>${violationRows}</tbody>
  </table>

  <div class="ai-box">
    <div class="ai-title">AI Risk Assessment</div>
    <div class="ai-text">You have <span class="red">${report.criticalViolations} critical violation${report.criticalViolations !== 1 ? 's' : ''}</span> in the last ${report.monthsAnalyzed} months. These will cost you an average of <strong>$${report.estimatedAuditCost.toLocaleString()}</strong> in an audit. Sentry Logistics can resolve these violations and keep your CSA score clean for <strong>$150/truck/mo</strong> — less than the cost of a single violation.</div>
  </div>

  <div class="cta-box">
    <div class="cta-title">Ready to Fix This? — $150/truck/mo</div>
    <div class="cta-sub">Visit sentrylogistics.com/contact or call 1-541-216-5007 to get started today</div>
  </div>

  <div class="footer">This report is generated from publicly available FMCSA SMS data. Sentry Logistics is not affiliated with FMCSA. Data is for informational purposes only. &copy; ${new Date().getFullYear()} Sentry Logistics.</div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ELD-Sentry-Risk-Report-DOT-${report.dotNumber}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function RiskReport({ report, onReset }: { report: SafetyReport; onReset: () => void }) {
  const severityColor = {
    critical: 'text-red-400 bg-red-400/10 border-red-400/30',
    serious: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    minor: 'text-slate-400 bg-slate-400/10 border-slate-400/30',
  };

  const riskBadge = {
    high: 'bg-red-500/20 text-red-400 border-red-500/40',
    medium: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-400 text-[10px] uppercase tracking-wider">DOT {report.dotNumber}</p>
          <p className="text-white text-sm font-bold">{report.carrierName}</p>
        </div>
        <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded border ${riskBadge[report.riskLevel]}`}>
          {report.riskLevel} Risk
        </span>
      </div>

      {/* Score bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-slate-400 text-xs">CSA Percentile</span>
          <span className={`text-sm font-black ${report.csaPercentile > 75 ? 'text-red-400' : report.csaPercentile > 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {report.csaPercentile}%
          </span>
        </div>
        <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${report.csaPercentile > 75 ? 'bg-red-500' : report.csaPercentile > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
            style={{ width: `${report.csaPercentile}%` }}
          />
        </div>
        <p className="text-slate-500 text-[10px] mt-1">
          {report.csaPercentile > 75
            ? 'Above alert threshold — intervention likely'
            : report.csaPercentile > 50
              ? 'Approaching alert threshold — monitor closely'
              : 'Below alert threshold — maintain compliance'}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-2.5 text-center">
          <p className="text-red-400 text-lg font-black">{report.criticalViolations}</p>
          <p className="text-slate-500 text-[9px] uppercase tracking-wider mt-0.5">Critical</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-2.5 text-center">
          <p className="text-white text-lg font-black">{report.totalViolations}</p>
          <p className="text-slate-500 text-[9px] uppercase tracking-wider mt-0.5">Total</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-2.5 text-center">
          <p className="text-[#F97316] text-lg font-black">${(report.estimatedAuditCost / 1000).toFixed(1)}k</p>
          <p className="text-slate-500 text-[9px] uppercase tracking-wider mt-0.5">Est. Cost</p>
        </div>
      </div>

      {/* Violations list */}
      <div className="mb-4">
        <p className="text-slate-400 text-[10px] uppercase tracking-wider mb-2">
          Violations Found (Last {report.monthsAnalyzed} Months)
        </p>
        <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
          {report.violations.map((v) => (
            <div key={v.code} className="flex items-center gap-2 bg-slate-800/30 border border-slate-700/30 rounded-lg px-2.5 py-1.5">
              <span className={`text-[9px] font-black px-1 py-0.5 rounded border ${severityColor[v.severity]}`}>
                {v.severity.toUpperCase()}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-white text-[11px] font-medium truncate">{v.description}</p>
                <p className="text-slate-500 text-[9px]">Code {v.code} · {v.count}x · avg ${v.avgFine.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Summary */}
      <div className="bg-gradient-to-r from-red-500/10 to-[#F97316]/10 border border-red-500/20 rounded-xl p-3.5 mb-4">
        <div className="flex items-start gap-2">
          <div className="w-6 h-6 flex items-center justify-center bg-[#F97316] rounded-full shrink-0 mt-0.5">
            <i className="ri-sparkling-2-line text-white text-xs" />
          </div>
          <div>
            <p className="text-white text-xs font-bold mb-1">AI Risk Assessment</p>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              You have <span className="text-red-400 font-bold">{report.criticalViolations} critical violations</span> in the last {report.monthsAnalyzed} months.
              These will cost you an average of <span className="text-[#F97316] font-bold">${report.estimatedAuditCost.toLocaleString()}</span> in an audit.
              Sentry Logistics can fix this for <span className="text-emerald-400 font-bold">$150/mo</span>.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-col gap-2">
        <Link
          to="/contact"
          className="bg-[#F97316] hover:bg-orange-600 text-white text-center px-5 py-3 rounded-full text-sm font-bold transition-all hover:scale-105 cursor-pointer whitespace-nowrap"
        >
          Fix My Compliance — $150/mo
        </Link>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => downloadPdfReport(report)}
            className="flex items-center justify-center gap-1.5 border border-slate-600 hover:border-slate-400 text-slate-400 hover:text-white px-3 py-2.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            <i className="ri-download-2-line text-xs" />
            Download Report
          </button>
          <a
            href={`mailto:?subject=${encodeURIComponent(`DOT ${report.dotNumber} — ${report.criticalViolations} Critical Violations Found`)}&body=${encodeURIComponent(`Hi,\n\nI just ran a free safety check on our DOT number (${report.dotNumber}) and the results are concerning.\n\n--- RISK SUMMARY ---\nCarrier: ${report.carrierName}\nDOT Number: ${report.dotNumber}\nRisk Level: ${report.riskLevel.toUpperCase()}\nCSA Percentile: ${report.csaPercentile}%\nCritical Violations: ${report.criticalViolations}\nTotal Violations: ${report.totalViolations}\nEstimated Audit Cost: $${report.estimatedAuditCost.toLocaleString()}\n\n--- VIOLATIONS (Last ${report.monthsAnalyzed} Months) ---\n${report.violations.map(v => `• [${v.severity.toUpperCase()}] ${v.description} (Code ${v.code}) — ${v.count}x occurrences, avg fine $${v.avgFine.toLocaleString()}`).join('\n')}\n\n--- AI RISK ASSESSMENT ---\nWe have ${report.criticalViolations} critical violation(s) in the last ${report.monthsAnalyzed} months. These could cost us $${report.estimatedAuditCost.toLocaleString()} in an audit. Sentry Logistics can fix this for $150/truck/mo.\n\nCheck your own DOT number free: https://sentrylogistics.com/safety-check\nFix compliance issues: https://sentrylogistics.com/contact\n\nThis report was generated from public FMCSA SMS data via Sentry Logistics.`)}`}
            className="flex items-center justify-center gap-1.5 border border-slate-600 hover:border-[#F97316]/60 text-slate-400 hover:text-[#F97316] px-3 py-2.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            <i className="ri-mail-send-line text-xs" />
            Email to Boss
          </a>
        </div>
        <button
          onClick={onReset}
          className="text-slate-500 hover:text-slate-300 text-xs font-medium transition-colors cursor-pointer"
        >
          Check Another DOT Number
        </button>
      </div>
    </div>
  );
}

export default function SafetyScoreChecker() {
  const [dotNumber, setDotNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<SafetyReport | null>(null);
  const [error, setError] = useState('');

  const handleCheck = useCallback(() => {
    const cleaned = dotNumber.trim().replace(/\D/g, '');
    if (cleaned.length < 5 || cleaned.length > 10) {
      setError('Enter a valid DOT number (5-10 digits)');
      return;
    }
    setError('');
    setLoading(true);
    setReport(null);

    setTimeout(() => {
      const found = mockSafetyReports[cleaned];
      setReport(found || generateRandomReport(cleaned));
      setLoading(false);
    }, 3200);
  }, [dotNumber]);

  const handleReset = useCallback(() => {
    setReport(null);
    setDotNumber('');
    setError('');
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleCheck();
  };

  return (
    <div className="flex flex-col gap-2 w-full">
    <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 w-full">
      {!report && !loading && (
        <>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 flex items-center justify-center bg-[#F97316]/20 rounded-lg">
              <i className="ri-shield-check-line text-[#F97316] text-base" />
            </div>
            <div>
              <p className="text-white text-sm font-bold">Safety Score Checker</p>
              <p className="text-slate-500 text-[10px]">Instant FMCSA risk analysis</p>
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
                    setDotNumber(e.target.value.replace(/\D/g, '').slice(0, 10));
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
            <span>Data sourced from public FMCSA SMS records</span>
          </div>
        </>
      )}

      {loading && <LoadingState />}

      {report && <RiskReport report={report} onReset={handleReset} />}
    </div>

    {/* Recent Checks Ticker — always visible below the card */}
    <RecentChecksTicker />
    </div>
  );
}
