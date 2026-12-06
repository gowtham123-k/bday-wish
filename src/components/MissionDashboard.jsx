import config from '../config/config.js';

export default function MissionDashboard({ completedMissions, onSelectMission }) {
  const progress = Math.round((completedMissions.length / config.missions.length) * 100);

  return (
    <section className="dashboard page-enter">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">CLASSIFIED · YOUR PRIVATE UNIVERSE</p>
          <h1>The mission <em>is yours.</em></h1>
          <p className="dashboard-copy">{config.missions.length} little doors. Pieces of my heart. Take them in your own time.</p>
        </div>
        <div className="progress-card">
          <div className="progress-meta"><span>MISSION PROGRESS</span><strong>{completedMissions.length} / {config.missions.length}</strong></div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <small>{progress === 100 ? 'ALL SECRETS UNLOCKED' : `${progress}% OF THE UNIVERSE DISCOVERED`}</small>
        </div>
      </header>
      <div className="mission-grid">
        {config.missions.map((mission, index) => {
          const unlocked = index === 0 || completedMissions.includes(index - 1);
          const completed = completedMissions.includes(index);
          return (
            <button
              className={`mission-card ${unlocked ? 'is-unlocked' : 'is-locked'} ${completed ? 'is-completed' : ''}`}
              key={mission.title}
              disabled={!unlocked}
              onClick={() => onSelectMission(index)}
            >
              <span className="mission-card-top"><span>MISSION 0{index + 1}</span><span className="mission-status">{completed ? 'CLEARED ✓' : unlocked ? 'AVAILABLE ↗' : 'LOCKED ···'}</span></span>
              <span className="mission-icon">{completed ? '✓' : unlocked ? mission.icon : '⌑'}</span>
              <span className="mission-card-title">{mission.title}</span>
              <span className="mission-card-copy">{unlocked ? mission.subtitle : 'Complete the previous mission to reveal this one.'}</span>
              <span className="mission-card-bottom">{completed ? 'PLAY AGAIN' : unlocked ? 'OPEN MISSION' : 'ACCESS RESTRICTED'} <span>→</span></span>
            </button>
          );
        })}
      </div>
      <div className="dashboard-note"><span className="note-star">✦</span><span>There is no timer on love. Explore at your own pace.</span></div>
    </section>
  );
}
