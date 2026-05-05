import { useState, useEffect, useCallback } from 'react';
import './App.css';
import Slide1Title from './slides/Slide1Title';
import Slide2Names from './slides/Slide2Names';
import Slide2Opening from './slides/Slide2Opening';
import Slide3WhoIsConfero from './slides/Slide3WhoIsConfero';
import Slide4VisionMission from './slides/Slide4VisionMission';
import Slide5FourFunctions from './slides/Slide5FourFunctions';
import Slide6Planning from './slides/Slide6Planning';
import Slide6_5ActionPlan from './slides/Slide6_5ActionPlan';
import Slide7Organizing from './slides/Slide7Organizing';
import Slide7_5SWOT from './slides/Slide7_5SWOT';
import Slide7_6PESTEL from './slides/Slide7_6PESTEL';
import Slide8Directing from './slides/Slide8Directing';
import Slide9Controlling from './slides/Slide9Controlling';
import Slide10Alive from './slides/Slide10Alive';
import Slide11ThankYou from './slides/Slide11ThankYou';

const SLIDES = [
  Slide1Title,
  Slide2Names,
  Slide2Opening,
  Slide3WhoIsConfero,
  Slide4VisionMission,
  Slide5FourFunctions,
  Slide6Planning,
  Slide6_5ActionPlan,
  Slide7_5SWOT,
  Slide7_6PESTEL,
  Slide7Organizing,
  Slide8Directing,
  Slide9Controlling,
  Slide10Alive,
  Slide11ThankYou,
];

const TOTAL = SLIDES.length;

export default function App() {
  const [index, setIndex] = useState(0);
  const [key, setKey] = useState(0);

  const goTo = useCallback((n) => {
    const next = Math.max(0, Math.min(TOTAL - 1, n));
    if (next !== index) {
      setIndex(next);
      setKey((k) => k + 1);
    }
  }, [index]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goTo(index + 1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goTo(index - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [index, goTo]);

  const Slide = SLIDES[index];

  return (
    <div className="deck">
      <div className="slide-wrapper" key={key}>
        <div className="slide fade-in">
          <Slide />
          <span className="slide-num">{index + 1} / {TOTAL}</span>
        </div>
      </div>
      <div className="nav">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`nav-dot${i === index ? ' active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
      <span className="nav-hint">Use arrow keys to navigate</span>
    </div>
  );
}
