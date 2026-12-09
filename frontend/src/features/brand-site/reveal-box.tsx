import { Reveal, RevealItem } from "@/motion";
import { chakra } from "@chakra-ui/react";

/**
 * The motion wrappers take Chakra style props, so the layout a block had
 * (width, flex, display) moves onto the wrapper instead of being lost to the
 * extra div. `RevealBlock` fades in with the hero (`immediate`, `delay`);
 * `RevealBox` joins the enclosing `RevealGroup`'s stagger.
 */
export const RevealBlock = chakra(Reveal);
export const RevealBox = chakra(RevealItem);
