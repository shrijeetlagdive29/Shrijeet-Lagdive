export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface TradingSignal {
  action: 'BUY' | 'SELL' | 'HOLD';
  target: string;
  stopLoss: string;
  timeframe: string;
}

export interface AnalysisResult {
  text: string;
  groundingChunks: GroundingChunk[];
  sentiment: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  confidence: number; // 0-100
  signal?: TradingSignal;
}

export interface ChartDataPoint {
  day: string;
  price: number;
  low: number;
  high: number;
}

export interface MarketIndex {
  name: string;
  symbol: string;
  price: string;
  change: string;
  percentChange: string;
  isPositive: boolean;
}

export enum LoadingState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  CHARTING = 'CHARTING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}