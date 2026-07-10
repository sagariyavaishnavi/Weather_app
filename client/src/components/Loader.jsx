import { CloudRain } from 'lucide-react';

export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-pulse">
      <CloudRain size={48} className="text-blue-500 animate-bounce mb-4" />
      <p className="text-lg text-slate-500 dark:text-slate-400 font-medium">Fetching weather data...</p>
    </div>
  );
}
