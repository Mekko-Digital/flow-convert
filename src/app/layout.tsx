import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FlowConvert — HTML to Webflow in Minutes",
  description:
    "Open-source HTML/CSS/JS to Webflow converter. Paste your code, click Convert, and paste straight into Webflow Designer. Open-sourced by Mekko Digital.",
  metadataBase: new URL("https://flowconvert.mekkodigital.com"),
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "FlowConvert — HTML to Webflow in Minutes",
    description:
      "Open-source HTML/CSS/JS to Webflow converter. Auto-copies Webflow-ready JSON to your clipboard.",
    url: "https://flowconvert.mekkodigital.com",
    siteName: "FlowConvert",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FlowConvert — HTML to Webflow in Minutes",
    description:
      "Open-source HTML/CSS/JS to Webflow converter. Paste, click, paste into Designer.",
  },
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
