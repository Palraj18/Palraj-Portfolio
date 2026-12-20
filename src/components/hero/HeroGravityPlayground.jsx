import React, { useRef } from 'react';
import { TECH_BALLS, TechnologyBall } from './TechnologyBall';
import { useGravityPhysics } from './useGravityPhysics';
import './HeroGravityPlayground.css';

export function HeroGravityPlayground() {
  const containerRef = useRef(null);
  const ballNodeRefs = useRef({});

  const scale = useGravityPhysics({
    containerRef,
    balls: TECH_BALLS,
    ballNodeRefs,
  });

  const handleWobbleEnd = (event) => {
    event.currentTarget.classList.remove('is-wobbling');
  };

  return (
    <div
      ref={containerRef}
      className="hero-gravity-playground"
      aria-label="Interactive physics playground of technology spheres. Hover, click, drag, or toss the spheres."
    >
      {/* Subtle ambient glow beneath the settled bottom pile */}
      <div aria-hidden="true" className="hero-gravity-floor-glow" />

      {TECH_BALLS.map((ball) => {
        const diameter = Math.round(ball.radius * 2 * scale);
        return (
          <TechnologyBall
            key={ball.id}
            ball={ball}
            diameter={diameter}
            onAnimationEnd={handleWobbleEnd}
            ref={(el) => {
              if (el) {
                ballNodeRefs.current[ball.id] = el;
              } else {
                delete ballNodeRefs.current[ball.id];
              }
            }}
          />
        );
      })}
    </div>
  );
}
