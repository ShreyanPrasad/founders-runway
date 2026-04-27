"use client";

import React, { Suspense } from "react";
import { Download, Filter, FileText, BarChart2, Briefcase } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Card } from "../components/Card";
import { DataTable } from "../components/DataTable";
import { useCurrency, formatCurrency } from '../CurrencyContext';

function ReportContent() {
  const searchParams = useSearchParams();
  const { activeCurrency } = useCurrency();

  const cash = Number(searchParams.get("cash")) || 5000000;
  const burn = Number(searchParams.get("burn")) || 300000;
  const rev = Number(searchParams.get("rev")) || 0;

  const currentBurn = Math.max(0, burn - rev);

  const simulate = (cBurn) => {
    let balance = cash;
    let m = 0;
    while (balance > 0 && m < 120) {
      balance -= cBurn;
      m++;
    }
    const zone = m > 12 ? "SAFE" : m > 6 ? "CAUTION" : m > 3 ? "DANGER" : "CRITICAL";
    const date = new Date();
    date.setDate(date.getDate() + m * 30.44);
    return { months: m, zone, date: date.toLocaleString('default', { month: 'short', year: 'numeric' }) };
  };

  const currentScenario = simulate(currentBurn);
  const conservativeScenario = simulate(currentBurn * 0.8);
  const aggressiveScenario = simulate(currentBurn * 1.2);

  const scenarioData = [
    { scenario: "Conservative (-20% burn)", burn: currentBurn * 0.8, runway: conservativeScenario.months, date: conservativeScenario.date, status: conservativeScenario.zone },
    { scenario: "Current Trajectory", burn: currentBurn, runway: currentScenario.months, date: currentScenario.date, status: currentScenario.zone },
    { scenario: "Aggressive (+20% burn)", burn: currentBurn * 1.2, runway: aggressiveScenario.months, date: aggressiveScenario.date, status: aggressiveScenario.zone },
  ];

  const columns = [
    { header: "Scenario", accessor: "scenario" },
    { header: "Monthly Net Burn", cell: (row) => `${formatCurrency(row.burn, activeCurrency)}` },
    { header: "Runway", cell: (row) => `${row.runway.toFixed(1)} mo` },
    { header: "Zero Date", cell: (row) => row.date },
    { header: "Status", cell: (row) => (
        <span className={`px-2 py-1 flex items-center justify-center w-20 rounded text-xs font-semibold
            ${row.status === 'CRITICAL' ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 
              row.status === 'DANGER' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' : 
              row.status === 'CAUTION' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 
              'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'}`}>
            {row.status}
        </span>
    ) },
  ];

  const decomposerData = [
    { category: "Salaries & Wages", amount: burn * 0.55 },
    { category: "Cloud & Infrastructure", amount: burn * 0.15 },
    { category: "Marketing & Sales", amount: burn * 0.15 },
    { category: "Office & Rent", amount: burn * 0.10 },
    { category: "Legal & Other", amount: burn * 0.05 },
  ];

  const decColumns = [
    { header: "Category", accessor: "category" },
    { header: "Estimated Monthly Outflow", cell: (row) => `${formatCurrency(row.amount, activeCurrency)}` },
    { header: "% of Total", cell: (row) => `${((row.amount / burn) * 100).toFixed(0)}%` },
  ];

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in relative z-10">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-4 gap-4">
        <div>
          <h1 className="text-4xl font-serif italic tracking-tight mb-2 text-white flex items-center gap-3">
             <FileText className="text-[#4f98a3]" size={32} />
             Detailed Analytics
          </h1>
          <p className="text-lg text-neutral-400 max-w-3xl">
            In-depth scenario comparisons and burn rate decomposition based on your inputs.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium transition-colors text-neutral-300 shadow-sm glass">
               <Download size={16} /> Export PDF
           </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 gap-8">
        <Card 
            title="Scenario Comparison" 
            subtitle="Modelling conservative and aggressive spend trajectories"
            className="border-t-4 border-t-[#4f98a3] !bg-[#1a1916]/80"
        >
            <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-white/10 pb-6">
                <div className="glass p-4 rounded-lg border border-white/5">
                    <div className="text-xs uppercase text-neutral-500 tracking-wider mb-1">Starting Cash</div>
                    <div className="text-3xl font-mono font-bold text-white">{formatCurrency(cash, activeCurrency)}</div>
                </div>
                <div className="glass p-4 rounded-lg border border-white/5">
                    <div className="text-xs uppercase text-neutral-500 tracking-wider mb-1">Current Runway</div>
                    <div className="text-3xl font-mono font-bold text-white">{currentScenario.months.toFixed(1)} mo</div>
                </div>
                <div className="glass p-4 rounded-lg border border-white/5 bg-[#4f98a3]/5">
                    <div className="text-xs uppercase text-neutral-500 tracking-wider mb-1">Current Base Net Burn</div>
                    <div className="text-3xl font-mono font-bold text-[#4f98a3]">{formatCurrency(currentBurn, activeCurrency)}</div>
                </div>
            </div>
            
            <DataTable columns={columns} data={scenarioData} />
        </Card>

        <Card 
            title="Burn Rate Decomposer" 
            subtitle="Estimated breakdown of overheads"
            className="!bg-[#1a1916]/80"
        >
            <DataTable columns={decColumns} data={decomposerData} />
            <div className="mt-6 flex justify-between items-center text-sm">
                <span className="text-neutral-500">Totals reflect standard software startup allocations and your gross burn.</span>
                <span className="font-mono font-bold text-white tracking-widest bg-white/5 px-4 py-2 border border-white/10 rounded-lg">TOTAL: {formatCurrency(burn, activeCurrency)}</span>
            </div>
        </Card>
      </div>

    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="text-white p-8">Loading analytics engine...</div>}>
      <ReportContent />
    </Suspense>
  );
}
