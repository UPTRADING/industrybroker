export const PageHeader = ({
  eyebrow,
  title,
  subtitle
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) => (
  <div className="space-y-4">
    <p className="section-label">{eyebrow}</p>
    <h1 className="section-title text-4xl md:text-5xl">{title}</h1>
    <p className="max-w-3xl text-lg text-steel-600">{subtitle}</p>
  </div>
);
