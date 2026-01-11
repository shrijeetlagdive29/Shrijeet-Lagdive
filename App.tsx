import React, { useState, useEffect } from 'react';
import { analyzeStock, generatePredictionChart } from './services/geminiService';
import { AnalysisResult, ChartDataPoint, LoadingState } from './types';
import SearchSection from './components/SearchSection';
import AnalysisCard from './components/AnalysisCard';
import ChartSection from './components/ChartSection';
import MarketTicker from './components/MarketTicker';
import LoginPage from './components/LoginPage';
import { BrainCircuit, Activity, AlertTriangle, Maximize2, LogOut, User } from 'lucide-react';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [currentSymbol, setCurrentSymbol] = useState<string>('');
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isExtensionMode, setIsExtensionMode] = useState(false);
  const [user, setUser] = useState<string | null>(null);

  // Check auth state on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('nexo_user');
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  // Check if running in a narrow context (Extension Popup)
  useEffect(() => {
    const checkWidth = () => setIsExtensionMode(window.innerWidth < 600);
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  // Chrome Extension Logic: Check for pending queries from context menu
  useEffect(() => {
    // @ts-ignore - Chrome types are not explicitly installed in this web environment
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      setIsExtensionMode(true);
      // @ts-ignore
      chrome.storage.local.get(['pendingStockQuery'], (result) => {
        if (result.pendingStockQuery) {
          handleSearch(result.pendingStockQuery);
          // Clear it so it doesn't auto-run next time unnecessarily
          // @ts-ignore
          chrome.storage.local.remove('pendingStockQuery');
          // Clear badge
          // @ts-ignore
          chrome.action.setBadgeText({ text: "" });
        }
      });
    }
  }, []);

  const handleLogin = (email: string) => {
    setUser(email);
    localStorage.setItem('nexo_user', email);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('nexo_user');
    // Reset app state
    setAnalysisData(null);
    setChartData([]);
    setLoadingState(LoadingState.IDLE);
    setCurrentSymbol('');
  };

  const handleSearch = async (query: string) => {
    setLoadingState(LoadingState.ANALYZING);
    setError(null);
    setAnalysisData(null);
    setChartData([]);
    setCurrentSymbol(query);

    try {
      // Step 1: Analyze Text
      const analysis = await analyzeStock(query);
      setAnalysisData(analysis);
      
      // Step 2: Generate Chart
      setLoadingState(LoadingState.CHARTING);
      const chartPoints = await generatePredictionChart(query, analysis.sentiment, analysis.text);
      setChartData(chartPoints);

      setLoadingState(LoadingState.COMPLETE);
    } catch (err: any) {
      setError(err.message || "Something went wrong during analysis.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  // If not authenticated, show Login Page
  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen bg-slate-900 text-slate-50 selection:bg-sky-500/30 ${isExtensionMode ? 'pb-4' : ''}`}>
      
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className={`mx-auto px-4 ${isExtensionMode ? '' : 'max-w-7xl sm:px-6 lg:px-8'}`}>
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <div className="bg-sky-500 p-1.5 rounded-lg">
                <BrainCircuit className="h-5 w-5 text-white" />
              </div>
              <span className={`font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 ${isExtensionMode ? 'text-lg' : 'text-xl'}`}>
                NexoMarket
              </span>
            </div>
            
            <div className="flex items-center gap-2 md:gap-4">
              {!isExtensionMode && (
                <>
                   <span className="hidden md:block text-xs font-mono text-slate-500 bg-slate-800 px-2 py-1 rounded">
                    Gemini 2.0 Flash
                   </span>
                   
                   <div className="h-4 w-px bg-slate-700 hidden md:block"></div>
                </>
              )}

              {/* User Profile / Logout */}
              <div className="flex items-center gap-2 md:gap-3">
                 <div className="flex items-center gap-2 text-sm text-slate-300">
                    <div className="bg-slate-800 p-1.5 rounded-full border border-slate-700">
                        <User className="w-3.5 h-3.5 md:w-4 md:h-4 text-sky-400" />
                    </div>
                    <span className="hidden lg:inline text-xs md:text-sm font-medium">{user}</span>
                 </div>
                 <button
                   onClick={handleLogout}
                   className="p-1.5 md:p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-rose-400 transition-colors"
                   title="Sign Out"
                 >
                   <LogOut className="w-4 h-4" />
                 </button>
              </div>

              {/* Extension specific header button */}
              {isExtensionMode && (
                <a href="index.html" target="_blank" className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 ml-1" title="Open in Full Tab">
                  <Maximize2 className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Live Market Ticker */}
      <MarketTicker />

      {/* Main Content */}
      <main className={`mx-auto px-4 ${isExtensionMode ? '' : 'max-w-7xl sm:px-6 lg:px-8 py-12'}`}>
        
        {/* Header Section - Hide in Extension Mode to save space */}
        {!isExtensionMode && !analysisData && (
          <div className="text-center mb-12 mt-8 animate-in fade-in zoom-in duration-500">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Intelligent Market <span className="text-sky-500">Forecasting</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Leverage advanced AI reasoning to analyze market trends in real-time.
            </p>
          </div>
        )}

        {/* Search */}
        <div className={`${isExtensionMode ? 'mt-4 mb-6' : ''}`}>
          <SearchSection onSearch={handleSearch} loadingState={loadingState} />
        </div>

        {/* Loading Indicator */}
        {loadingState !== LoadingState.IDLE && loadingState !== LoadingState.COMPLETE && loadingState !== LoadingState.ERROR && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="relative">
              <div className="w-12 h-12 border-4 border-slate-700 border-t-sky-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Activity className="w-5 h-5 text-sky-500/50" />
              </div>
            </div>
            <p className="text-slate-400 animate-pulse font-medium text-sm">
              {loadingState === LoadingState.ANALYZING ? 'Analyzing data...' : 'Predicting trends...'}
            </p>
          </div>
        )}

        {/* Error State */}
        {loadingState === LoadingState.ERROR && (
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 text-center">
            <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto mb-2" />
            <h3 className="text-md font-semibold text-rose-200">Analysis Failed</h3>
            <p className="text-rose-300 text-sm mt-1">{error}</p>
          </div>
        )}

        {/* Results Dashboard */}
        {loadingState === LoadingState.COMPLETE && analysisData && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700 space-y-6">
            
            {/* Analysis Card */}
            <AnalysisCard data={analysisData} />

            {/* Chart Section */}
            <ChartSection data={chartData} symbol={currentSymbol} />

            {/* Disclaimer */}
            <div className="mt-4 p-3 bg-slate-800/30 border border-slate-800 rounded-lg text-[10px] text-slate-500 text-center">
              NOT FINANCIAL ADVICE. AI predictions are experimental.
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;