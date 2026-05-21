import type { CSSProperties } from 'react';
import type { HabitColor } from '../types';

// These are the brighter dark-mode variants used for dots and ripple colors
const COLOR_MAP: Record<HabitColor, string> = {
  violet:  '#a78bfa',
  blue:    '#60a5fa',
  emerald: '#34d399',
  amber:   '#fbbf24',
  rose:    '#fb7185',
  cyan:    '#22d3ee',
  orange:  '#fb923c',
};

export function getColorStyle(color: HabitColor): CSSProperties {
  return {
    background: COLOR_MAP[color],
    boxShadow: `0 0 6px ${COLOR_MAP[color]}80`,
  };
}

export function getColorValue(color: HabitColor): string {
  return COLOR_MAP[color];
}