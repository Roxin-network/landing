import type { ReactNode } from "react";

export function CompanySection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="r-shell r-inner-page" id="main">
      <header className="r-heading">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      {children}
    </main>
  );
}
