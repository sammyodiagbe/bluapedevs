import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: "white" | "gray";
  padding?: "sm" | "md" | "lg";
}

export default function Section({
  children,
  className = "",
  background = "white",
  padding = "lg",
}: SectionProps) {
  const bgStyles = {
    white: "bg-white",
    gray: "bg-zinc-50",
  };

  const paddingStyles = {
    sm: "py-12",
    md: "py-16",
    lg: "py-24",
  };

  return (
    <section
      className={`${bgStyles[background]} ${paddingStyles[padding]} ${className}`}
    >
      <div className="container mx-auto px-4 max-w-7xl">{children}</div>
    </section>
  );
}
