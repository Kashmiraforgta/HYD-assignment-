
import React from 'react';

export const CATEGORY_COLORS: Record<string, string> = {
  power_outage: 'bg-amber-100 text-amber-700 border-amber-200',
  water_issue: 'bg-blue-100 text-blue-700 border-blue-200',
  logistics_delay: 'bg-purple-100 text-purple-700 border-purple-200',
  infrastructure_failure: 'bg-red-100 text-red-700 border-red-200',
  other: 'bg-slate-100 text-slate-700 border-slate-200',
};

export const CATEGORY_LABELS: Record<string, string> = {
  power_outage: 'Power Outage',
  water_issue: 'Water Issue',
  logistics_delay: 'Logistics Delay',
  infrastructure_failure: 'Infrastructure',
  other: 'Other',
};
