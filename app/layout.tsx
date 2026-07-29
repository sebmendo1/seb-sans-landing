import type { Metadata, Viewport } from "next";
import { AgentManifestHead } from "@/components/AgentManifest";
import { getAgentInstallManifest } from "@/lib/agent-manifest";
import "./globals.css";

const manifest = getAgentInstallManifest();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Seb Sans — readable type for AI-native products",
  description:
    "A variable typeface tuned for AI-generated content — answers, drafts, summaries, and streamed UI copy. Easier to read and process. Install: npx seb-sans-font install --with-skill",
  metadataBase: new URL(manifest.homepage),
  applicationName: "Seb Sans",
  other: {
    "seb-sans:install-command": manifest.forAgents.runNow,
    "seb-sans:verify-command": manifest.forAgents.verify.command,
    "seb-sans:install-manifest": manifest.links.installJson,
  },
  openGraph: {
    title: "Seb Sans — readable type for AI-native products",
    description:
      "A variable typeface tuned for AI-generated content — answers, drafts, summaries, and streamed UI copy. Easier to read and process.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seb Sans — readable type for AI-native products",
    description:
      "A variable typeface tuned for AI-generated content — answers, drafts, summaries, and streamed UI copy. Easier to read and process.",
  },
  alternates: {
    types: {
      "application/json": [{ url: "/install.json", title: "Seb Sans install manifest" }],
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <AgentManifestHead />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
