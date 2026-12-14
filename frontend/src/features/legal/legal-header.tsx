import "@fontsource-variable/inter";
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
    <h1>{title}</h1>
  </header>
);
