import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { INK } from "@/components/site/canvas/ink";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { NAV_H } from "@/components/site/site-constants";
import { StillDots } from "@/components/site/statement-band";
import { Box } from "@chakra-ui/react";
import { parseToRgba } from "color2k";
import { useEffect, useRef, useState } from "react";
import orbit from "./hero-orbit.vert?raw";
import landing from "./hero-landing.vert?raw";
import fragment from "./hero-particles.frag?raw";
import shared from "./hero-particles.glsl?raw";

const createSurface = (canvas: HTMLCanvasElement, isOrbit: boolean) => {
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return;

  const program = gl.createProgram();
  if (!program) return;
  const vertex = shared + (isOrbit ? orbit : landing);
  const particleCount = isOrbit ? 48 * 250 : 4 * 16 * 100;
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
    gl.uniform1f(time, elapsed);
    gl.uniform3f(pointer, x, y, strength);
    gl.drawArrays(gl.POINTS, 0, particleCount);
  };

  const hero = canvas.closest<HTMLElement>("section,header");
  const heading = hero?.querySelector("h1");
  const resize = () => {
    const { width, height, top } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const title = heading?.getBoundingClientRect();
    const artHeight = title && title.top > top ? title.top - top : height;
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
      let frame: number | undefined;
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
        last = now;
        elapsed += dt;
        draw(dt);
        frame = requestAnimationFrame(tick);
      };
      const move = (event: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        target = { x: event.clientX - rect.left, y: event.clientY - rect.top };
        if (strength === 0) {
          x = target.x;
          y = target.y;
        }
      };
      const leave = () => {
        target = undefined;
      };
      const visibility = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && frame === undefined) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        } else if (!entry.isIntersecting && frame !== undefined) {
          cancelAnimationFrame(frame);
          frame = undefined;
        }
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
      elapsed = 4.5; // Preserve the existing reduced-motion frame.
      strength = 0;
      draw(0);
    },
    dispose: () => {
      observer.disconnect();
      gl.deleteProgram(program);
    },
  };
};

export const HeroParticles = ({
  isOrbit = false,
  panel = false,
}: {
  isOrbit?: boolean;
  panel?: boolean;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const surface = useRef<ReturnType<typeof createSurface>>();
  const [fallback, setFallback] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || fallback) return;
    const scene = createSurface(canvas, isOrbit);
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
  }, [fallback, isOrbit]);

  useEffect(() => {
    if (reduced) surface.current?.still();
    else if (!fallback) return surface.current?.play();
  }, [reduced, fallback, isOrbit]);

  return (
    <Box
      position="absolute"
      zIndex={panel ? 0 : -1}
      inset="0"
      top={panel ? 0 : `${NAV_H}px`}
      pointerEvents="none"
      aria-hidden
      css={{
        maskImage: panel
          ? undefined
          : {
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
