import { SearchBar } from './components/SearchBar';
import { WeatherCurrent } from './components/WeatherCurrent';
import { WeatherForecast } from './components/WeatherForecast';
import { WeatherChart } from './components/WeatherChart';
import { ThemeToggle } from './components/ThemeToggle';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/Error';
import { useWeather } from './hooks/useWeather';
import { CloudSun } from 'lucide-react';

function App() {
  const { data, loading, error, fetchWeather } = useWeather();

  return (
    <div className="min-h-screen p-4 md:p-8 flex justify-center selection:bg-blue-500/30 font-sans transition-colors duration-300">
      <div className="w-full max-w-6xl space-y-8 animate-fade-in">

        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500 rounded-2xl text-white shadow-lg shadow-blue-500/30">
              <CloudSun size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Weather</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Modern Weather Insights</p>
            </div>
          </div>

          <div className="flex-1 w-full flex items-center justify-center md:justify-end gap-4">
            <SearchBar onSearch={fetchWeather} />
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content */}
        <main>
          {loading && <Loader />}
          {error && <ErrorMessage message={error} />}

          {!loading && !error && data && (
            <div className="space-y-6 animate-slide-up">
              <WeatherCurrent data={data.current} />
              <WeatherForecast data={data.forecast} />
              <WeatherChart data={data.forecast} />
            </div>
          )}

          {!loading && !error && !data && (
            <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
              <CloudSun size={64} className="mb-6 text-slate-400 dark:text-slate-500" />
              <h2 className="text-2xl font-semibold mb-2 text-slate-900 dark:text-white">Welcome to Weather</h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-md">Enter a city name above to get the latest weather forecast, trends, and detailed conditions.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
