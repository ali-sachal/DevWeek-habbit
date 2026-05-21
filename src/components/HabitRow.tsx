import { useState, useRef, useEffect } from 'react';
import type { Habit, CheckRecord, WeekDay } from '../types';
import { CheckCell } from './CheckCell';
import { StreakBadge } from './StreakBadge';
import { computeStreak } from '../utils/streaks';
import { getColorStyle } from '../utils/colors';

interface Props {
  habit: Habit;
  checks: CheckRecord;
  weekDays: WeekDay[];
  onToggle: (habitId: string, date: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export function HabitRow({
  habit,
  checks,
  weekDays,
  onToggle,
  onRename,
  onDelete,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(habit.name);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const streak = computeStreak(habit.id, checks, habit.createdAt);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  // Sync edit value if habit name changes externally
  useEffect(() => {
    setEditValue(habit.name);
  }, [habit.name]);

  function startEdit() {
    setEditValue(habit.name);
    setEditing(true);
  }

  function commitEdit() {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== habit.name) {
      onRename(habit.id, trimmed);
    } else {
      setEditValue(habit.name);
    }
    setEditing(false);
  }

  function cancelEdit() {
    setEditValue(habit.name);
    setEditing(false);
  }

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') cancelEdit();
  }

  const dotStyle = getColorStyle(habit.color);
  const rowClass = `habit-row${editing ? ' habit-row--editing' : ''}`;

  return (
    <div className={rowClass} role="row">
      {/* Name cell */}
      <div className="habit-row__name-cell" role="rowheader">
        <div
          className="habit-color-dot"
          style={dotStyle}
          aria-hidden="true"
        />

        {editing ? (
          <input
            ref={inputRef}
            className="habit-name-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleInputKeyDown}
            maxLength={60}
            aria-label="Edit habit name"
          />
        ) : (
          <span
            className="habit-name"
            onClick={startEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                startEdit();
              }
            }}
            role="button"
            tabIndex={0}
            title="Click to rename"
            aria-label={`Habit: ${habit.name}. Click to rename.`}
          >
            {habit.name}
          </span>
        )}

        <div className="habit-row__actions" role="group" aria-label="Habit actions">
          {!editing ? (
            <>
              <button
                className="habit-action-btn"
                onClick={startEdit}
                aria-label={`Rename habit: ${habit.name}`}
                title="Rename"
              >
                ✎
              </button>
              <button
                className="habit-action-btn habit-action-btn--delete"
                onClick={() => setConfirmDelete(true)}
                aria-label={`Delete habit: ${habit.name}`}
                title="Delete"
              >
                ✕
              </button>
            </>
          ) : (
            <>
              <button
                className="habit-action-btn habit-action-btn--confirm"
                onClick={commitEdit}
                aria-label="Save name"
                title="Save (Enter)"
              >
                ✓
              </button>
              <button
                className="habit-action-btn"
                onClick={cancelEdit}
                aria-label="Cancel rename"
                title="Cancel (Esc)"
              >
                ✕
              </button>
            </>
          )}
        </div>

        {/* Delete confirmation overlay */}
        {confirmDelete && (
          <div
            className="delete-confirm"
            role="alertdialog"
            aria-modal="false"
            aria-label={`Delete ${habit.name}?`}
          >
            <span className="delete-confirm__text">Delete "{habit.name}"?</span>
            <button
              className="delete-confirm__no"
              onClick={() => setConfirmDelete(false)}
              autoFocus
            >
              Cancel
            </button>
            <button
              className="delete-confirm__yes"
              onClick={() => {
                onDelete(habit.id);
                setConfirmDelete(false);
              }}
              aria-label={`Confirm delete ${habit.name}`}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Check cells */}
      {weekDays.map((day) => {
        const key = `${habit.id}_${day.date}`;
        const checked = !!checks[key];
        return (
          <CheckCell
            key={day.date}
            habitId={habit.id}
            habitName={habit.name}
            date={day.date}
            dayLabel={`${day.label} ${day.dayNum}`}
            checked={checked}
            isToday={day.isToday}
            isFuture={day.isFuture}
            color={habit.color}
            onToggle={onToggle}
          />
        );
      })}

      {/* Streak */}
      <div
        className="habit-row__streak-cell"
        role="cell"
        aria-label={`${habit.name} streak: ${streak} days`}
      >
        <StreakBadge count={streak} />
      </div>
    </div>
  );
}