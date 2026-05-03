import React, { useState } from 'react';
import TopBar from '../terminal/TopBar';
import Watchlist from '../terminal/Watchlist';
import ChartPanel from '../terminal/ChartPanel';
import TradingPanel from '../terminal/TradingPanel';
import OrdersPositions from '../terminal/OrdersPositions';

const TerminalLayout = () => {
  const [selectedStock, setSelectedStock] = useState({ symbol: 'TCS', price: '4,120.50', change: '+3.45%' });

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-slate-200 overflow-hidden fixed inset-0">
      <TopBar />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Watchlist */}
        <div className="w-80 border-r border-panel flex flex-col h-full bg-surface/30">
          <Watchlist onSelect={setSelectedStock} selectedSymbol={selectedStock.symbol} />
        </div>

        {/* Center Panel: Chart + Orders */}
        <div className="flex-1 flex flex-col min-w-0 h-full">
          <div className="flex-1 border-b border-panel overflow-hidden">
            <ChartPanel stock={selectedStock} />
          </div>
          <div className="h-1/3 min-h-[250px] overflow-hidden">
            <OrdersPositions />
          </div>
        </div>

        {/* Right Panel: Trading Panel */}
        <div className="w-80 border-l border-panel flex flex-col h-full bg-surface/30">
          <TradingPanel stock={selectedStock} />
        </div>
      </div>
    </div>
  );
};

export default TerminalLayout;
