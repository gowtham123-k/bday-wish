import { useEffect, useState } from 'react';
import BirthdayCakeScene from '../components/BirthdayCakeScene.jsx';
import Fireworks from '../components/Fireworks.jsx';
import MissionHeading from '../components/MissionHeading.jsx';
import config from '../config/config.js';

const confetti = Array.from({ length: 38 }, (_, index) => index);
const confettiColors = ['#ff89cf', '#ffd6ec', '#a88cff', '#83d7ff', '#fff0a8'];
const floatingHearts = Array.from({ length: 7 }, (_, index) => index);

export default function Mission07({ onBack, onComplete, completed }) {
  const [candleBlown, setCandleBlown] = useState(false);
  const [blowing, setBlowing] = useState(false);
  const [cutting, setCutting] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    if (!blowing) return undefined;
    const timer = window.setTimeout(() => {
      setCandleBlown(true);
      setBlowing(false);
    }, 500);
    return () => window.clearTimeout(timer);
  }, [blowing]);

  return (
    <section className={`mission-page cake-mission page-enter ${celebrating ? 'cake-celebration-open' : ''}`}>
      {celebrating && <Fireworks />}
      <MissionHeading number="07" title="MAKE A BIRTHDAY WISH 🎂" onBack={onBack} />

      {!celebrating ? (
        <div className="cake-experience">
          <p className="eyebrow cake-step-label">{cutting ? 'A LITTLE BIRTHDAY MAGIC' : candleBlown ? 'STEP 3 · MAKE IT A CELEBRATION' : blowing ? 'STEP 2 · MAKE A WISH' : 'STEP 1 · YOUR WISH IS WAITING'}</p>
          <h2 className="cake-instruction">
            {cutting
              ? 'A little slice of birthday magic… ✨'
              : blowing
                ? 'Let your wish drift into the stars… ✨'
              : candleBlown
                ? 'Your wish is on its way! Now, let’s cut the cake. 🎂'
                : `Close your eyes, ${config.nickname}… Make a beautiful wish! 🥺`}
          </h2>
          {!cutting && !blowing && <p className="cake-subtitle">A little light, a whole universe of wishes.</p>}

          <BirthdayCakeScene
            cutting={cutting}
            flameExtinguishing={blowing}
            flameOn={!blowing && !candleBlown}
            onCutComplete={() => setCelebrating(true)}
            smokeOn={blowing || candleBlown}
          />

          <div className="cake-actions" aria-live="polite">
            {!candleBlown && !blowing ? (
              <button className="button button-primary cake-action-button" onClick={() => setBlowing(true)} type="button">
                Blow the Candle 🌬️ <span>✦</span>
              </button>
            ) : blowing ? (
              <p className="cake-cutting-status" role="status">Blowing your wish into the universe…</p>
            ) : cutting ? (
              <p className="cake-cutting-status" role="status">Making the sweetest cut…</p>
            ) : (
              <button className="button button-primary cake-action-button" onClick={() => setCutting(true)} type="button">
                Cut Your Birthday Cake 🎂 <span>✦</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="birthday-wish-reveal" aria-live="polite">
          <div className="birthday-confetti" aria-hidden="true">
            {confetti.map((piece) => (
              <i
                key={piece}
                style={{
                  '--confetti-x': `${(piece * 43 + 3) % 100}%`,
                  '--confetti-delay': `${(piece % 11) * -0.38}s`,
                  '--confetti-duration': `${3.4 + (piece % 5) * 0.42}s`,
                  '--confetti-color': confettiColors[piece % confettiColors.length],
                }}
              />
            ))}
          </div>
          <div className="birthday-floating-hearts" aria-hidden="true">
            {floatingHearts.map((heart, index) => <span key={heart} style={{ '--heart-delay': `${index * 0.55}s` }}>{index % 2 ? '♡' : '♥'}</span>)}
          </div>
          <div className="birthday-wish-icon" aria-hidden="true">🎂</div>
          <p className="eyebrow">YOUR WISH IS OUT IN THE UNIVERSE</p>
          <h2>HAPPY BIRTHDAY,<br /><em>{config.nickname.toUpperCase()}!</em> <span>🎂</span></h2>
          <p className="birthday-wish-message">
            May every wish you make today find its way to you.<br />
            Keep shining, keep dreaming, and never forget how loved you are.
          </p>
          <p className="birthday-wish-signoff">With all my love, {config.creator} <span>❤️</span></p>
          <button className="button button-primary birthday-wish-finish" onClick={onComplete} type="button">
            {completed ? 'CELEBRATION COMPLETE ✓' : 'KEEP THIS WISH FOREVER'} <span>→</span>
          </button>
        </div>
      )}
    </section>
  );
}
