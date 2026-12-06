import { useRef, useState } from 'react';

export default function MusicPlayer({ musicPath }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [message, setMessage] = useState('');

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    setMessage('');
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    if (!audio.src) audio.src = musicPath;
    audio.volume = muted ? 0 : volume;
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
      setMessage('Could not play the song. Check that the audio file is supported.');
    }
  }

  function changeVolume(event) {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);
    setMuted(nextVolume === 0);
    if (audioRef.current) audioRef.current.volume = nextVolume;
  }

  function toggleMute() {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audioRef.current) audioRef.current.volume = nextMuted ? 0 : volume;
  }

  return (
    <div className="music-player">
      <audio ref={audioRef} loop onEnded={() => setPlaying(false)} onError={() => {
        setPlaying(false);
        setMessage('Could not load the song. Check the audio file in public/assets/music/.');
      }} onCanPlay={() => setMessage('')} />
      <button className="music-toggle" onClick={togglePlayback} aria-label={playing ? 'Pause music' : 'Play music'}>
        <span className={playing ? 'music-bars is-playing' : 'music-bars'}><i /><i /><i /><i /></span>
        <span>{playing ? 'PAUSE' : 'OUR SONG'}</span>
      </button>
      <button className="mute-button" onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'}>{muted ? '×' : '♪'}</button>
      <input aria-label="Music volume" type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} onChange={changeVolume} />
      {message && <span className="music-message" role="status">{message}</span>}
    </div>
  );
}
