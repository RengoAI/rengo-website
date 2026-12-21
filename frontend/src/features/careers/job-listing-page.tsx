import { rootRoute } from "@/app/app-routes";
import {
  ArticleContents,
  ArticleHeading,
  ArticleList,
  ArticleParagraph,
} from "@/components/site/article";
import { Editorial } from "@/components/site/editorial";
import { PagePhoto } from "@/components/site/photo-finish";
import { SolidCta } from "@/components/site/solid-cta";
import {
  getOpenRoleById,
  PREVIOUS_ROLE_IDS,
  roleMailto,
  type JobContentBlock,
} from "@/features/careers/open-roles";
import { useRequiredStringParams } from "@/shared/hooks/use-required-string-params";
import { chakra } from "@chakra-ui/react";
import React from "react";
import { Navigate } from "react-router";

const JobBlock: React.FC<{ block: JobContentBlock }> = ({ block }) =>
  block.type === "paragraph" ? (
    <ArticleParagraph>{block.text}</ArticleParagraph>
  ) : (
    <ArticleList items={block.items} />
  );

export const JobListingPage: React.FC = () => {
  const { roleId } = useRequiredStringParams();
  const role = getOpenRoleById(roleId);

  if (!role) {
    // An old address goes to the role's new one; anything else to careers.
    const renamed = PREVIOUS_ROLE_IDS[roleId];
    return (
      <Navigate
        to={
          renamed
            ? rootRoute({}).careers({}).role({ roleId: renamed }).$
            : rootRoute({}).careers({}).$
        }
        replace
      />
    );
  }

  return (
    <Editorial
      title={
        <chakra.span
          display="block"
          fontSize={{ base: "min(2.25rem, 7.5vw)", md: "inherit" }}
          lineHeight={{ base: "1.1", md: "inherit" }}
        >
          Member of {role.group}
          <br />
          {role.team}
        </chakra.span>
      }
      image={<PagePhoto photo={role.image} />}
      meta={[role.location, role.employmentType]}
    >
      <ArticleContents headings={role.sections.map(({ heading }) => heading)} />
      {role.sections.map((section) => (
        <React.Fragment key={section.heading}>
          <ArticleHeading text={section.heading} />
          {section.blocks.map((block, i) => (
            <JobBlock key={i} block={block} />
          ))}
        </React.Fragment>
      ))}
      <SolidCta href={roleMailto(role.title)}>Apply for this job</SolidCta>
    </Editorial>
  );
};
