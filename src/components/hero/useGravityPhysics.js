import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';

const { Engine, World, Bodies, Body, Sleeping } = Matter;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Computes responsive scale factor so all 12 spheres pack comfortably
 * on both 320px mobile screens and desktop hero widths.
 */
function computeScale(width) {
  if (!width) return 1;
  if (width < 340) return 0.7;
  if (width < 440) return 0.78;
  if (width < 560) return 0.86;
  return 1;
}

/**
 * Deterministic organic pile layout used as fallback when prefers-reduced-motion is enabled.
 */
function applyStaticSettledLayout(balls, scale, width, height, ballNodeRefs, contentRefs) {
  let cursorX = 18;
  let rowBottom = height - 8;
  let maxRowHeight = 0;

  balls.forEach((ball, index) => {
    const r = ball.radius * scale;
    const d = r * 2;
    if (cursorX + d > width - 12) {
      cursorX = 22 + (index % 2) * 14;
      rowBottom -= maxRowHeight * 0.84;
      maxRowHeight = 0;
    }

    const cx = clamp(cursorX + r, r + 6, width - r - 6);
    const cy = clamp(rowBottom - r, r + 6, height - r - 6);
    cursorX += d + 6;
    maxRowHeight = Math.max(maxRowHeight, d);

    const node = ballNodeRefs.current[ball.id];
    if (node) {
      node.style.transform = `translate3d(${(cx - r).toFixed(1)}px, ${(cy - r).toFixed(1)}px, 0)`;
    }
    const content = contentRefs.current[ball.id];
    if (content) {
      const tilt = ((index % 3) - 1) * 0.08;
      content.style.transform = `rotate(${tilt}rad)`;
    }
  });
}

export function useGravityPhysics({ containerRef, balls, ballNodeRefs }) {
  const [scale, setScale] = useState(1);
  const scaleRef = useRef(1);
  const contentRefs = useRef({});
  const sphereRefs = useRef({});

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    // Cache inner rotating content & sphere elements
    balls.forEach((ball) => {
      const node = ballNodeRefs.current[ball.id];
      if (node) {
        contentRefs.current[ball.id] = node.querySelector('[data-ball-content]');
        sphereRefs.current[ball.id] = node.querySelector('.tech-ball-sphere');
      }
    });

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = container.clientWidth || 560;
    let height = container.clientHeight || 500;
    let currentScale = computeScale(width);
    scaleRef.current = currentScale;
    setScale(currentScale);

    if (reducedMotionQuery.matches) {
      applyStaticSettledLayout(balls, currentScale, width, height, ballNodeRefs, contentRefs);
      const roStatic = new ResizeObserver((entries) => {
        const rect = entries[0]?.contentRect;
        if (!rect || !rect.width || !rect.height) return;
        const nextScale = computeScale(rect.width);
        scaleRef.current = nextScale;
        setScale(nextScale);
        applyStaticSettledLayout(balls, nextScale, rect.width, rect.height, ballNodeRefs, contentRefs);
      });
      roStatic.observe(container);
      return () => roStatic.disconnect();
    }

    // Create Matter.js physics world (sleep enabled after initial drop settles)
    const engine = Engine.create({
      enableSleeping: false,
      positionIterations: 8,
      velocityIterations: 6,
    });
    engine.gravity.x = 0;
    engine.gravity.y = 1.0;

    const wallThickness = 120;
    const wallOptions = {
      isStatic: true,
      restitution: 0.72,
      friction: 0.12,
      render: { visible: false },
    };

    let floor = Bodies.rectangle(
      width / 2,
      height + wallThickness / 2,
      width + wallThickness * 2,
      wallThickness,
      wallOptions
    );
    let ceiling = Bodies.rectangle(
      width / 2,
      -wallThickness / 2,
      width + wallThickness * 2,
      wallThickness,
      wallOptions
    );
    let leftWall = Bodies.rectangle(
      -wallThickness / 2,
      height / 2,
      wallThickness,
      height + wallThickness * 2,
      wallOptions
    );
    let rightWall = Bodies.rectangle(
      width + wallThickness / 2,
      height / 2,
      wallThickness,
      height + wallThickness * 2,
      wallOptions
    );

    const bodyMap = new Map();
    const bodyList = [];

    // Spawn all 12 spheres cleanly without overlaps so gravity pulls every single ball downward
    const cols = 4;
    const maxR = 44 * currentScale;
    const rowStep = maxR * 2 + 10;
    const usableW = Math.max(width - maxR * 2 - 36, 80);

    balls.forEach((ball, index) => {
      const r = ball.radius * currentScale;
      const col = index % cols;
      const row = Math.floor(index / cols);
      const x = clamp(maxR + 18 + (col / (cols - 1)) * usableW + ((index % 2 === 0 ? 1 : -1) * 4), r + 10, width - r - 10);
      const y = clamp(r + 12 + row * rowStep, r + 10, height * 0.62);

      const body = Bodies.circle(x, y, r, {
        restitution: 0.72,
        friction: 0.08,
        frictionAir: 0.02,
        frictionStatic: 0.25,
        density: 0.0022,
        slop: 0.01,
        sleepThreshold: 75,
        label: ball.id,
      });

      Body.setVelocity(body, {
        x: (index % 2 === 0 ? 1 : -1) * (0.45 + (index % 3) * 0.3),
        y: 0.7 + (index % 3) * 0.35,
      });
      Body.setAngularVelocity(body, (index % 2 === 0 ? 1 : -1) * 0.025);

      bodyMap.set(ball.id, { body, ball, baseRadius: ball.radius, currentRadius: r });
      bodyList.push(body);
    });

    World.add(engine.world, [floor, ceiling, leftWall, rightWall, ...bodyList]);

    // Trigger elastic CSS wobble without React state updates
    const triggerWobble = (id) => {
      const sphere = sphereRefs.current[id];
      if (!sphere) return;
      sphere.classList.remove('is-wobbling');
      // Force reflow briefly only when triggered discretely on hover/click
      void sphere.offsetWidth;
      sphere.classList.add('is-wobbling');
    };

    // Wake nearby sleeping balls when one is disturbed
    const wakeNeighbors = (sourceBody, extraRadius = 48) => {
      for (const b of bodyList) {
        if (b === sourceBody) continue;
        const dx = b.position.x - sourceBody.position.x;
        const dy = b.position.y - sourceBody.position.y;
        const minDist = (b.circleRadius || 40) + (sourceBody.circleRadius || 40) + extraRadius;
        if (dx * dx + dy * dy <= minDist * minDist) {
          Sleeping.set(b, false);
        }
      }
    };

    // Interaction state (refs only — zero React re-renders)
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = null;
    let lastTime = performance.now();
    let lastHoveredId = null;
    let lastPointer = { x: -999, y: -999, speed: 0 };

    let dragState = null; // { id, body, node, pointerId, startX, startY, startTime, targetX, targetY, samples }

    const getLocalCoords = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const findBodyAt = (x, y, extraPadding = 4) => {
      for (let i = bodyList.length - 1; i >= 0; i--) {
        const body = bodyList[i];
        const r = (body.circleRadius || 36) + extraPadding;
        const dx = x - body.position.x;
        const dy = y - body.position.y;
        if (dx * dx + dy * dy <= r * r) {
          return body;
        }
      }
      return null;
    };

    const handlePointerDown = (e) => {
      const { x, y } = getLocalCoords(e.clientX, e.clientY);
      const hitBody = findBodyAt(x, y, e.pointerType === 'touch' ? 10 : 4);
      if (!hitBody) return;

      const node = ballNodeRefs.current[hitBody.label];
      if (node && node.setPointerCapture) {
        try {
          node.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unsupported
        }
      }
      node?.classList.add('is-dragging');

      Sleeping.set(hitBody, false);
      wakeNeighbors(hitBody, 36);

      const now = performance.now();
      dragState = {
        id: hitBody.label,
        body: hitBody,
        node,
        pointerId: e.pointerId,
        startX: x,
        startY: y,
        startTime: now,
        targetX: x,
        targetY: y,
        samples: [{ x, y, t: now }],
      };
    };

    const handlePointerMove = (e) => {
      const { x, y } = getLocalCoords(e.clientX, e.clientY);
      const now = performance.now();

      if (dragState && e.pointerId === dragState.pointerId) {
        dragState.targetX = x;
        dragState.targetY = y;
        dragState.samples.push({ x, y, t: now });
        // Keep only recent samples within last 90ms
        while (dragState.samples.length > 2 && now - dragState.samples[0].t > 90) {
          dragState.samples.shift();
        }
        return;
      }

      // Hover & scatter interactions (mouse / fine pointer)
      const dxMove = x - lastPointer.x;
      const dyMove = y - lastPointer.y;
      const moveSpeed = lastPointer.x < 0 ? 0 : Math.hypot(dxMove, dyMove);
      lastPointer = { x, y, speed: moveSpeed };

      const directBody = findBodyAt(x, y, 2);
      if (directBody && directBody.label !== lastHoveredId) {
        lastHoveredId = directBody.label;
        Sleeping.set(directBody, false);
        wakeNeighbors(directBody, 30);

        const dx = directBody.position.x - x;
        const pushDir = dx === 0 ? (Math.random() > 0.5 ? 1 : -1) : Math.sign(dx);
        const hopVy = -4.6 - Math.random() * 2.2;
        const hopVx = clamp(pushDir * (2.2 + moveSpeed * 0.08), -7.5, 7.5);

        Body.setVelocity(directBody, {
          x: directBody.velocity.x * 0.35 + hopVx,
          y: Math.min(directBody.velocity.y, 0) + hopVy,
        });
        Body.setAngularVelocity(directBody, pushDir * (0.06 + Math.random() * 0.06));
        triggerWobble(directBody.label);
      } else if (!directBody) {
        lastHoveredId = null;
      }

      // Gentle scatter through pile when moving cursor nearby
      if (moveSpeed > 1.5) {
        for (const body of bodyList) {
          if (body === directBody) continue;
          const r = body.circleRadius || 36;
          const dx = body.position.x - x;
          const dy = body.position.y - y;
          const dist = Math.hypot(dx, dy);
          const influence = r + 34;
          if (dist > 0.01 && dist < influence) {
            Sleeping.set(body, false);
            const strength = ((influence - dist) / influence) * Math.min(moveSpeed * 0.06, 1.35);
            Body.setVelocity(body, {
              x: clamp(body.velocity.x + (dx / dist) * strength, -9, 9),
              y: clamp(body.velocity.y + (dy / dist) * strength - 0.35, -9, 9),
            });
          }
        }
      }
    };

    const finishDrag = (e) => {
      if (!dragState) return;
      if (e && dragState.pointerId !== undefined && e.pointerId !== dragState.pointerId) return;

      const { body, node, id, startX, startY, startTime, samples } = dragState;
      node?.classList.remove('is-dragging');
      if (node && node.releasePointerCapture && e?.pointerId !== undefined) {
        try {
          if (node.hasPointerCapture(e.pointerId)) {
            node.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release errors
        }
      }

      const now = performance.now();
      const lastSample = samples[samples.length - 1];
      const totalDist = Math.hypot(lastSample.x - startX, lastSample.y - startY);
      const elapsed = now - startTime;

      Sleeping.set(body, false);
      wakeNeighbors(body, 36);

      if (totalDist < 7 && elapsed < 260) {
        // Click / Tap -> cute hop & wobble
        Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 4.2,
          y: -7.6,
        });
        Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.14);
        triggerWobble(id);
      } else if (samples.length >= 2) {
        // Throw -> preserve release velocity
        const first = samples[0];
        const dtMs = Math.max(12, lastSample.t - first.t);
        const dtFrames = dtMs / 16.667;
        const throwVx = clamp((lastSample.x - first.x) / dtFrames, -22, 22);
        const throwVy = clamp((lastSample.y - first.y) / dtFrames, -22, 22);
        Body.setVelocity(body, { x: throwVx, y: throwVy });
        Body.setAngularVelocity(body, clamp(throwVx * 0.012, -0.22, 0.22));
      }

      dragState = null;
    };

    const handlePointerLeave = () => {
      lastHoveredId = null;
      lastPointer = { x: -999, y: -999, speed: 0 };
    };

    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    container.addEventListener('pointerleave', handlePointerLeave);

    // Pause physics when outside viewport or browser tab is hidden
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isTabVisible) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isVisible) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Responsive boundary resizing
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || !rect.width || !rect.height) return;

      const prevScale = scaleRef.current;
      width = rect.width;
      height = rect.height;
      const nextScale = computeScale(width);

      if (Math.abs(nextScale - prevScale) > 0.01) {
        const ratio = nextScale / prevScale;
        scaleRef.current = nextScale;
        setScale(nextScale);
        bodyMap.forEach((entry) => {
          Body.scale(entry.body, ratio, ratio);
          entry.currentRadius = entry.baseRadius * nextScale;
          Sleeping.set(entry.body, false);
        });
      }

      Body.setPosition(floor, { x: width / 2, y: height + wallThickness / 2 });
      Body.setPosition(ceiling, { x: width / 2, y: -wallThickness / 2 });
      Body.setPosition(leftWall, { x: -wallThickness / 2, y: height / 2 });
      Body.setPosition(rightWall, { x: width + wallThickness / 2, y: height / 2 });

      // Ensure all balls remain inside resized bounds
      for (const body of bodyList) {
        const r = body.circleRadius || 36;
        Sleeping.set(body, false);
        Body.setPosition(body, {
          x: clamp(body.position.x, r + 6, width - r - 6),
          y: clamp(body.position.y, r + 6, height - r - 6),
        });
      }
    });
    ro.observe(container);

    // 60 FPS Animation Loop with fixed 16.67ms substeps
    let accumulator = 0;
    const FIXED_STEP = 1000 / 60;
    let simElapsed = 0;

    const step = (now) => {
      rafId = requestAnimationFrame(step);
      if (!isVisible || !isTabVisible) return;

      // Skip engine stepping & DOM writes once all balls are sleeping and no drag is active
      if (!dragState && engine.enableSleeping) {
        let anyAwake = false;
        for (let i = 0; i < bodyList.length; i++) {
          if (!bodyList[i].isSleeping) {
            anyAwake = true;
            break;
          }
        }
        if (!anyAwake) {
          lastTime = now;
          return;
        }
      }

      const rawDt = Math.max(0, now - lastTime);
      lastTime = now;
      accumulator = Math.min(accumulator + rawDt, FIXED_STEP * 3);

      // Enable sleeping only after the initial drop has settled, and never allow mid-air sleeping
      if (!engine.enableSleeping && simElapsed > 2600) {
        engine.enableSleeping = true;
      }

      while (accumulator >= FIXED_STEP) {
        if (dragState) {
          const b = dragState.body;
          const r = b.circleRadius || 36;
          const tx = clamp(dragState.targetX, r + 4, width - r - 4);
          const ty = clamp(dragState.targetY, r + 4, height - r - 4);
          Sleeping.set(b, false);
          Body.setVelocity(b, {
            x: clamp((tx - b.position.x) * 0.45, -28, 28),
            y: clamp((ty - b.position.y) * 0.45 - 0.35, -28, 28),
          });
          wakeNeighbors(b, 20);
        }

        // Guard: never let any ball remain asleep in the upper half of the playground
        if (engine.enableSleeping) {
          for (const b of bodyList) {
            if (b.isSleeping && b.position.y < height * 0.48) {
              Sleeping.set(b, false);
            }
          }
        }

        Engine.update(engine, FIXED_STEP);
        accumulator -= FIXED_STEP;
        simElapsed += FIXED_STEP;
      }

      // Sync physics body coordinates directly to DOM transforms (zero React state updates)
      bodyMap.forEach(({ body, currentRadius }, id) => {
        const node = ballNodeRefs.current[id];
        if (!node) return;

        // Hard safety clamp inside bounds so balls never escape even on rapid throws
        let px = body.position.x;
        let py = body.position.y;
        const minX = currentRadius + 2;
        const maxX = width - currentRadius - 2;
        const minY = currentRadius + 2;
        const maxY = height - currentRadius - 2;

        if (px < minX || px > maxX || py < minY || py > maxY) {
          px = clamp(px, minX, maxX);
          py = clamp(py, minY, maxY);
          Body.setPosition(body, { x: px, y: py });
        }

        node.style.transform = `translate3d(${(px - currentRadius).toFixed(1)}px, ${(
          py - currentRadius
        ).toFixed(1)}px, 0)`;

        const content = contentRefs.current[id];
        if (content) {
          content.style.transform = `rotate(${body.angle.toFixed(3)}rad)`;
        }

        const sphere = sphereRefs.current[id];
        if (sphere && !body.isSleeping) {
          const sx = clamp(body.velocity.x * 0.35, -3, 3).toFixed(1);
          const sy = clamp(body.velocity.y * 0.35, -3, 3).toFixed(1);
          sphere.style.setProperty('--sheen-shift-x', `${sx}px`);
          sphere.style.setProperty('--sheen-shift-y', `${sy}px`);
        }
      });
    };

    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
      container.removeEventListener('pointerleave', handlePointerLeave);
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [containerRef, balls, ballNodeRefs]);

  return scale;
}
