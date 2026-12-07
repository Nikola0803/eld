export interface Violation {
  code: string;
  description: string;
  severity: 'critical' | 'serious' | 'minor';
  count: number;
  avgFine: number;
}

export interface SafetyReport {
  dotNumber: string;
  carrierName: string;
  csaPercentile: number;
  totalViolations: number;
  criticalViolations: number;
  estimatedAuditCost: number;
  violations: Violation[];
  riskLevel: 'high' | 'medium' | 'low';
  monthsAnalyzed: number;
}

export const mockSafetyReports: Record<string, SafetyReport> = {
  '1234567': {
    dotNumber: '1234567',
    carrierName: 'Warren Transport LLC',
    csaPercentile: 87,
    totalViolations: 12,
    criticalViolations: 4,
    estimatedAuditCost: 12400,
    riskLevel: 'high',
    monthsAnalyzed: 24,
    violations: [
      { code: '395.8A', description: 'ELD - No Record of Duty Status', severity: 'critical', count: 3, avgFine: 1645 },
      { code: '395.3A2', description: 'Driving Beyond 11-Hour Limit', severity: 'critical', count: 2, avgFine: 2840 },
      { code: '391.11', description: 'Driver Qualification File Missing', severity: 'critical', count: 2, avgFine: 1750 },
      { code: '395.8F1', description: 'False Logbook Entry', severity: 'critical', count: 1, avgFine: 3200 },
      { code: '396.3', description: 'Vehicle Inspection Report Missing', severity: 'serious', count: 2, avgFine: 890 },
      { code: '390.17', description: 'Operating Without Authority', severity: 'serious', count: 2, avgFine: 1275 },
    ],
  },
  '7654321': {
    dotNumber: '7654321',
    carrierName: 'Midwest Freight Solutions',
    csaPercentile: 62,
    totalViolations: 7,
    criticalViolations: 2,
    estimatedAuditCost: 6800,
    riskLevel: 'medium',
    monthsAnalyzed: 24,
    violations: [
      { code: '395.8A', description: 'ELD - No Record of Duty Status', severity: 'critical', count: 1, avgFine: 1645 },
      { code: '395.3A2', description: 'Driving Beyond 11-Hour Limit', severity: 'critical', count: 1, avgFine: 2840 },
      { code: '396.3', description: 'Vehicle Inspection Report Missing', severity: 'serious', count: 3, avgFine: 890 },
      { code: '390.17', description: 'Operating Without Authority', severity: 'minor', count: 2, avgFine: 425 },
    ],
  },
  '5555555': {
    dotNumber: '5555555',
    carrierName: 'SafeHaul Logistics',
    csaPercentile: 23,
    totalViolations: 2,
    criticalViolations: 0,
    estimatedAuditCost: 0,
    riskLevel: 'low',
    monthsAnalyzed: 24,
    violations: [
      { code: '396.3', description: 'Vehicle Inspection Report Missing', severity: 'minor', count: 1, avgFine: 425 },
      { code: '390.17', description: 'Operating Without Authority', severity: 'minor', count: 1, avgFine: 425 },
    ],
  },
};

export function generateRandomReport(dotNumber: string): SafetyReport {
  const names = [
    'Patel Trucking Inc',
    'River Valley Carriers',
    'Summit Freight Co',
    'Blue Ridge Transport',
    'Golden State Logistics',
    'Prairie Haulers LLC',
    'Coastal Express Lines',
    'Mountain View Trucking',
    'Liberty Freight Group',
    'All American Carriers',
  ];
  const name = names[Math.floor(Math.random() * names.length)];
  const csaPercentile = Math.floor(Math.random() * 70) + 20;
  const criticalCount = Math.floor(Math.random() * 5) + 1;
  const totalCount = criticalCount + Math.floor(Math.random() * 6) + 2;
  const estimatedCost = criticalCount * 2800 + (totalCount - criticalCount) * 650;

  const violationTemplates: Violation[] = [
    { code: '395.8A', description: 'ELD - No Record of Duty Status', severity: 'critical', count: 0, avgFine: 1645 },
    { code: '395.3A2', description: 'Driving Beyond 11-Hour Limit', severity: 'critical', count: 0, avgFine: 2840 },
    { code: '391.11', description: 'Driver Qualification File Missing', severity: 'critical', count: 0, avgFine: 1750 },
    { code: '395.8F1', description: 'False Logbook Entry', severity: 'critical', count: 0, avgFine: 3200 },
    { code: '396.3', description: 'Vehicle Inspection Report Missing', severity: 'serious', count: 0, avgFine: 890 },
    { code: '390.17', description: 'Operating Without Authority', severity: 'serious', count: 0, avgFine: 1275 },
    { code: '395.1H', description: '30-Minute Break Violation', severity: 'serious', count: 0, avgFine: 980 },
    { code: '392.2', description: 'Speeding (15+ MPH Over)', severity: 'serious', count: 0, avgFine: 1100 },
  ];

  const shuffled = [...violationTemplates].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, Math.min(totalCount, shuffled.length));

  selected.forEach((v, i) => {
    v.count = i < criticalCount ? Math.floor(Math.random() * 3) + 1 : Math.floor(Math.random() * 2) + 1;
  });

  const riskLevel: 'high' | 'medium' | 'low' = csaPercentile > 75 ? 'high' : csaPercentile > 50 ? 'medium' : 'low';

  return {
    dotNumber,
    carrierName: name,
    csaPercentile,
    totalViolations: totalCount,
    criticalViolations: criticalCount,
    estimatedAuditCost: estimatedCost,
    riskLevel,
    monthsAnalyzed: 24,
    violations: selected,
  };
}