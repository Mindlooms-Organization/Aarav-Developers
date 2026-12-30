import type { Metadata } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://arav.group");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Arav Contracts Limited — Website Editions",
  description:
    "Select and compare three website concepts for Arav Contracts Limited: Editorial Bright, Material Study, and Evening Classic.",
  openGraph: {
    type: "website",
    siteName: "Arav Contracts Limited",
    title: "Arav Contracts Limited — Website Editions",
    description:
      "Select and compare three website concepts for Arav Contracts Limited.",
    url: "/",
    images: [
      {
        url: "/catalog/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Arav Contracts Limited — Three portfolio website concepts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arav Contracts Limited — Website Editions",
    description:
      "Select and compare three website concepts for Arav Contracts Limited.",
    images: ["/catalog/og-image.jpg"],
  },
};

export default function CatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#f6f5f2",
          color: "#14171c",
          fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif',
          WebkitFontSmoothing: "antialiased",
        }}
      >
        {children}
      </body>
    </html>
  );
}
