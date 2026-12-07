'use client';

import React, { useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

export interface LiquidGlassBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Visual material tone: crystal (adapts light/dark), obsidian (always smoked dark glass), crimson (subtle red refractive tint) */
  tone?: 'crystal' | 'obsidian' | 'crimson';
  /** Maximum 3D tilt angle in degrees (default 6) */
  tiltStrength?: number;
  /** Disable 3D tilt while keeping liquid glass optics */
  staticTilt?: boolean;
  /** Inner padding utility override */
  padded?: boolean;
}

/**
 * 3D Liquid Glass Box
 * Physical glass slab with pointer-driven 3D perspective tilt,
 * specular rim catchlight, and cursor-tracking surface refraction.
 */
export function LiquidGlassBox({
  children,
  className,
  tone = 'crystal',
  tiltStrength = 6,
  staticTilt = false,
  padded = false,
  ...props
}: LiquidGlassBoxProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 25, active: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 25, active: 0 });
  const canTiltRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    canTiltRef.current = !reduced && finePointer && !staticTilt;

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [staticTilt]);

  const animateRef = useRef<() => void>(() => {});

  const scheduleFrame = useCallback(() => {
    if (frameRef.current === null) {
      frameRef.current = requestAnimationFrame(() => animateRef.current());
    }
  }, []);

  useEffect(() => {
    animateRef.current = () => {
      const el = outerRef.current;
      if (!el) return;

      const c = currentRef.current;
      const t = targetRef.current;
      const lerp = 0.14;

      c.rx += (t.rx - c.rx) * lerp;
      c.ry += (t.ry - c.ry) * lerp;
      c.gx += (t.gx - c.gx) * lerp;
      c.gy += (t.gy - c.gy) * lerp;
      c.active += (t.active - c.active) * lerp;

      el.style.setProperty('--lg-rx', `${c.rx.toFixed(3)}deg`);
      el.style.setProperty('--lg-ry', `${c.ry.toFixed(3)}deg`);
      el.style.setProperty('--lg-gx', `${c.gx.toFixed(2)}%`);
      el.style.setProperty('--lg-gy', `${c.gy.toFixed(2)}%`);
      el.style.setProperty('--lg-active', c.active.toFixed(3));

      const settled =
        Math.abs(t.rx - c.rx) < 0.01 &&
        Math.abs(t.ry - c.ry) < 0.01 &&
        Math.abs(t.gx - c.gx) < 0.05 &&
        Math.abs(t.gy - c.gy) < 0.05 &&
        Math.abs(t.active - c.active) < 0.01;

      if (!settled) {
        frameRef.current = requestAnimationFrame(() => animateRef.current());
      } else {
        frameRef.current = null;
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTiltRef.current || !outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    targetRef.current = {
      rx: (0.5 - py) * tiltStrength * 2,
      ry: (px - 0.5) * tiltStrength * 2,
      gx: px * 100,
      gy: py * 100,
      active: 1,
    };
    scheduleFrame();
  };

  const handlePointerLeave = () => {
    if (!canTiltRef.current) return;
    targetRef.current = {
      rx: 0,
      ry: 0,
      gx: 50,
      gy: 20,
      active: 0,
    };
    scheduleFrame();
  };

  const toneClasses = {
    crystal: 'liquid-glass-crystal',
    obsidian: 'liquid-glass-obsidian',
    crimson: 'liquid-glass-crimson',
  }[tone];

  return (
    <div
      ref={outerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'liquid-glass-3d group relative rounded-3xl',
        toneClasses,
        padded && 'p-6 sm:p-8',
        className
      )}
      {...props}
    >
      {/* Specular Refraction Glint Layer */}
      <div
        aria-hidden="true"
        className="liquid-glass-glint pointer-events-none absolute inset-0 rounded-[inherit] z-10"
      />

      {/* Rim Catchlight Bevel */}
      <div
        aria-hidden="true"
        className="liquid-glass-rim pointer-events-none absolute inset-0 rounded-[inherit] z-10"
      />

      {/* Foreground Content Layer with Subtle 3D Z-Lift */}
      <div className="liquid-glass-content relative z-20 h-full">
        {children}
      </div>
    </div>
  );
}

export default LiquidGlassBox;
