import { HeroParticles } from "@/components/site/hero-particles";
import { Box } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { GraphicPicker, useGraphic } from "./graphic-picker";
import { studies } from "./offering-art";
import { StudyCanvas } from "./study-canvas";

export const HeroPreview = ({
  children,
  panel = false,
}: {
  children: ReactNode;
  panel?: boolean;
}) => {
  const textures = studies.flat();
  const options = [
    panel ? "Curves" : "Band",
    "4 → 1",
    "Orbit",
    ...textures.map((option) => option.name),
  ];
  const [selected, setSelected] = useGraphic(
    panel ? "platform-hero" : "landing-hero",
    options,
  );
  const study = textures.find((option) => option.name === selected);
  const picker = (
    <Box
      position="absolute"
      zIndex={2}
      top={panel ? "12px" : "64px"}
      left="50%"
      transform="translateX(-50%)"
      w="min(780px, 100% - 24px)"
    >
      <GraphicPicker
        label={panel ? "Platform hero graphic" : "Landing hero graphic"}
        options={options}
        selected={selected}
        setSelected={setSelected}
      />
    </Box>
  );
  const art =
    selected === options[0] ? (
      children
    ) : study ? (
      <Box
        position="absolute"
        inset="0"
        top={panel ? "64px" : { base: "138px", lg: "110px" }}
        bottom={panel ? "0" : { base: "max(35%, 290px)", lg: "24%" }}
      >
        <StudyCanvas study={study} />
      </Box>
    ) : (
      <HeroParticles panel={panel} isOrbit={selected === "Orbit"} />
    );
  return panel ? (
    <Box
      position="relative"
      bg="site.bg.ink"
      css={{ "& > [aria-hidden]": { height: "100%" } }}
    >
      {picker}
      {art}
    </Box>
  ) : (
    <>
      {picker}
      {art}
    </>
  );
};
