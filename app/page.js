"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ArrowRight, Settings, AlertTriangle, CheckCircle, Flame, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { Card } from "./components/Card";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useCurrency, formatCurrency } from './CurrencyContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function CalculatorDashboard() {
  const { activeCurrency } = useCurrency();
  const [cashOnHand, setCashOnHand] = useState(5000000);
  const [monthlyBurn, setMonthlyBurn] = useState(300000);
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);
  const [burnGrowth, setBurnGrowth] = useState(0);
  const [revenueGrowth, setRevenueGrowth] = useState(0);

  const [showAdvanced, setShowAdvanced] = useState(false);

  // Compute Runway
  const runwayData = useMemo(() => {
    let cash = cashOnHand || 0;
    let currentBurn = monthlyBurn || 0;
    let currentRev = monthlyRevenue || 0;
    
    let months = 0;
    const MAX_MONTHS = 120;
    const chartData = { labels: [], balances: [], colors: [] };
    const today = new Date();

    if (currentBurn - currentRev <= 0) {
      return { 
        months: Infinity, 
        zone: 'safe', 
        daysToZero: Infinity,
        zeroDate: 'Never',
        netBurn: currentBurn - currentRev,
        chartData
      };
    }

    while (cash > 0 && months < MAX_MONTHS) {
      if (months < 24) {
        const d = new Date(today.getFullYear(), today.getMonth() + months);
        chartData.labels.push(d.toLocaleString('default', { month: 'short', year: '2-digit' }));
        chartData.balances.push(Math.round(cash));
        
        const pct = cash / (cashOnHand || 1);
        chartData.colors.push(pct > 0.5 ? '#437a22' : pct > 0.25 ? '#d19900' : '#a12c2c');
      }

      const netBurn = Math.max(0, currentBurn - currentRev);
      cash -= netBurn;
      currentRev *= (1 + revenueGrowth / 100);
      currentBurn *= (1 + burnGrowth / 100);
      months++;
    }

    const netBurn = (monthlyBurn || 0) - (monthlyRevenue || 0);
    const exactMonths = months; 
    let zone = 'critical';
    if (exactMonths > 12) zone = 'safe';
    else if (exactMonths > 6) zone = 'caution';
    else if (exactMonths > 3) zone = 'danger';

    const zeroDateObj = new Date();
    zeroDateObj.setDate(zeroDateObj.getDate() + exactMonths * 30.44);

    return { 
      months: exactMonths, 
      zone, 
      daysToZero: Math.round(exactMonths * 30.44),
      zeroDate: zeroDateObj.toLocaleString('default', { month: 'short', year: 'numeric' }),
      netBurn,
      dailyBurn: netBurn / 30.44,
      weeklyBurn: (netBurn / 30.44) * 7,
      chartData
    };

  }, [cashOnHand, monthlyBurn, monthlyRevenue, burnGrowth, revenueGrowth]);

  const zoneConfig = {
    safe: { color: 'text-[#437a22]', bg: 'bg-[#437a22]/10', border: 'border-[#437a22]/30', label: 'SAFE (>12m)', icon: CheckCircle, shadow: 'shadow-[#437a22]/20' },
    caution: { color: 'text-[#d19900]', bg: 'bg-[#d19900]/10', border: 'border-[#d19900]/30', label: 'CAUTION (6-12m)', icon: AlertTriangle, shadow: 'shadow-[#d19900]/20' },
    danger: { color: 'text-[#c45a1a]', bg: 'bg-[#c45a1a]/10', border: 'border-[#c45a1a]/30', label: 'DANGER (3-6m)', icon: Flame, shadow: 'shadow-[#c45a1a]/20' },
    critical: { color: 'text-[#a12c2c]', bg: 'bg-[#a12c2c]/15', border: 'border-[#a12c2c]/50', label: 'CRITICAL (<3m)', icon: ShieldAlert, shadow: 'shadow-[#a12c2c]/30' }
  };
  
  const currentZone = zoneConfig[runwayData.zone];
  const ZoneIcon = currentZone.icon;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 14, 12, 0.9)',
        titleColor: '#f0ede8',
        bodyColor: '#4f98a3',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255,255,255,0.05)', drawBorder: false },
        ticks: { color: '#9a9590', callback: (value) => formatCurrency(value, activeCurrency) }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#9a9590' }
      }
    }
  };

  return (
    <div className="flex flex-col gap-8 md:gap-12 w-full">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mt-8 mb-4 max-w-5xl mx-auto relative z-10 w-full animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-serif italic text-white tracking-tight mb-4 drop-shadow-2xl">
          Know your runway.<br/> Survive to build.
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 mb-8 max-w-2xl text-balance">
          Every startup dies when cash hits zero. Know your exact date — before it's too late.
        </p>

        {/* Generated Luxury Startup Hub Image */}
        <div className="w-full h-48 md:h-72 rounded-2xl overflow-hidden relative border border-white/10 shadow-[0_0_50px_rgba(79,152,163,0.15)] mb-8">
           <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/40 to-transparent z-10"></div>
           <div className="absolute inset-0 bg-[#4f98a3]/10 mix-blend-overlay z-10"></div>
           <img src="/startup_hero.png" alt="Founders in modern office" className="w-full h-full object-cover object-center" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="calculator">
        {/* Left Panel - Inputs */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card className="border-t-4 border-t-[#4f98a3] !bg-[#1a1916]/80" title="Financial Inputs">
            <div className="flex flex-col gap-5">
              
              {/* Cash On Hand */}
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-1.5">Total Cash on Hand</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 font-mono">{activeCurrency.symbol}</span>
                  <input
                    type="number"
                    value={cashOnHand}
                    onChange={(e) => setCashOnHand(Number(e.target.value))}
                    className="w-full bg-[#0f0e0c] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white font-mono focus:border-[#4f98a3] focus:ring-1 focus:ring-[#4f98a3] outline-none transition-all"
                    placeholder="e.g. 5000000"
                  />
                </div>
              </div>

              {/* Monthly Burn */}
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-1.5">Monthly Burn Rate</label>
                <p className="text-xs text-neutral-500 mb-2">How much cash do you spend each month?</p>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 font-mono">{activeCurrency.symbol}</span>
                  <input
                    type="number"
                    value={monthlyBurn}
                    onChange={(e) => setMonthlyBurn(Number(e.target.value))}
                    className="w-full bg-[#0f0e0c] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white font-mono focus:border-[#4f98a3] focus:ring-1 focus:ring-[#4f98a3] outline-none transition-all"
                    placeholder="e.g. 300000"
                  />
                </div>
              </div>

              {/* Advanced Toggle */}
              <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-sm font-medium text-[#4f98a3] flex items-center gap-2 hover:text-[#39727a] transition-colors mt-2"
              >
                <Settings size={14} className={showAdvanced ? "rotate-90 transition-transform" : "transition-transform"} /> 
                {showAdvanced ? "Hide Advanced" : "⚙ Advanced Configuration"}
              </button>

              {/* Advanced Fields */}
              {showAdvanced && (
                <div className="flex flex-col gap-5 pt-4 border-t border-white/5 animate-fade-in">
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-1.5">Monthly Revenue</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 font-mono">{activeCurrency.symbol}</span>
                      <input
                        type="number"
                        value={monthlyRevenue}
                        onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                        className="w-full bg-[#0f0e0c] border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white font-mono text-sm focus:border-[#4f98a3] outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-1.5">Burn Growth (%)</label>
                      <input
                        type="number"
                        onChange={(e) => setBurnGrowth(Number(e.target.value))}
                        value={burnGrowth}
                        className="w-full bg-[#0f0e0c] border border-white/10 rounded-lg py-2.5 px-4 text-white font-mono text-sm focus:border-[#4f98a3] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-1.5">Rev Growth (%)</label>
                      <input
                        type="number"
                        onChange={(e) => setRevenueGrowth(Number(e.target.value))}
                        value={revenueGrowth}
                        className="w-full bg-[#0f0e0c] border border-white/10 rounded-lg py-2.5 px-4 text-white font-mono text-sm focus:border-[#4f98a3] outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

            </div>
          </Card>
        </div>

        {/* Right Panel - Results */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Main Result Card */}
          <div aria-live="polite" className={`rounded-xl border p-8 flex flex-col items-center justify-center text-center transition-all duration-400 relative overflow-hidden glass ${currentZone.bg} ${currentZone.border} ${currentZone.shadow}`}>
             {/* Status Badge */}
             <div className={`absolute top-6 right-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase border ${currentZone.color} border-current bg-black/20 backdrop-blur-md`}>
                <ZoneIcon size={14} /> {currentZone.label}
             </div>
             
             <div className="text-6xl md:text-8xl font-mono font-bold text-white tracking-tighter mb-2 mt-4 drop-shadow-lg">
                {runwayData.months === Infinity ? '∞' : runwayData.months.toFixed(1)}
             </div>
             <div className="text-lg text-neutral-400 font-medium mb-4">months of runway remaining</div>

             {(runwayData.zone === 'danger' || runwayData.zone === 'critical') && (
               <div className="mt-4 px-4 py-2 bg-black/40 rounded-lg border border-red-500/20 text-red-400 text-sm font-medium animate-pulse">
                 ⚠️ Zero cash date is rapidly approaching. Take immediate action.
               </div>
             )}
          </div>

          <div className="grid grid-cols-3 gap-4">
             <div className="glass rounded-xl p-4 border border-white/5 flex flex-col items-center text-center">
                <div className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Zero Date</div>
                <div className="text-lg font-bold text-white">{runwayData.zeroDate}</div>
             </div>
             <div className="glass rounded-xl p-4 border border-white/5 flex flex-col items-center text-center">
                <div className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Days to Zero</div>
                <div className="text-lg font-bold text-white">{runwayData.daysToZero === Infinity ? '∞' : runwayData.daysToZero}</div>
             </div>
             <div className="glass rounded-xl p-4 border border-white/5 flex flex-col items-center text-center bg-[#4f98a3]/5">
                <div className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Net Burn/mo</div>
                <div className="text-lg font-mono font-bold text-[#4f98a3]">{formatCurrency(runwayData.netBurn, activeCurrency)}</div>
             </div>
          </div>

          {/* Chart Panel */}
          <Card title="Runway Projection" className="!p-0 overflow-hidden">
             <div className="h-64 p-4">
                <Bar 
                  data={{
                    labels: runwayData.chartData.labels,
                    datasets: [{
                      label: 'Cash Remaining',
                      data: runwayData.chartData.balances,
                      backgroundColor: runwayData.chartData.colors,
                      borderRadius: 4,
                      borderSkipped: false,
                    }]
                  }}
                  options={chartOptions} 
                />
             </div>
          </Card>

          {/* Enhanced Analytics Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Horizontal Runway Meter & Context */}
            <div className={`md:col-span-6 rounded-xl border p-5 glass flex flex-col justify-between transition-all ${currentZone.border}`}>
               <div>
                  <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                    <ShieldAlert size={16} className={currentZone.color} /> 
                    Runway Depletion Meter
                  </h3>
                   <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                     {runwayData.zone === 'safe' && "Great runway! Focus on growth metrics and your next milestone."}
                     {runwayData.zone === 'caution' && "Begin investor conversations now — 6 months before you need capital."}
                     {runwayData.zone === 'danger' && "Cut discretionary spend immediately. Talk to existing investors about a bridge."}
                     {runwayData.zone === 'critical' && "All non-essential spending stops today. Revenue or raise — nothing else matters."}
                   </p>
               </div>

               {/* Horizontal Meter */}
               <div className="w-full mt-auto">
                 <div className="flex justify-between text-xs text-neutral-500 mb-2 font-mono uppercase tracking-widest px-1">
                   <span>Critical</span>
                   <span className="text-[#a12c2c]">3</span>
                   <span className="text-[#c45a1a]">6</span>
                   <span className="text-[#d19900]">12</span>
                   <span className="text-[#437a22]">24+ Mo</span>
                 </div>
                 <div className="h-4 w-full bg-black/40 rounded-full border border-white/5 overflow-hidden relative">
                    <div 
                      className={`absolute top-0 left-0 h-full transition-all duration-1000 ease-in-out`}
                      style={{ 
                        width: `${Math.min(Math.max((runwayData.months || 0) / 24, 0) * 100, 100)}%`,
                        background: 'linear-gradient(90deg, #a12c2c 10%, #c45a1a 30%, #d19900 60%, #437a22 100%)'
                      }}
                    >
                    </div>
                    {/* Tick Marks for UI crispness */}
                    <div className="absolute top-0 left-[12.5%] w-px h-full bg-black/30"></div>
                    <div className="absolute top-0 left-[25%] w-px h-full bg-black/30"></div>
                    <div className="absolute top-0 left-[50%] w-px h-full bg-black/30"></div>
                 </div>
               </div>
            </div>

            <div className="md:col-span-6 grid grid-rows-2 gap-4">
              {/* Heatmap module */}
              <div className="glass rounded-xl p-5 border border-white/5">
                 <h3 className="text-sm font-bold text-white mb-3">24-Month Heatmap</h3>
                 <div className="grid grid-cols-12 gap-1.5 md:gap-2">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`aspect-square rounded-sm border border-white/5 transition-all
                           ${i < runwayData.months 
                             ? (i < 3 ? 'bg-[#a12c2c]/80' : i < 6 ? 'bg-[#c45a1a]/80' : i < 12 ? 'bg-[#d19900]/80' : 'bg-[#437a22]/80') 
                             : 'bg-black/40'}
                        `}
                        title={`Month ${i+1}`}
                      ></div>
                    ))}
                 </div>
              </div>

              {/* Data Density Modules */}
              <div className="grid grid-cols-2 gap-4">
                 {/* Daily Burn */}
                 <div className="glass rounded-xl p-4 border border-white/5 flex flex-col justify-center bg-[#a12c2c]/5">
                   <div className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-1">Daily Outflow</div>
                   <div className="text-lg font-mono font-bold text-white">-{formatCurrency(runwayData.dailyBurn, activeCurrency)}</div>
                 </div>
                 {/* Actions */}
                 <Link 
                    href={`/report?cash=${cashOnHand}&burn=${monthlyBurn}&rev=${monthlyRevenue}`}
                    className="group relative w-full h-full flex flex-col items-center justify-center p-4 rounded-xl bg-gradient-to-b from-[#4f98a3] to-[#39727a] hover:from-[#5ab0bd] hover:to-[#4f98a3] text-white font-medium overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(79,152,163,0.2)] hover:shadow-[0_0_30px_rgba(79,152,163,0.6)]"
                 >
                   <span className="relative z-10 flex items-center justify-center gap-2 group-hover:gap-3 transition-all">Detailed Report <ArrowRight size={16} /></span>
                   <div className="absolute inset-0 block bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                 </Link>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Trusted By Section */}
      <div className="mt-12 pt-8 border-t border-white/5 opacity-80 mb-8">
         <p className="text-center text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6">
           Trusted by Visionary Indian Founders
         </p>
         <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="font-serif italic text-2xl font-bold tracking-tighter mix-blend-screen text-white">ZERODHA</div>
            <div className="font-sans text-xl font-black tracking-widest mix-blend-screen text-white">RAZORPAY</div>
            <div className="font-serif text-2xl font-semibold mix-blend-screen text-white">CRED</div>
            <div className="font-mono text-xl font-bold tracking-tight mix-blend-screen text-white">groww.</div>
            <div className="font-sans text-xl font-extrabold mix-blend-screen text-white">Postman</div>
         </div>
      </div>
    </div>
  );
}
