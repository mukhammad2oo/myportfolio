import React, { useEffect, useState } from 'react';

export function CustomCursor({ isHolding }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target;
      if (target && target.closest('a, button, input, textarea, select, [data-interactive="true"]')) {
        setHoverInteractive(true);
      } else {
        setHoverInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      {/* Outer ring */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-150"
        style={{
          width: isHolding ? 54 : hoverInteractive ? 36 : 24,
          height: isHolding ? 54 : hoverInteractive ? 36 : 24,
          borderColor: isHolding
            ? 'rgba(255, 46, 34, 0.9)'
            : hoverInteractive
            ? 'rgba(255, 46, 34, 0.7)'
            : 'rgba(255, 46, 34, 0.45)',
          backgroundColor: isHolding ? 'rgba(255, 46, 34, 0.12)' : 'transparent',
        }}
      />
      {/* Core red dot */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2E22] transition-transform duration-150"
        style={{
          width: 6,
          height: 6,
          transform: `translate(-50%, -50%) scale(${isHolding ? 1.5 : 1})`,
          boxShadow: '0 0 12px rgba(255, 46, 34, 0.9)',
        }}
      />
    </div>
  );
}
