import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Wallet, 
  BrainCircuit, 
  Search, 
  Plus, 
  Trash2, 
  ArrowUpRight, 
  ArrowDownRight,
  RefreshCw,
  Menu,
  X
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { getStockPrediction, getMarketSummary } from './services/gemini';
import { Holding, StockData } from './types';
import { cn } from './utils';
import { FerrofluidBackground } from './components/FerrofluidBackground';
import { LiveTicker } from './components/LiveTicker';

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative z-10",
      active 
        ? "bg-white/10 text-accent-up border border-white/10" 
        : "text-white/50 hover:bg-white/5 hover:text-white"
    )}
  >
    <Icon size={20} className={cn("transition-transform group-hover:scale-110", active && "text-accent-up")} />
    <span className="font-medium">{label}</span>
  </button>
);

const StatCard = ({ label, value, subValue, isUp }: { label: string, value: string, subValue?: string, isUp?: boolean }) => (
  <div className="glass-panel p-6 flex flex-col gap-2 relative z-10">
    <span className="text-[0.65rem] font-mono text-white/40 uppercase tracking-[2px]">{label}</span>
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-black tracking-tighter">{value}</span>
      {subValue && (
        <span className={cn("text-xs font-mono font-bold", isUp ? "text-accent-up" : "text-accent-down")}>
          {isUp ? "+" : ""}{subValue}
        </span>
      )}
    </div>
  </div>
);

// --- Dashboard Hero Component ---

const DashboardHero = () => {
  const stocks = [
    { symbol: 'TSLA.NAS', price: '179.81', change: '1.12%', isUp: true },
    { symbol: 'BTC.USD', price: '68423.57', change: '5.91%', isUp: true },
    { symbol: 'NVDA.NAS', price: '825.56', change: '4.22%', isUp: true },
    { symbol: 'AAPL.NAS', price: '169.17', change: '0.85%', isUp: false },
  ];

  return (
    <div className="min-h-[95vh] flex flex-col items-center justify-center px-8 py-20 relative sticky top-0 z-0">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-2 text-[0.7rem] font-mono text-accent-up tracking-[3px] mb-4">
          <div className="w-2 h-2 bg-accent-up rounded-full shadow-[0_0_12px_#00ffaa] animate-pulse" />
          LIVE SYSTEM FEED
        </div>
        <h1 className="text-[7rem] font-black tracking-tighter uppercase leading-[0.8] bg-gradient-to-b from-white to-white/20 bg-clip-text text-transparent">
          Market Flow
        </h1>
      </motion.div>

      {/* Rotating Belt (Ticker) */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-7xl mb-16"
      >
        <div className="ticker-track !h-[140px] !bg-transparent !border-none">
          <div className="ticker-content !gap-16">
            {[...stocks, ...stocks, ...stocks].map((s, i) => (
              <div key={i} className="flex flex-col gap-2 min-w-[200px]">
                <span className="text-[0.65rem] font-mono text-white/30 uppercase tracking-widest">{s.symbol}</span>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-black tracking-tighter">{s.price}</span>
                  <span className={cn("text-xs font-mono font-bold", s.isUp ? "text-accent-up" : "text-accent-down")}>
                    {s.isUp ? "+" : ""}{s.change}
                  </span>
                </div>
                <div className="h-[1px] w-full bg-white/10 relative">
                  <div className={cn("absolute inset-0 shadow-[0_0_15px_currentColor]", s.isUp ? "text-accent-up bg-accent-up" : "text-accent-down bg-accent-down")} style={{ width: s.isUp ? '70%' : '40%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-16 text-center"
      >
        {[
          { label: 'Global Volatility', value: '14.22 VIX' },
          { label: 'System Liquidity', value: 'High' },
          { label: 'Deep Flow Depth', value: '842.00M' },
          { label: 'Engine Latency', value: '0.04ms' },
        ].map((m, i) => (
          <div key={i} className="flex flex-col gap-2">
            <span className="text-[0.6rem] font-mono text-white/30 uppercase tracking-[2px]">{m.label}</span>
            <span className="text-sm font-bold font-mono">{m.value}</span>
          </div>
        ))}
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20 flex flex-col items-center gap-2"
      >
        <span className="text-[0.6rem] font-mono uppercase tracking-widest">Scroll to Explore</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'portfolio' | 'predictor'>('dashboard');
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [marketSummary, setMarketSummary] = useState<{ text: string, sources: { uri: string, title: string }[] }>({ text: "", sources: [] });
  const [searchSymbol, setSearchSymbol] = useState("");
  const [prediction, setPrediction] = useState<{ symbol: string, text: string, sources: { uri: string, title: string }[], loading: boolean }>({ symbol: '', text: '', sources: [], loading: false });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Mock chart data
  const chartData = [
    { time: '09:30', price: 150 },
    { time: '10:30', price: 155 },
    { time: '11:30', price: 153 },
    { time: '12:30', price: 158 },
    { time: '13:30', price: 162 },
    { time: '14:30', price: 160 },
    { time: '15:30', price: 165 },
  ];

  useEffect(() => {
    fetchPortfolio();
    fetchMarketSummary();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const res = await fetch('/api/portfolio');
      const data = await res.json();
      setHoldings(data);
    } catch (e) {
      console.error("Failed to fetch portfolio", e);
    }
  };

  const fetchMarketSummary = async () => {
    try {
      const result = await getMarketSummary();
      setMarketSummary(result);
    } catch (e) {
      console.error("Failed to fetch market summary", e);
    }
  };

  const handleAddHolding = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const symbol = formData.get('symbol') as string;
    const shares = parseFloat(formData.get('shares') as string);
    const price = parseFloat(formData.get('price') as string);

    if (!symbol || isNaN(shares) || isNaN(price)) return;

    try {
      await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symbol, shares, avg_price: price })
      });
      fetchPortfolio();
      form.reset();
    } catch (e) {
      console.error("Failed to add holding", e);
    }
  };

  const handleDeleteHolding = async (id: number) => {
    try {
      await fetch(`/api/portfolio/${id}`, { method: 'DELETE' });
      fetchPortfolio();
    } catch (e) {
      console.error("Failed to delete holding", e);
    }
  };

  const handlePredict = async () => {
    if (!searchSymbol) return;
    setPrediction({ symbol: searchSymbol, text: '', sources: [], loading: true });
    try {
      const result = await getStockPrediction(searchSymbol);
      setPrediction({ symbol: searchSymbol, text: result.text || "No analysis available.", sources: result.sources, loading: false });
    } catch (e) {
      setPrediction({ symbol: searchSymbol, text: "Error generating prediction.", sources: [], loading: false });
    }
  };

  return (
    <div className="flex h-screen bg-bg overflow-hidden relative">
      <FerrofluidBackground />

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="border-r border-border bg-black/40 backdrop-blur-2xl flex flex-col z-50 relative"
      >
        <div className="p-6 flex items-center justify-between">
          <div className={cn("flex items-center gap-3 overflow-hidden", !isSidebarOpen && "hidden")}>
            <div className="w-8 h-8 bg-accent-up rounded-lg flex items-center justify-center">
              <TrendingUp size={20} className="text-bg" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">Market Flow</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-white/5 rounded-lg text-white/50"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarItem 
            icon={LayoutDashboard} 
            label={isSidebarOpen ? "Dashboard" : ""} 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <SidebarItem 
            icon={Wallet} 
            label={isSidebarOpen ? "Portfolio" : ""} 
            active={activeTab === 'portfolio'} 
            onClick={() => setActiveTab('portfolio')} 
          />
          <SidebarItem 
            icon={BrainCircuit} 
            label={isSidebarOpen ? "AI Predictor" : ""} 
            active={activeTab === 'predictor'} 
            onClick={() => setActiveTab('predictor')} 
          />
        </nav>

        <div className="p-4 border-t border-border">
          <div className={cn("flex items-center gap-3 p-3 rounded-xl bg-white/5", !isSidebarOpen && "justify-center")}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-up to-blue-500" />
            {isSidebarOpen && (
              <div className="flex flex-col">
                <span className="text-sm font-bold">Souradip</span>
                <span className="text-[0.6rem] font-mono text-white/40 uppercase tracking-widest">System Admin</span>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-bg/60 backdrop-blur-md border-b border-border px-8 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[0.6rem] font-mono text-accent-up tracking-[2px] mb-1">
              <div className="w-1.5 h-1.5 bg-accent-up rounded-full shadow-[0_0_10px_#00ffaa] animate-pulse" />
              LIVE SYSTEM FEED
            </div>
            <h2 className="text-2xl font-black tracking-tighter uppercase leading-none">{activeTab}</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={16} />
              <input 
                type="text" 
                placeholder="Search symbols..." 
                className="bg-white/5 border border-border rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-accent-up/50 w-64 transition-all"
                value={searchSymbol}
                onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && handlePredict()}
              />
            </div>
            <button className="p-2 hover:bg-white/5 rounded-full text-white/30 transition-colors">
              <RefreshCw size={18} />
            </button>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="-mt-8" // Offset the main padding for the hero
              >
                <DashboardHero />
                
                <div className="space-y-12 pb-20 relative z-10 bg-bg shadow-[0_-50px_100px_rgba(0,0,0,0.8)] rounded-t-[40px] px-8 pt-16 -mx-8">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard label="Portfolio Value" value="$42,850.12" subValue="12.4%" isUp={true} />
                    <StatCard label="Daily Change" value="+$1,240.50" subValue="2.1%" isUp={true} />
                    <StatCard label="Risk Factor" value="Low" />
                    <StatCard label="Assets" value="8" />
                  </div>

                  {/* Live Ticker Integration */}
                  <div className="space-y-4">
                    <h3 className="text-[0.65rem] font-mono text-white/40 uppercase tracking-[3px] ml-1">Live Market Velocity</h3>
                    <LiveTicker />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Chart */}
                    <div className="lg:col-span-2 glass-panel p-8">
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex flex-col">
                          <h3 className="font-black tracking-tighter uppercase text-xl">Performance Matrix</h3>
                          <span className="text-[0.6rem] font-mono text-white/30 uppercase tracking-widest">Real-time portfolio tracking</span>
                        </div>
                        <div className="flex gap-2">
                          {['1D', '1W', '1M', '1Y', 'ALL'].map(t => (
                            <button key={t} className={cn("px-4 py-1.5 text-[0.6rem] font-mono font-bold rounded-lg transition-all", t === '1D' ? "bg-accent-up text-bg shadow-[0_0_15px_rgba(0,255,170,0.3)]" : "hover:bg-white/5 text-white/40")}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={chartData}>
                            <defs>
                              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00ffaa" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#00ffaa" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                            <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" fontSize={10} fontFamily="Space Mono" tickLine={false} axisLine={false} dy={10} />
                            <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} fontFamily="Space Mono" tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} dx={-10} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: 'rgba(5,5,5,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                              itemStyle={{ color: '#00ffaa', fontFamily: 'Space Mono', fontSize: '12px' }}
                            />
                            <Area type="monotone" dataKey="price" stroke="#00ffaa" fillOpacity={1} fill="url(#colorPrice)" strokeWidth={3} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* AI Insights */}
                    <div className="glass-panel p-8 flex flex-col">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-accent-up/10 rounded-xl flex items-center justify-center text-accent-up">
                          <BrainCircuit size={20} />
                        </div>
                        <div className="flex flex-col">
                          <h3 className="font-black tracking-tighter uppercase">Market Pulse</h3>
                          <span className="text-[0.6rem] font-mono text-white/30 uppercase tracking-widest">AI Analysis Engine</span>
                        </div>
                      </div>
                      <div className="flex-1 text-sm text-white/60 leading-relaxed overflow-y-auto max-h-[350px] pr-4 custom-scrollbar font-mono text-[0.75rem]">
                        {marketSummary.text ? (
                          <div className="markdown-body">
                            <Markdown>{marketSummary.text}</Markdown>
                            {marketSummary.sources.length > 0 && (
                              <div className="mt-4 pt-4 border-t border-white/5">
                                <p className="text-[0.6rem] font-mono text-white/30 uppercase tracking-widest mb-2">Sources</p>
                                <div className="flex flex-wrap gap-2">
                                  {marketSummary.sources.map((source, idx) => (
                                    <a key={idx} href={source.uri} target="_blank" rel="noopener noreferrer" className="text-[0.6rem] font-mono text-accent-up hover:underline truncate max-w-[150px]">
                                      {source.title || source.uri}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex flex-col gap-6 animate-pulse">
                            <div className="h-4 bg-white/5 rounded w-3/4" />
                            <div className="h-4 bg-white/5 rounded w-full" />
                            <div className="h-4 bg-white/5 rounded w-5/6" />
                            <div className="h-4 bg-white/5 rounded w-full" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'portfolio' && (
              <motion.div 
                key="portfolio"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black tracking-tighter uppercase">Your Holdings</h3>
                  <div className="flex gap-4">
                    <form onSubmit={handleAddHolding} className="flex gap-2">
                      <input name="symbol" placeholder="Symbol" className="bg-white/5 border border-border rounded-lg px-3 py-2 text-xs font-mono" required />
                      <input name="shares" placeholder="Shares" type="number" step="any" className="bg-white/5 border border-border rounded-lg px-3 py-2 text-xs font-mono" required />
                      <input name="price" placeholder="Avg Price" type="number" step="any" className="bg-white/5 border border-border rounded-lg px-3 py-2 text-xs font-mono" required />
                      <button type="submit" className="bg-accent-up text-bg px-4 py-2 rounded-lg text-xs font-black uppercase flex items-center gap-2 hover:opacity-90 transition-opacity">
                        <Plus size={14} /> Add
                      </button>
                    </form>
                  </div>
                </div>

                <div className="glass-panel overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border text-[0.6rem] font-mono text-white/40 uppercase tracking-[2px]">
                        <th className="px-6 py-4">Asset</th>
                        <th className="px-6 py-4">Shares</th>
                        <th className="px-6 py-4">Avg Price</th>
                        <th className="px-6 py-4">Current Value</th>
                        <th className="px-6 py-4">P&L</th>
                        <th className="px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {holdings.map((h) => (
                        <tr key={h.id} className="hover:bg-white/5 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="font-black tracking-tighter uppercase">{h.symbol}</span>
                              <span className="text-[0.6rem] font-mono text-white/40">{new Date(h.created_at).toLocaleDateString()}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-mono text-sm">{h.shares}</td>
                          <td className="px-6 py-4 font-mono text-sm">${h.avg_price.toFixed(2)}</td>
                          <td className="px-6 py-4 font-mono text-sm">${(h.shares * h.avg_price).toFixed(2)}</td>
                          <td className="px-6 py-4">
                            <span className="text-accent-up flex items-center gap-1 font-mono text-xs">
                              <ArrowUpRight size={12} /> +0.00%
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button 
                              onClick={() => handleDeleteHolding(h.id)}
                              className="p-2 text-white/20 hover:text-accent-down transition-colors opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {holdings.length === 0 && (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-white/30 font-mono text-xs">
                            No holdings found. Start by adding your first stock.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'predictor' && (
              <motion.div 
                key="predictor"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="max-w-3xl mx-auto space-y-6">
                  <div className="text-center space-y-2">
                    <h3 className="text-4xl font-black tracking-tighter uppercase">AI Predictive Analysis</h3>
                    <p className="text-white/40 font-mono text-xs uppercase tracking-widest">Deep-dive technical and fundamental outlook powered by Gemini.</p>
                  </div>

                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Enter Ticker (e.g. NVDA, AAPL, TSLA)" 
                      className="w-full bg-black/40 border border-border rounded-2xl px-6 py-4 text-lg focus:outline-none focus:border-accent-up transition-all shadow-2xl font-mono"
                      value={searchSymbol}
                      onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
                      onKeyDown={(e) => e.key === 'Enter' && handlePredict()}
                    />
                    <button 
                      onClick={handlePredict}
                      disabled={prediction.loading}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-accent-up text-bg px-6 py-2 rounded-xl font-black uppercase text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      {prediction.loading ? "Analyzing..." : "Analyze"}
                    </button>
                  </div>

                  {prediction.loading && (
                    <div className="glass-panel p-8 space-y-4 animate-pulse">
                      <div className="h-8 bg-white/5 rounded w-1/4" />
                      <div className="space-y-2">
                        <div className="h-4 bg-white/5 rounded w-full" />
                        <div className="h-4 bg-white/5 rounded w-full" />
                        <div className="h-4 bg-white/5 rounded w-3/4" />
                      </div>
                    </div>
                  )}

                  {prediction.text && !prediction.loading && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="glass-panel p-8 prose prose-invert max-w-none"
                    >
                      <div className="flex items-center justify-between mb-6 border-b border-border pb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-accent-up/20 rounded-xl flex items-center justify-center text-accent-up">
                            <TrendingUp size={24} />
                          </div>
                          <h4 className="text-2xl font-black tracking-tighter uppercase m-0">{prediction.symbol} Analysis</h4>
                        </div>
                        <span className="text-[0.6rem] font-mono text-white/40 uppercase tracking-widest">Generated by StoxAI Engine</span>
                      </div>
                      <div className="markdown-body font-mono text-xs leading-relaxed text-white/70">
                        <Markdown>{prediction.text}</Markdown>
                        {prediction.sources.length > 0 && (
                          <div className="mt-8 pt-8 border-t border-white/5">
                            <p className="text-[0.6rem] font-mono text-white/30 uppercase tracking-widest mb-4">Grounding Sources</p>
                            <div className="flex flex-wrap gap-3">
                              {prediction.sources.map((source, idx) => (
                                <a key={idx} href={source.uri} target="_blank" rel="noopener noreferrer" className="px-3 py-1 bg-white/5 rounded-full text-[0.6rem] font-mono text-accent-up hover:bg-white/10 transition-colors flex items-center gap-2">
                                  <div className="w-1 h-1 bg-accent-up rounded-full" />
                                  {source.title || source.uri}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
