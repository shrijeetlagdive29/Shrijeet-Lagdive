import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { ChartDataPoint } from '../types';

interface ChartSectionProps {
  data: ChartDataPoint[];
  symbol: string;
}

const ChartSection: React.FC<ChartSectionProps> = ({ data, symbol }) => {
  if (!data || data.length === 0) return null;

  // Calculate domain for better chart scaling
  const minPrice = Math.min(...data.map(d => d.low)) * 0.95;
  const maxPrice = Math.max(...data.map(d => d.high)) * 1.05;

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-xl overflow-hidden shadow-xl mt-6">
      <div className="p-4 md:p-6 border-b border-slate-700">
        <h3 className="text-base md:text-lg font-semibold text-slate-100">
          30-Day AI Price Projection: <span className="text-sky-400">{symbol}</span>
        </h3>
        <p className="text-[10px] md:text-xs text-slate-400 mt-1">
          Projection based on current sentiment analysis. Shaded area represents volatility range.
        </p>
      </div>
      {/* Mobile: 16:9 aspect ratio, Desktop: 400px fixed height */}
      <div className="w-full aspect-video md:aspect-auto md:h-[400px] p-2 md:p-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorRange" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis 
              dataKey="day" 
              stroke="#94a3b8" 
              fontSize={10} 
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis 
              domain={[minPrice, maxPrice]} 
              stroke="#94a3b8" 
              fontSize={10} 
              tickFormatter={(value) => `$${value.toFixed(0)}`}
              tickLine={false}
              axisLine={false}
              tickMargin={5}
              width={40}
            />
            <Tooltip
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                borderColor: '#334155',
                color: '#f1f5f9',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              itemStyle={{ color: '#e2e8f0' }}
              labelStyle={{ color: '#94a3b8', marginBottom: '0.25rem' }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#0ea5e9" 
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorPrice)"
              name="Predicted Price"
            />
            <Area
              type="monotone"
              dataKey="high"
              stroke="transparent"
              fill="url(#colorRange)"
              fillOpacity={0.2}
              name="High Range"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartSection;