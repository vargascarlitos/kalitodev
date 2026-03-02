interface TechTagProps {
  label: string;
}

export default function TechTag({ label }: TechTagProps) {
  return (
    <span className="inline-block rounded-full border border-border bg-surface/50 px-3 py-1 text-xs font-medium text-text-secondary">
      {label}
    </span>
  );
}
