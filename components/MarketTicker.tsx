import React, { useEffect, useState } from 'react';
import { getMarketIndices } from '../services/geminiService';
import { MarketIndex } from '../types';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';

const MarketTicker: React.FC = () => {
  const [indices, setIndices] = useState<MarketIndex[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchIndices = async () => {
    setLoading(true);
    const data = await getMarketIndices();
    if (data && data.length > 0) {
      setIndices(data);
      setLastUpdated(new Date());
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchIndices();

    // Refresh every 5 minutes (300000ms) to avoid rate limits
    const intervalId = setInterval(fetchIndices, 300000);

    return () => clearInterval(intervalId);
  }, []);

  if (loading && indices.length === 0) {
    return (
      <div className="w-full bg-slate-900 border-b border-slate-800 py-3 px-4 flex justify-center items-center">
        <RefreshCw className="w-4 h-4 text-slate-500 animate-spin mr-2" />
        <span className="text-xs text-slate-500 font-mono">Initializing Market Feed...</span>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-900/50 backdrop-blur-md border-b border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 overflow-x-auto no-scrollbar gap-8">
          
          <div className="flex items-center gap-6">
            <span className="flex items-center text-[10px] font-bold text-sky-500 uppercase tracking-widest bg-sky-500/10 px-2 py-1 rounded hidden sm:flex">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mr-2 animate-pulse"></span>
              Live Feed
            </span>
            
            <div className="flex items-center gap-6 sm:gap-8">
              {indices.map((index, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 min-w-max">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-200">{index.name}</span>
                    <span className="text-xs text-slate-500 font-mono">({index.symbol})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-300">{index.price}</span>
                    <div className={`flex items-center text-xs font-semibold px-1.5 py-0.5 rounded ${
                      index.isPositive 
                        ? 'text-emerald-400 bg-emerald-500/10' 
                        : 'text-rose-400 bg-rose-500/10'
                    }`}>
                      {index.isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {index.percentChange}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 pl-4 border-l border-slate-800">
            <span className="text-[10px] text-slate-600 font-mono">
              UPDATED: {lastUpdated?.toLocaleTimeString()}
            </span>
            <button 
              onClick={fetchIndices}
              disabled={loading}
              className="p-1.5 hover:bg-slate-800 rounded-full transition-colors disabled:opacity-50"
              title="Refresh Data"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-slate-500 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MarketTicker;