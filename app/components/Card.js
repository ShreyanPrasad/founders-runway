import React from "react";

export function Card({ children, className = "", title, subtitle, action }) {
  return (
    <div className={`glass rounded-xl overflow-hidden flex flex-col ${className}`}>
      {(title || subtitle || action) && (
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
          <div>
            {title && <h3 className="text-lg font-medium text-white tracking-wide">{title}</h3>}
            {subtitle && <p className="text-sm text-neutral-400 mt-1">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6 flex-grow flex flex-col">
        {children}
      </div>
    </div>
  );
}

export function StatCard({ title, value, trend, trendUp, icon: Icon }) {
  return (
    <Card className="hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="text-sm font-medium text-neutral-400 uppercase tracking-wider">{title}</div>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
            <Icon size={16} />
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-white mb-2">{value}</div>
      {trend && (
        <div className={`text-sm font-medium flex items-center gap-1 ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
          {trendUp ? '↑' : '↓'} {trend}
          <span className="text-neutral-500 ml-1 font-normal">vs last month</span>
        </div>
      )}
    </Card>
  );
}
