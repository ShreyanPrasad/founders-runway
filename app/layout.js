import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { LayoutDashboard, FileText, Settings, User, Bell } from "lucide-react";
import "./globals.css";
import { Instrument_Serif } from 'next/font/google';
import { CurrencyProvider } from './CurrencyContext';
import { CurrencySelector } from './components/CurrencySelector';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
});


export const metadata = {
  title: "the Founders' ₹unway — Track your runway, the fun way.",
  description: "Know When Your Cash Hits Zero.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      data-theme="dark"
    >
      <body className="min-h-full flex text-foreground bg-[var(--background)]">
        <CurrencyProvider>
        {/* Professional Sidebar Navigation */}
        <aside className="w-64 border-r border-white/10 bg-[var(--nav-bg)] backdrop-blur-md hidden md:flex flex-col z-20 p-6 glass">
          <div className="mb-10 flex items-center justify-start gap-3">
             <div className="font-light text-neutral-400 text-lg">the</div>
             <div className="font-serif italic text-2xl text-white tracking-wide">
               <span className="text-[#4f98a3]">₹</span>unway
             </div>
          </div>
          
          <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4 mt-4">Menu</div>
          
          <nav className="flex flex-col gap-2 flex-grow">
            <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-all">
              <LayoutDashboard size={18} className="text-[#4f98a3]" />
              Calculator
            </Link>
            <Link href="/report" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-all">
              <FileText size={18} className="text-blue-400" />
              Detailed Analytics
            </Link>
          </nav>

          <nav className="flex flex-col gap-2 mt-auto border-t border-white/10 pt-4">
            <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
              <Settings size={18} />
              Settings
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
              <User size={18} />
              Account
            </Link>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-h-screen overflow-y-auto relative">
          
          {/* Animated gradient mesh background for main area */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
             <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#4f98a3]/5 blur-[120px] mix-blend-screen"></div>
             <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/5 blur-[150px] mix-blend-screen"></div>
          </div>

          {/* Top Header for Mobile & Quick Actions */}
          <header className="h-16 border-b border-white/10 bg-[var(--nav-bg)]/80 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-30">
             <div className="md:hidden flex items-center gap-2">
                 <div className="font-light text-neutral-400 text-sm">the</div>
                 <div className="font-serif italic text-xl text-white tracking-wide">
                   <span className="text-[#4f98a3]">₹</span>unway
                 </div>
             </div>
             <div className="hidden md:flex text-sm text-neutral-400">
               {/* Spacer for desktop */}
             </div>
             
             {/* Global Tools */}
             <div className="flex items-center gap-4">
                <CurrencySelector />
                
                <button className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-neutral-400 hover:text-white relative">
                   <Bell size={16} />
                   <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                </button>
             </div>
          </header>
          
          <div className="relative z-10 p-6 md:p-8 max-w-[1720px] w-full mx-auto animate-fade-in flex-grow">
             {children}
          </div>
        </main>
        </CurrencyProvider>
      </body>
    </html>
  );
}
