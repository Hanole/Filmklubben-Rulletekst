import React from "react";
import "./styles.css";
import Link from "next/link";

export const metadata = {
  description: "Filmklubben Rulletekst: filmkvelder, anmeldelser og artikler",
  title: {
    default: 'Filmklubben Rulletekst',
    template: '%s | Filmklubben Rulletekst'
  },
};

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html lang="no">
      <body>
        <header className="site-header">
          <Link className="site-header_logo" href="/">
            Rulletekst
          </Link>
          <p className="site-header_tagline">Filmen er slutt. Samtalen begynner.</p>
          <nav aria-label="Hovedmeny">
            <ul className="site-nav">
              <li>
                <Link href="/artikler">Artikler</Link>
              </li>
              <li>
                <Link href="/anmeldelser">Anmeldelser</Link>
              </li>
            </ul>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p className="site-footer_logo">Rulletekst</p>
          <p>© {new Date().getFullYear()} Filmklubben Rulletekst</p>
        </footer>
      </body>
    </html>
  );
};
