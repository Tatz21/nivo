'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

/**
 * 100% Royalty-Free NCS-Style Melodic EDM Loop Engine.
 * Synthesizes a 128 BPM 4-bar progressive EDM loop (punchy kick, clap,
 * offbeat hats, sidechained supersaw chords, sub-bass, and melodic pluck lead)
 * in real time via Web Audio API, with scroll-reactive filter sweeps.
 */
export default function ScrollAudioEngine() {
  const [isPlaying, setIsPlaying] = useState(false);
  const volume = 0.3;

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const sidechainGainRef = useRef<GainNode | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const schedulerTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const nextNoteTimeRef = useRef(0);
  const currentStepRef = useRef(0);
  const isPlayingRef = useRef(false);

  // 128 BPM 16th-note grid (64 steps = 4 bars)
  const BPM = 128;
  const STEP_TIME = 60 / BPM / 4; // ~0.1171875s per 16th note
  const TOTAL_STEPS = 64;

  // Classic uplifting NCS Progressive House progression: F#m -> D -> A -> E
  const BAR_CHORDS: { bass: number; chord: number[] }[] = [
    { bass: 92.5, chord: [185.0, 220.0, 277.18, 369.99] },   // F#m
    { bass: 73.42, chord: [146.83, 220.0, 293.66, 369.99] }, // D
    { bass: 110.0, chord: [220.0, 277.18, 329.63, 440.0] },  // A
    { bass: 82.41, chord: [164.81, 246.94, 329.63, 415.3] }, // E
  ];

  // Melodic EDM pluck hook across 16 steps per bar (0 = rest)
  const LEAD_PATTERN: number[][] = [
    // Bar 1 (F#m)
    [739.99, 0, 659.25, 0, 554.37, 0, 659.25, 739.99, 0, 554.37, 0, 440.0, 554.37, 0, 659.25, 0],
    // Bar 2 (D)
    [739.99, 0, 659.25, 0, 587.33, 0, 659.25, 739.99, 0, 880.0, 0, 739.99, 659.25, 0, 587.33, 0],
    // Bar 3 (A)
    [880.0, 0, 830.61, 0, 659.25, 0, 830.61, 880.0, 0, 659.25, 0, 554.37, 659.25, 0, 830.61, 0],
    // Bar 4 (E)
    [659.25, 0, 587.33, 0, 493.88, 0, 587.33, 659.25, 0, 830.61, 0, 659.25, 587.33, 0, 493.88, 0],
  ];

  const createNoiseBuffer = (ctx: AudioContext) => {
    const bufferSize = ctx.sampleRate * 0.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  };

  const initAudio = useCallback(() => {
    if (audioCtxRef.current) return audioCtxRef.current;

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;

    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volume, ctx.currentTime);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Master EDM low-pass filter (opens on scroll)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, ctx.currentTime);
    filter.Q.setValueAtTime(1.4, ctx.currentTime);
    filter.connect(masterGain);
    filterRef.current = filter;

    // Sidechain ducking bus for chords & bass
    const sidechain = ctx.createGain();
    sidechain.gain.setValueAtTime(1, ctx.currentTime);
    sidechain.connect(filter);
    sidechainGainRef.current = sidechain;

    noiseBufferRef.current = createNoiseBuffer(ctx);

    return ctx;
  }, [volume]);

  const triggerKick = (ctx: AudioContext, master: GainNode, time: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.085);

    gain.gain.setValueAtTime(0.85, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.24);

    osc.connect(gain);
    gain.connect(master);
    osc.start(time);
    osc.stop(time + 0.25);

    // Sidechain pump on chords & bass bus
    if (sidechainGainRef.current) {
      const sc = sidechainGainRef.current.gain;
      sc.cancelScheduledValues(time);
      sc.setValueAtTime(0.22, time);
      sc.exponentialRampToValueAtTime(1.0, time + STEP_TIME * 3.2);
    }
  };

  const triggerClap = (ctx: AudioContext, filter: BiquadFilterNode, time: number) => {
    if (!noiseBufferRef.current) return;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBufferRef.current;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1350, time);
    bp.Q.setValueAtTime(0.9, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);

    noise.connect(bp);
    bp.connect(gain);
    gain.connect(filter);
    noise.start(time);
    noise.stop(time + 0.15);
  };

  const triggerHat = (ctx: AudioContext, filter: BiquadFilterNode, time: number, open: boolean) => {
    if (!noiseBufferRef.current) return;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBufferRef.current;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(7500, time);

    const gain = ctx.createGain();
    const dur = open ? 0.09 : 0.038;
    gain.gain.setValueAtTime(open ? 0.16 : 0.09, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    noise.connect(hp);
    hp.connect(gain);
    gain.connect(filter);
    noise.start(time);
    noise.stop(time + dur + 0.01);
  };

  const triggerSupersawChord = (
    ctx: AudioContext,
    bus: GainNode,
    freqs: number[],
    time: number,
    duration: number
  ) => {
    freqs.forEach((f) => {
      [-9, 9].forEach((detune) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, time);
        osc.detune.setValueAtTime(detune, time);

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(0.045, time + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

        osc.connect(gain);
        gain.connect(bus);
        osc.start(time);
        osc.stop(time + duration + 0.02);
      });
    });
  };

  const triggerBass = (ctx: AudioContext, bus: GainNode, freq: number, time: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.32, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, time + STEP_TIME * 1.8);

    osc.connect(gain);
    gain.connect(bus);
    osc.start(time);
    osc.stop(time + STEP_TIME * 1.9);
  };

  const triggerLeadPluck = (
    ctx: AudioContext,
    filter: BiquadFilterNode,
    freq: number,
    time: number
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.11, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + STEP_TIME * 1.7);

    osc.connect(gain);
    gain.connect(filter);
    osc.start(time);
    osc.stop(time + STEP_TIME * 1.8);
  };

  const scheduleStep = useCallback(
    (step: number, time: number) => {
      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      const filter = filterRef.current;
      const scBus = sidechainGainRef.current;
      if (!ctx || !master || !filter || !scBus) return;

      const bar = Math.floor(step / 16) % 4;
      const stepInBar = step % 16;
      const harmony = BAR_CHORDS[bar];

      // 4-on-the-floor kick
      if (stepInBar % 4 === 0) {
        triggerKick(ctx, master, time);
      }

      // Clap on beats 2 & 4
      if (stepInBar === 4 || stepInBar === 12) {
        triggerClap(ctx, filter, time);
      }

      // Offbeat open hat + 16th groove
      if (stepInBar % 4 === 2) {
        triggerHat(ctx, filter, time, true);
      } else if (stepInBar % 2 === 1) {
        triggerHat(ctx, filter, time, false);
      }

      // Supersaw chords at bar start and half-bar
      if (stepInBar === 0 || stepInBar === 8) {
        triggerSupersawChord(ctx, scBus, harmony.chord, time, STEP_TIME * 7.8);
      }

      // Driving offbeat EDM bass
      if (stepInBar % 2 === 0) {
        triggerBass(ctx, scBus, harmony.bass, time);
      }

      // Melodic NCS pluck hook
      const leadFreq = LEAD_PATTERN[bar][stepInBar];
      if (leadFreq > 0) {
        triggerLeadPluck(ctx, filter, leadFreq, time);
      }
    },
    []
  );

  const startSound = useCallback(() => {
    const ctx = initAudio();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    if (schedulerTimerRef.current) {
      clearInterval(schedulerTimerRef.current);
    }

    currentStepRef.current = 0;
    nextNoteTimeRef.current = ctx.currentTime + 0.05;
    isPlayingRef.current = true;
    setIsPlaying(true);

    // Lookahead scheduler for tight EDM timing
    schedulerTimerRef.current = setInterval(() => {
      const audioCtx = audioCtxRef.current;
      if (!audioCtx || !isPlayingRef.current) return;

      while (nextNoteTimeRef.current < audioCtx.currentTime + 0.15) {
        scheduleStep(currentStepRef.current, nextNoteTimeRef.current);
        nextNoteTimeRef.current += STEP_TIME;
        currentStepRef.current = (currentStepRef.current + 1) % TOTAL_STEPS;
      }
    }, 25);
  }, [initAudio, scheduleStep, STEP_TIME]);

  const stopSound = useCallback(() => {
    isPlayingRef.current = false;
    if (schedulerTimerRef.current) {
      clearInterval(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const toggleAudio = () => {
    if (isPlaying) {
      stopSound();
    } else {
      startSound();
    }
  };

  // Scroll Reaction: Open EDM filter cutoff & energy on scroll
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const delta = Math.abs(currentY - lastScrollY);
          lastScrollY = currentY;

          if (audioCtxRef.current && filterRef.current && isPlaying) {
            const ctx = audioCtxRef.current;
            const boost = Math.min(delta * 60, 4200);
            const targetFreq = Math.min(2400 + boost, 7200);

            filterRef.current.frequency.cancelScheduledValues(ctx.currentTime);
            filterRef.current.frequency.setTargetAtTime(targetFreq, ctx.currentTime, 0.08);

            if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
            scrollTimeoutRef.current = setTimeout(() => {
              if (filterRef.current && audioCtxRef.current) {
                filterRef.current.frequency.setTargetAtTime(
                  2400,
                  audioCtxRef.current.currentTime,
                  0.45
                );
              }
            }, 160);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      stopSound();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopSound]);

  return (
    <div className="fixed bottom-24 md:bottom-5 right-4 md:right-5 z-40 select-none">
      <div className="relative group">
        <button
          type="button"
          onClick={toggleAudio}
          className={`flex items-center gap-2 px-3 py-2 rounded-full border backdrop-blur-md shadow-xl transition-all duration-300 cursor-pointer ${
            isPlaying
              ? 'bg-zinc-950/90 dark:bg-white/10 text-white border-red-500/50 shadow-red-950/20'
              : 'bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-white/10 hover:border-red-500/30'
          }`}
          aria-label={isPlaying ? 'Mute NCS EDM scroll loop' : 'Play NCS EDM scroll loop'}
          title="Royalty-free 128 BPM NCS-style EDM loop (reacts to scroll)"
        >
          {isPlaying ? (
            <>
              <div className="flex items-center gap-0.5 h-3.5 w-4.5 justify-center">
                <span className="w-0.5 bg-red-500 rounded-full animate-[pulse_0.45s_ease-in-out_infinite] h-3" />
                <span className="w-0.5 bg-red-400 rounded-full animate-[pulse_0.65s_ease-in-out_infinite_0.15s] h-2" />
                <span className="w-0.5 bg-red-600 rounded-full animate-[pulse_0.4s_ease-in-out_infinite_0.3s] h-3.5" />
              </div>
              <span className="text-[11px] font-semibold tracking-tight text-white dark:text-zinc-100 hidden sm:inline">
                NCS EDM Loop
              </span>
              <Volume2 className="w-3.5 h-3.5 text-red-500" />
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-zinc-400 group-hover:text-red-500 transition-colors" />
              <span className="text-[11px] font-medium tracking-tight text-zinc-600 dark:text-zinc-400 hidden sm:inline">
                EDM Audio: Off
              </span>
            </>
          )}
        </button>

        <div className="hidden md:block absolute bottom-full right-0 mb-2 w-60 p-2.5 rounded-xl bg-zinc-900 text-white text-[11px] shadow-2xl border border-white/10 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
          <div className="flex items-center gap-1.5 font-bold text-red-400 pb-1">
            <Sparkles className="w-3 h-3" />
            <span>NCS-Style EDM Loop (128 BPM)</span>
          </div>
          <p className="text-zinc-300 text-[10px] leading-relaxed">
            Royalty-free melodic progressive EDM loop with sidechained supersaws and scroll-reactive filter sweeps.
          </p>
        </div>
      </div>
    </div>
  );
}
