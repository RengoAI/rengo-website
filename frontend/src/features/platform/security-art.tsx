import { GRAIN_TILE } from "@/components/site/site-styles";
import { Box } from "@chakra-ui/react";
import { useId } from "react";

export const SecurityArt = ({ index }: { index: number }) => {
  const id = useId();
  const paint = (key: string) => `url(#${id}-${key})`;
  const sheet =
    "M54 89 151 44 Q155 42 161 44 L265 79 Q270 81 265 84 L168 130 Q164 132 159 130 L54 95 Q48 92 54 89Z";
  return (
    <Box
      aria-hidden
      position="relative"
      aspectRatio={1.6}
      bg="site.bg.haze"
      borderRadius="6px"
      overflow="hidden"
      _after={{
        content: '""',
        position: "absolute",
        inset: 0,
        bgImage: GRAIN_TILE,
        bgSize: "176px",
        mixBlendMode: "multiply",
        opacity: 0.6,
      }}
    >
      <svg
        viewBox="0 0 320 200"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id={id + "-paper"} x2=".78" y2="1">
            <stop stopColor="#f8fbff" />
            <stop offset=".43" stopColor="#c6d4e6" />
            <stop offset="1" stopColor="#829bb9" />
          </linearGradient>
          <linearGradient id={id + "-ink"} x2=".85" y2="1">
            <stop stopColor="#a3bfdf" />
            <stop offset=".5" stopColor="#6a8bb1" />
            <stop offset="1" stopColor="#304f71" />
          </linearGradient>
          <linearGradient id={id + "-glass"} x2="0" y2="1">
            <stop stopColor="#779abb" stopOpacity=".62" />
            <stop offset=".8" stopColor="#acc4e0" stopOpacity=".12" />
            <stop offset="1" stopColor="#d3deeb" stopOpacity=".65" />
          </linearGradient>
          <radialGradient id={id + "-shadow"}>
            <stop stopColor="#3f6087" stopOpacity=".35" />
            <stop offset="1" stopColor="#577191" stopOpacity="0" />
          </radialGradient>
          <g id={id + "-unit"}>
            <path d="M-25 -14 0 -25 25 -14 0 -3Z" fill="#adc9e5" />
            <path d="M-25 -14 0 -3V25L-25 14Z" fill={paint("ink")} />
            <path d="M0 -3 25 -14V14L0 25Z" fill="#45658b" />
          </g>
        </defs>
        {index === 0 && (
          <g>
            <ellipse
              cx="160"
              cy="146"
              rx="109"
              ry="29"
              fill={paint("shadow")}
            />
            {[34, 18, 2].map((y) => (
              <g key={y} transform={`translate(0 ${y})`}>
                <path
                  d={sheet}
                  fill={paint("ink")}
                  transform="translate(0 4)"
                />
                <path d={sheet} fill={paint("paper")} stroke="#e8f1fa" />
              </g>
            ))}
            <g
              transform="translate(160 89) rotate(-5) scale(1 .52)"
              fill="none"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M-29 1 -9 21 31 -19"
                stroke="#e6f1ff"
                transform="translate(0 4)"
              />
              <path d="M-29 1 -9 21 31 -19" stroke={paint("ink")} />
            </g>
          </g>
        )}
        {index === 1 && (
          <g>
            <g transform="translate(160 108) scale(1 .53) rotate(45)">
              {Array.from({ length: 25 }, (_, i) => (
                <rect
                  key={i}
                  x={(i % 5) * 34 - 83}
                  y={Math.floor(i / 5) * 34 - 83}
                  width="30"
                  height="30"
                  rx="4"
                  fill={i === 12 ? paint("ink") : paint("paper")}
                  opacity={i === 12 ? 1 : 0.84}
                />
              ))}
            </g>
            <path
              d="M100 76 219 13V108L100 171Z"
              fill={paint("glass")}
              stroke="#f6fbff"
              strokeWidth="1.2"
            />
            <path d="M100 171 219 108" stroke="#6888b0" strokeWidth="2" />
          </g>
        )}
        {index === 2 && (
          <g>
            <ellipse
              cx="160"
              cy="133"
              rx="111"
              ry="40"
              fill={paint("glass")}
              stroke="#f0f7ff"
            />
            <ellipse cx="160" cy="133" rx="66" ry="22" fill={paint("shadow")} />
            <path
              d="M49 74V133A111 40 0 0 0 271 133V74A111 40 0 0 0 49 74"
              fill={paint("glass")}
            />
            <use href={"#" + id + "-unit"} x="160" y="100" />
            <path
              d="M49 74V133A111 40 0 0 0 271 133V74A111 40 0 0 1 49 74"
              fill={paint("paper")}
              opacity=".42"
            />
            <ellipse
              cx="160"
              cy="74"
              rx="111"
              ry="40"
              stroke="#f9fcff"
              strokeWidth="1.5"
              fill="none"
            />
          </g>
        )}
        {index === 3 && (
          <g>
            <path d={sheet} transform="translate(-12 47)" fill={paint("ink")} />
            <path
              d="M39 139V69L143 23V95Z"
              fill={paint("glass")}
              stroke="#f3f8ff"
            />
            <use href={"#" + id + "-unit"} x="160" y="105" />
            <path
              d={sheet}
              transform="translate(12 -25)"
              fill={paint("paper")}
              stroke="#fafcff"
              opacity=".88"
            />
            <path
              d="M280 57V127L176 176V106Z"
              fill={paint("glass")}
              stroke="#eff8ff"
            />
          </g>
        )}
      </svg>
    </Box>
  );
};
