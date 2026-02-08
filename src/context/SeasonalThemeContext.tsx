import React, { createContext, useContext, useMemo } from 'react';
import type { Season } from '../types';

// Seasonal theme accents - keep content fresh and relevant
const seasonalAccents: Record<Season, { primary: string; accent: string; label: string }> = {
  default: { primary: '#2563EB', accent: '#7C3AED', label: '' },
  spring: { primary: '#22C55E', accent: '#A78BFA', label: 'Spring' },
  summer: { primary: '#F59E0B', accent: '#EF4444', label: 'Summer' },
  fall: { primary: '#EA580C', accent: '#DC2626', label: 'Fall' },
  winter: { primary: '#3B82F6', accent: '#8B5CF6', label: 'Winter' },
};

function getCurrentSeason(): Season {
  const month = new Date().getMonth(); // 0-11
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'fall';
  return 'winter';
}

interface SeasonalThemeContextType {
  season: Season;
  accent: { primary: string; accent: string; label: string };
}

const SeasonalThemeContext = createContext<SeasonalThemeContextType | null>(null);

export function SeasonalThemeProvider({ children }: { children: React.ReactNode }) {
  const season = useMemo(() => getCurrentSeason(), []);
  const accent = useMemo(() => seasonalAccents[season], [season]);
  const value = useMemo(() => ({ season, accent }), [season, accent]);

  return (
    <SeasonalThemeContext.Provider value={value}>
      {children}
    </SeasonalThemeContext.Provider>
  );
}

export function useSeasonalTheme() {
  const ctx = useContext(SeasonalThemeContext);
  return ctx ?? { season: 'default' as Season, accent: seasonalAccents.default };
}
