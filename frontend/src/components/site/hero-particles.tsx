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
  gl.uniform1i(uniform("landing"), variant === "landing" ? 1 : 0);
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
    // Keep the distance between points similar as the streams get wider.
    const rows = w < 768 ? 6 : 9;
    const columns = Math.min(200, Math.ceil(w / (w < 768 ? 9 : 13)));
    count = 3 * rows * columns;
    gl.uniform1f(uniform("width"), w);
    gl.uniform1i(uniform("rows"), rows);
    gl.uniform1i(uniform("columns"), columns);
    gl.uniform1f(uniform("pixelRatio"), dpr);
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
      // Show the same still composition even if the preference changes mid-flow.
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
        flex="1"
        minH={{ base: "200px", lg: "280px" }}
        {...(landing
          ? {
              position: "relative",
              onClick: () => running && surface.current?.seek(0),
            }
          : {
              position: { base: "relative", lg: "absolute" },
              inset: "0",
              pointerEvents: "none",
            })}
        mixBlendMode="screen"
        aria-hidden
        css={{
          maskImage: landing
            ? "linear-gradient(transparent, black 18%, black 84%, transparent)"
            : "linear-gradient(transparent 6%, black 24%, black 72%, transparent)",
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
