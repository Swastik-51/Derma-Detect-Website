import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  id?: string;
};

export default function Section({
  eyebrow,
  title,
  description,
  children,
  className,
  id
}: Props) {
  return (
    <section id={id} className={`flex flex-col gap-4 ${className || ""}`}>
      {eyebrow ? <p className="label">{eyebrow}</p> : null}
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {description ? (
          <p className="text-sm text-[color:var(--muted)]">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
