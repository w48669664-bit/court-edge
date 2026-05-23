import { CourtEdgeStrategy } from '../src/lib/strategy';
import * as path from 'path';

async function main() {
  console.log('--- Starting CourtEdge Strategy Runner ---');
  
  const config = {
    minEdge: 0.05, // Minimum 5% edge to place trades
    maxPositionSize: 100, // Max $100 per position
    maxExposure: 500, // Max total active exposure
    paperMode: true, // Run in paper simulation mode
  };

  const projectRoot = path.join(__dirname, '..');
  const strategy = new CourtEdgeStrategy(config, projectRoot);

  strategy.writeLog('=== CRON JOB START: NBA Playoff Referee Edge Scan ===');
  
  try {
    const signals = await strategy.analyze();
    strategy.writeLog(`Analysis completed. Generated ${signals.length} high-edge trade signals.`);

    for (const signal of signals) {
      if (signal.action !== 'NO_TRADE') {
        const execution = await strategy.executeTrade(signal);
        strategy.writeLog(`Executed trade outcome: Order ${execution.orderId} status: ${execution.status}`);
      }
    }
  } catch (err) {
    strategy.writeLog(`[FATAL] Strategy execution failed: ${(err as Error).message}`);
  }

  strategy.writeLog('=== CRON JOB END: Scan Finished ===');
  console.log('--- Strategy Runner Done ---');
}

main().catch((err) => {
  console.error('Fatal error in runner:', err);
  process.exit(1);
});
