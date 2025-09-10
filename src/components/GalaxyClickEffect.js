import React, { useEffect, useState } from 'react';

const GalaxyClickEffect = () => {
  const [effects, setEffects] = useState([]);

  useEffect(() => {
    let effectId = 0;

    const createGalaxyEffect = (x, y) => {
      const id = effectId++;
      const newEffect = {
        id,
        x,
        y,
        timestamp: Date.now()
      };

      setEffects(prev => [...prev, newEffect]);

      // Remove effect after animation completes
      setTimeout(() => {
        setEffects(prev => prev.filter(effect => effect.id !== id));
      }, 1000);
    };

    const handleClick = (e) => {
      // Don't create effects on button clicks or interactive elements
      if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input') || e.target.closest('textarea')) {
        return;
      }

      createGalaxyEffect(e.clientX, e.clientY);
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <>
      {effects.map(effect => (
        <div
          key={effect.id}
          className="galaxy-click-effect"
          style={{
            left: effect.x,
            top: effect.y
          }}
        >
          {/* Main Galaxy Center */}
          <div className="galaxy-center"></div>
          
          {/* Cosmic Ripple */}
          <div className="cosmic-ripple"></div>
          
          {/* Star Particles */}
          <div className="star-particle"></div>
          <div className="star-particle"></div>
          <div className="star-particle"></div>
          <div className="star-particle"></div>
          <div className="star-particle"></div>
          <div className="star-particle"></div>
        </div>
      ))}
    </>
  );
};

export default GalaxyClickEffect;