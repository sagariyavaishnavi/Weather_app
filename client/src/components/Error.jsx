import { CloudOff } from 'lucide-react';

export function ErrorMessage({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 bg-red-50 dark:bg-red-900/20 rounded-3xl border border-red-100 dark:border-red-900/30 text-center transition-all duration-300">
      <CloudOff size={48} className="text-red-500 mb-4" />
      <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Oops!</h3>
      <p className="text-red-500/80 dark:text-red-400/80 max-w-md">{message || "Something went wrong. Please try again."}</p>
    </div>
  );
}
