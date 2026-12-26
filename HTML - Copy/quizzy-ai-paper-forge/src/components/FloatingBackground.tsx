import React from 'react';

/**
 * Ambient animated gradient mesh + subtle architectural dot grid.
 * Uses GPU-accelerated transform keyframes and respects dark/light themes
 * as well as prefers-reduced-motion.
 */
const FloatingBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
      aria-hidden="true"
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(hsl(var(--muted-foreground) / 0.25) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient gradient orbs */}
      <div
        className="animate-orb-1 absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full blur-3xl opacity-25 dark:opacity-20"
        style={{
          background:
            'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)',
        }}
      />
      <div
        className="animate-orb-2 absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full blur-3xl opacity-20 dark:opacity-15"
        style={{
          background:
            'radial-gradient(circle, #3b82f6 0%, transparent 70%)',
        }}
      />
      <div
        className="animate-orb-3 absolute -bottom-28 left-1/3 h-[380px] w-[380px] rounded-full blur-3xl opacity-20 dark:opacity-15"
        style={{
          background:
            'radial-gradient(circle, #8b5cf6 0%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default FloatingBackground;
