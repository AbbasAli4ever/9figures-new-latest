import type { Metadata } from "next";
import Providers from "./providers";
import ClientBody from "./ClientBody";

export const metadata: Metadata = {
  title: "9figures",
  description: "",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css?family=Outfit:var(--h2-CARD-font-weight),var(--p3-font-weight),600,700,var(--p2-font-weight),500,400,var(--h4-CARD-font-weight)|Playfair+Display:400,600,italic|Instrument+Sans:700,italic|Inter:400,500,600,italic|Figtree:500|Unbounded:500|Lato:400|Gilda+Display:400|Work+Sans:400,500,600,italic|Syncopate:700|Pathway+Extreme:400"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,300,400&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/tailwind.css" />
        <link rel="stylesheet" href="/swiper.css" />
        <link rel="stylesheet" href="/aos.css" />
      </head>
      <Providers>
        <ClientBody>{children}</ClientBody>
      </Providers>
    </html>
  );
}
