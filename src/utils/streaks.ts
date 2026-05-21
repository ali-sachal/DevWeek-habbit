import type { CheckRecord } from '../types';
import { today, fromDateString, toDateString } from './dates';

/**
 * Computes the current streak for a habit.
 *
 * Strategy: count backwards from TODAY (inclusive).
 * If today is unchecked, we still check yesterday, the day before, etc.
 * The streak is the number of consecutive checked days ending at
 * the most recent checked day on or before today.
 *
 * This means: if you checked Mon-Wed and today is Thu (unchecked),
 * your streak is 3 — the chain is still alive until midnight of Thu.
 * Once you miss a day entirely (i.e., you didn't check yesterday AND
 * today is also unchecked), the streak resets.
 */
export function computeStreak(
    habitId: string,
    checks: CheckRecord,
    createdAt: string
): number {
    const todayStr = today();
    const todayDate = fromDateString(todayStr);
    const createdDate = fromDateString(createdAt);

    let streak = 0;
    let cursor = new Date(todayDate);

    // Walk backwards day by day
    while (cursor >= createdDate) {
        const dateStr = toDateString(cursor);
        const key = `${habitId}_${dateStr}`;

        if (checks[key]) {
            streak++;
            cursor.setDate(cursor.getDate() - 1);
        } else {
            // If today itself is unchecked, keep going (grace period for today)
            if (dateStr === todayStr) {
                cursor.setDate(cursor.getDate() - 1);
                continue;
            }
            // Any other unchecked day breaks the streak
            break;
        }
    }

    return streak;
}

/**
 * Computes the longest streak ever for display in tooltips / detail.
 */
export function computeLongestStreak(
    habitId: string,
    checks: CheckRecord,
    createdAt: string
): number {
    const todayStr = today();
    const todayDate = fromDateString(todayStr);
    const createdDate = fromDateString(createdAt);

    let longest = 0;
    let current = 0;
    const cursor = new Date(createdDate);

    while (cursor <= todayDate) {
        const dateStr = toDateString(cursor);
        const key = `${habitId}_${dateStr}`;
        if (checks[key]) {
            current++;
            longest = Math.max(longest, current);
        } else {
            current = 0;
        }
        cursor.setDate(cursor.getDate() + 1);
    }

    return longest;
}

/**
 * Returns true if the habit has been completed today.
 */
export function isDoneToday(habitId: string, checks: CheckRecord): boolean {
    return !!checks[`${habitId}_${today()}`];
}