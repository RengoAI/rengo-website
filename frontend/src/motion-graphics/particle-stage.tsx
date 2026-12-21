import { useMotionEnabled } from "@/motion";
import { useEffect, useRef } from "react";
import {
  type EngineStats,
  type Framing,
  ParticleEngine,
  type ParticleVersion,
} from "./engine";
import { type ParticlePalette, particlePalette } from "./palette";

type ParticleStageProps = {
  version: ParticleVersion;
  palette?: ParticlePalette;
  /** False freezes the graphic on its current frame. */
  playing?: boolean;
  /** Time scale; 1 is the version's own pacing. */
  speed?: number;
  /** Where the graphic sits; defaults to centred at full size. */
  framing?: Framing;
  /** Called about twice a second with frame timings, for prototyping. */
  onStats?: (stats: EngineStats) => void;
};

/**
 * A particle graphic that absolutely fills its positioned parent. Runs only
 * while on screen and while the tab is visible; under reduced motion it draws
 * one still frame of the version's first stage.
 */
export const ParticleStage = ({
  version,
  palette = particlePalette,
  playing = true,
  speed = 1,
  framing,
  onStats,
}: ParticleStageProps) => {
  const enabled = useMotionEnabled();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const run = useRef({ visible: true, playing, enabled });
  run.current.playing = playing;
  run.current.enabled = enabled;

  const sync = () => {
    const engine = engineRef.current;
    if (!engine) return;
    const { visible, playing: p, enabled: e } = run.current;
    if (!e) engine.renderStill();
    else engine.setRunning(visible && p && !document.hidden);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new ParticleEngine(canvas, version, palette);
    engineRef.current = engine;
    engine.setSpeed(speed);
    if (framing) engine.setFraming(framing);
    sync();

    const ro = new ResizeObserver(() => engine.resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      run.current.visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => {
      engine.destroy();
      engineRef.current = null;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
    // The engine is rebuilt only for a new version; other props sync below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version]);

  useEffect(() => engineRef.current?.setPalette(palette), [palette]);
  useEffect(() => engineRef.current?.setSpeed(speed), [speed]);
  useEffect(() => {
    if (framing) engineRef.current?.setFraming(framing);
  }, [framing]);

  useEffect(sync, [playing, enabled]);

  useEffect(() => {
    if (!onStats) return;
    const id = window.setInterval(() => {
      const stats = engineRef.current?.stats();
      if (stats) onStats(stats);
    }, 500);
    return () => window.clearInterval(id);
  }, [onStats]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
};
