import { Sun, Moon, Laptop } from 'lucide-react';
import { motion } from 'motion/react';
import { Theme } from '../types';

interface ThemeToggleProps {
  currentTheme: Theme;
  onChangeTheme: (theme: Theme) => void;
  systemActualTheme: 'light' | 'dark';
}

export default function ThemeToggle({
  currentTheme,
  onChangeTheme,
  systemActualTheme,
}: ThemeToggleProps) {
  const options = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
  ] as const;

  return (
    <div id="theme-toggle-container" className="flex flex-col items-center">
      <div 
        id="theme-toggle-selector" 
        className="relative flex p-1 bg-neutral-100 dark:bg-neutral-800/80 rounded-full border border-neutral-200/60 dark:border-neutral-700/50 backdrop-blur-md transition-all duration-300"
      >
        {options.map((option) => {
          const Icon = option.icon;
          const isActive = currentTheme === option.id;

          return (
            <button
              key={option.id}
              id={`theme-btn-${option.id}`}
              onClick={() => onChangeTheme(option.id)}
              className={`relative flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full cursor-pointer transition-colors duration-300 z-10 select-none
                ${isActive 
                  ? 'text-neutral-900 dark:text-neutral-100 font-semibold' 
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300'
                }
              `}
            >
              {isActive && (
                <motion.div
                  layoutId="active-theme-pill"
                  id={`active-pill-bg-${option.id}`}
                  className="absolute inset-0 bg-white dark:bg-neutral-700 rounded-full shadow-sm"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-20 flex items-center gap-1.5">
                <Icon className={`w-3.5 h-3.5 transition-transform duration-300 ${isActive ? 'rotate-0 scale-110' : '-rotate-12 scale-100'}`} />
                <span className="hidden sm:inline">{option.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
