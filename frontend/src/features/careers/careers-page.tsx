import { rootRoute } from "@/app/app-routes";
import { BookingBand } from "@/components/site/booking-band";
import { NAV_H } from "@/components/site/site-constants";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { OPEN_ROLES } from "@/features/careers/open-roles";
import "@fontsource-variable/inter";
import "@/components/site/editorial.css";
import { Box, Image } from "@chakra-ui/react";
import { Link } from "react-router";
import "./careers.css";

const TEAM_WORDS = "We are a team of builders".split(" ");

export const CareersPage = () => (
  <Box bg="white">
    <SiteNav />
    <Box as="main" id="main">
      <div className="careers">
        <header className="careers-intro">
          <h1>Careers at Rengo AI</h1>
          <Image src="/img/rebrand/use-case-investor-relations.webp" alt="" />
        </header>
        <section className="careers-statement">
          <h2>
            {TEAM_WORDS.map((word, index) => (
              <span
                key={word}
                style={{
                  animationRange: `cover ${index * 5}% cover ${index * 5 + 18}%`,
                }}
              >
                {word}{" "}
              </span>
            ))}
          </h2>
        </section>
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
      </div>
      <BookingBand />
    </Box>
    <SiteFooter />
  </Box>
);
