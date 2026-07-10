import { cn } from '../utils/cn';

export function WeatherForecast({ data, className }) {
  if (!data || !data.list) return null;

  // Hourly (next 24 hours approx, which is 8 items in 3-hour intervals)
  const hourlyData = data.list.slice(0, 8);

  // 5-Day forecast (group by day and get min/max)
  const dailyDataMap = new Map();
  data.list.forEach(item => {
    const date = new Date(item.dt * 1000).toLocaleDateString();
    if (!dailyDataMap.has(date)) {
      dailyDataMap.set(date, {
        date: item.dt,
        minTemp: item.main.temp_min,
        maxTemp: item.main.temp_max,
        icon: item.weather[0].icon,
        description: item.weather[0].main
      });
    } else {
      const existing = dailyDataMap.get(date);
      existing.minTemp = Math.min(existing.minTemp, item.main.temp_min);
      existing.maxTemp = Math.max(existing.maxTemp, item.main.temp_max);
    }
  });

  const dailyData = Array.from(dailyDataMap.values()).slice(0, 5);

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-2 gap-6", className)}>
      
      {/* Hourly Forecast */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-100 dark:border-slate-700">
        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Today's Forecast</h3>
        <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-hide">
          {hourlyData.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-shrink-0 min-w-[80px] p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <span className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                {new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <img 
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`} 
                alt={item.weather[0].description}
                className="w-12 h-12 mb-2"
              />
              <span className="font-bold text-lg text-slate-900 dark:text-white">{Math.round(item.main.temp)}&deg;</span>
            </div>
          ))}
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-100 dark:border-slate-700">
        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">5-Day Forecast</h3>
        <div className="flex flex-col gap-3">
          {dailyData.map((day, index) => {
            const dateObj = new Date(day.date * 1000);
            const isToday = new Date().toLocaleDateString() === dateObj.toLocaleDateString();
            const dayName = isToday ? 'Today' : dateObj.toLocaleDateString([], { weekday: 'long' });

            return (
              <div key={index} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <span className="w-24 font-medium text-slate-900 dark:text-white">{dayName}</span>
                <div className="flex items-center flex-1 justify-center gap-2">
                  <img 
                    src={`https://openweathermap.org/img/wn/${day.icon}.png`} 
                    alt={day.description}
                    className="w-10 h-10"
                  />
                  <span className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block w-16 truncate">{day.description}</span>
                </div>
                <div className="flex items-center justify-end w-24 gap-3">
                  <span className="font-bold text-slate-900 dark:text-white">{Math.round(day.maxTemp)}&deg;</span>
                  <span className="text-slate-500 dark:text-slate-400">{Math.round(day.minTemp)}&deg;</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
