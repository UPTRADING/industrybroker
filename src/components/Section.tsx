import { ReactNode } from "react";

export const Section = ({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) => (
  <section className={`px-6 py-16 md:py-20 ${className}`}>
    <div className="mx-auto w-full max-w-6xl">{children}</div>
  </section>
);
