import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "jeremylawrance01-web.github.io";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const origin = `${protocol}://${host}`;
  const description =
    "Official support, Fortis Pro purchase, and privacy information for the Fortis strength-training app.";

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Fortis Support",
      template: "%s | Fortis",
    },
    description,
    openGraph: {
      type: "website",
      title: "Fortis — Strength, structured",
      description,
      images: [
        {
          url: `${origin}/og.png`,
          width: 1200,
          height: 630,
          alt: "Fortis — Strength, structured",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Fortis — Strength, structured",
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
