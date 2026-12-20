import { Text } from "@chakra-ui/react";

type LogoProps = {
  placement: "nav" | "footer";
  onDark?: boolean;
};

export const Logo = ({ placement, onDark = false }: LogoProps) => (
  <Text
    as="span"
    fontFamily="wordmark"
    fontWeight={400}
    fontSize={placement === "nav" ? "26px" : "32px"}
    whiteSpace="nowrap"
    lineHeight="1"
    letterSpacing="-0.02em"
    color={
      onDark ? "site.bg.page" : placement === "nav" ? "#2c2b31" : "#1a1b22"
    }
  >
    rengo
  </Text>
);
