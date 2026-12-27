import type { Metadata } from "next";
import Script from "next/script";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: "WEBnex: website design for small businesses", template: "%s | WEBnex" },
  description: "WEBnex designs and builds responsive websites for small businesses and growing teams.",
  openGraph: {
    type: "website",
    siteName: "WEBnex",
    title: "WEBnex: website design for small businesses",
    description: "WEBnex designs and builds responsive websites for small businesses and growing teams.",
    ...(siteUrl
      ? {
          url: siteUrl,
          images: [{ url: "/webnex-corporate-logo.png", alt: "WEBnex Web Development Solutions logo." }],
        }
      : {}),
  },
  twitter: siteUrl
    ? { card: "summary_large_image", images: ["/webnex-corporate-logo.png"] }
    : { card: "summary" },
  other: { "site-kind": "other", "page-type": "service" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-type="service"
      data-radius="soft"
      data-buttons="solid"
      data-motion=""
    >
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Script id="motion-state" strategy="beforeInteractive">
          {`document.documentElement.classList.add("m-enter", "mo-js");setTimeout(()=>document.documentElement.classList.add("m-enter-done"),700);setTimeout(()=>document.documentElement.classList.add("mo-safe"),2500);`}
        </Script>
        <Script src="/assets/moments/moments.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}

