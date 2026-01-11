import React from 'react';
import ReactMarkdown from 'react-markdown';
import { AnalysisResult } from '../types';
import { ExternalLink, TrendingUp, TrendingDown, Minus, Target, ShieldAlert, Clock } from 'lucide-react';

interface AnalysisCardProps {
  data: AnalysisResult;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ data }) => {
  const getSentimentColor = (s: string) => {
    switch (s) {
      case 'BULLISH': return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
      case 'BEARISH': return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
      default: return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    }
  };

  const getSentimentIcon = (s: string) => {
    switch (s) {
      case 'BULLISH': return <TrendingUp className="w-4 h-4 md:w-5 md:h-5 mr-2" />;
      case 'BEARISH': return <TrendingDown className="w-4 h-4 md:w-5 md:h-5 mr-2" />;
      default: return <Minus className="w-4 h-4 md:w-5 md:h-5 mr-2" />;
    }
  };

  const getSignalColor = (action: string) => {
    if (action === 'BUY') return 'from-emerald-500/20 to-teal-500/20 border-emerald-500/50';
    if (action === 'SELL') return 'from-rose-500/20 to-orange-500/20 border-rose-500/50';
    return 'from-slate-700/50 to-slate-800/50 border-slate-600';
  };

  const getActionColor = (action: string) => {
    if (action === 'BUY') return 'text-emerald-400';
    if (action === 'SELL') return 'text-rose-400';
    return 'text-slate-200';
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4">
        <h2 className="text-lg md:text-xl font-semibold text-slate-100">AI Market Analysis</h2>
        <div className={`px-3 py-1 md:px-4 md:py-1.5 rounded-full border flex items-center self-start sm:self-auto ${getSentimentColor(data.sentiment)}`}>
          {getSentimentIcon(data.sentiment)}
          <span className="font-bold tracking-wider text-xs md:text-sm">{data.sentiment}</span>
          <span className="ml-2 pl-2 border-l border-current opacity-75 text-[10px] md:text-xs">
            {data.confidence}% CONFIDENCE
          </span>
        </div>
      </div>
      
      <div className="p-4 md:p-6">
        {/* Trading Signal Dashboard */}
        {data.signal && (
          <div className={`mb-6 md:mb-8 rounded-2xl border bg-gradient-to-br ${getSignalColor(data.signal.action)} p-5 md:p-6 relative overflow-hidden group`}>
            {/* Background Glow Effect */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 md:w-40 md:h-40 blur-3xl rounded-full opacity-20 group-hover:opacity-30 transition-opacity ${data.signal.action === 'BUY' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
              <div className="text-left w-full md:w-auto border-b md:border-b-0 border-white/10 pb-4 md:pb-0">
                <div className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">AI Recommendation</div>
                <h2 className={`text-4xl md:text-5xl font-black tracking-tighter ${getActionColor(data.signal.action)}`}>
                  {data.signal.action}
                </h2>
              </div>
              
              <div className="hidden md:block h-16 w-px bg-white/10"></div>
              
              {/* Stats Grid - 2 cols on mobile, 3 on desktop */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4 w-full md:w-auto">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-slate-400 uppercase font-bold mb-1">
                    <Target className="w-3 h-3 md:w-3.5 md:h-3.5 text-sky-400" /> Target
                  </div>
                  <div className="text-lg md:text-2xl font-bold text-sky-400">{data.signal.target}</div>
                </div>
                
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-slate-400 uppercase font-bold mb-1">
                    <ShieldAlert className="w-3 h-3 md:w-3.5 md:h-3.5 text-rose-400" /> Stop Loss
                  </div>
                  <div className="text-lg md:text-2xl font-bold text-rose-400">{data.signal.stopLoss}</div>
                </div>

                <div className="col-span-2 md:col-span-1 flex flex-col border-t border-white/5 pt-4 md:border-0 md:pt-0">
                  <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-slate-400 uppercase font-bold mb-1">
                    <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 text-slate-400" /> Timeframe
                  </div>
                  <div className="text-base md:text-lg font-medium text-slate-200">{data.signal.timeframe}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Text Content */}
          <div className="lg:col-span-2 prose prose-invert prose-sm max-w-none text-slate-300">
            <ReactMarkdown
              components={{
                h1: ({node, ...props}) => <h3 className="text-lg font-bold text-white mt-4 mb-2" {...props} />,
                h2: ({node, ...props}) => <h4 className="text-md font-semibold text-sky-400 mt-4 mb-2" {...props} />,
                h3: ({node, ...props}) => <h5 className="text-sm font-semibold text-slate-200 mt-3 mb-1" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc pl-4 space-y-1 mb-4" {...props} />,
                li: ({node, ...props}) => <li className="text-slate-300 leading-relaxed" {...props} />,
                strong: ({node, ...props}) => <strong className="text-white font-semibold" {...props} />,
              }}
            >
              {data.text}
            </ReactMarkdown>
          </div>

          {/* Sources Sidebar */}
          <div className="lg:col-span-1 space-y-4 pt-4 border-t border-slate-700/50 lg:border-0 lg:pt-0">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sources & Citations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {data.groundingChunks.length > 0 ? (
                data.groundingChunks.map((chunk, idx) => (
                  chunk.web ? (
                    <a 
                      key={idx} 
                      href={chunk.web.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block p-3 rounded-lg bg-slate-900/50 border border-slate-700 hover:border-sky-500/50 hover:bg-slate-800 transition-all group"
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-300 font-medium line-clamp-2 group-hover:text-sky-300 transition-colors">
                          {chunk.web.title}
                        </span>
                        <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-sky-400 shrink-0 ml-2 mt-0.5" />
                      </div>
                      <div className="mt-1 text-[10px] text-slate-500 truncate">
                        {new URL(chunk.web.uri).hostname}
                      </div>
                    </a>
                  ) : null
                ))
              ) : (
                <div className="text-xs text-slate-500 italic p-4 text-center border border-slate-800 rounded-lg col-span-full">
                  No direct web citations returned.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisCard;