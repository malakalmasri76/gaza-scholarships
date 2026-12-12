export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 rounded-2xl bg-forest p-6 text-white sm:p-8">
      <p className="mb-2 text-small font-semibold text-lime">{eyebrow}</p>
      <h1 className="text-heading font-bold">{title}</h1>
      <p className="mt-2 text-[#dae8dd]">{description}</p>
    </div>
  );
}