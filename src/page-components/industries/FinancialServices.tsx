'use client';

import React, { useState } from 'react';
import { Tag } from '../../../components/Tag';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Accordion } from '../../../components/Accordion';
import { CTABanner } from '../../../components/CTABanner';
import { Button } from '../../../components/Button';
import { FadeUp } from '../../../components/Animate/FadeUp';
import { Card } from '../../../components/Card';
import { useBreakpoint } from '../../../ts/breakpoints';
import type { AccordionItem } from '../../../components/Accordion';
import { resolveImageSrc } from '../../../ts/imageSrc';
import Image from 'next/image';
import imgHero from '../../../assets/Industries/BSFI.png';
import mobileImgOfferings from '../../../assets/Industries/offerings-image/BFSI_mobile.png';
import imgFinancialOfferings from '../../../assets/Industries/offerings-image/BSFI_offerings.png';
import imgCollaborators from '../../../assets/Website_images 2/Logo.png';
import { ContactFormPopUp } from '@components/ContactFormPopUp';

const imgCardPhoto = '/assets/fbbad1d37f7a4e076de4d16631dc6863c6c4444a.png';

const sans = '"General Sans", system-ui, -apple-system, sans-serif';
const serif = '"Roboto Serif", Georgia, serif';
const red = '#ED2939';
const dark1 = '#1B1B1B';
const resolvedTopic = 'Financial Services Enquiry';
const handleSecondaryCta = () => {
  window.location.href = '/case-studies';
};
const CornerTL = () => (
  <>
    <div style={{ position: 'absolute', top: 0, left: 0, width: 118, height: 10, background: red, pointerEvents: 'none', zIndex: 2 }} />
    <div style={{ position: 'absolute', top: 0, left: 0, width: 10, height: 118, background: red, pointerEvents: 'none', zIndex: 2 }} />
  </>
);
const CornerBR = () => (
  <>
    <div style={{ position: 'absolute', bottom: 0, right: 0, width: 118, height: 10, background: red, pointerEvents: 'none', zIndex: 2 }} />
    <div style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 118, background: red, pointerEvents: 'none', zIndex: 2 }} />
  </>
);


const solutionItems: AccordionItem[] = [
  {
    title: 'Intelligent Document Intake & AI-Driven Decisioning Engine',
    subtitle: 'Automatically ingest, extract, validate, and route data across underwriting, claims, and transaction workflows in real time.',
    content: {
      type: 'detail',
      serviceLabel: 'INTELLIGENT DOCUMENT INTAKE',
      heading: 'Manual processing of loan applications, claims documents, and KYC forms creates bottlenecks that compound across every workflow.',
      body: [

        'When financial and insurance operations depend on unstructured inputs, loan applications, claims documents, KYC forms, emails, and PDFs; manual processing slows decisioning, increases errors, and creates operational bottlenecks. To solve that, we built an AI-powered intake system that automatically ingests, extracts, validates, and routes data across underwriting, claims, and transaction workflows in real time.',
        'Impact: Faster processing and turnaround across underwriting and claims, reduced manual data entry and operational effort, improved data accuracy and consistency, accelerated decisioning across processes and enhanced customer and broker experience.',
'Capabilities: OCR | NLP| Deep Learning | RPA | Microservices | APIs | Data Pipelines | Stream Processing | Cloud Computing'
      ],
    },
  },
  {
    title: 'Real-Time Fraud Detection & Prevention Systems',
    subtitle: 'Intelligent fraud detection that operates in real time across transactions, channels, and customer journeys.',
    content: {
      type: 'detail',
      serviceLabel: 'REAL-TIME FRAUD DETECTION',
      heading: 'Fraud patterns evolve faster than rule-based systems can adapt.',
      body: [

        'When fraud patterns evolve faster than rule-based systems can adapt, we build intelligent fraud detection systems that operate in real time across transactions, channels, and customer journeys.',
'Impact: Improved fraud detection accuracy with fewer false positives; enabled real-time transaction monitoring and intervention; reduced financial loss and operational risk; strengthened trust across digital payment and lending journeys; supported adaptive fraud models that evolve with new patterns.',
'Capabilities: AI & Machine Learning | Fraud Analytics | Real-Time Data Processing | Decisioning Systems | Product Engineering',
      ],
    },
  },
  {
    title: 'Claims & Policy Workflow Orchestration Platform',
    subtitle: 'Connect claims, policy administration, broker portals, and backend systems into a unified workflow layer.',
    content: {
      type: 'detail',
      serviceLabel: 'CLAIMS & POLICY ORCHESTRATION',
      heading: 'When claims processing spans multiple systems, manual handoffs slow everything down.',
      body: [

        'When claims processing, policy changes, and broker-driven workflows span multiple systems, delays, manual handoffs, and fragmented data slow down operations. We built an orchestration platform that connected claims, policy administration, broker portals, and backend systems into a unified workflow layer.',
'Impact: Accelerated underwriting and loan approvals; improved consistency and accuracy in risk evaluation; reduced manual intervention across decision workflows; enabled real-time decisioning across channels; supported scalable, data-driven financial operations.',
'Capabilities:  APIs | Microservices | Event-Driven Architecture (EDA) | Integration Middleware | Rule Engines | Data Pipelines | Cloud Platforms',
        // 'We built an orchestration platform that connected claims, policy administration, broker portals, and backend systems into a unified workflow layer, eliminating the friction that accumulates across system boundaries.',
        // 'Impact: Accelerated underwriting and loan approvals • Improved consistency in risk evaluation • Reduced manual intervention • Real-time decisioning across channels • Scalable, data-driven financial operations.',
      ],
    },
  },
];

const featuredCards = [
  { tags: 'FINTECH • MORTGAGE PLATFORM', title: 'Unified Mortgage Platform Enables Scalable Lending Operations', excerpt: 'A leading financial services organization needed to unify multiple acquired mortgage systems into a single, seamless experience. Technossus built a unified platform connecting fragmented systems, improving data flow and simplifying workflows across customers, brokers, and underwriters.' },
  { tags: 'INVESTMENT BANKING • DATA QUALITY', title: 'Automated Data Validation Improves Decision Confidence', excerpt: 'A global investment bank depended on manual validation of financial dashboards, resulting in slow reporting cycles. An automated validation framework now continuously tests data across systems, automating 95% of validation scenarios and significantly improving reporting accuracy.' },
  { tags: 'INSURANCE • DIGITAL EXPERIENCE', title: 'Insurance Brokerage Achieves 30% Faster Quote Turnaround', excerpt: 'A leading insurance broker lacked a fast, intuitive way to generate quotes, leading to delays and lost sales. Technossus designed and delivered a mobile-first QuoteLite portal with real-time quoting capabilities. This reduced turnaround time by ~30% and improved broker productivity and customer experience.' },
];

export default function FinancialServices() {
  const { isMobile, isTablet } = useBreakpoint();
  const [formOpen, setFormOpen] = useState(false);

  const inner: React.CSSProperties = {
    maxWidth: 1440,
    margin: '0 auto',
    boxSizing: 'border-box',
    padding: isMobile ? '48px 16px' : isTablet ? '56px 32px' : '56px',
  };

  const d1 = (color?: string): React.CSSProperties => ({
    fontFamily: serif,
    fontSize: isMobile ? 26 : isTablet ? 34 : 40,
    lineHeight: isMobile ? '34px' : isTablet ? '42px' : '48px',
    fontWeight: 500,
    margin: 0,
    color: color ?? '#1E1E1E',
  });

  const d2 = (color?: string): React.CSSProperties => ({
    fontFamily: serif,
    fontSize: isMobile ? 22 : isTablet ? 28 : 40,
    lineHeight: isMobile ? '30px' : isTablet ? '36px' : '48px',
    fontWeight: 600,
    letterSpacing: '-1px',
    margin: 0,
    color: color ?? '#1E1E1E',
  });

  const cols3 = isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)';
  const cols2 = isMobile ? '1fr' : 'repeat(2, 1fr)';
  const featuredCardHeight = isMobile ? 'auto' : isTablet ? 520 : 520;
  const handleCaseStudiesCta = () => {
    window.location.href = '/case-studies';
  };

  return (
    <main style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
      {/* ── HERO ── */}
      <section style={{ background: '#fff' }}>
        <div style={{
          maxWidth: 1440,
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: isMobile
            ? '40px 16px 48px'
            : isTablet
              ? '40px 32px 60px'
              : '40px 80px 80px',
        }}>
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'Industries' },
            { label: 'Financial Services & Insurance', active: true },
          ]} />
          <div style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'flex-start' : 'center',
            gap: isMobile ? 32 : 60,
            marginTop: 40,
          }}>
            {/* Left content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 32, paddingRight: isMobile || isTablet ? 0 : 80 }}>

              <FadeUp>
                <h1 style={d1()}>
                  Core financial systems are reliable; complexity lies in{' '}
                  <span style={{ color: red }}>integrations, decision intelligence and product innovation.</span>
                </h1>
              </FadeUp>

              <FadeUp delay={80}>
                <p style={{ fontFamily: sans, fontSize: 18, lineHeight: '28px', color: '#1E1E1E', margin: 0, maxWidth: 560, fontWeight: 500 }}>
                  The challenge in financial systems isn't the core, it's everything built on top of it. Disconnected integrations, manual workflows, delayed decisions, and slower product releases create friction across the system. <br /><br />We help organizations streamline how these systems work together, reduce operational complexity, and support continuous product innovation without compromising security or performance.
                </p>
              </FadeUp>

              <FadeUp delay={120}>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  <Button variant="primary" label="Explore Our Solutions" href="/case-studies" />
                  <Button variant="secondary" label="Talk to Our Team" onClick={() => setFormOpen(true)} />
                </div>
              </FadeUp>
            </div>

            {/* {!isMobile && (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', minHeight: isTablet ? 300 : 460 }}>
                <img src={resolveImageSrc(imgHero)} alt="" style={{ width: '100%', height: isTablet ? 300 : 460, objectFit: 'cover', display: 'block' }} />
              </div>
            )} */}

            {/* Right — hero image */}
            {!isMobile && (
              <div
                style={{
                  flex: '0 0 44%',
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: 540,
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'flex-end',
                }}
              >
                <img
                  src={resolveImageSrc(imgHero)}
                  alt="Healthcare Hero"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 40,
                    height: 540,
                    width: 1000,
                    objectFit: 'cover',
                    transform: 'scaleX(-1)',
                    display: 'block',
                    maskImage: 'linear-gradient(to top, transparent 0%, black 18%)',
                    WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 18%)',
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY ── */}
      <section style={{ background: '#fff' }}>
        <div style={{
          maxWidth: 1440, margin: '0 auto',
          padding: isMobile ? '0 12px' : isTablet ? '0 32px' : '0 80px',
          // padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '60px 80px 0',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: 16,
        }}>
          <p style={{
            fontFamily: sans, fontSize: 16, fontWeight: 500,
            color: '#949494', textAlign: 'center',
            lineHeight: '24px', margin: 0,
          }}>
            TRUSTED BY
          </p>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <Image
              src={imgCollaborators}
              alt="Our collaborators"
              sizes={isMobile || isTablet ? '100vw' : '860px'}
              style={{
                display: 'block',
                width: '100%',
                maxWidth: isMobile ? '100%' : isTablet ? '100%' : 860,
                height: 'auto',
              }}
            />
          </div>
        </div>
      </section>

      {/* ── THE SHIFT ── */}
      <div style={{
        maxWidth: 1440,
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '60px 80px 0',
      }}>

        <Tag label="THE SHIFT" variant="dark" />

        <section style={{ background: dark1, position: 'relative', overflow: 'hidden', marginTop: 16 }}>
          <CornerTL /><CornerBR />

          <div style={inner} >
            <div style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: isMobile ? 40 : 36,
              alignItems: 'flex-start',
              padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '0 0 -20px 0 '
            }}>

              <div style={{
                flex: isMobile ? undefined : '0 0 38%',
                width: isMobile ? '100%' : undefined,
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
              }}>
                <h2 style={d2('#fff')}>
                  Core financial systems are stable and reliable; but that’s no longer where the challenge sits.
                  {/* Core systems are stable. The pressure is shifting to everything{' '}
                  <span style={{ color: red }}>built on top of them.</span> */}
                </h2>
                {[
                  'Product layers, integrations, workflows, and data pipelines are under constant pressure to move faster, handle more, and stay secure at the same time. The expectation is clear: launch faster, respond in real time, integrate seamlessly, and stay secure under growing exposure.',
                  'Most systems can do parts of this well. Few can do all of it together without trade-offs starting to show. That\'s where the real engineering work lives, not in replacing the core, but in building reliably on top of it.',
                ].map((p, i) => (
                  <p key={i} style={{ fontFamily: sans, fontSize: isMobile ? 14 : 15, lineHeight: 1.7, color: '#e1e0e0', margin: 0 }}>{p}</p>
                ))}
              </div>

              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 20, alignItems: 'start' }}>
                {[
                  { title: 'Real-Time Risk & Decisioning', body: ' Underwriting, fraud detection, and credit decisions are no longer batch-driven. Decisions are expected instantly across all channels: web, mobile, broker, partner ecosystems, without inconsistency or delay.' },
                  { title: 'Continuous Releases on Core Systems', body: 'New lending products, insurance offerings, and customer features are being launched continuously. The challenge is maintaining release velocity while ensuring stability, compliance, and performance across core systems.' },
                  { title: 'Adaptive Fraud & Threat Detection', body: 'Fraud is no longer rule-based or predictable. Systems need to detect and respond to evolving patterns in real time, without increasing false positives or slowing down legitimate transactions.' },
                  { title: 'Expanding Ecosystems, Limited Control', body: 'Open banking, partner APIs, third-party data providers, and embedded finance are increasing connectivity, but also complexity. Managing performance, data consistency, and security across this ecosystem is becoming harder.' },
                ].map(card => (
                  <div key={card.title} style={{
                    background: '#1e1e1e',
                    padding: '32px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    height: 'fit-content',
                    alignSelf: 'flex-start',
                    border: '1px solid #2e2e2e',
                  }}>
                    <h3 style={{ fontFamily: sans, fontSize: 16, fontWeight: 600, color: '#fff', lineHeight: 1.4, margin: 0 }}>{card.title}</h3>
                    <p style={{ fontFamily: sans, fontSize: 14, lineHeight: 1.6, color: '#e1e0e0', margin: 0 }}>{card.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* BOTTOM — full-width 4-stat bar */}
          <div style={{
            maxWidth: 1440,
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: isMobile ? '48px 16px' : isTablet ? '60px 32px' : '0 56px 56px 56px',
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: 16,
            }}>
              {[
                { num: '70%', desc: 'of claims processing is still manual, slowing decisioning and increasing operational costs' },
                { num: '73%', desc: 'of financial institutions cite APIs and third-party integrations as increasing cybersecurity risk' },
                { num: '2–3×', desc: 'faster time-to-market achieved through modular, API-driven architectures' },
                { num: '40%', desc: 'improvement in decision-making speed using real-time data and AI-driven workflows' },
              ].map((s, i) => (
                <div key={i} style={{ background: dark1, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 10, borderTop: `1px solid ${red}`, borderLeft: `1px solid ${red}` }}>
                  <div style={{ fontFamily: serif, fontSize: isMobile ? 22 : 30, fontWeight: 600, color: red, lineHeight: 1.1 }}>{s.num}</div>
                  <p style={{ fontFamily: sans, fontSize: 13, lineHeight: 1.5, color: '#ffffff', margin: 0 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* ── FINANCIAL SERVICES OFFERINGS IMAGE ── */}
      <section style={{
        background: '#fff',
        maxWidth: 1440,
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '60px 80px 0',
      }}>
        <Tag label="WHAT WE BUILD WITH YOU" variant="dark" />

        <div style={{ maxWidth: 1440, margin: '0 auto', boxSizing: 'border-box', padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '60px 80px 0' }}>
          {isMobile ? (
            <img
              src={resolveImageSrc(mobileImgOfferings)}
              alt="Financial services offerings"
              style={{ width: '100%', display: 'block' }}
            />
          ) : (
            <img
              src={resolveImageSrc(imgFinancialOfferings)}
              alt="Financial services offerings"
              style={{ width: '100%', display: 'block' }}
            />
          )}
        </div>
      </section>

      {/* ── PROOF / CASE STUDIES ── */}
      <div style={{
        maxWidth: 1440,
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '60px 80px 0',
      }}>
        <div style={{ marginBottom: isMobile ? 12 : 16 }}>
          <Tag label="PROOF" variant="dark" />
        </div>

        <section id="proof" style={{
          background: dark1,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <CornerTL /><CornerBR />
          <div style={inner} >
            <div style={{ display: 'flex', alignItems: isMobile ? 'flex-start' : 'flex-end', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', gap: 16, marginTop: 0, marginBottom: 40 }}>
              <div>
                <h1 style={d1('#fff')}>Results from the <span style={{ color: red }}>field.</span></h1>
                {/* <p style={{ fontFamily: sans, fontWeight: 500, fontSize: 18, lineHeight: '24px', color: '#ffffff', marginTop: 10 }}
                >>Real outcomes from financial services organizations we've partnered with.
                </p> */}
              </div>
              <a href="/case-studies" style={{ fontFamily: sans, fontSize: 14, color: red, textDecoration: 'underline', whiteSpace: 'nowrap', flexShrink: 0 }}>View All</a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: cols3, gap: 20 }}>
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

      {/* ── SOLUTIONS ── */}
      <section style={{
        maxWidth: 1440,
        margin: '0 auto',
        boxSizing: 'border-box', background: '#fff', padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '60px 80px 0'
      }}>
        <div>
          <Tag label="SOLUTIONS" />
          <h2 style={{ ...d2(), marginTop: 16 }}>
            Proven solutions for financial services{' '}
            <span style={{ color: red }}>at production scale.</span>
          </h2>
          <div style={{ marginTop: 48 }}>
            <Accordion items={solutionItems} defaultActiveIndex={0} />
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <div style={{ maxWidth: 1440, margin: '0 auto', boxSizing: 'border-box', padding: isMobile ? '48px 16px 0' : isTablet ? '60px 32px 0' : '60px 80px 0' }}>
        <CTABanner
          size="large"
          label="LET'S WORK ON IT TOGETHER"
          heading="Start with what's actually slowing you down."
          body="Bring us the system, workflow, or decision point that isn't keeping up, we'll understand your architecture, dependencies, and data flow. Within days, you'll have a clear view of what's happening and what actually needs to change."
          primaryCta="Bring Us Your Problems"
          secondaryCta="Explore Our Solutions"
          onSecondary={handleSecondaryCta}
          style={{ width: '100%', maxWidth: '100%', margin: 0 }}
        />
      </div>
      <div style={{ height: isMobile ? 48 : 80 }} />

      {/* ── CONTACT FORM POPUP ── */}
      {formOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: isMobile ? 16 : 32,
        }}>
          <ContactFormPopUp
            topic={resolvedTopic}
            onClose={() => setFormOpen(false)}
            onSubmit={(data) => {
              setFormOpen(false);
              console.log('Contact form submitted:', data);
            }}
            style={{
              width: isMobile ? 'calc(100vw - 32px)' : isTablet ? 'calc(100vw - 64px)' : 860,
              maxWidth: isMobile ? '100%' : isTablet ? 720 : 860,
              maxHeight: isMobile || isTablet ? '90vh' : 'none',
              overflowY: isMobile || isTablet ? 'auto' : 'visible',
              boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
            }}
          />
        </div>
      )}

    </main>
  );
}
