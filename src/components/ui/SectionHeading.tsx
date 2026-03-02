interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 text-center md:mb-16">
      <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-cyan-500" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
          {subtitle}
        </p>
      )}
    </div>
  );
}
