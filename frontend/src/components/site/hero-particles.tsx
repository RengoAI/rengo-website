import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { INK } from "@/components/site/canvas/ink";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { NAV_H } from "@/components/site/site-constants";
import { StillDots } from "@/components/site/statement-band";
import { Box } from "@chakra-ui/react";
import { parseToRgba } from "color2k";
import { useEffect, useRef, useState } from "react";
import landing from "./hero-landing.vert?raw";
import fragment from "./hero-particles.frag?raw";
import shared from "./hero-particles.glsl?raw";

const INTRO_SECONDS = 5;
// Slow to a stop over the final second, keeping the same speed before it.
const flowTime = (seconds: number) =>
  seconds - Math.max(0, seconds - (INTRO_SECONDS - 1)) ** 2 / 2;

const createSurface = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return;

  const program = gl.createProgram();
  if (!program) return;
  const vertex = shared + landing;
  const particleCount = 4 * 16 * 100;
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
  // Keep overlapping dots from adding up to a white spot where they meet.
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const rgb = (color: string) => parseToRgba(color).slice(0, 3);
  gl.uniform3fv(uniform("scatterBlue"), rgb(INK.rengo500));
  gl.uniform3fv(uniform("curveBlue"), rgb(INK.rengo400));
  gl.uniform3fv(uniform("hoverBlue"), rgb(INK.sky));
  const time = uniform("time");
  const pointer = uniform("pointer");
  const started = performance.now();
  let elapsed = 0;
  let target: { x: number; y: number } | undefined;
  let x = 0;
  let y = 0;
  let strength = 0;

  const draw = (dt: number) => {
    // Position follows faster than the light fades in and out.
    if (target) {
      x += (target.x - x) * dt * 7;
      y += (target.y - y) * dt * 7;
    }
    strength += ((target ? 1 : 0) - strength) * dt * 4;
    if (strength < 0.001 && !target) strength = 0;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, flowTime(elapsed));
    gl.uniform3f(pointer, x, y, strength);
    gl.drawArrays(gl.POINTS, 0, particleCount);
  };

  const hero = canvas.closest("section");
  const heading = hero?.querySelector("h1");
  const resize = () => {
    const { width, height, top } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const title = heading?.getBoundingClientRect();
    const artHeight = title ? title.top - top : height;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform("viewport"), width, height);
    gl.uniform1f(uniform("artHeight"), Math.max(1, artHeight));
    gl.uniform1f(uniform("pixelRatio"), dpr);
    target = undefined;
    strength = 0;
    draw(0);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  if (heading?.parentElement) observer.observe(heading.parentElement);
  resize();

  return {
    play: () => {
      // Listen on the whole hero so the text and links remain interactive.
      if (!hero) return;
      let visible = false;
      let frame: number | undefined;
      let last = started;

      // Pointer changes can wake the renderer without restarting the flow.
      const requestDraw = () => {
        if (visible && frame === undefined) frame = requestAnimationFrame(tick);
      };
      const tick = (now: number) => {
        frame = undefined;
        elapsed = Math.min(
          INTRO_SECONDS,
          Math.max(elapsed, (now - started) / 1000),
        );
        draw(Math.min(0.05, Math.max(0, (now - last) / 1000)));
        last = now;
        const following = target
          ? strength < 0.999 || Math.hypot(target.x - x, target.y - y) > 0.1
          : strength > 0;
        if (elapsed < INTRO_SECONDS || following) requestDraw();
      };
      const move = (event: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        target = { x: event.clientX - rect.left, y: event.clientY - rect.top };
        if (strength === 0) {
          x = target.x;
          y = target.y;
        }
        requestDraw();
      };
      const leave = () => {
        target = undefined;
        requestDraw();
      };
      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) requestDraw();
      });
      visibility.observe(canvas);
      hero.addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerleave", leave);
      hero.addEventListener("pointercancel", leave);
      window.addEventListener("blur", leave);
      document.addEventListener("visibilitychange", leave);
      return () => {
        visibility.disconnect();
        if (frame !== undefined) cancelAnimationFrame(frame);
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", leave);
        hero.removeEventListener("pointercancel", leave);
        window.removeEventListener("blur", leave);
        document.removeEventListener("visibilitychange", leave);
        target = undefined;
      };
    },
    still: () => {
      elapsed = INTRO_SECONDS;
      strength = 0;
      draw(0);
    },
    dispose: () => {
      observer.disconnect();
      gl.deleteProgram(program);
    },
  };
};

export const HeroParticles = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const surface = useRef<ReturnType<typeof createSurface>>();
  const [fallback, setFallback] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || fallback) return;
    const scene = createSurface(canvas);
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
  }, [fallback]);

  useEffect(() => {
    if (reduced) surface.current?.still();
    else if (!fallback) return surface.current?.play();
  }, [reduced, fallback]);

  return (
    <Box
      position="absolute"
      zIndex="-1"
      inset="0"
      top={`${NAV_H}px`}
      pointerEvents="none"
      aria-hidden
      css={{
        maskImage: {
          // Leave room for wrapped copy even on short phones.
          base: "linear-gradient(black min(39%, 100% - 330px), transparent min(70%, 100% - 280px))",
          md: "linear-gradient(black 60%, transparent 80%)",
          lg: "linear-gradient(black 65%, transparent 85%)",
        },
      }}
    >
      {fallback ? <StillDots /> : <CanvasFill ref={ref} />}
    </Box>
  );
};
