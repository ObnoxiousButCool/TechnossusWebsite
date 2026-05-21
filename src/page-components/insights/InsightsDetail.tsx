'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { CTABanner } from '../../../components/CTABanner';
import { FadeUp } from '../../../components/Animate/FadeUp';
import imgHero from '../../../assets/Website_Images/Services/Ai-studio-image.png';

// ─── Design Tokens ────────────────────────────────────────────────────────────
const sans  = '"General Sans", system-ui, -apple-system, sans-serif';
const serif = '"Roboto Serif", Georgia, serif';

const red     = 'var(--color-brand-primary)';    // #ED2939
const dark1   = 'var(--color-brand-black)';      // #1E1E1E
const gray800 = 'var(--color-text-800)';         // #383838
const gray700 = 'var(--color-text-700)';         // #5C5C5C
const gray200 = 'var(--color-text-200)';         // #F5F5F5
const white   = 'var(--color-text-100)';         // #FFFFFF
const borderColor = 'var(--color-brand-light-gray)'; // #EEEEEE

// ─── Table of Contents data ───────────────────────────────────────────────────
const tocItems = [
  { id: 'intro',     label: 'THE AI Middleware revolution in BFSI: bridging AI, compliance, and core banking' },
  { id: 'different', label: 'Why AI Adoption in BFSI Is Different' },
  { id: 'problem',   label: 'The core problem: AI cannot directly touch core banking systems' },
  { id: 'tower',     label: 'The Intelligent Control Tower' },
  { id: 'mcp1',      label: 'How MCP creates secure AI workflows' },
  { id: 'mcp2',      label: 'How MCP creates secure AI workflows' },
  { id: 'usecase',   label: 'Use Case: Secure Loan Application Flow' },
  { id: 'impact',    label: 'The business impact for BFSI leaders' },
  { id: 'future',    label: 'The future: AI native but governed banking' },
  { id: 'conclusion',label: 'Conclusion' },
];

// ─── Article sections ─────────────────────────────────────────────────────────
const articleSections = [
  {
    id: 'intro',
    heading: 'The AI Middleware Revolution in BFSI: Bridging AI, Compliance, and Core Banking',
    isH1: true,
    body: `The BFSI industry is entering a new era of AI driven transformation, where intelligent applications, automated workflows, and generative AI are rapidly changing customer experiences and operational efficiency.

However, the real challenge is not just deploying AI. It is about securely building AI powered solutions on top of complex legacy core banking systems while maintaining compliance, governance, and data security.

As financial institutions deal with strict regulatory requirements and growing concerns around AI data leakage, a new architectural approach is emerging. AI middleware and Intelligent Control Tower frameworks are becoming the secure bridge between modern AI capabilities and traditional banking infrastructure.`,
  },
  {
    id: 'different',
    heading: 'Why AI Adoption in BFSI Is Different',
    body: `AI adoption in the BFSI sector is very different from industries like retail, e-commerce, or SaaS. In banking and financial services, every transaction, customer interaction, and decision is tied to strict regulatory and security requirements. Financial institutions handle highly sensitive customer information, payment records, credit histories, and real-time financial transactions. Because of this, even a small error in an AI driven workflow can create serious operational, financial, and compliance risks.

Banks and financial institutions operate under multiple regulatory frameworks such as RBI guidelines, PCI DSS standards for payment security, GDPR regulations for data privacy, and SOC2 compliance for secure data handling. At the same time, processes like KYC and AML are critical for verifying customer identities and preventing fraud, money laundering, and financial crimes. Any AI system introduced into this environment must work within these compliance boundaries while maintaining complete security and governance.

This is where the challenge becomes more complex. Traditional generative AI systems are powerful, but they can sometimes produce hallucinations, inaccurate responses, or unpredictable outputs. In industries like entertainment or marketing, a minor AI error may not have a major impact. In banking, however, incorrect financial information, unauthorized access, or inaccurate recommendations can lead to compliance violations, financial losses, and reputational damage.`,
  },
  {
    id: 'problem',
    heading: 'The Core Problem: AI Cannot Directly Touch Core Banking Systems',
    body: `As financial institutions accelerate AI adoption, many organizations are discovering a critical architectural challenge. While Large Language Models and generative AI systems are excellent at understanding language, automating interactions, and improving customer experiences, they are not designed to directly interact with sensitive banking infrastructure without strong governance controls in place.

Core banking systems manage highly critical operations such as customer records, payment processing, loan approvals, transaction histories, and financial ledgers. These systems were built over decades and often operate across fragmented environments that include legacy infrastructure, modern cloud platforms, on-premises servers, and multiple third-party applications. Integrating AI directly into this environment without a secure control layer introduces significant risks.

Unlike traditional software systems, LLMs generate probabilistic responses rather than deterministic outcomes. This means the same query may produce different responses at different times. In regulated financial environments, this unpredictability creates serious concerns around trust, accountability, and governance.`,
  },
  {
    id: 'tower',
    heading: 'The Intelligent Control Tower',
    body: `To solve the growing challenge of secure AI adoption in banking, financial institutions are beginning to move toward a new architectural model known as the Intelligent Control Tower. Instead of allowing AI systems to directly interact with core banking infrastructure, this framework introduces a centralized AI orchestration layer that governs how AI applications access data, trigger workflows, and communicate with enterprise systems.

At the center of this architecture is MCP, which acts as the intelligent middleware layer between AI applications and core banking systems. Rather than functioning as just another integration tool, MCP becomes the orchestrator, validation layer, governance engine, and secure intermediary that controls how every AI driven interaction takes place across the organization.`,
  },
  {
    id: 'mcp1',
    heading: 'How MCP Creates Secure AI Workflows',
    body: `MCP architecture plays a critical role in helping BFSI organizations build secure, governed, and scalable AI workflows. Instead of allowing AI systems to directly access sensitive banking infrastructure, MCP acts as an intelligent control layer that validates, monitors, and orchestrates every interaction between the AI layer and core banking systems. This approach strengthens AI compliance in banking while enabling faster automation and operational efficiency.`,
    subsections: [
      {
        heading: 'Identity Validation',
        body: 'One of the first responsibilities of MCP is identity validation. Before any financial workflow is executed, the system verifies customer identities through KYC checks, authentication protocols, and access management controls. Role based permissions ensure that users, employees, and AI agents can only access the information and actions authorized for their specific role. This helps financial institutions maintain secure AI workflows while reducing the risk of unauthorized access and fraud.',
      },
      {
        heading: 'Workflow Governance',
        body: 'MCP also acts as the governance engine for AI driven operations. Every workflow can be configured with approval flows, transaction validation rules, and compliance checkpoints before execution. For example, a loan approval request generated through an AI assistant may still require internal validation and policy checks before reaching the core banking system. Audit logging capabilities further ensure that every action, approval, and system interaction is fully traceable for compliance reporting and regulatory audits.',
      },
      {
        heading: 'Secure AI Workflow Framework',
        body: 'MCP also acts as the governance engine for AI driven operations. Every workflow can be configured with approval flows, transaction validation rules, and compliance checkpoints before execution. For example, a loan approval request generated through an AI assistant may still require internal validation and policy checks before reaching the core banking system. Audit logging capabilities further ensure that every action, approval, and system interaction is fully traceable for compliance reporting and regulatory audits.',
      },
    ],
  },
  {
    id: 'mcp2',
    heading: 'Secure AI Workflow Framework',
    body: `AI Layer → MCP → Governance Engine → Core Banking

This framework ensures that AI systems remain intelligent, controlled, compliant, and secure within regulated financial environments. Let's see the proof with a use case.`,
    isFramework: true,
  },
  {
    id: 'usecase',
    heading: 'Use Case: Secure Loan Application Flow',
    body: `One of the most practical applications of AI middleware banking architecture can be seen in a secure digital loan application workflow. Financial institutions today are under pressure to deliver faster, more personalized customer experiences while still maintaining strict compliance, governance, and operational control. This is where MCP architecture and Intelligent Control Tower frameworks become critical.

On the customer side, the journey begins with a seamless digital experience. A customer interacts with a mobile banking application or conversational AI assistant to begin the loan application process. The AI system helps answer questions, guides the user through eligibility requirements, and assists with document uploads such as identity proof, income statements, and financial records. This creates a faster and more user friendly onboarding experience.

This approach allows BFSI organizations to scale AI adoption confidently while maintaining the security, transparency, and operational control required in regulated financial environments.`,
  },
  {
    id: 'impact',
    heading: 'The Business Impact for BFSI Leaders',
    body: `The adoption of AI middleware banking architectures and Intelligent Control Tower frameworks is creating measurable business value across the BFSI sector. Financial institutions are no longer looking at AI only as an innovation initiative. They are now viewing governed AI systems as a strategic capability that improves operational efficiency, strengthens compliance, and accelerates digital transformation.

One of the biggest benefits organizations are seeing is faster processing and decision making. AI powered workflows combined with MCP architecture can reduce manual processing time for onboarding, approvals, and customer servicing by up to 40 to 60 percent. Loan application cycles that previously took days can now be completed in hours while still maintaining regulatory oversight and governance controls.`,
  },
  {
    id: 'future',
    heading: 'The Future: AI Native but Governed Banking',
    body: `The future of BFSI will be shaped by organizations that can combine AI innovation with strong governance and operational control. As agentic AI systems, autonomous workflows, and AI copilots become more common across banking and financial services, the need for secure orchestration layers will continue to grow.

In the coming years, financial institutions will move beyond isolated AI use cases and toward fully connected AI ecosystems capable of supporting customer service, fraud detection, financial analysis, compliance monitoring, and intelligent operations at scale. However, these systems will only succeed if they operate within governed environments that ensure transparency, traceability, and regulatory compliance.

The future of BFSI will not belong to banks that merely adopt AI, but to those that govern it intelligently.`,
  },
  {
    id: 'conclusion',
    heading: 'Conclusion',
    body: `AI adoption in BFSI is no longer a future concept. It is becoming a core part of how financial institutions modernize operations, improve customer experiences, and drive digital transformation. However, innovation alone is not enough in regulated environments where security, compliance, and governance remain critical priorities.

As organizations continue building AI powered applications on top of legacy banking infrastructure, the role of AI middleware and Intelligent Control Tower architectures becomes increasingly important. MCP frameworks provide the secure bridge between modern AI capabilities and regulated core banking systems, enabling organizations to automate intelligently while maintaining operational control and auditability.

The path forward is clear. AI is inevitable, but governance is non-negotiable.`,
  },
];

// ─── TOC Dot Icon ─────────────────────────────────────────────────────────────
const TocDot = ({ active }: { active?: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <rect x="6.5" y="6.5" width="11" height="11" stroke={active ? red : dark1} strokeWidth="1.5" />
    <rect x="8.857" y="8.857" width="6.286" height="6.286" fill={active ? red : 'transparent'} />
  </svg>
);

const breadcrumbItems = [
  { label: 'Home page', href: '/' },
  { label: 'Intelligent Processing Engine', active: true },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function InsightsDetail() {
  const [activeSection, setActiveSection] = useState<string>('intro');
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    Object.values(sectionRefs.current).forEach(el => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={{ background: white, display: 'flex', flexDirection: 'column' }}>

      {/* ── 1. HERO ────────────────────────────────────────────────────────── */}
      <section>
        {/* Breadcrumb */}
        <div style={{ padding: '8px var(--grid-margin-desktop)' }}>
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* Full-bleed hero image with gradient */}
        <div style={{ position: 'relative', height: 540, overflow: 'hidden' }}>
          <Image src={imgHero} alt="Insights hero" fill style={{ objectFit: 'cover', objectPosition: 'center' }} priority />
          {/* Dark overlay */}
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(30,30,30,0.65)', zIndex: 1 }} />

          {/* Hero text */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              display: 'flex',
              alignItems: 'flex-end',
              padding: '0 var(--grid-margin-desktop) 80px',
            }}
          >
            <div style={{ maxWidth: 745, display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Displays/D1: Roboto Serif Medium 48px white */}
              <h1
                style={{
                  fontFamily: serif,
                  fontWeight: 'var(--text-d1-weight)' as React.CSSProperties['fontWeight'],
                  fontSize: 'var(--text-d1-size)',
                  lineHeight: '56px',
                  letterSpacing: 'var(--text-d1-ls)',
                  color: white,
                  margin: 0,
                }}
              >
                The AI Middleware Revolution in BFSI: Bridging AI, Compliance, and Core Banking
              </h1>
              {/* Body/B1: General Sans Medium 18px #F5F5F5 */}
              <p
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: 'var(--text-b1-size)',
                  lineHeight: 'var(--text-b1-lh)',
                  color: gray200,
                  margin: 0,
                  maxWidth: 711,
                }}
              >
                As BFSI institutions embrace AI-driven innovation, the real challenge lies in building intelligent applications on top of legacy core banking systems without compromising compliance, security, or governance. This blog explores how AI middleware acts as a secure orchestration layer, enabling scalable AI adoption while protecting sensitive financial infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ARTICLE BODY — two-column layout ─────────────────────────────── */}
      <section
        style={{
          padding: 'var(--space-80) var(--grid-margin-desktop)',
          display: 'flex',
          gap: 52,
          alignItems: 'flex-start',
        }}
      >
        {/* Left: Table of Contents (sticky) */}
        <aside
          style={{
            width: 354,
            flexShrink: 0,
            position: 'sticky',
            top: 100,
          }}
        >
          <nav aria-label="Table of contents">
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {tocItems.map(item => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'flex-start',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        textAlign: 'left',
                        width: '100%',
                      }}
                    >
                      <TocDot active={isActive} />
                      {/* Body/B3: General Sans Medium 14px */}
                      <span
                        style={{
                          fontFamily: sans,
                          fontWeight: isActive ? 600 : 500,
                          fontSize: 'var(--text-b3-size)',
                          lineHeight: 'var(--text-b3-lh)',
                          color: isActive ? dark1 : gray700,
                          paddingTop: 2,
                        }}
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Right: Article content */}
        <article style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 48 }}>
          {articleSections.map(section => (
            <FadeUp key={section.id}>
              <div
                id={section.id}
                ref={el => { sectionRefs.current[section.id] = el; }}
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                {/* Section heading — H2: Roboto Serif Medium 32px #1E1E1E (H1 variant: 48px) */}
                {section.isH1 ? (
                  <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'var(--text-h2-size)', lineHeight: 'var(--text-h2-lh)', color: dark1, margin: 0 }}>
                    {section.heading}
                  </h2>
                ) : (
                  <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'var(--text-h2-size)', lineHeight: 'var(--text-h2-lh)', color: dark1, margin: 0 }}>
                    {section.heading}
                  </h2>
                )}

                {/* Body text — B2: General Sans Medium 16px #5C5C5C */}
                {section.isFramework ? (
                  <div>
                    {/* Framework diagram placeholder */}
                    <div
                      style={{
                        background: gray200,
                        padding: '32px 24px',
                        marginBottom: 16,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: 120,
                        border: `1px solid ${borderColor}`,
                      }}
                    >
                      <span style={{ fontFamily: sans, fontWeight: 600, fontSize: 'var(--text-b1-size)', color: dark1, textAlign: 'center' }}>
                        AI Layer → MCP → Governance Engine → Core Banking
                      </span>
                    </div>
                    <p style={{ fontFamily: sans, fontWeight: 500, fontSize: 'var(--text-b2-size)', lineHeight: 'var(--text-b2-lh)', color: gray700, margin: 0 }}>
                      This framework ensures that AI systems remain intelligent, controlled, compliant, and secure within regulated financial environments. Let&apos;s see the proof with a use case.
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {section.body.split('\n\n').map((para, i) => (
                      <p key={i} style={{ fontFamily: sans, fontWeight: 500, fontSize: 'var(--text-b2-size)', lineHeight: 'var(--text-b2-lh)', color: gray700, margin: 0 }}>
                        {para}
                      </p>
                    ))}
                  </div>
                )}

                {/* Subsections (e.g. Identity Validation, Workflow Governance) */}
                {section.subsections?.map(sub => (
                  <div key={sub.heading} style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 8 }}>
                    {/* Headings/H3: General Sans Semibold 24px #383838 */}
                    <h3 style={{ fontFamily: sans, fontWeight: 600, fontSize: 'var(--text-h3-size)', lineHeight: 'var(--text-h3-lh)', color: gray800, margin: 0 }}>
                      {sub.heading}
                    </h3>
                    <p style={{ fontFamily: sans, fontWeight: 500, fontSize: 'var(--text-b2-size)', lineHeight: 'var(--text-b2-lh)', color: gray700, margin: 0 }}>
                      {sub.body}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>
          ))}
        </article>
      </section>

      {/* ── 3. CTA BANNER ────────────────────────────────────────────────────── */}
      <CTABanner
        size="large"
        label="EXPLORE MORE"
        heading="Want to see how AI middleware fits your enterprise?"
        body="Technossus AI Studio helps BFSI teams explore, validate, and deploy AI solutions with the right security, compliance, and orchestration built in."
        primaryCta="Request AI Studio Membership"
        secondaryCta="Talk to an Expert"
        contactFormTopic="AI Middleware Insights"
      />

    </div>
  );
}
