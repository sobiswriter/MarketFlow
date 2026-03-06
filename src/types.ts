export interface Holding {
  id: number;
  symbol: string;
  shares: number;
  avg_price: number;
  created_at: string;
}

export interface StockData {
  symbol: string;
  price: string;
  change: string;
  isUp: boolean;
  volume: string;
  marketCap: string;
}

export interface PredictionState {
  symbol: string;
  analysis: string;
  loading: boolean;
}
