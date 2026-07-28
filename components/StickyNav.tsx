"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { InstallMethodSwitch } from "@/components/InstallMethodSwitch";
import { useInstallMethod } from "@/components/InstallMethodContext";
import { dispatchDownloadClick } from "@/lib/download-click";
import { FONT_RELEASE_ZIP_URL } from "@/lib/install-commands";

export function StickyNav() {
  const { channel, setChannel } = useInstallMethod();
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    function onScroll() {
      setAtTop(window.scrollY <= 0);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleDownload() {
    dispatchDownloadClick({ source: "nav" });
    setChannel("download");
  }

  return (
    <header className={`site-nav${atTop ? "" : " site-nav--hidden"}`}>
      <div className="site-shell site-nav-inner">
        <Link className="brand-mark" href="#" aria-label="Seb Sans home">
          <span className="brand-dot" aria-hidden="true" />
        </Link>

        <InstallMethodSwitch className="nav-segmented" />

        <a
          href={FONT_RELEASE_ZIP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-get-it${channel === "download" ? " btn-get-it--active" : ""}`}
          onClick={handleDownload}
          aria-label="Download Seb Sans v0.7.2"
          aria-pressed={channel === "download"}
        >
          <span>Download</span>
          <span className="btn-get-it-icon" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}
