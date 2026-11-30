import Link from "next/link";

type Props = {
  eyebrow: string;
  title: string;
  as?: "h1" | "h2";
  link?: { href: string; label: string };
  className?: string;
};

export function Eyebrow({
  children,
  tone = "chispa",
}: {
  children: string;
  tone?: "chispa" | "cian";
}) {
  return (
    <span
      className={`text-sm font-semibold tracking-[0.12em] uppercase ${tone === "chispa" ? "text-chispa" : "text-cian"}`}
    >
      {children}
    </span>
  );
}

export function SectionHeader({ eyebrow, title, as = "h2", link, className = "" }: Props) {
  const Heading = as;
  return (
    <div className={`mb-9 flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading className="font-display text-h2 mt-2.5 font-bold">{title}</Heading>
      </div>
      {link ? (
        <Link
          href={link.href}
          className="text-cian-claro hover:text-chispa-clara py-3 font-semibold"
        >
          {link.label} <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  );
}
