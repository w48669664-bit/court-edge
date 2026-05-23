"use client";

import { useState, useEffect } from "react";
import { 
  TrendingUp, 
  UserCheck, 
  DollarSign, 
  Percent, 
  Zap, 
  ShieldAlert, 
  RefreshCw, 
  ExternalLink, 
  Activity,
  Award,
  BookOpen
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";
import { INITIAL_REFEREES } from "../lib/constants";
import { BACKTEST_HISTORY, MOCK_TRADES, MOCK_SIGNALS } from "../lib/mock-data";
import { Trade, TradeSignal } from "../lib/types";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [signals, setSignals] = useState<TradeSignal[]>(MOCK_SIGNALS);
  const [trades, setTrades] = useState<Trade[]>(MOCK_TRADES);
  const [activeTab, setActiveTab] = useState<"live" | "referees" | "history">("live");

  // Prevent hydration issues with Recharts
  useEffect(() => {
    setMounted(true);
  }, []);

  const triggerScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      // Simulate scanning for new signals
      const newSignal: TradeSignal = {
        id: `sig-simulated-${Date.now()}`,
        gameId: `game-DEN-MIN-${new Date().toISOString().split('T')[0]}`,
        refereeId: "ref-2",
        refereeName: "Scott Foster",
        homeTeam: "MIN",
        awayTeam: "DEN",
        gameDate: new Date().toISOString().split('T')[0],
        market: "Will total points in DEN @ MIN be Over 218.5?",
        action: "BUY_OVER",
        edgePct: 0.095,
        confidence: 0.9,
        currentPrice: 0.54,
        fairPrice: 0.635,
        positionSize: 95,
        status: "executed",
        createdAt: new Date().toISOString(),
      };

      const newTrade: Trade = {
        id: `t-simulated-${Date.now()}`,
        signalId: newSignal.id,
        polymarketOrderId: `pm-ord-sim-${Math.floor(Math.random() * 90000 + 10000)}`,
        market: newSignal.market,
        action: "BUY_OVER",
        entryPrice: 0.54,
        shares: 175,
        status: "open",
        txHash: `0xsim-${Date.now()}-hash-arbitrage-execution`,
        createdAt: newSignal.createdAt,
      };

      setSignals(prev => [newSignal, ...prev]);
      setTrades(prev => [newTrade, ...prev]);
      setIsScanning(false);
    }, 1500);
  };

  // Compute live stats
  const cumulativePnl = BACKTEST_HISTORY[BACKTEST_HISTORY.length - 1].cumulativePnl;
  const winRate = BACKTEST_HISTORY[BACKTEST_HISTORY.length - 1].winRate;
  const roi = BACKTEST_HISTORY[BACKTEST_HISTORY.length - 1].roi;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="brand-section">
          <div className="logo-icon">CE</div>
          <div>
            <h1 className="brand-name">COURTEDGE TERMINAL</h1>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.5px' }}>
              NBA PLAYOFFS REFEREE BIAS STRATEGY
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            className="btn-primary" 
            onClick={triggerScan}
            disabled={isScanning}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <RefreshCw size={14} className={isScanning ? "animate-spin" : ""} />
            {isScanning ? "Scanning..." : "Scan Markets"}
          </button>
          
          <div className="status-badge">
            <span className="status-dot"></span>
            STRATEGY ACTIVE (PAPER)
          </div>
        </div>
      </header>

      {/* KPI Grid */}
      <section className="kpi-grid">
        <div className="kpi-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="kpi-label">Cumulative P&L</span>
            <DollarSign size={16} style={{ color: 'var(--color-emerald)' }} />
          </div>
          <div className="kpi-value value-emerald">${cumulativePnl.toLocaleString()}</div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Historical backtest + live</span>
        </div>

        <div className="kpi-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="kpi-label">Win Rate</span>
            <Percent size={16} style={{ color: 'var(--color-cyan)' }} />
          </div>
          <div className="kpi-value value-cyan">{(winRate * 100).toFixed(1)}%</div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Across 350 total trades</span>
        </div>

        <div className="kpi-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="kpi-label">Target ROI</span>
            <TrendingUp size={16} style={{ color: 'var(--color-purple)' }} />
          </div>
          <div className="kpi-value" style={{ color: 'var(--color-purple)' }}>{(roi * 100).toFixed(1)}%</div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Kelly Criterion position sizing</span>
        </div>

        <div className="kpi-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="kpi-label">Active Signals</span>
            <Zap size={16} style={{ color: 'var(--color-amber)' }} />
          </div>
          <div className="kpi-value value-amber">{signals.filter(s => s.status === 'pending').length}</div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Awaiting execution price match</span>
        </div>

        <div className="kpi-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="kpi-label">Ref Bias Max</span>
            <UserCheck size={16} style={{ color: 'var(--color-cyan)' }} />
          </div>
          <div className="kpi-value value-cyan">+5.7 pts</div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Tony Brothers (O/U Over)</span>
        </div>
      </section>

      {/* Main Grid */}
      <div className="main-layout">
        
        {/* Left Column: Chart & Signals */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Backtest Growth Chart */}
          <div className="panel-card">
            <div className="panel-title">
              <span>Cumulative Profit Growth (Historical & Live)</span>
              <Activity size={16} style={{ color: 'var(--color-cyan)' }} />
            </div>
            
            <div style={{ width: "100%", height: 300, minHeight: 300 }}>
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={BACKTEST_HISTORY}
                    margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorPnl" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-cyan)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--color-cyan)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="season" 
                      stroke="var(--text-muted)" 
                      fontSize={11}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="var(--text-muted)" 
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `$${v}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#161a23",
                        borderColor: "rgba(255, 255, 255, 0.1)",
                        borderRadius: "8px",
                        color: "#fff",
                        fontFamily: "var(--font-sans)",
                      }}
                      itemStyle={{ color: "var(--color-cyan)" }}
                      formatter={(value) => [`$${value}`, "Cumulative P&L"]}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="cumulativePnl" 
                      stroke="var(--color-cyan)" 
                      fillOpacity={1} 
                      fill="url(#colorPnl)" 
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                  Loading Chart...
                </div>
              )}
            </div>
          </div>

          {/* Active Signals Feed */}
          <div className="panel-card">
            <div className="panel-title">
              <span>Active Sports-Arbitrage Signals</span>
              <span className="ref-badge badge-1">Real-time matching</span>
            </div>

            <div className="signal-list">
              {signals.map((sig) => {
                const edgePctFormatted = (sig.edgePct * 100).toFixed(1);
                const isPending = sig.status === 'pending';
                return (
                  <div key={sig.id} className={`signal-row ${isPending ? 'pulsing' : ''}`}>
                    <div className="signal-header">
                      <span className="signal-market">{sig.market}</span>
                      <span className={`ref-badge ${sig.action.includes('OVER') || sig.action.includes('HOME') ? 'badge-3' : 'badge-1'}`}>
                        {sig.action}
                      </span>
                    </div>

                    <div className="signal-meta">
                      <span>Ref: <strong>{sig.refereeName}</strong></span>
                      <span>Confidence: <strong>{(sig.confidence * 100).toFixed(0)}%</strong></span>
                    </div>

                    <div className="signal-price-bar">
                      <div>Current: <span style={{ color: '#fff' }}>${sig.currentPrice.toFixed(2)}</span></div>
                      <div>Fair Value: <span style={{ color: 'var(--color-emerald)' }}>${sig.fairPrice.toFixed(2)}</span></div>
                      <div className="signal-edge">Edge: +{edgePctFormatted}%</div>
                      <div style={{ marginLeft: 'auto' }}>Size: <strong>${sig.positionSize}</strong></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Referee Bias database */}
        <div className="panel-card">
          <div className="panel-title">
            <span>Referee Tendency Database</span>
            <UserCheck size={16} style={{ color: 'var(--color-purple)' }} />
          </div>

          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            Historical analysis of referee crew assignments matches game officials with statistical over/under totals and home-court advantage multipliers.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {INITIAL_REFEREES.map((ref) => (
              <div key={ref.id} className="referee-card">
                <div className="ref-header">
                  <span className="ref-name">{ref.name}</span>
                  <span className={`ref-badge badge-${ref.signalStrength}`}>
                    {ref.signalStrength === 3 ? "HIGH BIAS" : ref.signalStrength === 2 ? "MID BIAS" : "LOW BIAS"}
                  </span>
                </div>

                <div className="ref-stats">
                  <div className="ref-stat-box">
                    <div className="ref-stat-value" style={{ color: ref.ptAdjustment > 0 ? 'var(--color-red)' : 'var(--color-cyan)' }}>
                      {ref.ptAdjustment > 0 ? `+${ref.ptAdjustment}` : ref.ptAdjustment}
                    </div>
                    <div className="ref-stat-label">Pt Adj</div>
                  </div>

                  <div className="ref-stat-box">
                    <div className="ref-stat-value">{(ref.overPct * 100).toFixed(0)}%</div>
                    <div className="ref-stat-label">Over %</div>
                  </div>

                  <div className="ref-stat-box">
                    <div className="ref-stat-value">{(ref.homeWinPct * 100).toFixed(0)}%</div>
                    <div className="ref-stat-label">Home Win %</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Simulated Trade Execution History Table */}
      <section className="panel-card">
        <div className="panel-title">
          <span>Polymarket Execution History & Logs</span>
          <Award size={16} style={{ color: 'var(--color-emerald)' }} />
        </div>

        <div className="pl-table-container">
          <table className="pl-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Market</th>
                <th>Action</th>
                <th>Price</th>
                <th>Shares</th>
                <th>Status</th>
                <th>P&L</th>
                <th>Tx Hash</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((trade) => {
                const formattedDate = new Date(trade.createdAt).toLocaleString();
                const isProfit = trade.pnl && trade.pnl > 0;
                return (
                  <tr key={trade.id}>
                    <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{formattedDate}</td>
                    <td style={{ fontWeight: '500' }}>{trade.market}</td>
                    <td>
                      <span className={`ref-badge ${trade.action.includes('OVER') || trade.action.includes('HOME') ? 'badge-3' : 'badge-1'}`}>
                        {trade.action}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>${trade.entryPrice.toFixed(2)}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{trade.shares}</td>
                    <td>
                      <span style={{ 
                        color: trade.status === 'open' ? 'var(--color-amber)' : 'var(--color-emerald)',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {trade.status.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ 
                      fontFamily: 'var(--font-mono)', 
                      fontWeight: '700',
                      color: trade.pnl ? (isProfit ? 'var(--color-emerald)' : 'var(--color-red)') : 'var(--text-muted)'
                    }}>
                      {trade.pnl ? `${isProfit ? '+' : ''}$${trade.pnl.toFixed(2)}` : '--'}
                    </td>
                    <td>
                      {trade.txHash ? (
                        <a 
                          href={`https://polygonscan.com/tx/${trade.txHash}`} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="tx-link"
                          style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                        >
                          {trade.txHash.substring(0, 10)}... <ExternalLink size={12} />
                        </a>
                      ) : '--'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ marginTop: '40px', padding: '20px 0', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-muted)' }}>
        <div>CourtEdge Terminal v1.0.0 • Connected to Polymarket CLOB API</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Documentation</a>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}
