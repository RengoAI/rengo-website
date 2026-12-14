import { NotFound } from "@/components/empty/not-found";
import { ErrorPageFrame } from "@/components/error/error-notice";
import { usePageMeta } from "@/shared/hooks/use-page-meta";
import React from "react";

const AppNotFoundPage: React.FC = () => {
  usePageMeta();
  return (
    <ErrorPageFrame>
      <NotFound />
    </ErrorPageFrame>
  );
};

export default AppNotFoundPage;
