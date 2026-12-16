import { rootRoute } from "@/app/app-routes";
import { Button } from "@/brand-system";
import {
  ArticleHeading,
  ArticleList,
  ArticleParagraph,
} from "@/components/site/article";
import { Editorial, PagePhoto } from "@/components/site/editorial";
import {
  getOpenRoleById,
  PREVIOUS_ROLE_IDS,
  roleMailto,
  type JobContentBlock,
} from "@/features/careers/open-roles";
import { useRequiredStringParams } from "@/shared/hooks/use-required-string-params";
import { Box } from "@chakra-ui/react";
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
      title={role.title}
      image={<PagePhoto photo={role.image} priority />}
      meta={[role.location, role.employmentType]}
      contents={role.sections.map(({ heading }) => heading)}
    >
      {role.sections.map((section) => (
        <React.Fragment key={section.heading}>
          <ArticleHeading text={section.heading} />
          {section.blocks.map((block, i) => (
            <JobBlock key={i} block={block} />
          ))}
        </React.Fragment>
      ))}
      <Box pt="24px">
        <Button href={roleMailto(role.title)}>Apply for this job</Button>
      </Box>
    </Editorial>
  );
};
