import { chakra } from "@chakra-ui/react";
import "@/components/site/editorial.css";

export const LegalHeader = ({
  title,
  effective,
}: {
  title: string;
  effective: string;
}) => (
  <header className="editorial legal-header">
    <div className="editorial-meta">Effective: {effective}</div>
    <chakra.h1 textStyle="site.reading">{title}</chakra.h1>
  </header>
);
