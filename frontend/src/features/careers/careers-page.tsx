import { rootRoute } from "@/app/app-routes";
import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { CONTACT_HREF, INK_BG, NAV_H } from "@/components/site/site-constants";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { SolidCta } from "@/components/site/solid-cta";
import { OPEN_ROLES, TEAM_STATEMENT } from "@/features/careers/open-roles";
import { TeamGlobe } from "./team-globe";
import "@fontsource-variable/inter";
import "@/components/site/editorial.css";
import { Box, Image } from "@chakra-ui/react";
import { Link } from "react-router";
import "./careers.css";

export const CareersPage = () => (
  <Box bg="white">
    <SiteNav />
    <Box as="main" id="main" className="careers">
      <header className="careers-intro">
        <h1>Careers at Rengo AI</h1>
        <p>{PLATFORM_DESCRIPTION}</p>
        <Image src="/img/rebrand/use-case-investor-relations.webp" alt="" />
      </header>
      <section className="careers-statement">
        <p>
          {TEAM_STATEMENT.split(" ").map((word, index) => (
            <span
              key={index}
              style={{
                animationRange:
                  "entry " + index + "% entry " + (index + 35) + "%",
              }}
            >
              {word}{" "}
            </span>
          ))}
        </p>
      </section>
      <Box as="section" className="careers-team" bg={INK_BG} data-nav-dark="">
        <h2>We&rsquo;re a team of builders</h2>
        <p>{OPEN_ROLES[0].location}</p>
        <SolidCta tone="light" href="#open-roles">
          See open roles
        </SolidCta>
        <TeamGlobe />
      </Box>
      <Box
        as="section"
        className="careers-roles"
        id="open-roles"
        scrollMarginTop={`${NAV_H}px`}
      >
        <h2>Open roles</h2>
        <ul>
          {OPEN_ROLES.map((role) => (
            <li key={role.id}>
              <Link
                to={rootRoute({}).careers({}).role({ roleId: role.id }).$}
                className="careers-role"
              >
                <h3>{role.team}</h3>
                <p>{role.summary}</p>
                <Image src={role.image} alt="" loading="lazy" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="careers-contact">
          <h2>Join us</h2>
          <div>
            <a href="mailto:careers@rengoai.com">careers@rengoai.com</a>
            <Link to={rootRoute({}).legal({}).privacyPolicy({}).$}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </Box>
      <section className="careers-close" data-nav-dark="">
        <h2>Ready to change the economics of how you operate?</h2>
        <SolidCta tone="light" href={CONTACT_HREF}>
          Book a call
        </SolidCta>
      </section>
    </Box>
    <SiteFooter />
  </Box>
);
