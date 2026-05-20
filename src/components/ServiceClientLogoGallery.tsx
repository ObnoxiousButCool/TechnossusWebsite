"use client";

import React from "react";
import Image, { type StaticImageData } from "next/image";
import { useBreakpoint } from "../../ts/breakpoints";

export interface ClientLogoItem {
  src: StaticImageData;
  alt: string;
}

export function ServiceClientLogoGallery({
  logos,
  label = "Trusted By",
}: {
  logos: ClientLogoItem[];
  label?: string;
}) {
  const { isMobile, isTablet } = useBreakpoint();
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    if (!isMobile || logos.length <= 1 || !trackRef.current) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % logos.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, [isMobile, logos.length]);

  React.useEffect(() => {
    if (!isMobile || !trackRef.current) return;
    const item = trackRef.current.children[activeIndex] as HTMLElement | null;
    if (item) {
      item.scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
    }
  }, [activeIndex, isMobile]);

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <p
        style={{
          fontFamily: "General Sans",
          fontSize: 16,
          fontWeight: 500,
          color: "#949494",
          textAlign: "center",
          lineHeight: "24px",
          margin: 0,
        }}
      >
        {label}
      </p>

      <div
        ref={trackRef}
        style={{
          width: "100%",
          display: "grid",
          gap: !isTablet ? 40 : 16,
          gridAutoFlow: isMobile ? "column" : "row",
          gridAutoColumns: isMobile ? "32%" : undefined,
          gridTemplateColumns: isMobile
            ? undefined
            : "repeat(auto-fit, minmax(135px, 0fr))",
          overflowX: isMobile ? "auto" : "visible",
          scrollSnapType: isMobile ? "x mandatory" : undefined,
          paddingBottom: isMobile ? 8 : 0,
          WebkitOverflowScrolling: isMobile ? "touch" : undefined,
          justifyContent: isMobile ? "start" : "center",
        }}
      >
        {logos.map((logo, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scrollSnapAlign: isMobile ? "start" : undefined,
            }}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              style={{ height: "auto", maxWidth: "unset" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
