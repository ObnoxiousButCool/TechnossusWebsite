"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Breadcrumb } from "../../../components/Breadcrumb";
import { Tag } from "../../../components/Tag";
import { Button } from "../../../components/Button";
import { Stats } from "../../../components/Stats";
import { CTABanner } from "../../../components/CTABanner";
import { FadeUp } from "../../../components/Animate/FadeUp";
import { useBreakpoint } from "../../../ts/breakpoints";

const sans = '"General Sans", system-ui, -apple-system, sans-serif';
const serif = '"Roboto Serif", Georgia, serif';
const red = "#ED2939";
const dark1 = "#1B1B1B";

const CornerTL = () => (
  <>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 118,
        height: 10,
        background: red,
        pointerEvents: "none",
        zIndex: 2,
      }}
    />
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 10,
        height: 118,
        background: red,
        pointerEvents: "none",
        zIndex: 2,
      }}
    />
  </>
);
const CornerBR = () => (
  <>
    <div
      style={{
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 118,
        height: 10,
        background: red,
        pointerEvents: "none",
        zIndex: 2,
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 10,
        height: 118,
        background: red,
        pointerEvents: "none",
        zIndex: 2,
      }}
    />
  </>
);

const CheckIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <circle cx="12" cy="12" r="11" stroke="#383838" strokeWidth="1.5" />
    <path
      d="M7.5 12.5L10.5 15.5L16.5 9.5"
      stroke="#383838"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export interface CaseStudyData {
  slug: string;
  tagLine: string;
  title: string;
  heroImage: string;

  clientName: string;
  clientDescription: string;

  challengeHeading: string;
  challengeBody: string;

  solutionHeading: string;
  solutionBody: string;
  solutionCapabilities: string[];

  impactHeading: string;
  impactDescription: string;
  impactContextLabel?: string;
  impactContextBody?: string;
  impactCards: { title: string; body: string }[];
  industryStats: { value: string; label: string }[];

  relatedCaseStudies: {
    tags: string;
    title: string;
    excerpt: string;
    image: string;
    slug: string;
  }[];
}

export default function CaseStudyDetail({ data }: { data: CaseStudyData }) {
  const { isMobile, isTablet } = useBreakpoint();
  const router = useRouter();

  const inner: React.CSSProperties = {
    maxWidth: 1440,
    margin: "0 auto",
    padding: isMobile ? "48px 16px" : isTablet ? "60px 32px" : "60px 80px",
  };

  const d3 = (color?: string): React.CSSProperties => ({
    fontFamily: serif,
    fontSize: isMobile ? 22 : isTablet ? 28 : 36,
    lineHeight: isMobile ? "26px" : isTablet ? "32px" : "40px",
    fontWeight: 500,
    letterSpacing: "0px",
    margin: 0,
    color: color ?? "#FFFFFF",
  });

  const cols3 = isMobile
    ? "1fr"
    : isTablet
      ? "repeat(2, 1fr)"
      : "repeat(3, 1fr)";
  const cols2 = isMobile ? "1fr" : "repeat(2, 1fr)";
  const cols1 = isMobile ? "1fr" : "repeat(1, 1fr)";
  const stackHero = !isMobile && isTablet;
  const stackLayout = isMobile || isTablet;

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ background: "#fff" }}>
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: isMobile
              ? "32px 16px 48px"
              : isTablet
                ? "40px 32px 60px"
                : "40px 80px 80px",
          }}
        >
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Case Studies", href: "/case-studies" },
              { label: data.tagLine.split("•")[0].trim(), active: true },
            ]}
          />
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: "flex-start",
              gap: isMobile ? 32 : 60,
              marginTop: 40,
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <FadeUp>
                <Tag label={data.tagLine} />
              </FadeUp>
              <FadeUp delay={60}>
                <h1
                  style={{
                    fontFamily: serif,
                    fontWeight: 500,
                    fontSize: isMobile ? 26 : isTablet ? 36 : 48,
                    lineHeight: isMobile ? "34px" : isTablet ? "42px" : "52px",
                    letterSpacing: isMobile ? 0 : -0.96,
                    color: "#1E1E1E",
                    margin: 0,
                  }}
                >
                  {data.title}
                </h1>
              </FadeUp>
            </div>
            {!isMobile && (
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <img
                  src={data.heroImage}
                  alt={data.title}
                  style={{
                    width: "100%",
                    maxWidth: "100%",
                    height: 400,
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── CLIENT & CHALLENGE ── */}
      <section style={{ background: "#fff" }}>
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: isMobile ? "0 16px" : isTablet ? "0 32px" : "0 80px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: stackLayout ? "column" : "row",
              gap: 20,
              width: "100%",
            }}
          >
            {/* Client panel */}
            <div
              style={{
                flex: 1,
                minWidth: 0,
                background: "#F5F5F5",
                padding: isMobile
                  ? "24px 16px"
                  : isTablet
                    ? "28px 20px"
                    : "32px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <Tag label="CLIENT" />
              <FadeUp>
                <h2
                  style={{
                    fontFamily: serif,
                    fontWeight: 600,
                    fontSize: isMobile ? 20 : isTablet ? 26 : 32,
                    lineHeight: isMobile ? "24px" : isTablet ? "30px" : "36px",
                    color: "#1E1E1E",
                    margin: 0,
                  }}
                >
                  {data.clientName}
                </h2>
              </FadeUp>
              <p
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: isMobile ? 14 : 15,
                  lineHeight: 1.6,
                  color: "#5C5C5C",
                  margin: 0,
                }}
              >
                {data.clientDescription}
              </p>
            </div>

            {/* Challenge panel */}
            <div
              style={{
                flex: 1,
                minWidth: 0,
                padding: isMobile
                  ? "24px 16px"
                  : isTablet
                    ? "28px 20px"
                    : "32px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <Tag label="CHALLENGES" />
              <FadeUp>
                <h2
                  style={{
                    fontFamily: serif,
                    fontWeight: 600,
                    fontSize: isMobile ? 20 : isTablet ? 26 : 32,
                    lineHeight: isMobile ? "24px" : isTablet ? "30px" : "36px",
                    color: red,
                    margin: 0,
                  }}
                >
                  {data.challengeHeading}
                </h2>
              </FadeUp>
              <p
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: isMobile ? 14 : 15,
                  lineHeight: 1.6,
                  color: "#5C5C5C",
                  margin: 0,
                }}
              >
                {data.challengeBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section style={{ background: "#fff" }}>
        <div style={inner}>
          <Tag label="SOLUTION" />
          <FadeUp>
            <h2 style={{ ...d3(red), marginTop: 16 }}>
              {data.solutionHeading}
            </h2>
          </FadeUp>

          <div
            style={{
              display: "flex",
              flexDirection: stackLayout ? "column" : "row",
              gap: isMobile ? 20 : 24,
              alignItems: "stretch",
              marginTop: 28,
              width: "100%",
            }}
          >
            <p
              style={{
                flex: 1,
                minWidth: 0,
                fontFamily: sans,
                fontWeight: 500,
                fontSize: isMobile ? 14 : 15,
                lineHeight: 1.6,
                color: "#5C5C5C",
                margin: 0,
              }}
            >
              {data.solutionBody}
            </p>

            {/* Capabilities card */}
            <div
              style={{
                flex: 1,
                minWidth: 0,
                padding: isMobile ? "20px 16px" : "24px 20px",
                display: "flex",
                borderLeft: isMobile ? "none" : "4px solid #ED2939",
                borderTop: isMobile ? "4px solid #ED2939" : "none",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <p
                style={{
                  fontFamily: sans,
                  fontWeight: 600,
                  fontSize: isMobile ? 16 : 18,
                  lineHeight: "24px",
                  color: "#1E1E1E",
                  margin: 0,
                }}
              >
                Key solution capabilities included:
              </p>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {data.solutionCapabilities.map((cap, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 16,
                    }}
                  >
                    <CheckIcon />
                    <span
                      style={{
                        fontFamily: sans,
                        fontWeight: 500,
                        fontSize: isMobile ? 14 : 16,
                        lineHeight: 1.7,
                        color: "#383838",
                      }}
                    >
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMPACT ── */}
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : isTablet ? "0 32px" : "0 80px",
        }}
      >
        <div style={{ marginBottom: isMobile ? 12 : 16 }}>
          <Tag label="IMPACT" variant="dark" />
        </div>

        <section
          style={{
            background: dark1,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <CornerTL />
          <CornerBR />
          <div
            style={{
              padding: isMobile
                ? "40px 24px"
                : isTablet
                  ? "48px 40px"
                  : "56px 68px",
              display: "flex",
              flexDirection: "column",
              gap: 36,
            }}
          >
            {/* Top: heading + cards */}
            <div
              style={{
                display: "flex",
                flexDirection: stackLayout ? "column" : "row",
                gap: isMobile ? 20 : 24,
                alignItems: "stretch",
                width: "100%",
              }}
            >
              {/* Left column */}
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: isMobile ? 16 : 20,
                }}
              >
                <FadeUp>
                  <h2 style={d3("#fff")}>{data.impactHeading}</h2>
                </FadeUp>
                <p
                  style={{
                    fontFamily: sans,
                    fontWeight: 500,
                    fontSize: isMobile ? 14 : 15,
                    lineHeight: 1.6,
                    color: "#E1E0E0",
                    margin: 0,
                  }}
                >
                  {data.impactDescription}
                </p>

                {(data.impactContextLabel || data.impactContextBody) && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    {data.impactContextLabel && (
                      <p
                        style={{
                          fontFamily: sans,
                          fontWeight: 600,
                          fontSize: isMobile ? 16 : 18,
                          lineHeight: "24px",
                          color: "#fff",
                          margin: 0,
                        }}
                      >
                        {data.impactContextLabel}
                      </p>
                    )}
                    {data.impactContextBody && (
                      <p
                        style={{
                          fontFamily: sans,
                          fontWeight: 500,
                          fontSize: isMobile ? 13 : 14,
                          lineHeight: 1.5,
                          color: "#ADADAD",
                          margin: 0,
                        }}
                      >
                        {data.impactContextBody}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Right column — impact cards */}
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: 16,
                }}
              >
                {data.impactCards.map((card, i) => (
                  <>
                    <div
                      key={i}
                      style={{
                        background: "#1E1E1E",
                        padding: isMobile ? 16 : 20,
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                      }}
                    >
                      <p
                        style={{
                          fontFamily: sans,
                          fontWeight: 600,
                          fontSize: isMobile ? 16 : 18,
                          lineHeight: "24px",
                          color: red,
                          margin: 0,
                        }}
                      >
                        {card.title}
                      </p>
                      <p
                        style={{
                          fontFamily: sans,
                          fontWeight: 500,
                          fontSize: isMobile ? 13 : 14,
                          lineHeight: 1.5,
                          color: "#fff",
                          margin: 0,
                        }}
                      >
                        {card.body}
                      </p>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: 1,
                        background: "#5C5C5C",
                      }}
                    />
                  </>
                ))}
              </div>
            </div>

            {/* Industry stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : `repeat(${data.industryStats.length}, 1fr)`,
                gap: 20,
              }}
            >
              {data.industryStats.map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: "#1E1E1E",
                    borderTop: "1px solid #ED2939",
                    borderLeft: "1px solid #ED2939",
                    padding: isMobile ? 16 : 24,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <Stats
                    value={s.value}
                    label={s.label}
                    style={{ whiteSpace: "normal" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── RELATED CASE STUDIES ── */}
      {data.relatedCaseStudies.length > 0 && (
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: isMobile ? "0 16px" : isTablet ? "0 32px" : "0 80px",
            marginTop: isMobile ? 40 : 60,
          }}
        >
          <div style={{ marginBottom: isMobile ? 12 : 16 }}>
            <Tag label="PROOF" variant="dark" />
          </div>

          <section
            style={{
              background: dark1,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <CornerTL />
            <CornerBR />
            <div
              style={{
                padding: isMobile
                  ? "32px 16px"
                  : isTablet
                    ? "40px 32px"
                    : "48px 56px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: isMobile ? "flex-start" : "flex-end",
                  flexDirection: isMobile ? "column" : "row",
                  justifyContent: "space-between",
                  gap: 20,
                  marginBottom: 36,
                  width: "100%",
                }}
              >
                <h2 style={d3("#fff")}>
                  Success <span style={{ color: red }}>stories</span>
                </h2>
                <a
                  href="/case-studies"
                  style={{
                    fontFamily: sans,
                    fontSize: 14,
                    color: red,
                    textDecoration: "underline",
                    whiteSpace: "nowrap",
                  }}
                >
                  View All
                </a>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: cols3,
                  gap: isMobile ? 16 : 20,
                  width: "100%",
                }}
              >
                {data.relatedCaseStudies.map((cs, i) => (
                  <article
                    key={i}
                    style={{
                      background: "#1E1E1E",
                      border: "1px solid #5C5C5C",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <img
                      src={cs.image}
                      alt={cs.title}
                      style={{
                        width: "100%",
                        height: isMobile ? 200 : 240,
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    <div
                      style={{
                        padding: isMobile ? "20px" : "24px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                        flex: 1,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: sans,
                          fontSize: 14,
                          fontWeight: 600,
                          textTransform: "uppercase",
                          color: "#ADADAD",
                        }}
                      >
                        {cs.tags}
                      </div>
                      <h3
                        style={{
                          fontFamily: sans,
                          fontSize: isMobile ? 18 : 20,
                          fontWeight: 600,
                          color: "#fff",
                          lineHeight: 1.4,
                          margin: 0,
                        }}
                      >
                        {cs.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: sans,
                          fontSize: isMobile ? 14 : 16,
                          lineHeight: 1.6,
                          color: "#E1E0E0",
                          flex: 1,
                          margin: 0,
                        }}
                      >
                        {cs.excerpt}
                      </p>
                      <Button
                        variant="secondary"
                        label="View Case Study"
                        onClick={() => router.push(`/case-studies/${cs.slug}`)}
                        style={{
                          width: isMobile ? "100%" : "50%",
                          minWidth: isMobile ? undefined : 180,
                          maxWidth: "100%",
                          fontSize: "15px",
                          fontWeight: 600,
                        }}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ── CTA BANNER ── */}
      {/* <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: isMobile ? "0 16px" : isTablet ? "0 32px" : "0 80px",
        }}
      >
        <CTABanner
          size="large"
          label="LET'S WORK ON IT TOGETHER"
          heading="Ready to become our next success story?"
          body="Whether you're modernizing systems, building a new product, or scaling engineering, we're ready to collaborate."
          primaryCta="Schedule a Strategy Session"
          secondaryCta="Contact Us"
          style={{ width: "100%", maxWidth: "100%", margin: 0 }}
        />
        </div> */}
      <div style={{ height: isMobile ? 48 : 80 }} />
    </>
  );
}
