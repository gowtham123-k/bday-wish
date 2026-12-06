import { useState } from 'react';
import config from '../config/config.js';
import Fireworks from '../components/Fireworks.jsx';
import MissionHeading from '../components/MissionHeading.jsx';

export default function Mission05({ onBack, onComplete, completed }) {
  const [opened, setOpened] = useState(false);
  const [videoError, setVideoError] = useState(false);

  return (
    <section className={`mission-page final-mission page-enter ${opened ? 'surprise-open' : ''}`}>
      {opened && <Fireworks />}
      <MissionHeading number="05" title="The Ultimate Surprise" onBack={onBack} />
      {!opened ? (
        <div className="gift-stage">
          <p className="mission-lead">{config.nickname}, your final surprise is waiting...</p>
          <button className="gift-box" onClick={() => setOpened(true)} aria-label="Open your birthday gift">
            <span className="gift-lid"><i /></span><span className="gift-body"><i /><b>♥</b></span><span className="gift-shadow" />
          </button>
          <span className="envelope-hint">TAP YOUR GIFT TO OPEN IT</span>
        </div>
      ) : (
        <div className="birthday-reveal">
          <div className="reveal-orbit" aria-hidden="true">♡</div>
          <div className="flying-hearts" aria-hidden="true"><span>♥</span><span>♡</span><span>♥</span><span>♡</span><span>♥</span></div>
          <p className="eyebrow">MISSION COMPLETE · MY WHOLE HEART</p>
          <h2>HAPPY BIRTHDAY,<br /><em>{config.birthdayPerson.toUpperCase()}!</em> <span>❤️</span></h2>
          <p className="final-message">{config.finalMessage}</p>
          <p className="signed-message">With Love, {config.creator} <span>❤️</span></p>
          {config.videoPath && <div className="personal-video"><video controls playsInline src={config.videoPath} onError={() => setVideoError(true)} />{videoError && <p role="status">Add your personal video at {config.videoPath}.</p>}</div>}
          <button className="button button-primary final-continue" onClick={onComplete}>{completed ? 'CELEBRATION COMPLETE ✓' : 'KEEP THIS MOMENT FOREVER'} <span>→</span></button>
        </div>
      )}
    </section>
  );
}
