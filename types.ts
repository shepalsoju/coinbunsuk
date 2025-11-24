export interface ChartPoint {
  day: string;
  price: number;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface CoinAnalysis {
  symbol: string;
  name: string;
  currentPrice: string;
  trend: 'Bullish' | 'Bearish' | 'Neutral';
  confidenceScore: number;
  summary: string;
  reasoning: string;
  keySupport: string;
  keyResistance: string;
  projection: ChartPoint[];
  sources?: GroundingSource[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}