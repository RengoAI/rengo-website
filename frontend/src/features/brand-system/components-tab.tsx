import {
  Button,
  brandColor,
  BrandPage,
  brandSpace,
  brandSurfaceTone,
  BrandText,
  Quote,
  Section,
  SectionHeader,
  StatTile,
  Surface,
} from "@/brand-system";
import { SiteFooter, SiteNav } from "@/features/brand-site/shared";
import { Box, Flex, Grid, Stack } from "@chakra-ui/react";
import { useRef } from "react";
import { DemoLabel, INK, Row, RULE, TabIntro } from "./showcase-kit";

const DARK_TONES = ["panel", "dark", "night"];

/** A framed demo area, on white or on void. */
const Stage = ({
  dark = false,
  children,
}: {
  dark?: boolean;
  children: React.ReactNode;
}) => (
  <Box
    p={{ base: brandSpace.gap.sm, md: brandSpace.gap.md }}
    rounded="4px"
    borderWidth="1px"
    borderColor={dark ? brandColor.blue.void : RULE}
    bg={dark ? brandColor.blue.void : brandColor.neutral.white}
  >
    {children}
  </Box>
);

const ButtonMatrix = () => (
  <Stack gap={brandSpace.gap.md}>
    {(["primary", "secondary"] as const).map((variant) => (
      <Stack key={variant} gap="8px">
        <DemoLabel>
          variant=&quot;{variant}&quot;
          {variant === "secondary" ? " · on dark grounds" : ""}
        </DemoLabel>
        <Stage dark={variant === "secondary"}>
          <Grid
            templateColumns={{ base: "1fr 1fr", md: "repeat(4, max-content)" }}
            gap={brandSpace.gap.md}
            alignItems="center"
          >
            {(["lg", "md", "sm"] as const).map((size) => (
              <Box key={size} display="contents">
                <Button variant={variant} size={size}>
                  Book a call
                </Button>
                <Button variant={variant} size={size} href="#components">
                  As a link
                </Button>
                <Button variant={variant} size={size} disabled>
                  Disabled
                </Button>
                <Button
                  variant={variant}
                  size={size}
                  href="#components"
                  disabled
                >
                  Disabled link
                </Button>
              </Box>
            ))}
          </Grid>
        </Stage>
      </Stack>
    ))}
    <DemoLabel>
      Rows: size=&quot;lg&quot; (48px), size=&quot;md&quot; (32px), then
      size=&quot;sm&quot; (24px). Tab to a button to see its focus ring; hover
      turns primary harbor and secondary frost, and never moves the button.
    </DemoLabel>
  </Stack>
);

/** A Section inside a nested BrandPage, its padding and margin tinted. */
const SectionDemo = () => (
  <Stack gap="8px">
    <DemoLabel>
      &lt;Section name=&quot;demo&quot; rule&gt; · tinted: margin and sectionY
    </DemoLabel>
    <Box borderWidth="1px" borderColor={RULE} rounded="4px" overflow="hidden">
      <BrandPage minH="auto">
        <Section
          name="demo"
          rule
          gap={brandSpace.gap.md}
          bg={`color-mix(in srgb, ${brandColor.blue.signal} 14%, transparent)`}
        >
          <Box bg={brandColor.neutral.paper} p={brandSpace.gap.md}>
            <SectionHeader
              eyebrow="What we do"
              title="Every solution your team needs, built from one source of truth"
              body="Content sits inside the page margin, with sectionY above and below."
            />
          </Box>
        </Section>
      </BrandPage>
    </Box>
  </Stack>
);

const NavDemo = () => {
  const after = useRef<HTMLDivElement>(null);
  return (
    <Stack gap="8px">
      <DemoLabel>
        SiteNav hero=&quot;dark&quot; · it is fixed on a page; here it is held
        in a frame
      </DemoLabel>
      {/* A transformed parent contains the nav's position: fixed. */}
      <Box
        position="relative"
        transform="translateZ(0)"
        h="60px"
        bg={brandColor.blue.void}
        rounded="4px"
        overflow="hidden"
      >
        <SiteNav hero="dark" trigger={after} />
      </Box>
      <Box ref={after} />
    </Stack>
  );
};

export const ComponentsTab = () => (
  <Stack gap={brandSpace.gap.lg}>
    <TabIntro title="Components">
      Everything exported from &quot;@/brand-system&quot;, plus the site nav and
      footer the brand pages share.
    </TabIntro>
    <Row title="Button" notes={["variant · size · href / as · disabled"]}>
      <ButtonMatrix />
    </Row>
    <Row
      title="BrandPage · Section"
      notes={[
        "BrandPage sets tokens and the paper ground",
        "pad · gutter · rule",
      ]}
    >
      <SectionDemo />
    </Row>
    <Row title="SectionHeader" notes={["eyebrow · title · body · tone"]}>
      <Stack gap={brandSpace.gap.md}>
        <Stage>
          <SectionHeader
            eyebrow="What we do"
            title="Every solution your team needs, built from one source of truth"
            body="Body MD eyebrow, Display 3 title, Body MD lead."
          />
        </Stage>
        <Stage dark>
          <SectionHeader
            tone="dark"
            eyebrow="Platform"
            title="One source of truth for every portfolio company"
            body='tone="dark" lightens the title and body.'
          />
        </Stage>
      </Stack>
    </Row>
    <Row title="Surface" notes={["tone · elevation"]}>
      <Stack gap={brandSpace.gap.md}>
        <Grid
          gap={brandSpace.gap.sm}
          templateColumns="repeat(auto-fill, minmax(140px, 1fr))"
        >
          {(
            Object.keys(brandSurfaceTone) as (keyof typeof brandSurfaceTone)[]
          ).map((tone) => (
            <Surface
              key={tone}
              tone={tone}
              h="100px"
              p="12px"
              justify="flex-end"
              borderWidth="1px"
              borderColor={RULE}
            >
              <BrandText
                variant="label"
                color={
                  DARK_TONES.includes(tone) ? brandColor.neutral.paper : INK
                }
              >
                tone=&quot;{tone}&quot;
              </BrandText>
            </Surface>
          ))}
        </Grid>
        <Stage>
          <Flex gap={brandSpace.gap.lg} wrap="wrap" py={brandSpace.gap.md}>
            {(["none", "raised", "floating"] as const).map((elevation) => (
              <Surface
                key={elevation}
                elevation={elevation}
                p={brandSpace.gap.md}
                w="200px"
                borderWidth={elevation === "none" ? "1px" : "0"}
                borderColor={RULE}
              >
                <BrandText variant="label" color={INK}>
                  elevation=&quot;{elevation}&quot;
                </BrandText>
              </Surface>
            ))}
          </Flex>
        </Stage>
      </Stack>
    </Row>
    <Row title="StatTile" notes={["deltaTone positive · negative · neutral"]}>
      <Grid
        gap={brandSpace.gap.sm}
        templateColumns="repeat(auto-fit, minmax(200px, 1fr))"
      >
        <StatTile
          label="Portfolio revenue · LTM"
          value="$412M"
          delta="+8.2% vs prior year"
          deltaTone="positive"
        />
        <StatTile
          label="Portfolio EBITDA margin"
          value="18.4%"
          delta="−0.6 pts vs plan"
          deltaTone="negative"
        />
        <StatTile
          label="Companies off plan"
          value="3 of 12"
          delta="2 flagged"
        />
      </Grid>
    </Row>
    <Row title="Quote" notes={["quote · name · role · avatar"]}>
      <Quote
        maxW="520px"
        quote="Answering a simple question about our portfolio used to mean a day in models and board decks. With Rengo, the answer comes back in minutes."
        name="Customer Name"
        role="Partner, Investment Firm"
      />
    </Row>
    <Row title="SiteNav" notes={['hero "dark" | "light" · trigger']}>
      <NavDemo />
    </Row>
    <Row title="SiteFooter" notes={["No props"]}>
      <Box rounded="4px" overflow="hidden">
        <SiteFooter />
      </Box>
    </Row>
  </Stack>
);
