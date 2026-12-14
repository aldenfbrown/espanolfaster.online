'use client';

import { useState } from 'react';
import './styles/methods.css';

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

export default function Methods() {
  const [open, setOpen] = useState(0);
  const [revealed, setRevealed] = useState<string[]>([]);
  const [notice, setNotice] = useState('');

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
    <section className="wrap methods" id="methods">
      <p className="eyebrow">01 — 05 / THE METHODS</p>
      <h2>
        Less studying.
        <br />
        <i>More learning.</i>
      </h2>
      <p className="lede">
        There is no universally fastest method. Combine these five approaches
        for efficient, balanced progress.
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
  );
}
