import { MotionToggle, useHeroMotion } from "@/components/site/hero-motion";
import { StillDots } from "@/components/site/statement-band";
import { Box } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import fragment from "./sphere.frag?raw";
import vertex from "./sphere.vert?raw";

const createSurface = (canvas: HTMLCanvasElement) => {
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
  const rotation = uniform("angle");
  let count = 0;
  let angle = 0;
  const draw = (dt: number) => {
    angle += dt * 0.033;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(rotation, angle);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // The arc sits above the text on phones and to its right on desktop.
    const narrow = w < 1024;
    const radius = narrow
      ? Math.min(w * 0.84, h * 0.9)
      : Math.min(w * 0.45, h * 0.95);
    const density = Math.min(radius, 690);
    const rows = Math.ceil(density * 0.46);
    const columns = Math.ceil(density * 1.5);
    count = rows * columns;
    gl.uniform2f(uniform("viewport"), w, h);
    gl.uniform2f(
      uniform("center"),
      w * (narrow ? 0.72 : 0.96),
      h * 0.14 + radius,
    );
    gl.uniform1f(uniform("radius"), radius);
    gl.uniform1f(uniform("pixelRatio"), dpr);
    gl.uniform1f(uniform("rows"), rows);
    gl.uniform1f(uniform("columns"), columns);
    draw(0);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    draw,
    dispose: () => {
      observer.disconnect();
      gl.deleteProgram(program);
    },
  };
};

export const PlatformSphere = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const surface = useRef<ReturnType<typeof createSurface>>();
  const [fallback, setFallback] = useState(false);
  const { running, paused, setPaused, reduced } = useHeroMotion(ref);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    surface.current = createSurface(canvas);
    if (!surface.current) setFallback(true);
    const lost = () => setFallback(true);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      surface.current?.dispose();
    };
  }, []);

  useEffect(() => {
    const scene = surface.current;
    if (!scene || !running || fallback) return;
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
  }, [running, fallback]);

  return (
    <>
      <Box
        position="absolute"
        inset="0"
        bottom={{ base: "28%", lg: 0 }}
        pointerEvents="none"
        mixBlendMode="screen"
        aria-hidden
        css={{
          maskImage:
            "linear-gradient(transparent, black 13%, black 60%, transparent)",
        }}
      >
        {fallback ? (
          <StillDots />
        ) : (
          <Box as="canvas" ref={ref} display="block" w="full" h="full" />
        )}
      </Box>
      {!fallback && !reduced && (
        <MotionToggle paused={paused} onToggle={() => setPaused(!paused)} />
      )}
    </>
  );
};
