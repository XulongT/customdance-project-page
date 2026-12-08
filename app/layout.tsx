import type { Metadata, Viewport } from "next";
import "./globals.css";
import { initializeColorTheme } from "./color-theme";

const isGitHubPagesBuild = process.env.GITHUB_PAGES === "true";
const assetBase = isGitHubPagesBuild ? "/customdance-project-page" : "";
const canonicalUrl = "https://xulongt.github.io/customdance-project-page/";
const paperPdfUrl = "https://dl.acm.org/doi/epdf/10.1145/3829340.3842188";
const paperTitle =
  "CustomDance: Customized 3D Dance Generation with Coarse-to-Fine Human-Centered Interactive Control";

export const metadata: Metadata = {
  metadataBase: new URL("https://xulongt.github.io"),
  title: paperTitle,
  description:
    "CustomDance is an interactive, human-centered system for customized 3D dance generation through music-aware planning, phrase retrieval, and iterative refinement.",
  alternates: {
    canonical: canonicalUrl,
    types: {
      "application/pdf": paperPdfUrl,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  keywords: [
    "CustomDance",
    "3D dance generation",
    "interactive choreography",
    "human-in-the-loop",
    "3D human motion generation",
    "SIGGRAPH Asia 2026",
  ],
  authors: [
    { name: "Xulong Tang" },
    { name: "Kaixing Yang" },
    { name: "Xiaohu Guo" },
    { name: "Balakrishnan Prabhakaran" },
    { name: "Rawan Alghofaili" },
  ],
  icons: {
    icon: `${assetBase}/favicon.png`,
  },
  openGraph: {
    title: paperTitle,
    description:
      "Interactive, human-centered 3D choreography authoring through music-aware planning, phrase retrieval, and iterative refinement.",
    type: "website",
    url: canonicalUrl,
    images: [
      {
        url: `${assetBase}/assets/media/hero-teaser.webp`,
        width: 2800,
        height: 870,
        alt: "CustomDance choreography results.",
      },
    ],
  },
  other: {
    citation_title: paperTitle,
    citation_pdf_url: paperPdfUrl,
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeColorTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
