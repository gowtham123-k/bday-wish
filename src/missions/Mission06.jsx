import { useEffect, useRef, useState } from 'react';
import Fireworks from '../components/Fireworks.jsx';
import MissionHeading from '../components/MissionHeading.jsx';
import config from '../config/config.js';

const particles = Array.from({ length: 18 }, (_, index) => index);
const confetti = Array.from({ length: 34 }, (_, index) => index);
const confettiColors = ['#ff8bce', '#f7badf', '#c19aff', '#83d8ff', '#fff0fa'];

export default function Mission06({ onBack, onComplete, completed }) {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ left: 0, top: 0 });
  const actionsRef = useRef(null);
  const noButtonRef = useRef(null);
  const yesButtonRef = useRef(null);
  const lastMoveRef = useRef(0);

  useEffect(() => {
    function keepNoButtonInBounds() {
      setNoPosition({ left: 0, top: 0 });
    }

    window.addEventListener('resize', keepNoButtonInBounds);
    return () => window.removeEventListener('resize', keepNoButtonInBounds);
  }, []);

  function moveNoButton(event) {
    event.preventDefault();
    event.stopPropagation();

    const now = window.performance.now();
    if (now - lastMoveRef.current < 120) return;
    lastMoveRef.current = now;

    const actions = actionsRef.current;
    const noButton = noButtonRef.current;
    const yesButton = yesButtonRef.current;
    if (!actions || !noButton || !yesButton) return;

    const actionsRect = actions.getBoundingClientRect();
    const noRect = noButton.getBoundingClientRect();
    const yesRect = yesButton.getBoundingClientRect();
    const maxLeft = Math.max(0, actions.clientWidth - noRect.width);
    const maxTop = Math.max(0, actions.clientHeight - noRect.height);
    const yes = {
      left: yesRect.left - actionsRect.left,
      top: yesRect.top - actionsRect.top,
      right: yesRect.right - actionsRect.left,
      bottom: yesRect.bottom - actionsRect.top,
    };

    for (let attempt = 0; attempt < 80; attempt += 1) {
      const left = Math.random() * maxLeft;
      const top = Math.random() * maxTop;
      const clearOfYes = left + noRect.width < yes.left - 10
        || left > yes.right + 10
        || top + noRect.height < yes.top - 10
        || top > yes.bottom + 10;

      if (clearOfYes) {
        setNoPosition({ left, top });
        return;
      }
    }

    const corners = [
      { left: 0, top: 0 },
      { left: maxLeft, top: 0 },
      { left: 0, top: maxTop },
      { left: maxLeft, top: maxTop },
    ];
    const safeCorner = corners.find(({ left, top }) => (
      left + noRect.width < yes.left - 10
      || left > yes.right + 10
      || top + noRect.height < yes.top - 10
      || top > yes.bottom + 10
    ));

    if (safeCorner) setNoPosition(safeCorner);
  }

  function dodgeNearbyPointer(event) {
    if (event.pointerType !== 'mouse' || !noButtonRef.current) return;

    const noRect = noButtonRef.current.getBoundingClientRect();
    const buffer = 28;
    const isNearby = event.clientX >= noRect.left - buffer
      && event.clientX <= noRect.right + buffer
      && event.clientY >= noRect.top - buffer
      && event.clientY <= noRect.bottom + buffer;

    if (isNearby) moveNoButton(event);
  }

  return (
    <section className={`mission-page proposal-mission page-enter ${accepted ? 'is-accepted' : ''}`}>
      {accepted && <Fireworks />}
      <div className="proposal-stars" aria-hidden="true">
        {particles.map((particle) => (
          <i
            key={particle}
            style={{
              '--star-x': `${(particle * 47 + 7) % 100}%`,
              '--star-y': `${(particle * 67 + 13) % 100}%`,
              '--star-delay': `${(particle % 7) * -0.7}s`,
            }}
          />
        ))}
      </div>
      <MissionHeading number="06" title="THE FINAL QUESTION 💍" onBack={onBack} />

      {!accepted ? (
        <div className="proposal-content">
          <div className="proposal-art" aria-hidden="true">
            <div className="proposal-heart">
              <svg viewBox="0 0 120 110" role="presentation">
                <defs>
                  <linearGradient id="proposal-heart-fill" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ffb5e3" />
                    <stop offset="48%" stopColor="#ff5db7" />
                    <stop offset="100%" stopColor="#a540ce" />
                  </linearGradient>
                </defs>
                <path d="M60 103 12 57C-7 36 7 6 31 6c13 0 23 8 29 18C66 14 76 6 89 6c24 0 38 30 19 51Z" fill="url(#proposal-heart-fill)" />
                <path d="M22 30c5-12 18-16 28-10" fill="none" stroke="#ffe0f4" strokeLinecap="round" strokeWidth="4" opacity=".8" />
              </svg>
            </div>
            <div className="proposal-ring">
              <span className="ring-band" />
              <span className="ring-diamond">✦</span>
            </div>
            <span className="heart-orbit heart-orbit-one" />
            <span className="heart-orbit heart-orbit-two" />
          </div>

          <p className="eyebrow proposal-eyebrow">MY HEART HAS ONE LAST QUESTION</p>
          <h2 className="proposal-question">Will You Marry Me, {config.nickname}? 🥺❤️</h2>
          <p className="proposal-subtitle">In every universe, I would still choose you.</p>

          <div className="proposal-actions" onPointerMove={dodgeNearbyPointer} ref={actionsRef}>
            <button
              className="proposal-yes"
              onClick={() => setAccepted(true)}
              ref={yesButtonRef}
              type="button"
            >
              YES ❤️
            </button>
            <button
              className="proposal-no"
              aria-describedby="proposal-no-hint"
              aria-label="No, but this button always escapes"
              onClick={moveNoButton}
              onFocus={moveNoButton}
              onPointerDown={moveNoButton}
              onPointerEnter={moveNoButton}
              ref={noButtonRef}
              style={{ left: noPosition.left, top: noPosition.top }}
              type="button"
            >
              NO 🙈
            </button>
          </div>
          <span className="proposal-no-hint" id="proposal-no-hint">Psst... that button is a little shy 🙈</span>
        </div>
      ) : (
        <div className="proposal-celebration" aria-live="polite">
          <div className="confetti-field" aria-hidden="true">
            {confetti.map((piece) => (
              <i
                key={piece}
                style={{
                  '--confetti-x': `${(piece * 43 + 3) % 100}%`,
                  '--confetti-delay': `${(piece % 11) * -0.36}s`,
                  '--confetti-duration': `${3.2 + (piece % 5) * 0.45}s`,
                  '--confetti-color': confettiColors[piece % confettiColors.length],
                }}
              />
            ))}
          </div>
          <div className="celebration-hearts" aria-hidden="true">
            <span>♥</span><span>♡</span><span>♥</span><span>♡</span><span>♥</span><span>♡</span>
          </div>
          <div className="celebration-ring" aria-hidden="true">
            <span className="ring-band" />
            <span className="ring-diamond">✦</span>
          </div>
          <p className="eyebrow">MISSION COMPLETE · MY FOREVER BEGINS</p>
          <h2 className="celebration-title">YAYYYY! 🥹❤️</h2>
          <p className="proposal-love-note">
            One day, I want to make this promise real.<br />
            I want to spend my forever with you, {config.birthdayPerson}.<br />
            Forever yours, {config.creator} ❤️
          </p>
          <button className="button button-primary proposal-finish" onClick={onComplete} type="button">
            {completed ? 'MISSION CLEARED ✓' : 'KEEP THIS PROMISE FOREVER'} <span>→</span>
          </button>
        </div>
      )}
    </section>
  );
}
