import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GameEngine } from '../game/GameEngine';
import { useKeyboardControls } from './useKeyboardControls';

/**
 * Menghubungkan GameEngine (canvas) dengan state React.
 * status: 'intro' → 'playing' → 'finished'
 */
export function useGame() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  const [status, setStatus] = useState('intro');
  const [giftCount, setGiftCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [sign, setSign] = useState(null);
  const [musicOn, setMusicOn] = useState(true);

  useEffect(() => {
    const engine = new GameEngine(canvasRef.current, {
      onGiftsChange: setGiftCount,
      onProgress: setProgress,
      onSign: setSign,
      onFinish: () => setStatus('finished'),
    });
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  useKeyboardControls(engineRef);

  const start = useCallback(() => {
    engineRef.current?.start();
    setStatus('playing');
  }, []);

  const restart = useCallback(() => {
    engineRef.current?.restart();
    setStatus('playing');
  }, []);

  const toggleMusic = useCallback(() => {
    const next = !musicOn;
    engineRef.current?.setMusic(next);
    setMusicOn(next);
  }, [musicOn]);

  /** Dipakai tombol di layar (ControlPad). */
  const controls = useMemo(
    () => ({
      press: (direction) => engineRef.current?.setKey(direction, true),
      release: (direction) => engineRef.current?.setKey(direction, false),
      jump: () => engineRef.current?.jump(),
    }),
    [],
  );

  return { canvasRef, status, giftCount, progress, sign, musicOn, start, restart, toggleMusic, controls };
}
