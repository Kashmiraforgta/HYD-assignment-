
export enum UtilityCategory {
  POWER_OUTAGE = 'power_outage',
  WATER_ISSUE = 'water_issue',
  LOGISTICS_DELAY = 'logistics_delay',
  INFRASTRUCTURE_FAILURE = 'infrastructure_failure',
  OTHER = 'other'
}

export interface LocationInfo {
  city: string;
  state: string;
  lat: number;
  lng: number;
}

export interface UtilityEvent {
  id: string;
  title: string;
  summary: string;
  fullText: string;
  date: string;
  category: UtilityCategory;
  location: LocationInfo;
  source: string;
  sourceUrl: string;
}

export interface Stats {
  incidentsPerCity: Record<string, number>;
  incidentsPerCategory: Record<UtilityCategory, number>;
  totalIncidents: number;
}
