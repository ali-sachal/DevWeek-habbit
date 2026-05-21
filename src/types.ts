export interface Habit {
    id: string;
    name: string;
    createdAt: string; // ISO date string YYYY-MM-DD
    color: HabitColor;
}

export type HabitColor =
    | 'violet'
    | 'blue'
    | 'emerald'
    | 'amber'
    | 'rose'
    | 'cyan'
    | 'orange';

export interface CheckRecord {
    // key: `${habitId}_${YYYY-MM-DD}` → true
    [key: string]: boolean;
}

export interface AppState {
    habits: Habit[];
    checks: CheckRecord;
}

export interface WeekDay {
    date: string; // YYYY-MM-DD
    label: string; // "Mon", "Tue", etc.
    dayNum: number; // 1–31
    isToday: boolean;
    isFuture: boolean;
    isCurrentWeek: boolean;
}