import { Achievement } from '@/types';

export const achievements: Achievement[] = [
  {
    id: 'first_trade',
    title: 'First Steps',
    description: 'Complete your first trade',
    icon: '🎯',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
  },
  {
    id: 'ten_trades',
    title: 'Active Trader',
    description: 'Complete 10 trades',
    icon: '📈',
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'fifty_trades',
    title: 'Trading Veteran',
    description: 'Complete 50 trades',
    icon: '🏆',
    unlocked: false,
    progress: 0,
    maxProgress: 50,
  },
  {
    id: 'first_profit',
    title: 'Green Day',
    description: 'Make your first profitable trade',
    icon: '💰',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
  },
  {
    id: 'portfolio_growth',
    title: 'Portfolio Builder',
    description: 'Grow your portfolio by 10%',
    icon: '📊',
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'diversified',
    title: 'Diversified',
    description: 'Hold stocks from 5 different sectors',
    icon: '🎨',
    unlocked: false,
    progress: 0,
    maxProgress: 5,
  },
  {
    id: 'big_spender',
    title: 'Big Spender',
    description: 'Make a trade worth over $10,000',
    icon: '💎',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
  },
  {
    id: 'consistent',
    title: 'Consistent',
    description: 'Have 5 consecutive profitable trades',
    icon: '🔥',
    unlocked: false,
    progress: 0,
    maxProgress: 5,
  },
  {
    id: 'risk_taker',
    title: 'Risk Taker',
    description: 'Trade 10 different stocks',
    icon: '🎲',
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'market_master',
    title: 'Market Master',
    description: 'Achieve 80% win rate with 20+ trades',
    icon: '👑',
    unlocked: false,
    progress: 0,
    maxProgress: 80,
  },
];

export const checkAchievements = (
  trades: any[],
  holdings: any[],
  portfolioValue: number,
  initialValue: number = 100000
): Achievement[] => {
  const totalTrades = trades.length;
  const profitableTrades = trades.filter(trade => {
    const holding = holdings.find(h => h.symbol === trade.symbol);
    if (!holding) return false;
    return trade.type === 'buy' ? holding.currentPrice > trade.price : trade.price > holding.avgPrice;
  }).length;
  
  const winRate = totalTrades > 0 ? (profitableTrades / totalTrades) * 100 : 0;
  const portfolioGrowth = ((portfolioValue - initialValue) / initialValue) * 100;
  const uniqueSymbols = new Set(trades.map(t => t.symbol)).size;
  const sectors = new Set(holdings.map(h => h.sector)).size;
  const maxTradeValue = Math.max(...trades.map(t => t.total), 0);
  
  // Check consecutive profitable trades
  let consecutiveProfitable = 0;
  let maxConsecutive = 0;
  for (const trade of trades.slice().reverse()) {
    const holding = holdings.find(h => h.symbol === trade.symbol);
    if (holding && trade.type === 'buy' && holding.currentPrice > trade.price) {
      consecutiveProfitable++;
      maxConsecutive = Math.max(maxConsecutive, consecutiveProfitable);
    } else {
      consecutiveProfitable = 0;
    }
  }

  return achievements.map(achievement => {
    let progress = 0;
    let unlocked = false;

    switch (achievement.id) {
      case 'first_trade':
        progress = Math.min(totalTrades, 1);
        unlocked = totalTrades >= 1;
        break;
      case 'ten_trades':
        progress = Math.min(totalTrades, 10);
        unlocked = totalTrades >= 10;
        break;
      case 'fifty_trades':
        progress = Math.min(totalTrades, 50);
        unlocked = totalTrades >= 50;
        break;
      case 'first_profit':
        progress = profitableTrades > 0 ? 1 : 0;
        unlocked = profitableTrades > 0;
        break;
      case 'portfolio_growth':
        progress = Math.min(Math.max(portfolioGrowth, 0), 10);
        unlocked = portfolioGrowth >= 10;
        break;
      case 'diversified':
        progress = Math.min(sectors, 5);
        unlocked = sectors >= 5;
        break;
      case 'big_spender':
        progress = maxTradeValue >= 10000 ? 1 : 0;
        unlocked = maxTradeValue >= 10000;
        break;
      case 'consistent':
        progress = Math.min(maxConsecutive, 5);
        unlocked = maxConsecutive >= 5;
        break;
      case 'risk_taker':
        progress = Math.min(uniqueSymbols, 10);
        unlocked = uniqueSymbols >= 10;
        break;
      case 'market_master':
        progress = Math.min(winRate, 80);
        unlocked = winRate >= 80 && totalTrades >= 20;
        break;
    }

    return {
      ...achievement,
      progress,
      unlocked,
      unlockedAt: unlocked && !achievement.unlocked ? new Date().toISOString() : achievement.unlockedAt,
    };
  });
};
