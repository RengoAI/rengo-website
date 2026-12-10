import {
  brandColor,
  BrandPage,
  brandSemantic,
  brandSpace,
  BrandText,
  Section,
} from "@/brand-system";
import { duration, ease } from "@/motion";
import { Box, chakra, Flex } from "@chakra-ui/react";
import React, { useRef } from "react";
import { useSearchParams } from "react-router";
import { ColorTab } from "./color-tab";
import { ComponentsTab } from "./components-tab";
import { SemanticTab } from "./semantic-tab";
import { INK, MUTED, RULE } from "./showcase-kit";
import { SpacingTab } from "./spacing-tab";
import { TypographyTab } from "./typography-tab";

/**
 * The design system, in five tabs. The open tab is the `tab` query
 * parameter (`/brand-system?tab=color`), so a tab can be linked to and
 * survives a reload; an unknown or missing value opens Typography.
 */

export const DESIGN_SYSTEM_TABS = [
  { id: "typography", label: "Typography", Panel: TypographyTab },
  { id: "color", label: "Color", Panel: ColorTab },
  { id: "spacing", label: "Spacing", Panel: SpacingTab },
  { id: "semantic-tokens", label: "Semantic Tokens", Panel: SemanticTab },
  { id: "components", label: "Components", Panel: ComponentsTab },
] as const;

export type DesignSystemTab = (typeof DESIGN_SYSTEM_TABS)[number]["id"];

const TabButton = chakra("button");

const tabId = (id: string) => `ds-tab-${id}`;
const panelId = (id: string) => `ds-panel-${id}`;

export const BrandSystemPage = () => {
  const [params, setParams] = useSearchParams();
  const requested = params.get("tab");
  const index = Math.max(
    0,
    DESIGN_SYSTEM_TABS.findIndex((t) => t.id === requested),
  );
  const active = DESIGN_SYSTEM_TABS[index];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    const next = DESIGN_SYSTEM_TABS[i];
    setParams({ tab: next.id }, { replace: true, preventScrollReset: true });
    if (focus) tabs.current[i]?.focus();
  };

  /** Arrow keys move between tabs (and select them); Home and End jump. */
  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = DESIGN_SYSTEM_TABS.length - 1;
    // From the focused tab, not the URL, so fast presses don't read a stale tab.
    const focused = tabs.current.indexOf(e.target as HTMLButtonElement);
    const from = focused === -1 ? index : focused;
    const to =
      e.key === "ArrowRight"
        ? from === last
          ? 0
          : from + 1
        : e.key === "ArrowLeft"
          ? from === 0
            ? last
            : from - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (to === null) return;
    e.preventDefault();
    select(to, true);
  };

  const { Panel } = active;

  return (
    <BrandPage bg={brandColor.neutral.white}>
      <Section name="design-system-header" gap={brandSpace.gap.sm} pb="0">
        <BrandText variant="d2" color={INK}>
          Design system
        </BrandText>
        <BrandText variant="bodyMd" color={MUTED} maxW="560px">
          The tokens and components the brand pages are built from. Everything
          here is exported from &quot;@/brand-system&quot;.
        </BrandText>
      </Section>
      <Box
        position="sticky"
        top="env(safe-area-inset-top, 0px)"
        zIndex={5}
        bg={brandColor.neutral.white}
        borderBottomWidth="1px"
        borderColor={RULE}
        mt={brandSpace.gap.lg}
        px={brandSpace.margin}
        overflowX="auto"
      >
        <Flex
          role="tablist"
          aria-label="Design system"
          gap={brandSpace.gap.md}
          onKeyDown={onKeyDown}
          w="max-content"
        >
          {DESIGN_SYSTEM_TABS.map((tab, i) => {
            const selected = i === index;
            return (
              <TabButton
                key={tab.id}
                ref={(el: HTMLButtonElement | null) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={tabId(tab.id)}
                aria-selected={selected}
                aria-controls={panelId(tab.id)}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                py="14px"
                mb="-1px"
                borderBottomWidth="2px"
                borderColor={selected ? INK : "transparent"}
                color={selected ? INK : MUTED}
                cursor="pointer"
                whiteSpace="nowrap"
                transition={`color ${duration.fast}s cubic-bezier(${ease.out.join(", ")}), border-color ${duration.fast}s cubic-bezier(${ease.out.join(", ")})`}
                _hover={{ color: INK }}
                _focusVisible={{
                  outline: `2px solid ${brandSemantic["link-button"]}`,
                  outlineOffset: "-2px",
                }}
              >
                <BrandText as="span" variant="bodyMd" color="inherit">
                  {tab.label}
                </BrandText>
              </TabButton>
            );
          })}
        </Flex>
      </Box>
      <Section
        name={`design-system-${active.id}`}
        role="tabpanel"
        id={panelId(active.id)}
        aria-labelledby={tabId(active.id)}
        tabIndex={0}
        _focusVisible={{
          outline: `2px solid ${brandSemantic["link-button"]}`,
          outlineOffset: "-2px",
        }}
      >
        <Panel />
      </Section>
    </BrandPage>
  );
};
