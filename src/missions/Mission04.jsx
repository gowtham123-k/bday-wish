import { useEffect, useState } from 'react';
import config from '../config/config.js';
import MissionHeading from '../components/MissionHeading.jsx';

export default function Mission04({ onBack, onComplete, completed }) {
  const [opened, setOpened] = useState(false);
  const [letterRevealed, setLetterRevealed] = useState(false);
  const [visibleText, setVisibleText] = useState('');
  const letter = config.loveLetter;

  useEffect(() => {
    if (!opened || letterRevealed) return undefined;
    const timer = window.setTimeout(() => setLetterRevealed(true), 720);
    return () => window.clearTimeout(timer);
  }, [opened, letterRevealed]);

  useEffect(() => {
    if (!letterRevealed) return undefined;
    let index = 0;
    const timer = window.setInterval(() => {
      index = Math.min(index + 4, letter.length);
      setVisibleText(letter.slice(0, index));
      if (index >= letter.length) window.clearInterval(timer);
    }, 22);
    return () => window.clearInterval(timer);
  }, [letterRevealed, letter]);

  return (
    <section className="mission-page page-enter">
      <MissionHeading number="04" title="A Message From The Heart" onBack={onBack} />
      {!letterRevealed ? (
        <div className="letter-stage">
          <p className="mission-lead">There is something I have been wanting to tell you.</p>
          <button className={`envelope ${opened ? 'is-open' : ''}`} onClick={() => setOpened(true)} aria-label="Open your letter" disabled={opened}>
            <span className="envelope-back" /><span className="envelope-paper"><span>For you, with all my heart</span></span>
            <span className="envelope-flap" /><span className="envelope-front" /><span className="envelope-heart">♥</span>
          </button>
          <span className="envelope-hint">TAP TO OPEN YOUR LETTER</span>
        </div>
      ) : (
        <div className="letter-open-layout">
          <div className="letter-glow-hearts" aria-hidden="true">♡　♥　♡</div>
          <article className="love-letter">
            <span className="letter-topline">A LETTER, WRITTEN JUST FOR YOU</span>
            <div className="letter-copy">{visibleText}<span className="typing-cursor">▍</span></div>
            {visibleText.length === letter.length && <div className="letter-actions"><p>All my love, always. <span>♥</span></p><button className="button button-primary" onClick={onComplete}>{completed ? 'MISSION CLEARED ✓' : 'KEEP THIS LETTER SAFE'} <span>→</span></button></div>}
          </article>
        </div>
      )}
    </section>
  );
}
