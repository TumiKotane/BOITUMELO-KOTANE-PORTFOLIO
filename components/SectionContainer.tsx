interface SectionContainerProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

export default function SectionContainer({
  id,
  className,
  children,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`max-w-content mx-auto section-padding ${className ?? ""}`}
    >
      {children}
    </section>
  );
}
