import { useState } from 'react';
import BalloonScene from '../components/BalloonScene.jsx';
import MissionHeading from '../components/MissionHeading.jsx';

const balloonMessages = [
  'En Pondatti 🥺❤️',
  'En Vairam 💎❤️',
  'My Everything 🫂✨',
  'Ummmmmaaa! 😘💋',
];

const confetti = Array.from({ length: 30 }, (_, index) => index);
const floatingHearts = Array.from({ length: 6 }, (_, index) => index);

export default function Mission01({ onBack, onComplete, completed }) {
  const [popped, setPopped] = useState([]);

  function popBalloon(index) {
    setPopped((current) => (
      current.includes(index) ? current : [...current, index]
    ));
  }

  const allPopped = popped.length === balloonMessages.length;

  return (
    <section className={`mission-page balloon-mission page-enter ${allPopped ? 'all-balloons-popped' : ''}`}>
      <MissionHeading number="01" title="POP MY LOVE BALLOONS 🎈" onBack={onBack} />
      <div className="balloon-intro">
        <p className="mission-lead">Pop all 4 balloons to reveal my little surprises, Thangooo! ❤️</p>
        <span className="mission-counter">POPPED <b>{popped.length} / 4</b></span>
      </div>
      <BalloonScene onPop={popBalloon} popped={popped} />
      <div className="balloon-message-grid" aria-live="polite">
        {balloonMessages.map((message, index) => {
          const revealed = popped.includes(index);
          return (
            <div className={`balloon-message ${revealed ? 'is-revealed' : ''}`} key={message}>
              <span className="balloon-message-index">SURPRISE 0{index + 1}</span>
              <span className="balloon-message-text">{revealed ? message : 'A little surprise is waiting…'}</span>
            </div>
          );
        })}
      </div>
      {allPopped && (
        <div className="balloon-final-reveal" aria-live="polite">
          <div className="balloon-final-confetti" aria-hidden="true">
            {confetti.map((piece) => (
              <i
                key={piece}
                style={{
                  '--confetti-x': `${(piece * 47 + 4) % 100}%`,
                  '--confetti-delay': `${(piece % 9) * -0.42}s`,
                  '--confetti-duration': `${3.2 + (piece % 5) * 0.4}s`,
                }}
              />
            ))}
          </div>
          <div className="balloon-final-hearts" aria-hidden="true">
            {floatingHearts.map((heart, index) => (
              <span key={heart} style={{ '--heart-delay': `${index * 0.52}s` }}>{index % 2 ? '♡' : '♥'}</span>
            ))}
          </div>
          <p className="eyebrow">ALL MY LITTLE SURPRISES, JUST FOR YOU</p>
          <h2>I Love You So Much, Thangooo! ❤️‍🩹</h2>
          <button className="button button-primary balloon-continue" onClick={onComplete} type="button">
            {completed ? 'MISSION CLEARED ✓' : 'UNLOCK MISSION 02'} <span>→</span>
          </button>
        </div>
      )}
    </section>
  );
}
