import { GRAIN_TILE } from "@/components/site/site-styles";
import { Box } from "@chakra-ui/react";
import { useId } from "react";

type Safeguard = "controls" | "separation" | "encryption";

const projection = "matrix(.74 .44 -.74 .44 0 0)";
export const SecurityIllustration = ({ kind }: { kind: Safeguard }) => {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  const plate = (y: number, tone: string, pattern?: string) => (
    <g transform={`translate(0 ${y})`}>
      <g transform={projection}>
        <rect
          x="-64"
          y="-64"
          width="144"
          height="144"
          rx="6"
          fill={paint("shadow")}
        />
        <rect x="-70" y="-70" width="144" height="144" rx="6" fill="#204572" />
        <rect
          x="-72"
          y="-72"
          width="144"
          height="144"
          rx="6"
          fill={paint(tone)}
          stroke="#dcf2ff"
          strokeOpacity=".45"
        />
        {pattern && (
          <rect
            x="-72"
            y="-72"
            width="144"
            height="144"
            rx="6"
            fill={paint(pattern)}
          />
        )}
      </g>
    </g>
  );
  const isolation = (
    <g transform={projection}>
      {[100, 70, 40].map((w) => (
        <rect
          key={w}
          x={-w / 2}
          y={-w / 2}
          width={w}
          height={w}
          fill="none"
          rx="5"
          stroke="#cee9ff"
          strokeWidth="1.4"
        />
      ))}
    </g>
  );
  const mark = (
    <g
      transform="scale(1 .72)"
      fill="none"
      stroke="#def2ff"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M-37 0L-11 26 37 -27" />
    </g>
  );
  // The openings alternate at the crossings to interlock the two outlines.
  const encryption = (
    <g transform={projection} fill="none" stroke="#def2ff" strokeWidth="2.6">
      <path d="M-20 16H-45Q-50 16 -50 11V-45Q-50 -50 -45 -50H11Q16 -50 16 -45V11Q16 16 11 16H-12" />
      <path d="M20 -16H45Q50 -16 50 -11V45Q50 50 45 50H-11Q-16 50 -16 45V-11Q-16 -16 -11 -16H12" />
    </g>
  );
  return (
    <Box
      aria-hidden
      position="relative"
      isolation="isolate"
      aspectRatio={1.6}
      overflow="hidden"
      borderRadius="6px"
      bg="site.bg.haze"
      _after={{
        content: '""',
        position: "absolute",
        inset: 0,
        bgImage: GRAIN_TILE,
        bgSize: "176px",
        mixBlendMode: "multiply",
        opacity: 0.58,
      }}
    >
      <svg
        viewBox="-160 -100 320 200"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          {Object.entries({
            deep: ["#75a6d8", "#315e98", "#17365d"],
            ink: ["#456487", "#273f63", "#142c49"],
          }).map(([name, [a, b, c]]) => (
            <linearGradient key={name} id={id + "-" + name} x2=".96" y2=".28">
              <stop stopColor={a} />
              <stop offset=".6" stopColor={b} />
              <stop offset="1" stopColor={c} />
            </linearGradient>
          ))}
          <linearGradient id={id + "-glass"} x2=".9" y2=".45">
            <stop stopColor="#e0f5ff" stopOpacity=".88" />
            <stop offset=".55" stopColor="#87c2ff" stopOpacity=".32" />
            <stop offset="1" stopColor="#549ce6" stopOpacity=".72" />
          </linearGradient>
          <radialGradient id={id + "-shadow"}>
            <stop stopColor="#0c2549" stopOpacity=".62" />
            <stop offset="1" stopColor="#152950" stopOpacity="0" />
          </radialGradient>
          <pattern
            id={id + "-grid"}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 12V0H12"
              stroke="#cde9ff"
              strokeWidth="1"
              opacity=".5"
              fill="none"
            />
          </pattern>
          <pattern
            id={id + "-lines"}
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0V9" stroke="#bbdaff" strokeWidth="1.4" opacity=".55" />
          </pattern>
        </defs>
        <ellipse cy="39" rx="104" ry="39" fill={paint("shadow")} opacity=".6" />
        {kind === "controls" && (
          <>
            {plate(0, "ink")}
            <g transform="scale(.8)">
              {plate(0, "deep", "grid")}
              {mark}
            </g>
            <rect
              transform={projection}
              x="-63"
              y="-63"
              width="126"
              height="126"
              rx="4"
              stroke="#aad7ff"
              strokeWidth="1"
              fill="none"
            />
          </>
        )}
        {kind === "separation" && (
          <>
            <g transform="translate(-19 14)">{plate(0, "ink", "lines")}</g>
            <g transform="translate(19 -14)">
              {plate(0, "deep")}
              {isolation}
            </g>
          </>
        )}
        {kind === "encryption" && (
          <>
            {plate(19, "deep")}
            <g transform="translate(0 -19)">
              <rect
                transform={projection}
                x="-72"
                y="-72"
                width="144"
                height="144"
                rx="6"
                fill={paint("glass")}
                stroke="#dfedff"
                strokeWidth="1.6"
              />
              {encryption}
            </g>
          </>
        )}
      </svg>
    </Box>
  );
};
