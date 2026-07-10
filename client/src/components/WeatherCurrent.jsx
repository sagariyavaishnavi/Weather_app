import { Droplets, Wind, Gauge, Eye, Sunrise, Sunset } from 'lucide-react';
import { cn } from '../utils/cn';

export function WeatherCurrent({ data, className }) {
  if (!data) return null;

  const {
    name,
    sys: { country, sunrise, sunset },
    main: { temp, feels_like, humidity, pressure },
    weather,
    wind: { speed },
    visibility
  } = data;

  const weatherInfo = weather[0];
  const iconUrl = `https://openweathermap.org/img/wn/${weatherInfo.icon}@4x.png`;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={cn("w-full bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-md border border-slate-100 dark:border-slate-700 transition-all duration-300", className)}>
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-1">{name}, {country}</h2>
          <p className="text-slate-500 dark:text-slate-400 capitalize text-lg">{weatherInfo.description}</p>
          
          <div className="flex items-center mt-4">
            <span className="text-6xl md:text-7xl font-black text-slate-900 dark:text-white">{Math.round(temp)}&deg;</span>
            <div className="ml-6 flex flex-col justify-center">
              <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">Feels like</span>
              <span className="text-2xl font-bold text-slate-900 dark:text-white">{Math.round(feels_like)}&deg;</span>
            </div>
          </div>
        </div>
        
        <div className="flex-shrink-0 transition-transform hover:scale-105 duration-300">
          <img 
            src={iconUrl} 
            alt={weatherInfo.description} 
            className="w-40 h-40 md:w-48 md:h-48 object-contain drop-shadow-xl"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8 pt-8 border-t border-slate-100 dark:border-slate-700">
        <StatItem icon={Droplets} label="Humidity" value={`${humidity}%`} />
        <StatItem icon={Wind} label="Wind" value={`${speed} m/s`} />
        <StatItem icon={Gauge} label="Pressure" value={`${pressure} hPa`} />
        <StatItem icon={Eye} label="Visibility" value={`${visibility / 1000} km`} />
        <StatItem icon={Sunrise} label="Sunrise" value={formatTime(sunrise)} />
        <StatItem icon={Sunset} label="Sunset" value={formatTime(sunset)} />
      </div>
    </div>
  );
}

function StatItem({ icon: Icon, label, value }) {
  return (
    <div className="flex flex-col items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200">
      <Icon className="text-blue-500 mb-2" size={24} />
      <span className="text-sm text-slate-500 dark:text-slate-400 mb-1">{label}</span>
      <span className="font-semibold text-slate-800 dark:text-slate-200">{value}</span>
    </div>
  );
}
