import { GRAIN_TILE } from "@/components/site/site-styles";
import { Box } from "@chakra-ui/react";
import type { LucideIcon } from "lucide-react";
import { useId } from "react";

// A check, a sweep across a test field, an isolated core, and a scrambled key.
const pins = [
  ["0000010", "0000100", "1001000", "0110000", "0000000"],
  ["0100000", "0010000", "0001000", "0000100", "0000010"],
  ["1111111", "1000001", "1001001", "1000001", "1111111"],
  ["0101011", "1010010", "0011101", "1100100", "1011010"],
];

const diamond =
  "M-105 -3 L-6 -58 Q0 -61 6 -58 L105 -3 Q111 0 105 3 L6 58 Q0 61 -6 58 L-105 3 Q-111 0 -105 -3";
const positions = [-72, -48, -24, 0, 24, 48, 72];

export const LayerArt = ({
  index,
  variant,
  icon: Icon,
}: {
  index: number;
  variant: string;
  icon: LucideIcon;
}) => {
  const id = useId();
  const fill = (name: string) => `url(#${id}-${name})`;
  const plate = (y: number, color: string, depth = 3) => (
    <g transform={`translate(0 ${y})`}>
      <path
        d={`M-108 0 L-108 ${depth} L-6 ${58 + depth} Q0 ${61 + depth} 6 ${58 + depth} L108 ${depth} V0Z`}
        fill={fill("side")}
      />
      <path
        d={diamond}
        fill={fill(color)}
        stroke="#d8efff"
        strokeOpacity=".55"
        strokeWidth=".8"
      />
    </g>
  );
  const peg = (x: number, y: number, height: number, r = 6) => (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        cx={r * 0.45}
        cy="1"
        rx={r * 1.7}
        ry={r * 0.75}
        fill={fill("shadow")}
      />
      <path
        d={`M${-r} 0v${-height}h${2 * r}v${height}a${r} ${r * 0.54} 0 0 1 ${-2 * r} 0`}
        fill={fill("post")}
      />
      <ellipse cy={-height} rx={r} ry={r * 0.54} fill="#c6e5ff" />
    </g>
  );
  const badge = (y: number, color: string) => (
    <g transform={`translate(0 ${y}) scale(1 .65)`}>
      <Icon
        x={-40}
        y={-40}
        width={80}
        height={80}
        color={color}
        strokeWidth={2.1}
      />
    </g>
  );
  return (
    <Box
      aria-hidden
      position="relative"
      aspectRatio={1.6}
      borderRadius="6px"
      overflow="hidden"
      bg="site.bg.haze"
      _after={{
        content: '""',
        position: "absolute",
        inset: 0,
        bgImage: GRAIN_TILE,
        bgSize: "184px",
        mixBlendMode: "multiply",
        opacity: 0.62,
      }}
    >
      <svg
        viewBox="-160 -100 320 200"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id={id + "-blue"} x2=".8" y2="1">
            <stop stopColor="#a9d6ff" />
            <stop offset=".58" stopColor="#6da3df" />
            <stop offset="1" stopColor="#3468ab" />
          </linearGradient>
          <linearGradient id={id + "-deep"} x2="1" y2=".55">
            <stop stopColor="#5289c4" />
            <stop offset="1" stopColor="#112e57" />
          </linearGradient>
          <linearGradient id={id + "-glass"} x2=".7" y2="1">
            <stop stopColor="#fbffff" stopOpacity=".93" />
            <stop offset=".52" stopColor="#a2ccff" stopOpacity=".36" />
            <stop offset="1" stopColor="#5e96d9" stopOpacity=".82" />
          </linearGradient>
          <linearGradient id={id + "-side"}>
            <stop stopColor="#5692d2" />
            <stop offset=".5" stopColor="#37679c" />
            <stop offset=".51" stopColor="#1f4879" />
            <stop offset="1" stopColor="#122e53" />
          </linearGradient>
          <linearGradient id={id + "-post"}>
            <stop stopColor="#75b1ec" />
            <stop offset=".27" stopColor="#a9d8ff" />
            <stop offset=".88" stopColor="#3973b5" />
            <stop offset="1" stopColor="#27538d" />
          </linearGradient>
          <radialGradient id={id + "-shadow"}>
            <stop stopColor="#17375f" stopOpacity=".52" />
            <stop offset="1" stopColor="#234164" stopOpacity="0" />
          </radialGradient>
          <pattern
            id={id + "-grid"}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
            patternTransform="matrix(1 .55 -1 .55 0 0)"
          >
            <path
              d="M0 12V0H12"
              stroke="#bbe2ff"
              strokeWidth="1"
              opacity=".52"
              fill="none"
            />
          </pattern>
        </defs>
        <ellipse
          cy={variant === "Stack" ? 66 : 55}
          rx="116"
          ry="24"
          fill={fill("shadow")}
          opacity=".48"
        />
        {variant === "Stack" && (
          <>
            {plate(25, "deep")}
            <path d={diamond} transform="translate(0 25)" fill={fill("grid")} />
            {plate(1, "deep")}
            {plate(-24, "blue")}
            {badge(-23, "#305989")}
            {badge(-25, "#e4f3ff")}
            {peg(-83, -24, 10, 5)}
            {peg(83, -24, 10, 5)}
          </>
        )}
        {variant === "Glass" && (
          <>
            {plate(23, "deep")}
            {badge(19, "#f8fdff")}
            <path
              d="M-108 -25V23L0 83V35Z M0 35V83L108 23V-25Z"
              fill={fill("glass")}
              opacity=".38"
              stroke="#e3f7ff"
            />
            <path
              d={diamond}
              transform="translate(0 -25)"
              fill={fill("glass")}
              opacity=".35"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d={diamond}
              transform="translate(0 -25)"
              fill={fill("grid")}
              opacity=".27"
            />
            {peg(0, -71, 9, 5)}
            {peg(-82, -25, 9, 5)}
            {peg(82, -25, 9, 5)}
          </>
        )}
        {variant === "Pins" && (
          <>
            {plate(5, "deep", 7)}
            {pins[index].map((row, i) =>
              positions.map((x, j) => {
                const y = (i - 2) * 16 + 5;
                const px = x * (1 - Math.abs(i - 2) * 0.22);
                return (
                  <g key={i + "-" + j}>
                    {row[j] === "1" ? (
                      peg(px, y, index === 2 && i === 2 && j === 3 ? 30 : 14, 5)
                    ) : (
                      <ellipse
                        cx={px}
                        cy={y}
                        rx="5"
                        ry="2.8"
                        fill="#102945"
                        stroke="#5e87b5"
                      />
                    )}
                  </g>
                );
              }),
            )}
          </>
        )}
        {variant === "Relief" && (
          <>
            {plate(-5, "blue", 13)}
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i}>{badge(-5 - i, "#35669f")}</g>
            ))}
            {badge(-13, "#cceaff")}
          </>
        )}
      </svg>
    </Box>
  );
};
