import {
  BrandPage,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
} from "@/brand-system";
import { PageMeta, pageTitleStyle } from "@/components/site/editorial";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { RevealBlock } from "@/features/brand-site/reveal-box";
import { chakra, Flex, Stack } from "@chakra-ui/react";
import React from "react";

/**
 * An error or not-found note, set as the site's subpage heroes are: a
 * caption, a GT Canon title and a short paragraph from the left margin,
 * then the ways on.
 */
export const ErrorNotice: React.FC<{
  /** The caption above the title ("404"). */
  code?: string;
  title: string;
  body: React.ReactNode;
  /** The buttons. */
  children: React.ReactNode;
}> = ({ code, title, body, children }) => (
  <Stack
    w="full"
    flex="1"
    justify="center"
    px={brandSpace.margin}
    pt={{ base: "72px", lg: "136px" }}
    pb={{ base: "96px", lg: "160px" }}
  >
    <Grid12>
      <GridCol span={{ base: "full", md: 6, lg: 7 }}>
        <Stack gap={brandSpace.gap.md} align="flex-start">
          {code && (
            <RevealBlock immediate>
              <PageMeta items={[code]} />
            </RevealBlock>
          )}
          <RevealBlock immediate delay={0.1}>
            <chakra.h1 {...pageTitleStyle}>{title}</chakra.h1>
          </RevealBlock>
          <RevealBlock immediate delay={0.2} maxW="460px">
            <chakra.p
              {...brandTypeStyle("lead")}
              lineHeight="26px"
              color={brandSemantic["secondary-text"]}
            >
              {body}
            </chakra.p>
          </RevealBlock>
          <RevealBlock immediate delay={0.3} pt="8px">
            <Flex wrap="wrap" gap="12px">
              {children}
            </Flex>
          </RevealBlock>
        </Stack>
      </GridCol>
    </Grid12>
  </Stack>
);

/**
 * A whole page around a note: the site's nav and footer (with no closing
 * call to action). These pages render outside the site shell, so they set
 * the brand page up themselves.
 */
export const ErrorPageFrame: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <BrandPage display="flex" flexDirection="column">
    <SiteNav />
    <chakra.main id="main" flex="1" display="flex">
      {children}
    </chakra.main>
    <SiteFooter outro={false} />
  </BrandPage>
);
