'use client';
import { useState, useEffect } from 'react';
import Header from '../components/header/header';
import Hero from '../components/hero/hero';
import BackgroundSliderComponent from '../components/background-slider/background-slider';
const lessons = [
  {
    title: 'Learn the words that matter.',
    tag: 'HIGH-FREQUENCY VOCABULARY',
    body: 'Prioritize common verbs, questions and everyday phrases. Learn words in sentences rather than isolated lists so you can reuse them in conversation.',
    exercise: 'Choose five phrases and make a new sentence with each.',
    examples: [
      ['Quiero aprender.', 'I want to learn.'],
      ['Necesito ayuda.', 'I need help.'],
      ['¿Dónde está?', 'Where is it?'],
    ],
  },
  {
    title: 'Speak from day one.',
    tag: 'ACTIVE RECALL',
    body: 'Speaking forces you to retrieve words instead of simply recognizing them. Start with short, low-pressure conversations and ask for feedback on recurring mistakes.',
    exercise:
      'Record a one-minute introduction, then repeat it with one improvement.',
    examples: [
      ['Me llamo…', 'My name is…'],
      ['Vivo en…', 'I live in…'],
      ['Me gusta cocinar.', 'I like cooking.'],
    ],
  },
  {
    title: 'Remember more. Cram less.',
    tag: 'SPACED REPETITION',
    body: 'Test yourself on phrases at increasing intervals. Try recalling the Spanish before revealing the answer. Review difficult phrases sooner and familiar ones less often.',
    exercise:
      'Review five phrases today, tomorrow, in three days and in a week; adjust when you forget.',
    examples: [
      ['Tengo hambre.', 'I am hungry.'],
      ['No entiendo.', 'I do not understand.'],
      ['Hasta mañana.', 'See you tomorrow.'],
    ],
  },
  {
    title: 'Listen to understandable Spanish.',
    tag: 'COMPREHENSIBLE INPUT',
    body: 'Use beginner-friendly audio with context, pictures or transcripts. Choose material you can mostly follow and replay short clips to notice sounds and patterns.',
    exercise:
      'Listen for meaning, replay with a transcript, then imitate two sentences.',
    examples: [
      ['¿Cómo estás?', 'How are you?'],
      ['Muy bien, gracias.', 'Very well, thanks.'],
      ['¿Y tú?', 'And you?'],
    ],
  },
  {
    title: 'Make Spanish part of real life.',
    tag: 'PURPOSEFUL PRACTICE',
    body: 'Practice situations you actually expect to encounter. Role-play with a partner or tutor, then use those phrases outside your study session. Feedback helps you improve accuracy.',
    exercise: 'Rehearse ordering a meal, asking a price and paying the bill.',
    examples: [
      ['Un café, por favor.', 'A coffee, please.'],
      ['¿Cuánto cuesta?', 'How much does it cost?'],
      ['La cuenta, por favor.', 'The bill, please.'],
    ],
  },
];
const tasks = [
  'Learn useful phrases',
  'Review flashcards',
  'Listen to a short clip',
  'Speak or role-play',
];
export default function Home() {
  const [open, setOpen] = useState(0);
  const [goal, setGoal] = useState(20);
  const [done, setDone] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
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
  function speak(s: string) {
    if (!('speechSynthesis' in window)) {
      setNotice('Audio is not supported in this browser.');
      return;
    }
    const u = new SpeechSynthesisUtterance(s);
    u.lang = 'es-MX';
    const voice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase() === 'es-mx');
    if (voice) u.voice = voice;
    u.rate = 0.85;
    u.onerror = () => setNotice('Audio is unavailable on this device.');
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  return (
    <>
      <Header />
      <BackgroundSliderComponent />
      <main>
        <Hero />
        <section className="wrap methods" id="methods">
          <p className="eyebrow">01 — 05 / THE METHODS</p>
          <h2>
            Less studying.
            <br />
            <i>More learning.</i>
          </h2>
          <p className="lede">
            There is no universally fastest method. Combine these five
            approaches for efficient, balanced progress.
          </p>
          {lessons.map((l, i) => (
            <article key={l.title}>
              <button
                className="lesson"
                aria-expanded={open === i}
                aria-controls={'lesson-' + i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className={'number n' + i}>0{i + 1}</span>
                <span>
                  <small>{l.tag}</small>
                  <strong>{l.title}</strong>
                </span>
                <span className="plus">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <div className="detail" id={'lesson-' + i}>
                  <p>{l.body}</p>
                  <div className="exercise">
                    <small>TRY IT TODAY</small>
                    <p>{l.exercise}</p>
                  </div>
                  <small>MINI FLASHCARDS · TAP TO REVEAL</small>
                  <div className="cards">
                    {l.examples.map(([es, en]) => (
                      <div className="flash" key={es}>
                        <button
                          className="phrase"
                          onClick={() =>
                            setRevealed((old) =>
                              old.includes(es)
                                ? old.filter((x) => x !== es)
                                : [...old, es],
                            )
                          }
                          aria-expanded={revealed.includes(es)}
                        >
                          <strong lang="es">{es}</strong>
                          <span>
                            {revealed.includes(es) ? en : 'Reveal meaning'}
                          </span>
                        </button>
                        <button
                          className="audio"
                          onClick={() => speak(es)}
                          aria-label={'Listen to ' + es}
                        >
                          ♪ Listen
                        </button>
                      </div>
                    ))}
                  </div>
                  <p role="status">{notice}</p>
                </div>
              )}
            </article>
          ))}
        </section>
        <section className="quote">
          <p>
            Consistency beats intensity.
            <br />
            <i>Show up a little every day.</i>
          </p>
        </section>
        <section className="wrap plan" id="plan">
          <p className="eyebrow">POCO A POCO / YOUR DAILY ROUTINE</p>
          <h2>
            Make time for <i>Spanish.</i>
          </h2>
          <label>
            Daily goal{' '}
            <select
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
            >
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
        <section className="closing">
          <p className="eyebrow">TU PRIMER PASO</p>
          <h2>
            Ready? <i>Vamos.</i>
          </h2>
          <p>Start small. Speak often. Keep going.</p>
          <a className="button" href="#methods">
            Start learning ↑
          </a>
        </section>
      </main>
      <footer className="wrap nav">
        <span>español / faster</span>
        <span>Learn a little. Speak a lot.</span>
      </footer>
    </>
  );
}
