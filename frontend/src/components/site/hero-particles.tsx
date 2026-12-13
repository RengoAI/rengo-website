import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { MotionToggle, useHeroMotion } from "@/components/site/hero-motion";
import { StillDots } from "@/components/site/statement-band";
import { Box } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import fragment from "./hero-particles.frag?raw";
import vertex from "./hero-particles.vert?raw";

type Variant = "landing" | "platform";

const createSurface = (canvas: HTMLCanvasElement, variant: Variant) => {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
  if (!gl) return;

  const program = gl.createProgram();
  if (!program) return;
  for (const [stage, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(stage);
    if (!shader) break;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const landing = variant === "landing";
  gl.uniform1i(uniform("landing"), landing ? 1 : 0);
  const time = uniform("time");
  let count = 0;
  let elapsed = 0;
  const draw = (dt: number) => {
    elapsed += dt;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, elapsed);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Landing fits the shape between the nav and copy. Platform crops
    // into the same surface above the copy on phones and to its right on desktop.
    const narrow = w < 1024;
    const radius = landing
      ? Math.min(w * 0.375, h * 0.61)
      : narrow
        ? Math.min(w * 0.84, h * 0.9)
        : Math.min(w * 0.45, h * 0.95);
    const side = Math.min(84, Math.round(2.6 * Math.sqrt(radius)));
    count = 6 * side * side;
    gl.uniform2f(uniform("viewport"), w, h);
    if (landing) {
      gl.uniform2f(uniform("center"), w * 0.5, h * 0.54 + radius * 0.4);
    } else {
      gl.uniform2f(
        uniform("center"),
        w * (narrow ? 0.72 : 0.96),
        h * 0.14 + radius,
      );
    }
    gl.uniform1f(uniform("radius"), radius);
    gl.uniform1f(uniform("pixelRatio"), dpr);
    gl.uniform1i(uniform("side"), side);
    draw(0);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    draw,
    seek: (seconds: number) => {
      elapsed = seconds;
      draw(0);
    },
    dispose: () => {
      observer.disconnect();
      gl.deleteProgram(program);
    },
  };
};

export const HeroParticles = ({ variant }: { variant: Variant }) => {
  const landing = variant === "landing";
  const ref = useRef<HTMLCanvasElement>(null);
  const surface = useRef<ReturnType<typeof createSurface>>();
  const [fallback, setFallback] = useState(false);
  const { running, paused, setPaused, reduced } = useHeroMotion(ref);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || fallback) return;
    const scene = createSurface(canvas, variant);
    if (!scene) {
      setFallback(true);
      return;
    }
    surface.current = scene;
    const lost = () => setFallback(true);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      scene.dispose();
      surface.current = undefined;
    };
  }, [variant, fallback]);

  useEffect(() => {
    if (!landing || !running || fallback) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "r" && !event.repeat)
        surface.current?.seek(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [landing, running, fallback]);

  useEffect(() => {
    const scene = surface.current;
    if (!scene || fallback) return;
    if (reduced) {
      // A settled sphere, including when the preference changes mid-morph.
      scene.seek(3);
      return;
    }
    if (!running) return;
    let frame: number;
    let last = performance.now();
    const tick = (now: number) => {
      const elapsed = now - last;
      if (elapsed >= 1000 / 30 - 1) {
        scene.draw(Math.min(elapsed, 60) / 1000);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, reduced, fallback, variant]);

  return (
    <>
      <Box
        {...(landing
          ? {
              position: "relative",
              flex: "1",
              minH: { base: "200px", lg: "280px" },
              onClick: () => running && surface.current?.seek(0),
            }
          : {
              position: "absolute",
              inset: "0",
              bottom: { base: "28%", lg: 0 },
              pointerEvents: "none",
            })}
        mixBlendMode="screen"
        aria-hidden
        css={{
          maskImage: landing
            ? "linear-gradient(transparent, black 8%, black 56%, transparent)"
            : "linear-gradient(transparent, black 13%, black 60%, transparent)",
        }}
      >
        {fallback ? <StillDots /> : <CanvasFill ref={ref} />}
      </Box>
      {!fallback && !reduced && (
        <MotionToggle paused={paused} onToggle={() => setPaused(!paused)} />
      )}
    </>
  );
};
