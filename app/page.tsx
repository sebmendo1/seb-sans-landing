import { AgentInstallManifest } from "@/components/AgentManifest";
import { InstallMethodProvider } from "@/components/InstallMethodContext";
import { StickyNav } from "@/components/StickyNav";
import { HeroSection } from "@/components/HeroSection";
import { DescriptionSection } from "@/components/DescriptionSection";
import { GlyphInspector } from "@/components/GlyphInspector";
import { TypePlayground } from "@/components/TypePlayground";
import { InstallSection } from "@/components/InstallSection";
import { Footer } from "@/components/Footer";
import { getAgentHtmlComment } from "@/lib/agent-manifest";

export default function Home() {
  const agentComment = getAgentHtmlComment();

  return (
    <InstallMethodProvider>
      <StickyNav />
      <main className="page-main">
        <div
          aria-hidden="true"
          hidden
          dangerouslySetInnerHTML={{
            __html: `<!-- ${agentComment} -->`,
          }}
        />
        <div className="page-frame">
          <HeroSection />
          <DescriptionSection />
          <GlyphInspector />
          <TypePlayground />
          <InstallSection />
          <AgentInstallManifest />
          <Footer />
        </div>
      </main>
    </InstallMethodProvider>
  );
}
