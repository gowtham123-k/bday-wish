import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import config from '../config/config.js';

const startupLines = [
  'INITIALIZING BIRTHDAY.exe...',
  'CONNECTING TO A SPECIAL WORLD...',
  'SECURE CHANNEL READY.',
];

export default function IntroScreen({ onEnter }) {
  const screenRef = useRef(null);
  const [pin, setPin] = useState('');
  const [pinVerified, setPinVerified] = useState(false);
  const [pinError, setPinError] = useState('');

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo('.boot-line', { opacity: 0, y: 8 }, {
        opacity: 1, y: 0, duration: 0.55, stagger: 0.68, ease: 'power2.out',
      });
      gsap.fromTo('.intro-reveal', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 1, delay: 2.45, ease: 'power3.out',
      });
    }, screenRef);
    return () => context.revert();
  }, []);

  function verifyPin(event) {
    event.preventDefault();
    if (pin === config.secretPin) {
      setPinVerified(true);
      setPinError('');
      return;
    }
    setPin('');
    setPinError('That PIN did not match. Try again.');
  }

  return (
    <section className="intro-screen" ref={screenRef}>
      <div className="intro-orbit orbit-a" />
      <div className="intro-orbit orbit-b" />
      <div className="intro-core"><span>♥</span></div>
      <div className="boot-console" aria-label="System initialization">
        {startupLines.map((line, index) => (
          <p className="boot-line" key={line}>
            <span className="console-index">0{index + 1}</span> {line}
          </p>
        ))}
      </div>
      <div className="intro-reveal">
        <p className="eyebrow">A PRIVATE UNIVERSE · EST. 2026</p>
        <h1>Someone has created<br />a <em>secret world</em> just for you.</h1>
        <p className="intro-subtitle">A little journey through the things words can never quite say.</p>
        {!pinVerified ? (
          <form className="pin-form" onSubmit={verifyPin}>
            <label htmlFor="secret-pin">A LITTLE SECRET CODE, JUST FOR YOU</label>
            <div className="pin-input-row">
              <input
                autoComplete="off"
                id="secret-pin"
                inputMode="numeric"
                maxLength={4}
                onChange={(event) => {
                  setPin(event.target.value.replace(/\D/g, '').slice(0, 4));
                  setPinError('');
                }}
                pattern="[0-9]{4}"
                placeholder="· · · ·"
                required
                type="password"
                value={pin}
                aria-describedby={pinError ? 'pin-feedback' : undefined}
                aria-invalid={Boolean(pinError)}
              />
              <button className="button button-primary" type="submit">UNLOCK <span>→</span></button>
            </div>
            <span className={`pin-feedback ${pinError ? 'has-error' : ''}`} id="pin-feedback" role={pinError ? 'alert' : 'status'}>
              {pinError || 'ENTER YOUR 4-DIGIT SECRET PIN'}
            </span>
          </form>
        ) : (
          <div className="pin-success">
            <p className="pin-granted">ACCESS GRANTED <span>✓</span></p>
            <button className="button button-primary enter-button" onClick={onEnter}>
              ENTER THE UNKNOWN <span>↗</span>
            </button>
          </div>
        )}
      </div>
      <div className="intro-bottom"><span>SECURE CONNECTION ESTABLISHED</span><span>♥ &nbsp; ONLY FOR YOU</span></div>
    </section>
  );
}
