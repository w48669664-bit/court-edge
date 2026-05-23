export interface TradeSignal {
  id: string;
  gameId: string;
  refereeId: string;
  refereeName: string;
  homeTeam: string;
  awayTeam: string;
  gameDate: string;
  market: string;
  action: 'BUY_OVER' | 'BUY_UNDER' | 'BUY_HOME' | 'BUY_AWAY' | 'NO_TRADE';
  edgePct: number;
  confidence: number;
  currentPrice: number;
  fairPrice: number;
  positionSize: number;
  status: 'pending' | 'executed' | 'cancelled';
  createdAt: string;
}

export interface Trade {
  id: string;
  signalId?: string;
  polymarketOrderId: string;
  market: string;
  action: 'BUY_OVER' | 'BUY_UNDER' | 'BUY_HOME' | 'BUY_AWAY';
  entryPrice: number;
  shares: number;
  status: 'open' | 'closed';
  pnl?: number;
  txHash?: string;
  createdAt: string;
}

export interface Referee {
  id: string;
  name: string;
  ptAdjustment: number;
  overPct: number;
  homeWinPct: number;
  foulsPerGame: number;
  signalStrength: 1 | 2 | 3; // 1: Low/Normal, 2: Medium, 3: High Bias
}

export interface BacktestResult {
  season: string;
  tradesCount: number;
  winRate: number;
  cumulativePnl: number;
  roi: number;
}
