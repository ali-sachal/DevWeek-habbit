import { useState, useCallback, useEffect } from 'react';
import type { Habit, CheckRecord, HabitColor } from '../types';
import { today } from '../utils/dates';

const STORAGE_KEY = 'habit-tracker-v1';

const COLORS: HabitColor[] = [
    'violet', 'blue', 'emerald', 'amber', 'rose', 'cyan', 'orange',
];

function loadState(): { habits: Habit[]; checks: CheckRecord } {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return { habits: [], checks: {} };
        return JSON.parse(raw);
    } catch {
        return { habits: [], checks: {} };
    }
}

function saveState(habits: Habit[], checks: CheckRecord): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ habits, checks }));
    } catch {
        // localStorage might be full or unavailable — fail silently
    }
}

let colorIndex = 0;

function nextColor(): HabitColor {
    const color = COLORS[colorIndex % COLORS.length];
    colorIndex++;
    return color;
}

export function useHabits() {
    const [habits, setHabits] = useState<Habit[]>(() => {
        const s = loadState();
        // seed colorIndex based on existing habits so new ones don't repeat immediately
        colorIndex = s.habits.length;
        return s.habits;
    });

    const [checks, setChecks] = useState<CheckRecord>(() => loadState().checks);

    // Persist on every change
    useEffect(() => {
        saveState(habits, checks);
    }, [habits, checks]);

    const addHabit = useCallback((name: string) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        const habit: Habit = {
            id: `habit_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            name: trimmed,
            createdAt: today(),
            color: nextColor(),
        };
        setHabits((prev) => [...prev, habit]);
    }, []);

    const renameHabit = useCallback((id: string, newName: string) => {
        const trimmed = newName.trim();
        if (!trimmed) return;
        setHabits((prev) =>
            prev.map((h) => (h.id === id ? { ...h, name: trimmed } : h))
        );
    }, []);

    const deleteHabit = useCallback((id: string) => {
        setHabits((prev) => prev.filter((h) => h.id !== id));
        // Clean up associated check records
        setChecks((prev) => {
            const next = { ...prev };
            Object.keys(next).forEach((key) => {
                if (key.startsWith(`${id}_`)) delete next[key];
            });
            return next;
        });
    }, []);

    const toggleCheck = useCallback((habitId: string, dateStr: string) => {
        setChecks((prev) => {
            const key = `${habitId}_${dateStr}`;
            const next = { ...prev };
            if (next[key]) {
                delete next[key];
            } else {
                next[key] = true;
            }
            return next;
        });
    }, []);

    return { habits, checks, addHabit, renameHabit, deleteHabit, toggleCheck };
}