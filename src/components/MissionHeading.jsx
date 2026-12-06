export default function MissionHeading({ number, title, onBack }) {
  return (
    <header className="mission-heading">
      <button className="back-button" onClick={onBack}>← <span>MISSIONS</span></button>
      <div><p className="eyebrow">SECRET MISSION {number}</p><h1>{title}</h1></div>
      <span className="heading-mark">B.exe <i>♥</i></span>
    </header>
  );
}
