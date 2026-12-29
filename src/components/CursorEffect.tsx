import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export function CursorEffect() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 260, damping: 26, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 260, damping: 26, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select')
      );
      setHoveringInteractive(interactive);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const handleClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('click', handleClick, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('click', handleClick);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Smooth Spring Outer Glowing Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hoveringInteractive ? 1.55 : 1,
          borderColor: hoveringInteractive
            ? 'rgba(249, 168, 212, 0.95)'
            : 'rgba(56, 189, 248, 0.8)',
          boxShadow: hoveringInteractive
            ? '0 0 26px rgba(249, 168, 212, 0.5)'
            : '0 0 20px rgba(56, 189, 248, 0.38)',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border-[1.75px] bg-transparent"
      />

      {/* Crisp Inner Precision Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hoveringInteractive ? 0.55 : 1,
          backgroundColor: hoveringInteractive ? '#fb923c' : '#facc15',
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full shadow-[0_0_12px_rgba(250,204,21,0.85)]"
      />

      {/* Click Graphic Ripple Bursts */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ opacity: 0.8, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            style={{
              left: r.x,
              top: r.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="fixed h-10 w-10 rounded-full border border-pink-300/90 shadow-[0_0_18px_rgba(251,146,60,0.45)]"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
