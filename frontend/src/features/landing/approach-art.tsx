import { Box, chakra } from "@chakra-ui/react";
import { useId } from "react";
import { GRAIN_TILE } from "@/components/site/site-styles";

// The highlighted block carries through all three stages.
const Blocks = ({ index, highlight }: { index: number; highlight: string }) => {
  if (index === 0)
    return (
      <>
        {[
          [112, 81],
          [194, 140],
          [278, 63],
          [87, 225],
          [393, 106],
          [482, 54],
          [467, 211],
          [546, 155],
        ].map(([x, y]) => (
          <rect
            key={x}
            x={x}
            y={y}
            width="38"
            height="38"
            rx="5"
            opacity=".46"
          />
        ))}
        <ellipse
          cx="313"
          cy="227"
          rx="88"
          ry="25"
          fill={highlight}
          opacity=".18"
        />
        <rect x="287" y="171" width="52" height="52" rx="6" fill={highlight} />
      </>
    );
  return (
    <>
      {[0, 1, 2].map((row) => (
        <g
          key={row}
          transform={`translate(${row === 1 ? 154 : 115},${55 + row * 68})`}
        >
          {[0, 1, 2].map((col) => (
            <rect
              key={col}
              x={col * 113}
              width="106"
              height="61"
              rx="4"
              fill={row === 0 && col === 2 ? highlight : undefined}
            />
          ))}
        </g>
      ))}
    </>
  );
};

export const ApproachArt = ({
  index,
  active,
}: {
  index: number;
  active: boolean;
}) => {
  const id = useId();
  const isScale = index === 2;
  const highlight = `url(#${id}-accent)`;
  return (
    <Box
      aria-hidden
      position="absolute"
      inset="0"
      pointerEvents="none"
      bg="site.bg.haze"
      opacity={{ base: 1, md: active ? 1 : 0 }}
      transition={active ? "opacity 350ms ease 200ms" : "opacity 150ms ease"}
      _motionReduce={{ transition: "none" }}
    >
      <Box
        position="absolute"
        top={0}
        right={0}
        w={{ base: "full", md: isScale ? "full" : "90%" }}
        h={{ base: "54%", md: isScale ? "full" : "76%" }}
        overflow="hidden"
        css={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%), linear-gradient(to top, transparent, black 18%)",
          maskComposite: "intersect",
        }}
      >
        <chakra.svg
          viewBox="0 0 600 300"
          w="full"
          h={{ base: "full", md: isScale ? "74%" : "full" }}
          style={{ overflow: "visible" }}
          fill={`url(#${id}-tile)`}
        >
          <defs>
            <linearGradient id={id + "-tile"} x2="0.75" y2="1">
              <stop stopColor="#c8d5e5" />
              <stop offset=".48" stopColor="#a3b5cc" />
              <stop offset="1" stopColor="#728ba7" />
            </linearGradient>
            <linearGradient id={id + "-accent"} x2=".84" y2="1">
              <stop stopColor="#95b4da" />
              <stop offset="1" stopColor="#3d6086" />
            </linearGradient>
            {isScale && (
              <linearGradient id={id + "-edge"} x2="0" y2="1">
                <stop stopColor="#7190b5" />
                <stop offset=".13" stopColor="#9db4cf" />
                <stop offset="1" stopColor="#c0cfe1" stopOpacity="0" />
              </linearGradient>
            )}
          </defs>
          {isScale ? (
            <g transform="rotate(-15 330 245)">
              <path
                d="M-46 421 A415 355 0 0 1 784 421 Z"
                fill={`url(#${id}-edge)`}
              />
              <rect
                x="454"
                y="59"
                width="53"
                height="53"
                rx="6"
                fill={highlight}
              />
            </g>
          ) : (
            <Blocks index={index} highlight={highlight} />
          )}
        </chakra.svg>
      </Box>
      <Box
        position="absolute"
        inset="0"
        bgImage={GRAIN_TILE}
        bgSize="196px"
        opacity={0.52}
        mixBlendMode="multiply"
      />
    </Box>
  );
};
