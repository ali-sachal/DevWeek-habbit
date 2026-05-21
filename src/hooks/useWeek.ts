import { useState, useCallback } from 'react';
import {
    getMondayOf,
    getWeekDays,
    shiftWeek,
    isThisWeek,
    today,
} from '../utils/dates';
import type { WeekDay } from '../types';

export function useWeek() {
    const [monday, setMonday] = useState<Date>(() => getMondayOf(today()));

    const weekDays: WeekDay[] = getWeekDays(monday);

    const goToPrevWeek = useCallback(() => {
        setMonday((prev) => shiftWeek(prev, -1));
    }, []);

    const goToNextWeek = useCallback(() => {
        setMonday((prev) => shiftWeek(prev, 1));
    }, []);

    const goToThisWeek = useCallback(() => {
        setMonday(getMondayOf(today()));
    }, []);

    const isCurrentWeek = isThisWeek(monday);

    // Don't allow navigating more than 52 weeks into the future
    const canGoNext = (() => {
        const nextMonday = shiftWeek(monday, 1);
        const thisMonday = getMondayOf(today());
        const diffMs = nextMonday.getTime() - thisMonday.getTime();
        const diffWeeks = diffMs / (7 * 24 * 60 * 60 * 1000);
        return diffWeeks <= 0; // Can't go into future weeks
    })();

    return {
        monday,
        weekDays,
        goToPrevWeek,
        goToNextWeek,
        goToThisWeek,
        isCurrentWeek,
        canGoNext,
    };
}