import React, { useEffect, useState } from 'react';

/**
 * Global layered spatial backdrop for PALRAJ.DEV.
 * Restores continuous animated ambient aurora drifting on GPU transforms while automatically
 * pausing when the browser tab is hidden.
 */
export function AuroraBackground() {
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const playState = tabHidden ? 'paused' : 'running';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060C]"
    >
      {/* Animated atmospheric aurora fields */}
      <div
        className="animate-aurora-drift absolute -top-[24%] -left-[18%] h-[78vh] w-[78vw] rounded-full"
        style={{
          animationDuration: '18s',
          animationPlayState: playState,
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, rgba(59, 130, 246, 0.08) 36%, transparent 68%)',
        }}
      />
      <div
        className="animate-aurora-drift absolute top-[6%] -right-[20%] h-[74vh] w-[70vw] rounded-full"
        style={{
          animationDuration: '23s',
          animationDelay: '-7s',
          animationDirection: 'alternate-reverse',
          animationPlayState: playState,
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(196, 181, 253, 0.06) 38%, transparent 70%)',
        }}
      />
      <div
        className="animate-aurora-drift absolute bottom-[-22%] left-[14%] h-[64vh] w-[72vw] rounded-full"
        style={{
          animationDuration: '26s',
          animationDelay: '-12s',
          animationPlayState: playState,
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.11) 0%, rgba(34, 211, 238, 0.05) 40%, transparent 70%)',
        }}
      />

      {/* Fine technical grid masked smoothly */}
      <div className="aurora-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_20%,#000_25%,transparent_100%)]" />

      {/* Subtle tactile film noise */}
      <div className="aurora-noise absolute inset-0" />
    </div>
  );
}
