import { rootRoute } from "@/app/app-routes";
import {
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { PageHero, PagePhoto } from "@/components/site/editorial";
import { photos } from "@/components/site/photos";
import { NAV_H } from "@/components/site/site-constants";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { RevealBlock, RevealBox } from "@/features/brand-site/reveal-box";
import { RouterLink } from "@/features/brand-site/shared";
import { OPEN_ROLES, type OpenRole } from "@/features/careers/open-roles";
import { RevealGroup } from "@/motion";
import { Box, chakra, Stack } from "@chakra-ui/react";
import "./careers.css";

/** The hairline between rows: the hairline-divider token is too faint to
 * see on paper. */
const RULE = c.gray[225];

/** Each word lightens in as the statement scrolls through (careers.css). */
const revealWords = (line: string, start: number) =>
  line.split(" ").map((word, index) => {
    const from = start + index * 3;
    return (
      <span
        key={word}
        style={{ animationRange: `cover ${from}% cover ${from + 18}%` }}
      >
        {index > 0 && " "}
        {word}
      </span>
    );
  });

/**
 * A role in the list: its group and team, a photo and its summary, along
 * the grid (team in columns 1–4, photo 5–7, summary 9–12 on desktop).
 */
const RoleRow = ({ role }: { role: OpenRole }) => (
  <chakra.li borderTopWidth="1px" borderColor={RULE}>
    <RouterLink
      to={rootRoute({}).careers({}).role({ roleId: role.id }).$}
      className="careers-role"
      display="block"
      py={{ base: "24px", lg: "40px" }}
      color="inherit"
      textDecoration="none"
      _focusVisible={{
        outline: `2px solid ${brandSemantic["link-button"]}`,
        outlineOffset: "4px",
      }}
    >
      <Grid12 rowGap={{ base: "20px", md: brandSpace.gap.md }}>
        <GridCol start={1} span={{ base: "full", lg: 4 }}>
          <Stack gap="8px">
            <chakra.p
              {...brandTypeStyle("captionMd")}
              color={brandSemantic["tertiary-text"]}
            >
              {role.group}
            </chakra.p>
            <chakra.h3
              className="careers-role-title"
              {...brandTypeStyle("h4")}
              color={brandSemantic["primary-text"]}
            >
              {role.team}
            </chakra.h3>
          </Stack>
        </GridCol>
        <GridCol
          start={{ base: 1, lg: 5 }}
          span={{ base: "full", md: 4, lg: 3 }}
        >
          <PagePhoto
            className="careers-role-photo"
            photo={role.image}
            aspectRatio="310 / 196"
          />
        </GridCol>
        <GridCol start={{ base: 1, md: 5, lg: 9 }} span={4}>
          <Stack gap="16px" align="flex-start">
            <chakra.p
              {...brandTypeStyle("bodyMd")}
              color={brandSemantic["secondary-text"]}
            >
              {role.summary}
            </chakra.p>
            <chakra.span
              className="careers-role-more"
              {...brandTypeStyle("label")}
              color={brandSemantic["link-button"]}
            >
              View role <span aria-hidden>→</span>
            </chakra.span>
          </Stack>
        </GridCol>
      </Grid12>
    </RouterLink>
  </chakra.li>
);

export const CareersPage = () => (
  <>
    <SiteNav />
    <Box as="main" id="main">
      <PageHero title="Careers at Rengo AI" />
      <Box px={brandSpace.margin}>
        <RevealBlock immediate delay={0.3}>
          <PagePhoto
            photo={photos.newYork}
            priority
            aspectRatio={{ base: "342 / 400", md: "1.65" }}
          />
        </RevealBlock>
      </Box>

      <Section name="careers-statement" className="careers-statement">
        <Grid12>
          <GridCol start={{ base: 1, lg: 5 }} span={{ base: "full", lg: 8 }}>
            <chakra.h2
              fontFamily={brandTypeStyle("d1").fontFamily}
              fontWeight={400}
              fontSize={{ base: "28px", md: "36px", lg: "44px" }}
              lineHeight={{ base: "32px", md: "40px", lg: "48px" }}
              letterSpacing={{ base: "-0.4px", lg: "-0.88px" }}
              color={brandSemantic["primary-text"]}
            >
              <span>{revealWords("We’re a team of builders", 0)}</span>
              <chakra.span color={c.blue.signal}>
                {revealWords("From world-class engineering teams", 15)}
              </chakra.span>
            </chakra.h2>
          </GridCol>
        </Grid12>
      </Section>

      <Section
        name="careers-roles"
        rule={RULE}
        id="open-roles"
        scrollMarginTop={`${NAV_H}px`}
        gap={{ base: "40px", lg: "64px" }}
      >
        <RevealGroup>
          <RevealBox>
            <chakra.h2
              {...brandTypeStyle("h3")}
              fontSize={{ base: "28px", md: "36px" }}
              lineHeight={{ base: "32px", md: "38px" }}
              color={brandSemantic["primary-text"]}
            >
              Open roles
            </chakra.h2>
          </RevealBox>
          <RevealBox>
            <chakra.ul
              listStyleType="none"
              borderBottomWidth="1px"
              borderColor={RULE}
            >
              {OPEN_ROLES.map((role) => (
                <RoleRow key={role.id} role={role} />
              ))}
            </chakra.ul>
          </RevealBox>
          <RevealBox>
            <Grid12 rowGap="16px">
              <GridCol start={1} span={{ base: "full", lg: 4 }}>
                <chakra.h2
                  {...brandTypeStyle("h4")}
                  color={brandSemantic["primary-text"]}
                >
                  Join us
                </chakra.h2>
              </GridCol>
              <GridCol
                start={{ base: 1, lg: 9 }}
                span={{ base: "full", lg: 4 }}
              >
                <Stack
                  gap="8px"
                  align="flex-start"
                  {...brandTypeStyle("bodyMd")}
                  css={{ "& a:hover": { textDecoration: "underline" } }}
                >
                  <chakra.a
                    href="mailto:careers@rengoai.com"
                    color={brandSemantic["link-button"]}
                  >
                    careers@rengoai.com
                  </chakra.a>
                  <RouterLink
                    to={rootRoute({}).legal({}).privacyPolicy({}).$}
                    color={brandSemantic["secondary-text"]}
                  >
                    Privacy Policy
                  </RouterLink>
                </Stack>
              </GridCol>
            </Grid12>
          </RevealBox>
        </RevealGroup>
      </Section>
    </Box>
    <SiteFooter />
  </>
);
