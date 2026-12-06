import { useState } from 'react';
import config from '../config/config.js';
import MissionHeading from '../components/MissionHeading.jsx';

function normalize(answer) {
  return answer.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
}

export default function Mission03({ onBack, onComplete, completed }) {
  const [answer, setAnswer] = useState('');
  const [hintVisible, setHintVisible] = useState(false);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(false);

  function checkAnswer(event) {
    event.preventDefault();
    const normalized = normalize(answer);
    const accepted = [config.puzzle.answer, ...config.puzzle.acceptedAnswers].map(normalize);
    if (accepted.includes(normalized)) {
      setSolved(true);
      setWrong(false);
    } else {
      setWrong(true);
    }
  }

  return (
    <section className="mission-page page-enter">
      <MissionHeading number="03" title="The Secret Puzzle" onBack={onBack} />
      <div className="puzzle-wrap">
        <div className={`puzzle-card ${solved ? 'is-solved' : ''}`}>
          <div className="puzzle-glyph">⌘</div>
          <p className="eyebrow">A RIDDLE FROM THE HEART</p>
          <h2>{config.puzzle.question}</h2>
          <form onSubmit={checkAnswer}>
            <label className="sr-only" htmlFor="puzzle-answer">Your answer</label>
            <input id="puzzle-answer" value={answer} onChange={(event) => { setAnswer(event.target.value); setWrong(false); }} placeholder="Type your answer..." autoComplete="off" />
            {!solved && <button className="button button-primary" type="submit">UNLOCK THE CLUE <span>→</span></button>}
          </form>
          {wrong && <p className="answer-feedback is-wrong" role="alert">Not quite, my love. Try another answer.</p>}
          {solved && <p className="answer-feedback is-right">You know my heart. The next secret is yours. ♥</p>}
          {!solved && <button className="hint-button" onClick={() => setHintVisible((visible) => !visible)}>{hintVisible ? 'HIDE HINT −' : 'NEED A LITTLE HINT? +'}</button>}
          {hintVisible && !solved && <p className="hint-copy">{config.puzzle.hint}</p>}
          {solved && <button className="button button-primary puzzle-next" onClick={onComplete}>{completed ? 'MISSION CLEARED ✓' : 'OPEN THE NEXT SECRET'} <span>→</span></button>}
        </div>
      </div>
    </section>
  );
}
