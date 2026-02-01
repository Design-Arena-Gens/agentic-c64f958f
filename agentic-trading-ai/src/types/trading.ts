export type Trade = {
  entryDate: string;
  exitDate: string;
  entryPrice: number;
  exitPrice: number;
  profit: number;
  returnPct: number;
};

export type EquityPoint = {
  date: string;
  equity: number;
};

export type SimulationReport = {
  finalCapital: number;
  totalReturnPct: number;
  winRate: number;
  totalTrades: number;
  averageReturnPct: number;
  maxDrawdownPct: number;
  trades: Trade[];
  equityCurve: EquityPoint[];
  datasetLength: number;
};

export type TradingSimulationRequest = {
  initialCapital: number;
  buyThreshold: number;
  sellThreshold: number;
  maxHoldBars?: number;
};

