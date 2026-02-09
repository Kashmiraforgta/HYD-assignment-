
import React, { useState, useEffect, useMemo } from 'react';
import { UtilityEvent, UtilityCategory } from './types';
import { fetchAndProcessUtilityNews } from './services/geminiService';
import EventCard from './components/EventCard';
import StatsPanel from './components/StatsPanel';

const App: React.FC = () => {
  const [events, setEvents] = useState<UtilityEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [filterCity, setFilterCity] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [region, setRegion] = useState<string>('India');

  // Load sample data or fetch from API
  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const newEvents = await fetchAndProcessUtilityNews(region);
      if (newEvents.length === 0) {
        setError("No news events found for the selected criteria.");
      } else {
        setEvents(prev => {
          // Unique events based on title
          const existingTitles = new Set(prev.map(e => e.title));
          const filteredNew = newEvents.filter(e => !existingTitles.has(e.title));
          return [...filteredNew, ...prev];
        });
      }
    } catch (err) {
      setError("Failed to fetch utility news. Please check your network or API key.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch on mount
    handleFetch();
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      const matchesCity = filterCity === '' || e.location.city.toLowerCase().includes(filterCity.toLowerCase());
      const matchesCategory = filterCategory === 'all' || e.category === filterCategory;
      return matchesCity && matchesCategory;
    });
  }, [events, filterCity, filterCategory]);

  const cities = useMemo(() => {
    return Array.from(new Set(events.map(e => e.location.city))).sort();
  }, [events]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-indigo-900 text-white py-8 px-6 sticky top-0 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h1 className="text-2xl font-black tracking-tight uppercase">UtilityGuard</h1>
            </div>
            <p className="text-indigo-200 text-sm font-medium">Monitoring Infrastructure & Service Disruptions</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <select 
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="bg-indigo-800/50 border border-indigo-700 text-white px-4 py-2 rounded-lg text-sm appearance-none pr-10 focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="India">India</option>
                <option value="United States">USA</option>
                <option value="United Kingdom">UK</option>
                <option value="Australia">Australia</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-indigo-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
            <button 
              onClick={handleFetch}
              disabled={loading}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold text-sm transition-all ${
                loading 
                ? 'bg-indigo-800 text-indigo-400 cursor-not-allowed' 
                : 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-900/20 active:scale-95'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Syncing...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Sync News
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Dashboard Stats */}
        <StatsPanel events={events} />

        {/* Filters & Control Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Filter by city or area..."
              className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {['all', 'power_outage', 'water_issue', 'logistics_delay', 'infrastructure_failure'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  filterCategory === cat
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat === 'all' ? 'All Incidents' : cat.replace('_', ' ').toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Messages */}
        {loading && events.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-block animate-bounce mb-4">
              <svg className="w-12 h-12 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-slate-800">Searching global news feeds...</h2>
            <p className="text-slate-500 max-w-sm mx-auto mt-2">Gemini is extracting location and category data from recent reports.</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center mb-8">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {/* Grid of Events */}
        {!loading || events.length > 0 ? (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-slate-800">
                Recent Incidents 
                <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-sm align-middle">
                  {filteredEvents.length}
                </span>
              </h2>
            </div>
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                <p className="text-slate-500">No events match your current filters.</p>
              </div>
            )}
          </div>
        ) : null}
      </main>

      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <button 
          onClick={handleFetch}
          className="w-14 h-14 bg-indigo-600 rounded-full shadow-xl flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default App;
