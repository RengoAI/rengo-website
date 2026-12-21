import { Box, chakra } from "@chakra-ui/react";
import { useId, useState } from "react";

// Keep preview choices when navigating between the two pages in this tab.
export const useGraphic = (id: string, options: string[]) => {
  const key = "graphic-preview:" + id;
  const [value, setValue] = useState(() => {
    if (import.meta.env.DEV && typeof window !== "undefined") {
      const stored = sessionStorage.getItem(key);
      if (stored && options.includes(stored)) return stored;
    }
    return options[0];
  });
  const select = (name: string) => {
    setValue(name);
    sessionStorage.setItem(key, name);
  };
  return [value, select] as const;
};

export const GraphicPicker = ({
  label,
  options,
  selected,
  setSelected,
}: {
  label: string;
  options: string[];
  selected: string;
  setSelected: (value: string) => void;
}) => {
  const field = useId();
  return (
    <Box
      role="radiogroup"
      aria-label={label}
      display="flex"
      flexWrap="wrap"
      bg="#101a2b"
      borderRadius="10px"
      p="4px"
    >
      {options.map((name) => (
        <chakra.label
          key={name}
          flex={{
            base: options.length > 5 ? "1 0 19%" : "1 0 24%",
            lg: "1 0 0",
          }}
          minW={0}
          position="relative"
          whiteSpace="nowrap"
          textAlign="center"
          fontSize={{ base: "12px", lg: "13px" }}
          lineHeight="36px"
          borderRadius="7px"
          bg={selected === name ? "site.bg.page" : "transparent"}
          color={selected === name ? "site.bg.ink" : "whiteAlpha.800"}
          cursor="pointer"
          css={{
            "&:has(input:focus-visible)": {
              outline: "2px solid #85c7ff",
              outlineOffset: "2px",
            },
          }}
          _hover={selected !== name ? { bg: "whiteAlpha.100" } : undefined}
        >
          <chakra.input
            type="radio"
            name={field}
            checked={name === selected}
            value={name}
            position="absolute"
            inset="0"
            w="full"
            h="full"
            opacity={0}
            cursor="pointer"
            onChange={() => setSelected(name)}
          />
          {name}
        </chakra.label>
      ))}
    </Box>
  );
};
