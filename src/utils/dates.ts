import type { WeekDay } from '../types';

/**
 * Returns YYYY-MM-DD for a given Date object.
 */
export function toDateString(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

/**
 * Returns today's YYYY-MM-DD string.
 */
export function today(): string {
    return toDateString(new Date());
}

/**
 * Returns a new Date from a YYYY-MM-DD string, parsed as local time
 * (avoids UTC midnight timezone pitfalls).
 */
export function fromDateString(dateStr: string): Date {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d);
}

/**
 * Returns the Monday of the week containing `dateStr`.
 * Week starts on Monday (ISO week convention).
 */
export function getMondayOf(dateStr: string): Date {
    const date = fromDateString(dateStr);
    const day = date.getDay(); // 0 = Sunday, 1 = Monday, …
    const diff = day === 0 ? -6 : 1 - day; // adjust so Monday is start
    const monday = new Date(date);
    monday.setDate(date.getDate() + diff);
    return monday;
}

/**
 * Returns an array of 7 WeekDay objects for the week starting on `monday`.
 */
export function getWeekDays(monday: Date): WeekDay[] {
    const todayStr = today();
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        const dateStr = toDateString(d);
        return {
            date: dateStr,
            label: labels[i],
            dayNum: d.getDate(),
            isToday: dateStr === todayStr,
            isFuture: dateStr > todayStr,
            isCurrentWeek: false, // set below
        };
    }).map((day) => ({
        ...day,
        isCurrentWeek: day.date >= toDateString(getMondayOf(todayStr)) &&
            day.date <= toDateString(getSundayOf(todayStr)),
    }));
}

/**
 * Returns the Sunday of the week containing `dateStr`.
 */
export function getSundayOf(dateStr: string): Date {
    const monday = getMondayOf(dateStr);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    return sunday;
}

/**
 * Adds `delta` weeks to the monday date.
 */
export function shiftWeek(monday: Date, delta: number): Date {
    const d = new Date(monday);
    d.setDate(monday.getDate() + delta * 7);
    return d;
}

/**
 * Returns a human-readable label for a week, e.g. "Jun 30 – Jul 6, 2025"
 */
export function formatWeekRange(monday: Date): string {
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    const startLabel = monday.toLocaleDateString('en-US', opts);
    const endLabel = sunday.toLocaleDateString('en-US', {
        ...opts,
        year: 'numeric',
    });

    return `${startLabel} – ${endLabel}`;
}

/**
 * Checks if a monday date is in the current week.
 */
export function isThisWeek(monday: Date): boolean {
    const thisMonday = getMondayOf(today());
    return toDateString(monday) === toDateString(thisMonday);
}