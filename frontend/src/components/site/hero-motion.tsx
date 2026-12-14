import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box } from "@chakra-ui/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useState, type RefObject } from "react";

/** A user pause persists across scrolling away and returning to the hero. */
export const useHeroMotion = (ref: RefObject<HTMLElement>) => {
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current || reduced) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, reduced]);

  return {
    running: visible && !paused && !reduced,
    reduced,
    paused,
    setPaused,
  };
};

export const MotionToggle = ({
  paused,
  onToggle,
}: {
  paused: boolean;
  onToggle: () => void;
}) => (
  <Box
    as="button"
    aria-label={
      paused ? "Play background animation" : "Pause background animation"
    }
    onClick={onToggle}
    position="absolute"
    bottom="16px"
    right="gutter"
    display="grid"
    placeItems="center"
    w="36px"
    h="36px"
    color="white"
    borderRadius="full"
    border="1px solid rgba(255,255,255,.45)"
    _hover={{ bg: "whiteAlpha.200" }}
    cursor="pointer"
  >
    {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
  </Box>
);
