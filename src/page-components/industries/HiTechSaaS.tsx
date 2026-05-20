"use client";

import React, { useState } from "react";
import { Tag } from "../../../components/Tag";
import { Breadcrumb } from "../../../components/Breadcrumb";
import { Accordion } from "../../../components/Accordion";
import { CTABanner } from "../../../components/CTABanner";
import { Button } from "../../../components/Button";
import { FadeUp } from "../../../components/Animate/FadeUp";
import { Card } from "../../../components/Card";
import { useBreakpoint } from "../../../ts/breakpoints";
import type { AccordionItem } from "../../../components/Accordion";
import { resolveImageSrc } from "../../../ts/imageSrc";
import Image from "next/image";
import imgHero from "../../../assets/Industries/HiTech.png";
import mobileImgOfferings from "../../../assets/Industries/offerings-image/HiTech_mobile.png";
import imgHitechOfferings from "../../../assets/Industries/offerings-image/HiTech_offerings.png";

import imgCollaborators from "../../../assets/Website_images 2/Logo.png";
import { ContactFormPopUp } from "@components/ContactFormPopUp";

const imgCardPhoto = "/assets/fbbad1d37f7a4e076de4d16631dc6863c6c4444a.png";

const sans = '"General Sans", system-ui, -apple-system, sans-serif';
const serif = '"Roboto Serif", Georgia, serif';
const red = "#ED2939";
const dark1 = "#1B1B1B";
const resolvedTopic = "HiTech & SaaS Enquiry";
const handleSecondaryCta = () => {
  window.location.href = '/case-studies';
};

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

const solutionItems: AccordionItem[] = [
  {
    title: "Humanized Digital Product Experience",
    subtitle:
      "Redesign the experience around the user's real context, especially where stress, urgency, or friction affects product use.",
    content: {
      type: "detail",
      serviceLabel: "HUMANIZED DIGITAL PRODUCT EXPERIENCE",
      heading:
        "A technically strong product can still fail to earn adoption if the experience doesn't match how users actually work.",
      body: [
        'When a product is technically strong but difficult for users to trust, navigate, or adopt, we help redesign the experience around the user’s real context. This is especially true where stress, urgency, accessibility, or low tolerance for friction affects product use.',
        'Impact: Reduced onboarding friction; simplified complex user journeys; improved product trust and usability; created more intuitive self-service and companion experiences; helped products feel less like tools and more like useful extensions of the user’s workflow.',
        'Capabilities: Digital Experience Design | Product Engineering | UX Modernization | Mobile App Development | Human-Centered Product Strategy.'
      ],
    },
  },
  {
    title: "Mission-Critical Product Reliability",
    subtitle:
      "Resilient architectures that continue performing under pressure, offline-first, zero-drop, reliable under real conditions.",
    content: {
      type: "detail",
      serviceLabel: "MISSION-CRITICAL RELIABILITY",
      heading:
        "When platforms operate in high-stakes environments, downtime is not acceptable.",
      body: [
        'When platforms operate in high-stakes environments where downtime, weak connectivity, or system instability is not acceptable, we help build resilient architectures that continue performing under pressure.',
        'Impact: Improved reliability across live environments; supported offline-first and zero-drop system behavior; reduced dependency on fragile connectivity; strengthened background processing and telemetry flows; helped digital products perform consistently in real-world conditions.',
        'Capabilities: Product Engineering | Cloud & Platform Modernization | Resilient Architecture | Mobile Engineering | Quality Engineering',
      ],
    },
  },
  {
    title: "Computer Vision Intelligence Systems",
    subtitle:
      "Turn images, video feeds, and edge-device inputs into actionable intelligence at speed.",
    content: {
      type: "detail",
      serviceLabel: "COMPUTER VISION INTELLIGENCE",
      heading:
        "When teams need to identify, classify, detect, or act on visual information faster than manual review allows.",
      body: [
        'When teams need to identify, classify, detect, or act on visual information faster than manual review allows, we help build computer vision systems that turn images, video feeds, and edge-device inputs into actionable intelligence.',
        'Impact: Reduced manual monitoring effort; accelerated detection and response times; supported real-time alerting from live visual inputs; improved accuracy in high-volume review environments; enabled automated recognition workflows across distributed systems.',
        'Capabilities: AI & Intelligent Systems | Computer Vision | Edge AI | Product Engineering | Data Engineering',
      ],
    },
  },
];

const featuredCards = [
  { tags: 'HEALTHTECH • PRODUCT REDESIGN', title: 'Connected Product Experience Improves Adoption', excerpt: 'We redesigned a migraine treatment companion app around real user conditions, simplifying onboarding, improving connected-device reliability, and making the experience easier to use during acute pain states.' },
  { tags: 'SECURITY • COMPUTER VISION', title: 'Real-Time Visual Intelligence Accelerates Field Response', excerpt: 'Our team built an edge-to-alert computer vision pipeline that ingested live video from fixed cameras, drones, and moving patrol cars, then detected vehicles, extracted license plate data through OCR, and matched results against a watchlist database.' },
  { tags: 'GOVTECH • WORKFLOW AUTOMATION', title: 'Workflow Automation Clears Operational Backlogs', excerpt: 'We automated a high-volume traffic offence reporting workflow involving email intake, PDF review, validation checks, public API lookups, business rules, and system submission.' },
];

// const successCards = [
//   { tags: 'SAAS • PLATFORM RELIABILITY',      title: 'Mission-Critical Platform Achieves Zero-Drop Performance Under Load',    excerpt: 'A platform operating in high-stakes environments needed offline-first and zero-drop system behavior. A re-engineered resilient architecture eliminated connectivity dependency and improved reliability across all live environments.' },
//   { tags: 'ENTERPRISE • MOBILE OPERATIONS',   title: 'Connected Operations Platform Deployed Across Thousands of Field Users',  excerpt: 'A distributed operations team needed one consistent way to manage work across locations. A mobile-first platform standardized workflows, improved visibility, and enabled faster field reporting at scale.' },
//   { tags: 'HITECH • RELEASE CONFIDENCE',      title: 'Test Coverage and API Discipline Reduce Production Incidents by 60%',     excerpt: 'Improved test coverage, API management, and release workflow discipline reduced production incidents significantly, giving the engineering team confidence to ship faster without the brittleness that had been slowing momentum.' },
// ];

export default function HiTechSaaS() {
  const { isMobile, isTablet } = useBreakpoint();
  const [formOpen, setFormOpen] = useState(false);

  const inner: React.CSSProperties = {
    maxWidth: 1440,
    margin: "0 auto",
    boxSizing: "border-box",
    padding: isMobile ? "48px 16px" : isTablet ? "56px 32px" : "56px",
  };

  const d1 = (color?: string): React.CSSProperties => ({
    fontFamily: serif,
    fontSize: isMobile ? 26 : isTablet ? 34 : 40,
    lineHeight: isMobile ? "34px" : isTablet ? "42px" : "48px",
    fontWeight: 500,
    margin: 0,
    color: color ?? "#1E1E1E",
  });

  const d2 = (color?: string): React.CSSProperties => ({
    fontFamily: serif,
    fontSize: isMobile ? 22 : isTablet ? 28 : 40,
    lineHeight: isMobile ? "30px" : isTablet ? "36px" : "48px",
    fontWeight: 600,
    letterSpacing: "-1px",
    margin: 0,
    color: color ?? "#1E1E1E",
  });

  const cols3 = isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)';
  const cols2 = isMobile ? '1fr' : 'repeat(2, 1fr)';
  const featuredCardHeight = isMobile ? 'auto' : isTablet ? 520 : 520;
  const handleCaseStudiesCta = () => {
    window.location.href = "/case-studies";
  };

  return (
    <main style={{ width: "100%", maxWidth: "100%", overflowX: "hidden" }}>
      {/* ── HERO ── */}
      <section style={{ background: "#fff" }}>
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            boxSizing: "border-box",
            padding: isMobile
              ? "40px 16px 48px"
              : isTablet
                ? "40px 32px 60px"
                : "40px 80px 80px",
          }}
        >
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Industries" },
              { label: "HiTech & SaaS", active: true },
            ]}
          />
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "flex-start" : "center",
              gap: isMobile ? 32 : 60,
              marginTop: 40,
            }}
          >
            {/* Left content */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 32,
                paddingRight: isMobile || isTablet ? 0 : 80,
              }}
            >
              <FadeUp>
                <h1 style={d1()}>
                  Your product is growing. <br />
                  <span style={{ color: red }}>
                    Are the systems behind it keeping up?
                  </span>
                </h1>
              </FadeUp>

              <FadeUp delay={80}>
                <p
                  style={{
                    fontFamily: sans,
                    fontSize: 18,
                    lineHeight: "28px",
                    color: "#1E1E1E",
                    margin: 0,
                    maxWidth: 560,
                    fontWeight: 500,
                  }}
                >
                  Growth should make a SaaS business stronger, not harder to
                  run. But as customers, products, integrations, and markets
                  expand, the systems behind the business often start to strain.{" "}
                  <br />
                  <br /> Technossus helps HiTech and SaaS companies strengthen
                  those systems so product, revenue, support, and customer
                  experiences can scale with confidence.
                </p>
              </FadeUp>

              <FadeUp delay={120}>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  <Button variant="primary" label="Explore HiTech & SaaS Solutions" href="/case-studies" />
                  <Button variant="secondary" label="Talk to Our Team" onClick={() => setFormOpen(true)} />
                </div>
              </FadeUp>
            </div>

            {/* Right — hero image */}
            {!isMobile && (
              <div
                style={{
                  flex: "0 0 44%",
                  position: "relative",
                  overflow: "hidden",
                  minHeight: 540,
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "flex-end",
                }}
              >
                <img
                  src={resolveImageSrc(imgHero)}
                  alt="Hitech SaaS Hero"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 40,
                    height: 540,
                    width: 1000,
                    objectFit: "cover",
                    transform: "scaleX(-1)",
                    display: "block",
                    maskImage:
                      "linear-gradient(to top, transparent 0%, black 18%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, transparent 0%, black 18%)",
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY ── */}
      <section style={{ background: "#fff" }}>
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: isMobile ? "0 12px" : isTablet ? "0 32px" : "0 80px",
            // padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '60px 80px 0',
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <p
            style={{
              fontFamily: sans,
              fontSize: 16,
              fontWeight: 500,
              color: "#949494",
              textAlign: "center",
              lineHeight: "24px",
              margin: 0,
            }}
          >
            TRUSTED BY
          </p>
          <div
            style={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <Image
              src={imgCollaborators}
              alt="Our collaborators"
              sizes={isMobile || isTablet ? "100vw" : "860px"}
              style={{
                display: "block",
                width: "100%",
                maxWidth: isMobile ? "100%" : isTablet ? "100%" : 860,
                height: "auto",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── THE SHIFT ── */}
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          boxSizing: "border-box",
          padding: isMobile
            ? "48px 16px 0"
            : isTablet
              ? "60px 32px 0"
              : "60px 80px 0",
        }}
      >
        <Tag label="THE SHIFT" variant="dark" />

        <section
          style={{
            background: dark1,
            position: "relative",
            overflow: "hidden",
            marginTop: 16,
          }}
        >
          <CornerTL />
          <CornerBR />

          <div style={inner}>
            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                gap: isMobile ? 40 : 36,
                alignItems: "flex-start",
                padding: isMobile
                  ? "48px 16px 0"
                  : isTablet
                    ? "60px 32px 0"
                    : "0 0 -20px 0 ",
              }}
            >
              <div
                style={{
                  flex: isMobile ? undefined : "0 0 38%",
                  width: isMobile ? "100%" : undefined,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <h2 style={d2("#fff")}>
                  Growth is the goal. But in SaaS, growth also exposes what your
                  product{" "}
                  <span style={{ color: red }}>
                    was never meant to carry alone.
                  </span>
                </h2>
                {[
                  "Your customers do not see your internal systems. They see the experience. They see how quickly they can get onboarded. How easily they can find support. How smoothly billing works. How reliably your product performs after every release.",
                  "That is why the strongest SaaS companies do not only invest in the product surface. They strengthen the operating layer behind it, the workflows, data, integrations, and platforms that keep the customer experience moving.",
                ].map((p, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: sans,
                      fontSize: isMobile ? 14 : 15,
                      lineHeight: 1.7,
                      color: "#e1e0e0",
                      margin: 0,
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
                  gap: 20,
                  alignItems: "start",
                }}
              >
                {[
                  {
                    title: "Platform Strain",
                    body: "What worked for early growth may not support what comes next. As usage rises, older architecture, manual operations, and disconnected systems slow delivery and weaken reliability.",
                  },
                  {
                    title: "Release Risk",
                    body: "As more customers depend on the product, every release carries more weight. Without stronger testing and release workflows, teams spend more time managing risk than building momentum.",
                  },
                  {
                    title: "Digital Front Door",
                    body: "Customers expect onboarding, support, billing, and account access to feel simple. When these moments feel disconnected, the product may be strong, but the experience still feels incomplete.",
                  },
                  {
                    title: "Scattered Signals",
                    body: "Usage data, support issues, billing signals, and customer feedback sit in different places, making it harder to see what's working, what's breaking, and what needs attention next.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    style={{
                      background: "#1e1e1e",
                      padding: "32px 28px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                      height: "fit-content",
                      alignSelf: "flex-start",
                      border: "1px solid #2e2e2e",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: sans,
                        fontSize: 16,
                        fontWeight: 600,
                        color: "#fff",
                        lineHeight: 1.4,
                        margin: 0,
                      }}
                    >
                      {card.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: sans,
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: "#e1e0e0",
                        margin: 0,
                      }}
                    >
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* BOTTOM — full-width 4-stat bar */}
          <div
            style={{
              maxWidth: 1440,
              margin: "0 auto",
              boxSizing: "border-box",
              padding: isMobile
                ? "48px 16px"
                : isTablet
                  ? "60px 32px"
                  : "0 56px 56px 56px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : isTablet
                    ? "repeat(2, 1fr)"
                    : "repeat(4, 1fr)",
                gap: 16,
              }}
            >
              {[
                {
                  num: "79%",
                  desc: "of customers expect consistent interactions across departments",
                },
                {
                  num: "61%",
                  desc: "of customers prefer to use self-service for simple issues",
                },
                {
                  num: "55%",
                  desc: "of customers say it often feels like they're communicating with separate departments",
                },
                {
                  num: "56%",
                  desc: "of customers say they often have to repeat or re-explain information to different representatives",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: dark1,
                    padding: "28px 24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    borderTop: `1px solid ${red}`,
                    borderLeft: `1px solid ${red}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: serif,
                      fontSize: isMobile ? 22 : 30,
                      fontWeight: 600,
                      color: red,
                      lineHeight: 1.1,
                    }}
                  >
                    {s.num}
                  </div>
                  <p
                    style={{
                      fontFamily: sans,
                      fontSize: 13,
                      lineHeight: 1.5,
                      color: "#ffffff",
                      margin: 0,
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── HITech AND SaaS OFFERINGS IMAGE ── */}
      <section
        style={{
          background: "#fff",
          maxWidth: 1440,
          margin: "0 auto",
          boxSizing: "border-box",
          padding: isMobile
            ? "48px 16px 0"
            : isTablet
              ? "60px 32px 0"
              : "60px 80px 0",
        }}
      >
        <Tag label="WHAT WE BUILD WITH YOU" variant="dark" />

        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            boxSizing: "border-box",
            padding: isMobile
              ? "48px 16px 0"
              : isTablet
                ? "60px 32px 0"
                : "60px 80px 0",
          }}
        >
          {isMobile ? (
            <img
              src={resolveImageSrc(mobileImgOfferings)}
              alt="HiTech and SaaS offerings"
              style={{ width: "100%", display: "block" }}
            />
          ) : (
            <img
              src={resolveImageSrc(imgHitechOfferings)}
              alt="HiTech and SaaS offerings"
              style={{ width: "100%", display: "block" }}
            />
          )}
        </div>
      </section>

      {/* ── PROOF / CASE STUDIES ── */}
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          boxSizing: "border-box",
          padding: isMobile
            ? "48px 16px 0"
            : isTablet
              ? "60px 32px 0"
              : "60px 80px 0",
        }}
      >
        <div style={{ marginBottom: isMobile ? 12 : 16 }}>
          <Tag label="PROOF" variant="dark" />
        </div>

        <section
          id="proof"
          style={{
            background: dark1,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <CornerTL />
          <CornerBR />
          <div style={inner}>
            <div
              style={{
                display: "flex",
                alignItems: isMobile ? "flex-start" : "flex-end",
                flexDirection: isMobile ? "column" : "row",
                justifyContent: "space-between",
                gap: 16,
                marginTop: 0,
                marginBottom: 40,
              }}
            >
              <div>
                <h1 style={d1('#fff')}>Case <span style={{ color: red }}>Studies.</span></h1>
                {/* <p style={{ fontFamily: sans, fontWeight: 500, fontSize: 18, lineHeight: '24px', color: '#ffffff', marginTop: 8 }}
                >
                  The best digital transformation work does not always look dramatic from the outside. Sometimes the real win is that the product becomes easier to use, teams move faster, systems stop getting in the way, and the business gains more control.
                </p> */}
              </div>
              <a
                href="/case-studies"
                style={{
                  fontFamily: sans,
                  fontSize: 14,
                  color: red,
                  textDecoration: "underline",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                View All
              </a>
            </div>
            <div
              style={{ display: "grid", gridTemplateColumns: cols3, gap: 20 }}
            >
              <style>{`[data-excerpt-normal] p, [data-excerpt-normal] [class*=excerpt] { font-weight: 400 !important; }`}</style>
              {featuredCards.map((card, i) => (
                <div key={i} data-excerpt-normal>
                  <Card
                    mode="dark"
                    type="insights"
                    image={imgCardPhoto}
                    tags={card.tags}
                    title={card.title}
                    excerpt={card.excerpt}
                    excerptLines={3}
                    ctaLabel="View Case Study"
                    onCta={handleCaseStudiesCta}
                    style={{ height: featuredCardHeight }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── SOLUTION ── */}
      <section
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          boxSizing: "border-box",
          background: "#fff",
          padding: isMobile
            ? "48px 16px 0"
            : isTablet
              ? "60px 32px 0"
              : "60px 80px 0",
        }}
      >
        <div>
          <Tag label="SOLUTION" />
          <h2 style={{ ...d2(), marginTop: 16 }}>
            Proven solutions for HiTech and SaaS{" "}
            <span style={{ color: red }}>at scale.</span>
          </h2>
          <div style={{ marginTop: 48 }}>
            <Accordion items={solutionItems} defaultActiveIndex={0} />
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          boxSizing: "border-box",
          padding: isMobile
            ? "48px 16px 0"
            : isTablet
              ? "60px 32px 0"
              : "60px 80px 0",
        }}
      >
        <CTABanner
          size="large"
          label="LET'S WORK ON IT TOGETHER"
          heading="If growth feels heavier than it should, the product may not be the only issue."
          body="Let’s look at the systems behind the product: the workflows, data, integrations, revenue operations, and customer experiences that decide whether growth feels smooth or strained."
          primaryCta="Talk to a HiTech & SaaS Expert"
          secondaryCta="Explore HiTech & SaaS Solutions"
          onSecondary={handleSecondaryCta}
          style={{ width: "100%", maxWidth: "100%", margin: 0 }}
        />
      </div>
      <div style={{ height: isMobile ? 48 : 80 }} />

      {/* ── CONTACT FORM POPUP ── */}
      {formOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? 16 : 32,
          }}
        >
          <ContactFormPopUp
            topic={resolvedTopic}
            onClose={() => setFormOpen(false)}
            onSubmit={(data) => {
              setFormOpen(false);
              console.log("Contact form submitted:", data);
            }}
            style={{
              width: isMobile
                ? "calc(100vw - 32px)"
                : isTablet
                  ? "calc(100vw - 64px)"
                  : 860,
              maxWidth: isMobile ? "100%" : isTablet ? 720 : 860,
              maxHeight: isMobile || isTablet ? "90vh" : "none",
              overflowY: isMobile || isTablet ? "auto" : "visible",
              boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
            }}
          />
        </div>
      )}
    </main>
  );
}
