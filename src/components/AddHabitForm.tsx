import { useState, useRef } from 'react';

interface Props {
  onAdd: (name: string) => void;
}

export function AddHabitForm({ onAdd }: Props) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue('');
    inputRef.current?.focus();
  }

  return (
    <form
      className="add-habit"
      onSubmit={handleSubmit}
      aria-label="Add a new habit"
    >
      <div className="add-habit__input-wrap">
        <span className="add-habit__icon" aria-hidden="true">✦</span>
        <input
          ref={inputRef}
          className="add-habit__input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder='New habit, e.g. "Read 30 min"'
          maxLength={60}
          aria-label="Habit name"
          autoComplete="off"
          spellCheck="true"
        />
      </div>
      <button
        className="add-habit__btn"
        type="submit"
        disabled={!value.trim()}
        aria-label="Add habit"
      >
        <span aria-hidden="true">+</span>
        <span className="add-habit__btn-text" aria-hidden="true">Add habit</span>
      </button>
    </form>
  );
}