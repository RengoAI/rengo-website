import { Box, chakra } from "@chakra-ui/react";
import { useId } from "react";
import { GRAIN_TILE } from "@/components/site/site-styles";
import { ApproachArt } from "./approach-art";
import { GraphicPicker } from "./graphic-picker";

// Vite serves these source files locally without emitting them in the release.
const originals = ["strategy", "build", "scale"];
export const treatments = ["Blocks", "Arc", "Jou", "Dots"];
const steps = ["Strategy", "Build", "Scale"];

export const DeploymentControl = ({
  index,
  selected,
  select,
  activate,
}: {
  index: number;
  selected: string;
  select: (value: string) => void;
  activate: () => void;
}) => (
  <Box minW="0" onFocus={activate} onClick={activate}>
    <Box mb="6px" color="whiteAlpha.800" fontSize="13px">
      0{index + 1} · {steps[index]}
    </Box>
    <GraphicPicker
      label={steps[index] + " graphic"}
      options={treatments}
      selected={selected}
      setSelected={select}
    />
  </Box>
);

// The same unit goes from a single priority to a connected system to repeated deployments.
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
  if (index === 1)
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
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${88 + i * 150},${224 - 68 * i})`}>
          {Array.from({ length: (i + 1) * 2 }, (_, j) => (
            <rect
              key={j}
              x={(j % 2) * 52}
              y={Math.floor(j / 2) * 52}
              width="46"
              height="46"
              rx="5"
              fill={j === 1 ? highlight : undefined}
            />
          ))}
        </g>
      ))}
    </>
  );
};

// Narrow the field, bridge two sides, then extend beyond the frame.
const Arcs = ({
  index,
  edge,
  highlight,
}: {
  index: number;
  edge: string;
  highlight: string;
}) => {
  if (index === 0)
    return (
      <>
        {[232, 166, 100].map((r, i) => (
          <path
            key={r}
            d={`M${300 - r} 262 a${r} ${r} 0 0 1 ${2 * r} 0 Z`}
            fill={edge}
            opacity={0.5 + i * 0.24}
          />
        ))}
        <rect x="282" y="213" width="36" height="36" rx="5" fill={highlight} />
      </>
    );
  if (index === 1)
    return (
      <>
        <path
          d="M63 257 A230 212 0 0 1 272 46 L272 115 A158 145 0 0 0 140 257 Z"
          fill={edge}
        />
        <path
          d="M537 257 A230 212 0 0 0 328 46 L328 115 A158 145 0 0 1 460 257 Z"
          fill={edge}
        />
        <rect x="278" y="44" width="44" height="69" rx="4" fill={highlight} />
      </>
    );
  return (
    <g transform="rotate(-15 330 245)">
      <path d="M-46 421 A415 355 0 0 1 784 421 Z" fill={edge} />
      <rect x="454" y="59" width="53" height="53" rx="6" fill={highlight} />
    </g>
  );
};

const Illustration = ({
  index,
  blocks,
}: {
  index: number;
  blocks: boolean;
}) => {
  const id = useId();
  const highlight = `url(#${id}-accent)`;
  return (
    <svg
      viewBox="0 0 600 300"
      width="100%"
      height="100%"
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
        <linearGradient id={id + "-edge"} x2="0" y2="1">
          <stop stopColor="#7190b5" />
          <stop offset=".13" stopColor="#9db4cf" />
          <stop offset="1" stopColor="#c0cfe1" stopOpacity="0" />
        </linearGradient>
      </defs>
      {blocks ? (
        <Blocks index={index} highlight={highlight} />
      ) : (
        <Arcs index={index} edge={`url(#${id}-edge)`} highlight={highlight} />
      )}
    </svg>
  );
};

export const DeploymentPreview = ({
  index,
  active,
  selected,
}: {
  index: number;
  active: boolean;
  selected: string;
}) => {
  const jou = selected === "Jou";
  const bleed = index === 2 && (jou || selected === "Arc");
  return (
    <>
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
          w={{ base: "full", md: bleed ? "full" : "90%" }}
          h={{ base: "54%", md: bleed ? "full" : "76%" }}
          overflow="hidden"
          mixBlendMode={jou ? "luminosity" : undefined}
          css={{
            maskImage:
              "linear-gradient(to right, transparent, black 12%), linear-gradient(to top, transparent, black 18%)",
            maskComposite: "intersect",
          }}
        >
          {jou ? (
            <chakra.img
              src={`/src/features/landing/deployment/approach-${originals[index]}.webp`}
              alt=""
              w="full"
              h="full"
              objectFit="cover"
              objectPosition={bleed ? "50% 0%" : "50% 57%"}
              transform={index === 1 ? "scale(1.25)" : undefined}
            />
          ) : selected === "Dots" ? (
            <ApproachArt index={index} active={active} />
          ) : (
            <Box
              position="absolute"
              inset="0"
              h={bleed ? { base: "full", md: "74%" } : "full"}
            >
              <Illustration index={index} blocks={selected === "Blocks"} />
            </Box>
          )}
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
      <Box aria-hidden position="relative" p="20px" fontSize="14px">
        0{index + 1}
      </Box>
    </>
  );
};
