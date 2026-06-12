export default function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <div className="mb-10 flex items-center gap-4">
        <h2 className="text-2xl font-bold sm:text-3xl">
          <span className="font-mono text-base text-accent">{number}.</span>{" "}
          {title}
        </h2>
        <span className="h-px flex-1 bg-border" />
      </div>
      {children}
    </section>
  );
}
