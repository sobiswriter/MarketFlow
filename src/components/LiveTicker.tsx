import React from 'react';
import { cn } from '../utils';

interface TickerItemProps {
  symbol: string;
  price: string;
  change: string;
  isUp: boolean;
  sparkWidth: string;
}

const TickerItem = ({ symbol, price, change, isUp, sparkWidth }: TickerItemProps) => (
  <div className="flex flex-col justify-center min-width-[220px] cursor-pointer transition-transform duration-400 hover:scale-110 hover:skew-x-[-2deg] group">
    <span className="font-mono text-[0.9rem] text-[#888] mb-1">{symbol}</span>
    <div className="flex items-baseline gap-3">
      <span className="text-[2.8rem] font-black tracking-tighter leading-none">{price}</span>
      <span className={cn(
        "font-mono text-[0.9rem] font-bold",
        isUp ? "text-accent-up" : "text-accent-down"
      )}>
        {isUp ? "+" : ""}{change}
      </span>
    </div>
    <div className="h-[2px] w-full mt-[15px] bg-white/5 relative overflow-hidden">
      <div 
        className={cn(
          "sparkline-fill",
          isUp ? "bg-accent-up text-accent-up" : "bg-accent-down text-accent-down"
        )} 
        style={{ width: sparkWidth }} 
      />
    </div>
  </div>
);

export const LiveTicker = () => {
  const stocks = [
    { symbol: 'NVDA.NAS', price: '822.71', change: '4.22%', isUp: true, sparkWidth: '80%' },
    { symbol: 'AAPL.NAS', price: '173.12', change: '0.85%', isUp: false, sparkWidth: '40%' },
    { symbol: 'TSLA.NAS', price: '175.44', change: '1.12%', isUp: true, sparkWidth: '65%' },
    { symbol: 'BTC.USD', price: '68,421', change: '5.91%', isUp: true, sparkWidth: '90%' },
  ];

  return (
    <div className="ticker-track">
      <div className="ticker-content">
        {[...stocks, ...stocks].map((stock, i) => (
          <TickerItem key={i} {...stock} />
        ))}
      </div>
    </div>
  );
};
