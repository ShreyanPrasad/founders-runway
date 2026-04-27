import React from "react";
import { Activity } from "lucide-react";

export function ChartPlaceholder({ height = "300px", type = "line" }) {
  return (
    <div 
      className="w-full relative rounded-lg border border-white/5 bg-gradient-to-b from-white/5 to-transparent flex items-center justify-center overflow-hidden"
      style={{ height }}
    >
      {/* Decorative grid pattern */}
      <div 
        className="absolute inset-0 opacity-10" 
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      ></div>

      {type === "line" && (
         <div className="absolute inset-0 flex items-end justify-between px-4 pb-4">
             {[...Array(20)].map((_, i) => {
                 const height = 20 + Math.random() * 60;
                 return (
                    <div 
                        key={i} 
                        className="w-full bg-blue-500/20 mx-1 rounded-t-sm glow-effect opacity-50 transition-all duration-1000"
                        style={{ height: `${height}%`, animationDelay: `${i * 0.1}s` }}
                    >
                        <div className="w-full h-1 bg-blue-400 rounded-t-sm shadow-[0_0_8px_rgba(96,165,250,0.8)]"></div>
                    </div>
                 );
             })}
         </div>
      )}

      {type === "bar" && (
         <div className="absolute inset-0 flex items-end justify-between px-6 pb-6 gap-2">
             {[...Array(8)].map((_, i) => {
                 const height = 30 + Math.random() * 50;
                 return (
                    <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-cyan-900/50 to-cyan-400/80 rounded-t-sm transition-all duration-1000 hover:opacity-80"
                        style={{ height: `${height}%` }}
                    >
                    </div>
                 );
             })}
         </div>
      )}

      <div className="z-10 flex flex-col items-center justify-center text-neutral-500 bg-[var(--card-bg)] px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
         <Activity size={20} className="mb-1 text-blue-400 animate-pulse" />
         <span className="text-xs font-medium uppercase tracking-widest text-neutral-400 shadow-sm">Live Rendering System</span>
      </div>
    </div>
  );
}
