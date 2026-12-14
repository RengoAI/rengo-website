import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { INK } from "@/components/site/canvas/ink";
import { MotionToggle, useHeroMotion } from "@/components/site/hero-motion";
import { NAV_H } from "@/components/site/site-constants";
import { StillDots } from "@/components/site/statement-band";
import { Box } from "@chakra-ui/react";
import { parseToRgba } from "color2k";
import { useEffect, useRef, useState } from "react";
import landing from "./hero-landing.vert?raw";
import growth from "./hero-growth.vert?raw";
import fragment from "./hero-particles.frag?raw";
import shared from "./hero-particles.glsl?raw";

type Variant = "landing" | "platform";

const createSurface = (canvas: HTMLCanvasElement, variant: Variant) => {
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return;

  const program = gl.createProgram();
  if (!program) return;
  const platform = variant === "platform";
  const vertex = shared + (platform ? growth : landing);
  const particleCount = platform ? 4 * 3000 : 4 * 16 * 100;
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
  const draw = (dt: number) => {
    elapsed += dt;
    // Position follows faster than the light fades in and out.
    if (target) {
      x += (target.x - x) * dt * 7;
      y += (target.y - y) * dt * 7;
    }
    strength += ((target ? 1 : 0) - strength) * dt * 4;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(time, elapsed);
    gl.uniform3f(pointer, x, y, strength);
    gl.drawArrays(gl.POINTS, 0, particleCount);
  };

  const hero = canvas.closest("section");
  const heading = hero?.querySelector("h1");
  const resize = () => {
    const { width, height, top, left } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    // The Platform heading sits beside the art on desktop. Everywhere
    // else, let the actual position of the heading bound the animation.
    const beside = platform && width >= 1024;
    const title = heading?.getBoundingClientRect();
    const artHeight = !beside && title ? title.top - top : height;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform("viewport"), width, height);
    gl.uniform1f(uniform("artHeight"), Math.max(1, artHeight));
    if (platform) {
      gl.uniform1i(uniform("beside"), beside ? 1 : 0);
      if (beside && title && heading?.parentElement) {
        const copy = heading.parentElement.getBoundingClientRect();
        gl.uniform3f(
          uniform("copyBox"),
          title.right - left,
          title.top - top,
          copy.bottom - top,
        );
      }
    }
    gl.uniform1f(uniform("pixelRatio"), dpr);
    leave();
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
      hero.addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerleave", leave);
      hero.addEventListener("pointercancel", leave);
      window.addEventListener("blur", leave);
      document.addEventListener("visibilitychange", leave);
      let frame: number;
      let last = performance.now();
      const tick = (now: number) => {
        draw(Math.min(0.05, Math.max(0, (now - last) / 1000)));
        last = now;
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      return () => {
        cancelAnimationFrame(frame);
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", leave);
        hero.removeEventListener("pointercancel", leave);
        window.removeEventListener("blur", leave);
        document.removeEventListener("visibilitychange", leave);
        leave();
      };
    },
    still: () => {
      elapsed = 0;
      strength = 0;
      draw(0);
    },
    dispose: () => {
      observer.disconnect();
      gl.deleteProgram(program);
    },
  };
};

export const HeroParticles = ({ variant }: { variant: Variant }) => {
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
  }, [fallback, variant]);

  useEffect(() => {
    if (reduced) surface.current?.still();
    else if (running && !fallback) return surface.current?.play();
  }, [running, reduced, fallback, variant]);

  return (
    <>
      <Box
        position="absolute"
        zIndex="-1"
        inset="0"
        top={`${NAV_H}px`}
        pointerEvents="none"
        aria-hidden
        css={{
          maskImage:
            variant === "platform" && !fallback
              ? "none"
              : {
                  // Leave room for wrapped copy even on short phones.
                  base: "linear-gradient(black min(39%, 100% - 330px), transparent min(70%, 100% - 280px))",
                  md: "linear-gradient(black 60%, transparent 80%)",
                  lg:
                    variant === "platform"
                      ? "linear-gradient(90deg, transparent 48%, black 75%)"
                      : "linear-gradient(black 65%, transparent 85%)",
                },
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
