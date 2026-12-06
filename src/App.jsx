import { lazy, Suspense, useState } from 'react';
import config from './config/config.js';
import IntroScreen from './components/IntroScreen.jsx';
import MissionDashboard from './components/MissionDashboard.jsx';
import Countdown from './components/Countdown.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';

const missionComponents = [
  lazy(() => import('./missions/Mission01.jsx')),
  lazy(() => import('./missions/Mission02.jsx')),
  lazy(() => import('./missions/Mission03.jsx')),
  lazy(() => import('./missions/Mission04.jsx')),
  lazy(() => import('./missions/Mission05.jsx')),
  lazy(() => import('./missions/Mission06.jsx')),
  lazy(() => import('./missions/Mission07.jsx')),
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [activeMission, setActiveMission] = useState(null);
  const [completedMissions, setCompletedMissions] = useState([]);

  function completeMission(index) {
    setCompletedMissions((completed) => (
      completed.includes(index) ? completed : [...completed, index]
    ));
  }

  const ActiveMission = activeMission === null ? null : missionComponents[activeMission];

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain" />
      {started && <><Countdown /><MusicPlayer musicPath={config.musicPath} /></>}
      {!started ? (
        <IntroScreen onEnter={() => setStarted(true)} />
      ) : activeMission === null ? (
        <MissionDashboard
          completedMissions={completedMissions}
          onSelectMission={setActiveMission}
        />
      ) : (
        <Suspense fallback={<div className="loading-mission" role="status">OPENING YOUR SECRET WORLD…</div>}>
          <ActiveMission
            onBack={() => setActiveMission(null)}
            onComplete={() => {
              completeMission(activeMission);
              setActiveMission(activeMission < missionComponents.length - 1 ? activeMission + 1 : null);
            }}
            completed={completedMissions.includes(activeMission)}
          />
        </Suspense>
      )}
      <footer className="site-footer">
        <span>BIRTHDAY.exe</span><i>•</i><span>MADE WITH LOVE</span>
      </footer>
    </main>
  );
}
