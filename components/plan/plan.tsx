'use client';

import { useEffect, useState } from 'react';
import './styles/plan.css';

const tasks = [
  'Learn useful phrases',
  'Review flashcards',
  'Listen to a short clip',
  'Speak or role-play',
];

export default function Plan() {
  const [goal, setGoal] = useState(20);
  const [done, setDone] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('spanish-plan') || 'null');
      if (s) {
        setGoal([10, 20, 30].includes(s.goal) ? s.goal : 20);
        if (s.date === new Date().toDateString() && Array.isArray(s.done))
          setDone(
            s.done.filter(
              (n: unknown) => typeof n === 'number' && n >= 0 && n < 4,
            ),
          );
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(
          'spanish-plan',
          JSON.stringify({ goal, done, date: new Date().toDateString() }),
        );
      } catch {}
  }, [goal, done, ready]);

  return (
    <section className="wrap plan" id="plan">
      <p className="eyebrow">POCO A POCO / YOUR DAILY ROUTINE</p>
      <h2>
        Make time for <i>Spanish.</i>
      </h2>
      <label>
        Daily goal{' '}
        <select value={goal} onChange={(e) => setGoal(Number(e.target.value))}>
          {[10, 20, 30].map((n) => (
            <option key={n} value={n}>
              {n} minutes
            </option>
          ))}
        </select>
      </label>
      <div className="progress-label">
        <span>Today's progress</span>
        <b>{done.length}/4 complete</b>
      </div>
      <progress max={4} value={done.length} />
      {tasks.map((t, i) => (
        <label className="task" key={t}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={() =>
              setDone((old) =>
                old.includes(i) ? old.filter((n) => n !== i) : [...old, i],
              )
            }
          />
          <span>{t}</span>
          <small>{Math.floor(goal / 4) + (i < goal % 4 ? 1 : 0)} min</small>
        </label>
      ))}
      <button className="reset" onClick={() => setDone([])}>
        Reset checklist
      </button>
      <p className="muted">
        {done.length === 4
          ? '¡Excelente! You completed your daily routine.'
          : 'Your progress is saved on this device.'}
      </p>
    </section>
  );
}
