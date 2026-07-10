import { useState } from 'react';
import { Search } from 'lucide-react';
import { cn } from '../utils/cn';

export function SearchBar({ onSearch, className }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("relative w-full max-w-md mx-auto", className)}>
      <div className="relative flex items-center w-full h-12 rounded-full focus-within:shadow-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden transition-shadow duration-300">
        <div className="grid place-items-center h-full w-12 text-slate-400 dark:text-slate-500">
          <Search size={20} />
        </div>
        <input
          className="peer h-full w-full outline-none text-sm text-slate-800 dark:text-slate-100 bg-transparent pr-4"
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
    </form>
  );
}
