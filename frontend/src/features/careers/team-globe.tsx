import { useEffect, useRef } from "react";
import createGlobe from "cobe";

export const TeamGlobe = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (
      !canvas.getContext("webgl2", { alpha: true, preserveDrawingBuffer: true })
    ) {
      canvas.hidden = true;
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const globe = createGlobe(canvas, {
      width: canvas.clientWidth,
      height: canvas.clientWidth,
      devicePixelRatio: 1,
      phi: -0.28,
      theta: 0.25,
      dark: 1,
      diffuse: 1.25,
      mapSamples: 48000,
      mapBrightness: 2,
      baseColor: [0.17, 0.21, 0.27],
      markerColor: [0.56, 0.78, 1],
      glowColor: [0.04, 0.06, 0.09],
      markers: [{ location: [40.71, -74], size: 0.045 }],
      onRender(state) {
        state.width = canvas.width;
        state.height = canvas.height;
        state.phi =
          -0.28 +
          (reduced.matches ? 0 : 0.32 * Math.sin(performance.now() / 6500));
      },
    });
    const observer = new IntersectionObserver(([entry]) =>
      globe.toggle(entry.isIntersecting),
    );
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      globe.destroy();
    };
  }, []);
  return <canvas ref={ref} width={1100} height={1100} aria-hidden="true" />;
};
