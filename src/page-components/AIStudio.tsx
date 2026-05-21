'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tag } from '../../components/Tag';
import { Stats } from '../../components/Stats';
import { CTABanner } from '../../components/CTABanner';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Chips } from '../../components/Chips';
import { SearchBar } from '../../components/SearchBar';
import { FadeUp } from '../../components/Animate/FadeUp';
import { useBreakpoint } from '../../ts/breakpoints';
import { resolveImageSrc } from '../../ts/imageSrc';

import imgCollaborators from '../../assets/Website_images 2/Logo.png';
import imgSvcAI from '../../assets/Website_Images/Services/AI Led Transformation.png';
import imgSvcData from '../../assets/Website_Images/Services/Data Intelligence.png';
import imgSvcCloud from '../../assets/Website_Images/Services/Cloud consulting.png';
import imgSvcDigital from '../../assets/Website_Images/Services/Digital Exp..png';
import imgSvcProduct from '../../assets/Website_Images/Services/Product Eng. .png';
import imgFeaturedPhoto from '../../assets/Website_Images/Services/Ai-studio-image.png';
import { ContactFormPopUp } from '@components/ContactFormPopUp';

// ─── Design tokens ────────────────────────────────────────────────────────────
const sans = '"General Sans", system-ui, -apple-system, sans-serif';
const serif = '"Roboto Serif", Georgia, serif';
const red = '#ED2939';
const dark1 = '#050510';
const dark2 = '#1E1E1E';
const resolvedTopic = 'Membership Enquiry';
// ─── Figma asset URLs ─────────────────────────────────────────────────────────
const imgHeroBg = '/assets/cf9c112d09fc9f6437fa76b0e30e6382f36dc276.png';
const imgCornerSvgTL = '/assets/d3bd3c494981fc117beb9354c38eaf44f6d42039.svg';
const imgCornerSvgBR = '/assets/e35ee95a68b0f29bf73fcd76e8285772bff083b1.svg';
const imgCardPhoto = '/assets/fbbad1d37f7a4e076de4d16631dc6863c6c4444a.png';
const imgArrow = '/assets/5ab4759937e9a9e8b7e9cb731f7784df694959c0.svg';

// ─── Red corner decorators ────────────────────────────────────────────────────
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

// ─── Data ────────────────────────────────────────────────────────────────────

const statsData = [
  { value: '48+', label: 'POCS SHAPED AND SHIPPED' },
  { value: '12+', label: 'LIVE DEMOS AVAILABLE' },
  { value: '240+', label: 'STUDIO MEMBERS AND COLLABORATORS' },
  { value: '4+', label: 'INDUSTRIES REPRESENTED' },
];

const whatIsItems = [
  {
    num: '01',
    title: 'An Innovation Lab',
    description: 'Explore AI use cases built around real industry workflows. Watch demos, compare patterns, and discover where AI can create value in operations, customer experience, decision-making, and product innovation.',
  },
  {
    num: '02',
    title: 'Accelerators',
    description: 'Use reusable AI components and frameworks to reduce setup time and move faster from idea to prototype, without beginning every project from zero.',
  },
  {
    num: '03',
    title: 'Collaborate',
    description: 'Work directly with Technossus AI specialists through workshops, design sprints, hackathons, and proof-of-concept engagements shaped around your business priorities.',
  },
  {
    num: '04',
    title: 'The Framework',
    description: 'Use the TAS Delivery Framework to take validated ideas into production with governance, adoption, integration, and monitoring built into the process.',
  },
];

const engagementFormats = [
  {
    duration: '12-24 HOURS',
    title: 'AI Opportunity Workshop',
    description: 'Identify where AI can create the most meaningful value in your business. Walk away with a prioritized use case map and a clearer view of where to begin.',
  },
  {
    duration: '1-3 DAYS',
    title: 'AI Design Sprint',
    description: 'Move from problem to validated concept with your team. Define the workflow, users, data needs, risk points, and success criteria before investing in a full build.',
  },
  {
    duration: '1-2 WEEKS',
    title: 'AI Build Sprint',
    description: 'Develop a working prototype using Technossus AI accelerators and engineering support. Ideal for teams that need to prove value quickly and practically.',
  },
  {
    duration: '2-4 WEEKS',
    title: 'PoC Development',
    description: 'Build a stakeholder-ready proof of concept with defined business value, technical feasibility, and a path toward production.',
  },
];

const deliverySteps = [
  {
    num: '01',
    title: 'Discover & Frame',
    description: 'Identify high-impact AI opportunities and validate feasibility before any build begins.',
  },
  {
    num: '02',
    title: 'Design & Prototype',
    description: 'Rapid prototyping in the lab, co-created with your team, validated with real users.',
  },
  {
    num: '03',
    title: 'Build & Integrate',
    description: 'Production-grade AI engineering using TAS accelerators integrated securely into your stack.',
  },
  {
    num: '04',
    title: 'Govern & Validate',
    description: 'Responsible AI guardrails and compliance controls built in, not bolted on after deployment.',
  },
  {
    num: '05',
    title: 'Deploy & Adapt',
    description: 'Structured rollout and user enablement, because software nobody uses isn\'t a success.',
  },
  {
    num: '06',
    title: 'Monitor & Improve',
    description: 'Continuous monitoring and model drift detection, AI that gets better over time, not stale.',
  },
];

const capabilities = [
  {
    icon: '💬',
    title: 'Generative AI & LLMs',
    description: 'Enterprise-ready GenAI features, copilots, summarisation tools, and LLM-powered workflows built around your business context.',
  },
  {
    icon: '🤖',
    title: 'Agentic AI',
    description: 'AI agents that reason, route, assist, and execute tasks across complex workflows with the right level of human control.',
  },
  {
    icon: '🗄️',
    title: 'RAG & Knowledge Systems',
    description: 'Search, retrieval, and answer systems grounded in enterprise documents, records, policies, and operational knowledge.',
  },
  {
    icon: '📊',
    title: 'Predictive Intelligence',
    description: 'Models that forecast demand, detect risk, identify patterns, and surface signals that support faster decisions.',
  },
  {
    icon: '📄',
    title: 'Intelligent Document Processing',
    description: 'Extract, classify, summarise, validate, and route information from documents such as claims, contracts, clinical notes, invoices, and reports.',
  },
  {
    icon: '💻',
    title: 'AI Product Features',
    description: 'AI-native product features, companion experiences, adaptive interfaces, and embedded intelligence for SaaS and enterprise platforms..',
  },
  {
    icon: '🔄',
    title: 'Responsible AI & Governance',
    description: 'Guardrails for explainability, review, compliance, bias monitoring, privacy, security, and safe enterprise adoption.',
  },
  {
    icon: '✨',
    title: 'AI Experience Design',
    description: 'Interfaces and interaction patterns that make AI useful, understandable, and trusted by the people who rely on it.',
  },
];

const quickPicks = [
  'AI Readiness Assessment',
  'Healthcare AI',
  'Agentic Engineering',
  'Task Automation',
  'Insurance Accelerators',
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AIStudio() {
  const router = useRouter();
  const { isMobile, isTablet } = useBreakpoint();
  const [searchQuery, setSearchQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);

  const openChatBot = (initialValue = '') => {
    router.push(`/chat-bot?prompt=${encodeURIComponent(initialValue)}`);
  };

  const px = isMobile ? 12 : isTablet ? 32 : 80;
  const sectionPaddingY = isMobile ? 48 : isTablet ? 60 : 60;
  const engagementFormatCardHeight = isMobile ? 240 : isTablet ? 240 : 240;
  const deliveryStepCardHeight = isMobile ? 180 : isTablet ? 220 : 220;
  const capabilityCardHeight = isMobile ? 190 : isTablet ? 260 : 280;
  const inner: React.CSSProperties = {
    maxWidth: 1440,
    margin: '0 auto',
    paddingLeft: px,
    paddingRight: px,
    boxSizing: 'border-box',
  };
  const darkPanelPadding = isMobile ? '32px 16px' : isTablet ? '48px 32px' : 56;

  // ── Section label styles ─────────────────────────────────────────────────
  const sectionH2: React.CSSProperties = {
    fontFamily: serif,
    fontWeight: 500,
    fontSize: isMobile ? 28 : isTablet ? 36 : 36,
    lineHeight: isMobile ? '36px' : isTablet ? '40px' : '40px',
    color: '#1E1E1E',
    margin: 0,
  };

  const sectionH2Dark: React.CSSProperties = {
    ...sectionH2,
    color: '#FFFFFF',
  };

  const sectionSubtitle: React.CSSProperties = {
    fontFamily: sans,
    fontWeight: 500,
    fontSize: isMobile ? 15 : 16,
    lineHeight: '24px',
    color: '#5C5C5C',
    margin: 0,
    maxWidth: 900,
  };

  const sectionSubtitleDark: React.CSSProperties = {
    ...sectionSubtitle,
    color: '#E1E0E0',
  };

  return (
    <main style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
      {/* ═══════════════════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="AI Studio hero"
        style={{ backgroundColor: dark1, position: 'relative', overflow: 'hidden' }}
      >
        {/* Hero bg overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${imgHeroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.18,
            pointerEvents: 'none',
          }}
        />

        <div style={{ ...inner, position: 'relative', zIndex: 1, paddingTop: sectionPaddingY, paddingBottom: 0 }}>
          {/* Eyebrow */}
          <FadeUp>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 32, flexWrap: 'wrap' }}>
              <Tag label="TAS" variant="light" />
              <Tag label="AI STUDIO" variant="light" />
            </div>
          </FadeUp>

          {/* Headline + body */}
          <FadeUp delay={80}>
            <div style={{ maxWidth: 740 }}>
              <h1
                style={{
                  fontFamily: serif,
                  fontWeight: 500,
                  fontSize: isMobile ? 36 : isTablet ? 40 : 48,
                  lineHeight: isMobile ? '44px' : isTablet ? '52px' : '56px',
                  letterSpacing: '-0.02em',
                  color: '#FFFFFF',
                  margin: '0 0 16px',
                }}
              >
                Move from AI ambition to{' '}
                <span style={{ color: red }}>AI advantage.</span>
              </h1>
              <p
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: isMobile ? 16 : 18,
                  lineHeight: '24px',
                  color: '#FFFFFF',
                  margin: 0,
                }}
              >
                AI is already changing how decisions are made, how work gets done, how products evolve, and how enterprises compete.
              </p>
            </div>
          </FadeUp>

          {/* Support copy */}
          <FadeUp delay={160}>
            <p
              style={{
                fontFamily: sans,
                fontWeight: 500,
                fontSize: isMobile ? 15 : 16,
                lineHeight: '24px',
                color: '#FFFFFF',
                margin: 0,
                maxWidth: 680,
              }}
            >
              The challenge is knowing where to begin and how to move from promising ideas to working solutions with speed, confidence, and control. Technossus AI Studio helps enterprise leaders explore high-value AI use cases, test working demos, use accelerators, and take validated ideas toward production through a structured delivery framework.
            </p>
          </FadeUp>

          {/* CTA buttons */}
          <FadeUp delay={240}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: isMobile ? 32 : 60, width: isMobile ? '100%' : undefined }}>
              <Button href='#ai-studio' variant="primary" label="Explore AI Studio" style={isMobile ? { width: '100%' } : undefined} />
              <Button href='/case-studies' variant="secondary" label="See How We Work" style={isMobile ? { width: '100%' } : undefined} />
            </div>
          </FadeUp>

          {/* Smart Search */}
          <FadeUp delay={240}>
            <div style={{ marginTop: isMobile ? 40 : 56, paddingBottom: sectionPaddingY, maxWidth: '100%' }}>
              <SearchBar
                placeholder="Ask about AI use cases, accelerators, industries, or sprints…"
                value={searchQuery}
                onChange={setSearchQuery}
                onSubmit={openChatBot}
                style={{ maxWidth: '100%' }}
              />

              {/* Quick picks */}
              <div style={{ marginTop: 20 }}>
                {/* Divider with label */}
                <div style={{ display: isMobile ? 'none' : 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                  <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.12)' }} />
                  <span
                    style={{
                      fontFamily: sans, fontWeight: 500,
                      fontSize: 13, lineHeight: '20px',
                      color: 'rgba(255,255,255,0.5)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Quick picks to get you started
                  </span>
                  <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.12)' }} />
                </div>

                {/* Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: isMobile ? 'flex-start' : 'center', gap: isMobile ? 8 : 12 }}>
                  {quickPicks.map((pick) => (
                    <button
                      key={pick}
                      type="button"
                      onClick={() => openChatBot(pick)}
                      style={{ padding: 0, border: 'none', background: 'transparent', cursor: 'pointer' }}
                    >
                      <Chips
                        mode="dark"
                        label={pick}
                        style={{ cursor: 'pointer' }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          STATS + COLLABORATORS
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Why TAS, stats"
        style={{ backgroundColor: '#ffffff', paddingTop: sectionPaddingY, paddingBottom: 0 }}
      >
        <div style={inner}>
          <FadeUp>
            <Tag label="STATISTICS" />
          </FadeUp>

          <FadeUp delay={80}>
            <h2 style={{ ...sectionH2, marginTop: 16, marginBottom: 48 }}>
              Built for enterprise teams exploring{' '}<span style={{ color: red }}>AI with purpose.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={120}>
            <p style={{ ...sectionSubtitle, marginBottom: isMobile ? 40 : 64, maxWidth: '100%' }}>
              Membership available by invitation or application.
            </p>
          </FadeUp>

          {/* Stats grid */}
          <FadeUp delay={160}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : `repeat(4, 1fr)`,
                gap: isMobile ? 20 : 24,
                marginBottom: isMobile ? 40 : 64,
              }}
            >
              {[{ value: '48+', label: 'PoCs shaped and shipped' }, { value: '12+', label: 'Live demos available' }, { value: '240+', label: 'Studio members and collaborators' }, { value: '3+', label: 'Industries represented' }].map((s) => (
                <Stats key={s.value} value={s.value} label={s.label} style={isMobile ? { whiteSpace: 'normal' } : undefined} />
              ))}
            </div>
          </FadeUp>

          {/* Collaborators */}
          <FadeUp delay={200}>
            <div>
              <p
                style={{
                  fontFamily: sans, fontWeight: 600,
                  fontSize: 13, lineHeight: '20px',
                  color: '#ADADAD', letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                }}
              >
                OUR COLLABORATORS
              </p>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: isMobile ? '20px 12px' : '16px 40px 24px 40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{ fontSize: 14, color: '#747474', fontFamily: sans, display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
                  {['GE Healthcare', 'Mass General Brigham', 'Word & Brown', 'AdaptHealth', 'CEFALY', 'MDxHealth'].map((company) => (
                    <span key={company}>{company}</span>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          WHAT IS AI STUDIO — dark section, left-border cards
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="What is AI Studio"
        id='ai-studio'
        style={{ backgroundColor: '#FFFFFF', paddingTop: sectionPaddingY, paddingBottom: sectionPaddingY }}
      >
        <div style={inner}>
          <FadeUp>
            <Tag label="WHAT IS AI STUDIO" style={{ marginBottom: 16 }} />
          </FadeUp>

          <div style={{ backgroundColor: dark2, padding: darkPanelPadding, boxSizing: 'border-box', overflow: 'hidden' }}>
            <div
              style={{
                display: 'flex',
                flexDirection: isMobile || isTablet ? 'column' : 'row',
                gap: isMobile ? 32 : isTablet ? 36 : 52,
                alignItems: 'flex-start',
                backgroundColor: dark2,
                // padding: isMobile ? '24px 0 0' : '40px 0 0',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Left — heading + body */}
              <FadeUp style={{ flexShrink: 0, maxWidth: isMobile || isTablet ? '100%' : 560, padding: isMobile ? 'auto 0' : 'auto 0' }} delay={80}>
                <h2 style={{ ...sectionH2Dark, fontSize: isMobile ? 28 : 36, lineHeight: isMobile ? '36px' : '40px', marginBottom: 24 }}>
                  A place to explore, validate, and build{' '}
                  <span style={{ color: red }}>enterprise AI with clarity.</span>
                </h2>
                <p style={{ ...sectionSubtitleDark, fontSize: isMobile ? 15 : 16, lineHeight: isMobile ? '22px' : '24px' }}>
                  Technossus AI Studio brings together industry use cases, working demos, reusable accelerators, expert-led sessions, and a structured AI delivery framework.
                </p>
                <p style={{ ...sectionSubtitleDark, fontSize: isMobile ? 15 : 16, lineHeight: isMobile ? '22px' : '24px', marginTop: 10 }}>
                  It is designed for leaders and teams who want to move beyond AI curiosity and understand what can actually be built, tested, governed, and scaled inside their business.
                </p>
                <p style={{ ...sectionSubtitleDark, fontSize: isMobile ? 15 : 16, lineHeight: isMobile ? '22px' : '24px', marginTop: 10 }}>
                  Think of it as your AI exploration and execution lab: built to help you move faster, without losing control.
                </p>
              </FadeUp>

              {/* Right — numbered cards with left-border style */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                  gap: isMobile ? 16 : 24,
                  flex: isMobile || isTablet ? undefined : 1,
                  width: isMobile || isTablet ? '100%' : undefined,
                }}
              >
                {[
                  { num: '1', title: 'An Innovation Lab', description: 'Explore AI use cases built around real industry workflows. Watch demos, compare patterns, and discover where AI can create value in operations, customer experience, decision-making, and product innovation.' },
                  { num: '2', title: 'Accelerators', description: 'Use reusable AI components and frameworks to reduce setup time and move faster from idea to prototype, without beginning every project from zero.' },
                  { num: '3', title: 'Collaborate', description: 'Work directly with Technossus AI specialists through workshops, design sprints, hackathons, and proof-of-concept engagements shaped around your business priorities.' },
                  { num: '4', title: 'The Framework', description: 'Use the TAS Delivery Framework to take validated ideas into production with governance, adoption, integration, and monitoring built into the process.' },
                ].map((item, i) => (
                  <FadeUp key={item.num} delay={i * 80}>
                    <article
                      style={{
                        borderLeft: `1px solid #ADADAD`,
                        paddingLeft: isMobile ? 16 : 21,
                        paddingRight: isMobile ? 0 : 12,
                        paddingTop: 12,
                        paddingBottom: 12,
                        boxSizing: 'border-box',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: serif, fontWeight: 500,
                          fontSize: 36, lineHeight: '40px',
                          color: red, display: 'block',
                          marginBottom: 12,
                        }}
                      >
                        {item.num}
                      </span>
                      <h3
                        style={{
                          fontFamily: sans, fontWeight: 600,
                          fontSize: 20, lineHeight: '28px',
                          color: '#FFFFFF', margin: '0 0 12px',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: sans, fontWeight: 500,
                          fontSize: 14, lineHeight: '20px',
                          color: '#DEDEDE', margin: 0,
                        }}
                      >
                        {item.description}
                      </p>
                    </article>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          ENGAGEMENT FORMATS — light section
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Engagement formats"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div style={inner}>
          {/* Header */}
          <FadeUp>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
              <Tag label="INNOVATION LABS" />
            </div>
          </FadeUp>

          <FadeUp delay={80}>
            <h2 style={{ ...sectionH2, maxWidth: 720, marginBottom: 8 }}>
              Bring a business challenge. Leave with a{' '}
              <span style={{ color: red }}>clearer path forward.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={120}>
            <p style={{ ...sectionSubtitle, marginBottom: isMobile ? 36 : 36, maxWidth: '100%', }}>
              Whether you are exploring AI for the first time or ready to validate a specific use case, AI Studio gives your team practical formats to move from discussion to direction.
            </p>
          </FadeUp>

          {/* Format cards — 4 columns */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: isMobile ? 16 : 24,
              marginBottom: isMobile ? 44 : 44,
            }}
          >
            {[
              { duration: '12–24 hours', title: 'AI Opportunity Workshop', description: 'Identify where AI can create the most meaningful value in your business. Walk away with a prioritized use case map and a clearer view of where to begin.' },
              { duration: '1–3 days', title: 'AI Design Sprint', description: 'Move from problem to validated concept with your team. Define the workflow, users, data needs, risk points, and success criteria before investing in a full build.' },
              { duration: '1–2 weeks', title: 'AI Build Sprint', description: 'Develop a working prototype using Technossus AI accelerators and engineering support. Ideal for teams that need to prove value quickly and practically.' },
              { duration: '2–4 weeks', title: 'PoC Development', description: 'Build a stakeholder-ready proof of concept with defined business value, technical feasibility, and a path toward production.' },
            ].map((f, i) => (
              <FadeUp key={f.title} delay={i * 80}>
                <article
                  style={{
                    backgroundColor: '#F5F5F5',
                    padding: 24,
                    boxSizing: 'border-box',
                    height: engagementFormatCardHeight,
                  }}
                >
                  <span
                    style={{
                      fontFamily: sans, fontWeight: 600,
                      fontSize: 13, lineHeight: '20px',
                      color: '#5C5C5C', letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: 12,
                    }}
                  >
                    {f.duration}
                  </span>
                  <h3
                    style={{
                      fontFamily: sans, fontWeight: 600,
                      fontSize: 20, lineHeight: '28px',
                      color: red,
                      margin: '0 0 12px',
                    }}
                  >
                    {f.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: sans, fontWeight: 500,
                      fontSize: 15, lineHeight: '24px',
                      color: '#5C5C5C', margin: 0,
                    }}
                  >
                    {f.description}
                  </p>
                </article>
              </FadeUp>
            ))}
          </div>

          {/* AI Use Cases heading */}
          <FadeUp>
            <h2 style={{ ...sectionH2, maxWidth: '100%', marginBottom: 8 }}>
              AI Use Cases built for how <span style={{ color: red }}> your business operates</span>
            </h2>
          </FadeUp>

          {/* 3 Use Case cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
              gap: 24,
              href: '/use-case',
              marginBottom: isMobile ? 40 : 64,
            }}
          >
            {[
              { image: imgSvcAI, tags: 'HEALTHCARE • GENERATIVE AI', title: 'Clinical Note Summarisation', excerpt: 'Reduce documentation burden by using AI to summarise physician notes and clinical records into review-ready outputs.' },
              { image: imgSvcData, tags: 'HEALTHCARE • AGENTIC AI', title: 'Patient Triage & Risk Scoring', excerpt: 'Prioritise high-risk patients and streamline triage workflows with AI-driven risk stratification and predictive scoring engines.' },
              { image: imgSvcCloud, tags: 'INSURANCE • WORKFLOW AI', title: 'Prior Authorisation Automation', excerpt: 'Use AI-assisted document reasoning to reduce manual review and improve turnaround time in prior authorisation workflows.' },
            ].map((card, i) => (
              <FadeUp key={card.title} delay={i * 80}>
                <Card
                  mode="light"
                  type="insights"
                  image={card.image}
                  tags={card.tags}
                  title={card.title}
                  excerpt={card.excerpt}
                  ctaLabel="See How We Work"
                  style={{ height: isMobile ? 'auto' : isTablet ? 550 : 550, border: '1px solid #E1E0E0', }}
                  excerptStyle={{ color: '#5C5C5C', fontWeight: 400 }}
                />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          AI SOLUTIONS & ACCELERATORS
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="AI Solutions and Accelerators"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div style={inner}>
          <div style={{ backgroundColor: '#0A0A0F', padding: darkPanelPadding, boxSizing: 'border-box', overflow: 'hidden' }}>
            {/* Header */}
            <FadeUp>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 36, flexWrap: 'wrap' }}>
                <Tag label="ACCELERATION" variant="light" />
              </div>
            </FadeUp>

            <FadeUp delay={80}>
              <h2 style={{ ...sectionH2Dark, maxWidth: 680, marginBottom: 12 }}>
                Pre-built solutions. <br />
                <span style={{ color: red }}>Just add your context.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={120}>
              <p style={{ ...sectionSubtitleDark, marginBottom: isMobile ? 36 : 36, maxWidth: '100%' }}>
                Reusable AI foundations that help compress months of setup into focused delivery cycles. Watch demos, review patterns, and explore how each accelerator could fit your environment.
              </p>
            </FadeUp>

            {/* Accelerator cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
                gap: isMobile ? 16 : 24,
                marginBottom: isMobile ? 36 : 36,
              }}
            >
              {[
                {
                  image: imgSvcData,
                  badge: '• LIVE IN TAS',
                  techTags: ['Data', 'Infrastructure', 'RAG', 'Retrieval'],
                  category: 'DATA & INFRASTRUCTURE',
                  title: 'Intelligent Data Foundation',
                  description: 'Reusable patterns for ingestion, preparation, retrieval, and AI-ready data flow, helping enterprise AI start with stronger foundations.',
                  ctaLabel: 'Know More',
                },
                {
                  image: imgSvcAI,
                  badge: '• LIVE IN TAS',
                  techTags: ['Agents', 'Tools', 'Human Review', 'Workflow'],
                  category: 'AGENTIC AI',
                  title: 'Agent Orchestration Framework',
                  description: 'Frameworks for multi-agent workflows, task handoffs, tool use, and human review across complex enterprise processes.',
                  ctaLabel: 'Know More',
                },
                {
                  image: imgSvcCloud,
                  badge: '• LIVE IN TAS',
                  techTags: ['RAG', 'Knowledge', 'Documents', 'Auditability'],
                  category: 'KNOWLEDGE & RAG',
                  title: 'RAG Knowledge Foundation',
                  description: 'Foundations for enterprise knowledge systems that deliver grounded, auditable, source-backed answers from internal content and documents.',
                  ctaLabel: 'Know More',
                },
              ].map((acc, i) => (
                <FadeUp key={acc.title} delay={i * 80}>
                  <Card
                    mode="dark"
                    type="accelerators"
                    image={acc.image}
                    badge={acc.badge}
                    techTags={acc.techTags}
                    category={acc.category}
                    title={acc.title}
                    description={acc.description}
                    ctaLabel={acc.ctaLabel}
                    style={{ height: isMobile ? 'auto' : isTablet ? 560 : 640 }}
                  />
                </FadeUp>
              ))}
            </div>

          <FadeUp delay={80}>
            <h2 style={{ ...sectionH2Dark, maxWidth: 680, marginBottom: 12 }}>
              Pre-built solutions. Just add your context.
            </h2>
          </FadeUp>

          <FadeUp delay={120}>
            <p style={{ ...sectionSubtitleDark, marginBottom: isMobile ? 40 : 56 }}>
              Pre-built, production-tested AI frameworks that compress months of setup into
              days. Watch the demo — TAS members can Try Now in the live TAS environment.
            </p>
          </FadeUp>

          {/* Accelerator cards */}
          <div
            style={{
              display: ‘grid’,
              gridTemplateColumns: isMobile ? ‘1fr’ : isTablet ? ‘repeat(2, 1fr)’ : ‘repeat(3, 1fr)’,
              gap: isMobile ? 16 : 24,
              marginBottom: isMobile ? 40 : 64,
            }}
          >
            {[
              {
                image: imgSvcData,
                badge: ‘• LIVE IN TAS’,
                techTags: [‘Pinecone’, ‘Kafka’, ‘Snowflake’, ‘dbt’],
                category: ‘DATA & INFRASTRUCTURE’,
                title: ‘Intelligent Data Platform’,
                description: ‘Pre-built ingestion pipelines, vector schemas, and retrieval infrastructure ready from day one.’,
                ctaLabel: ‘Try Now’,
                href: ‘/accelerator’,
              },
              {
                image: imgSvcAI,
                badge: ‘• LIVE IN TAS’,
                techTags: [‘LangChain’, ‘OpenAI’, ‘Pinecone’, ‘FastAPI’],
                category: ‘GENERATIVE AI’,
                title: ‘Enterprise RAG Framework’,
                description: ‘Retrieval-augmented generation on your documents — grounded, auditable, no hallucinations.’,
                ctaLabel: ‘Try Now’,
              },
              {
                image: imgSvcCloud,
                badge: ‘• COMING SOON’,
                techTags: [‘CrewAI’, ‘AutoGen’, ‘Redis’, ‘K8s’],
                category: ‘AGENTIC AUTOMATION’,
                title: ‘Multi-Agent Orchestration’,
                description: ‘Drop-in agent framework that handles planning, tool use, and human-in-the-loop review out of the box.’,
                ctaLabel: ‘Join Waitlist’,
              },
            ].map((acc, i) => (
              <FadeUp key={acc.title} delay={i * 80}>
                <Card
                  mode="dark"
                  type="accelerators"
                  image={acc.image}
                  badge={acc.badge}
                  techTags={acc.techTags}
                  category={acc.category}
                  title={acc.title}
                  description={acc.description}
                  ctaLabel={acc.ctaLabel}
                />
              </FadeUp>
            ))}
          </div>

          {/* CTA Banner */}
          <FadeUp>
            <CTABanner
              size="small"
              heading="Looking for an accelerator built for your stack?"
              body="Our solutions library is growing weekly. Tell us what you need and we’ll flag when it’s ready."
              primaryCta="Request an Accelerator"
              fullWidthMobileAction
            />
          </FadeUp>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          LATEST INSIGHTS / COLLABORATE
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Latest insights"
        style={{ paddingTop: sectionPaddingY }}
      >
        <div style={inner}>
          {/* Header */}
          <FadeUp>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
              <Tag label="COLLABORATE" />
            </div>
          </FadeUp>

          <FadeUp delay={80}>
            <h2 style={{ ...sectionH2, marginBottom: 12 }}>
              Latest <span style={{ color: red }}>Insights</span>
            </h2>
          </FadeUp>

          <FadeUp delay={120}>
            <p style={{ ...sectionSubtitle, marginBottom: isMobile ? 10 : 36, maxWidth: '100%' }}>
              Articles, research, case studies, and perspectives from Technossus practitioners, Studio members, and enterprise AI leaders.
            </p>
          </FadeUp>

          {/* Featured card */}
          {/* <FadeUp>
            <Card
              mode="light"
              type="featured"
              image={imgFeaturedPhoto}
              badge="FEATURED BY TECHNOSSUS"
              category="HEALTHCARE • PLATFORM MODERNIZATION"
              title="Why Prior Authorisation Is a Strong First AI Use Case in Healthcare"
              description="Prior authorisation has structured rules, measurable outcomes, heavy administrative burden, and clear review points, making it one of the strongest entry points for practical healthcare AI."
              authorInitials="DR"
              authorName="Dr. Rohan Mehta"
              authorRole="Chief Medical Informatics Officer · TAS Member"
              ctaLabel="READ MORE"
              stackOnTablet
              style={{
                marginBottom: isMobile ? 40 : 44,
                padding: isMobile ? '32px 16px' : isTablet ? '32px 24px' : '0px 0px',
              }}

            />
          </FadeUp>
          
          */}


          {/* Featured card */}
          <FadeUp>
            <Card
              mode="light"
              type="featured"
              image={imgFeaturedPhoto}
              badge="FEATURED BY TECHNOSSUS"
              category="HEALTHCARE • PLATFORM MODERNIZATION"
              title="Why Prior Authorisation Is a Strong First AI Use Case in Healthcare"
              description="Prior authorisation has structured rules, measurable outcomes, heavy administrative burden, and clear review points, making it one of the strongest entry points for practical healthcare AI."
              authorInitials="TSS"
              authorName="Technossus AI Studio"
              authorRole="Enterprise AI Practitioners"
              ctaLabel="READ MORE"
              stackOnTablet
              style={{
                marginBottom: isMobile ? 40 : 44,
                backgroundColor: '#F5F5F5',
                padding: isMobile ? '24px 16px' : isTablet ? '24px' : '52px 48px',
                display: 'flex',
                flexDirection: isMobile ? 'column' : 'row-reverse',  // ← fixes image to left on desktop
              }}
            />
          </FadeUp>

          <div
            style={{
              backgroundColor: dark2,
              padding: darkPanelPadding,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {!isMobile && !isTablet && <CornerTL />}
            {!isMobile && !isTablet && <CornerBR />}

            {/* From the Community heading */}
            <FadeUp>
              <h2 style={{ ...sectionH2Dark, fontSize: isMobile ? 24 : 32, lineHeight: '40px', marginBottom: isMobile ? 32 : 36 }}>
                From the Community
              </h2>
            </FadeUp>

            {/* Community insight cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
                gap: isMobile ? 16 : 24,
                marginBottom: isMobile ? 36 : 36,
              }}
            >
              {[
                { image: imgSvcDigital, tags: 'INSURANCE', title: 'LLMs in Claims Processing - What the Hype Gets Wrong', excerpt: 'Where language models actually help in claims, and where limitations bite hardest in production.' },
                { image: imgSvcProduct, tags: 'LOGISTICS', title: 'How We Cut Demand Forecasting Error by 34%', excerpt: 'What practical forecasting systems need before they can support real operating decisions.' },
                { image: imgSvcAI, tags: 'GOVERNANCE', title: 'The Governance Gap: Why AI Projects Stall Before Scaling', excerpt: 'Why promising AI prototypes often fail before production, and how governance changes the path forward.' },
              ].map((card, i) => (
                <FadeUp key={card.title} delay={i * 80}>
                  <Card
                    mode="dark"
                    type="insights"
                    image={card.image}
                    tags={card.tags}
                    title={card.title}
                    excerpt={card.excerpt}
                    ctaLabel="Read More"
                    style={{ height: isMobile ? 'auto' : isTablet ? 560 : 560 }}
                  />
                </FadeUp>
              ))}
            </div>

            {/* Community CTA */}
            <FadeUp>
              <div
                style={{
                  backgroundColor: '#0A0A0F',
                  border: '1px solid #2A2A2A',
                  padding: isMobile ? 20 : isTablet ? 28 : 40,
                  display: 'flex',
                  flexDirection: isMobile || isTablet ? 'column' : 'row',
                  alignItems: isMobile || isTablet ? 'stretch' : 'center',
                  justifyContent: 'space-between',
                  gap: 24,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Red glow */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute', bottom: -60, right: -60,
                    width: 240, height: 240,
                    borderRadius: 9999,
                    backgroundColor: 'rgba(237,41,57,0.06)',
                    filter: 'blur(40px)',
                    pointerEvents: 'none',
                  }}
                />
                <div style={{ maxWidth: 680, minWidth: 0 }}>
                  <h3
                    style={{
                      fontFamily: sans, fontWeight: 600,
                      fontSize: isMobile ? 20 : 24, lineHeight: '32px',
                      color: '#FFFFFF', margin: '0 0 8px',
                    }}
                  >
                    Have something worth sharing?
                  </h3>
                  <p style={{ ...sectionSubtitleDark, margin: 0 }}>
                    TAS members can submit articles, research, and case studies. Selected
                    pieces are editorially featured and distributed to the full TAS community.
                  </p>
                </div>                
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', flexShrink: 0, width: isMobile || isTablet ? '100%' : undefined }}>
                  <Button variant="primary" label="Submit an Article" style={isMobile || isTablet ? { width: '100%' } : undefined} />
                  <Button onClick={() => setFormOpen(true)} variant="secondary" label="Become a TAS Member" style={isMobile || isTablet ? { width: '100%' } : undefined} />
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          TAS DELIVERY FRAMEWORK
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="TAS Delivery Framework"
        style={{ backgroundColor: '#FFFFFF', paddingTop: sectionPaddingY, paddingBottom: sectionPaddingY }}
      >
        <div style={inner}>
          {/* Header */}
          <FadeUp>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
              <Tag label="TAS DELIVERY FRAMEWORK" />
            </div>
          </FadeUp>

          <FadeUp delay={80}>
            <h2 style={{ ...sectionH2, maxWidth: 860, marginBottom: 8 }}>
              From experiment to enterprise:{' '}
              <span style={{ color: red }}>a structured path to production AI.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={120}>
            <p style={{ ...sectionSubtitle, marginBottom: isMobile ? 24 : 24, maxWidth: '100%' }}>
              Enterprise AI needs more than a strong model. It needs the right workflow, data foundation, user experience, governance, integration path, and adoption plan.
            </p>
          </FadeUp>

          <FadeUp delay={160}>
            <p style={{ ...sectionSubtitle, marginBottom: isMobile ? 36 : 36, maxWidth: '100%' }}>
              The TAS Delivery Framework gives teams a structured way to move from opportunity to validated solution to production deployment, with control at every stage.
            </p>
          </FadeUp>

          {/* 6 step cards — 3 × 2 grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
              gap: 0,
              border: '1px solid #E5E5E5',
              overflow: 'hidden',
            }}
          >
            {[
              { num: '1', title: 'Discover & Frame', body: 'Identify high-value AI opportunities, define the business problem clearly, and assess feasibility before building begins.' },
              { num: '2', title: 'Design & Prototype', body: 'Shape the user journey, workflow, data needs, and prototype experience with real business context.' },
              { num: '3', title: 'Create & Integrate', body: 'Engineer production-grade AI capabilities and connect them securely into existing systems and workflows.' },
              { num: '4', title: 'Govern & Validate', body: 'Add responsible AI controls, output validation, compliance checks, and review points where needed.' },
              { num: '5', title: 'Deploy & Adopt', body: 'Roll out AI into real teams with enablement, ownership, and adoption support.' },
              { num: '6', title: 'Monitor & Improve', body: 'Track performance, drift, usage, and business value so the solution continues to improve over time.' },
            ].map((step, i) => {
              const isLastRow = i >= 3;
              const col = i % 3;
              return (
                <FadeUp key={step.num} delay={i * 60}>
                  <article
                    style={{
                      padding: isMobile ? '28px 20px' : '32px 28px',
                      borderRight: (isMobile || isTablet) ? 'none' : col < 2 ? '1px solid #E5E5E5' : 'none',
                      borderBottom: isMobile ? (i < deliverySteps.length - 1 ? '1px solid #E5E5E5' : 'none') : isTablet ? (i < deliverySteps.length - 2 ? '1px solid #E5E5E5' : 'none') : isLastRow ? 'none' : '1px solid #E5E5E5',
                      boxSizing: 'border-box',
                      height: deliveryStepCardHeight,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: serif, fontWeight: 600,
                        fontSize: 32, lineHeight: '40px',
                        color: red, display: 'block',
                        marginBottom: 16,
                      }}
                    >
                      {step.num}
                    </span>
                    <h3
                      style={{
                        fontFamily: sans, fontWeight: 600,
                        fontSize: 20, lineHeight: '28px',
                        color: '#1E1E1E', margin: '0 0 10px',
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: sans, fontWeight: 500,
                        fontSize: 15, lineHeight: '24px',
                        color: '#5C5C5C', margin: 0,
                      }}
                    >
                      {step.body}
                    </p>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          ENTERPRISE AI STACK
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Enterprise AI capabilities"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div style={inner}>
          <div style={{ backgroundColor: dark2, padding: darkPanelPadding, boxSizing: 'border-box', overflow: 'hidden' }}>
            {/* Header */}
            <FadeUp>
              <Tag label="OUR AI CAPABILITIES" variant="light" style={{ marginBottom: 16 }} />
            </FadeUp>

            <FadeUp delay={80}>
              <h2 style={{ ...sectionH2Dark, maxWidth: 700, marginBottom: 16 }}>
                The full enterprise AI stack{' '}
                <span style={{ color: red }}>applied with intent.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={120}>
              <p style={{ ...sectionSubtitleDark, marginBottom: isMobile ? 36 : 36 }}>
                Every capability inside AI Studio is grounded in real enterprise use, applied where it creates measurable value, not just because it is possible.
              </p>
            </FadeUp>

            {/* 8-tile grid — 4 × 2 */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
                border: '1px solid #2A2A2A',
                overflow: 'hidden',
              }}
            >
              {capabilities.map((cap, i) => {
                const col = i % 4;
                const row = Math.floor(i / 4);
                const totalRows = 2;
                const isLastRow = row === totalRows - 1;
                return (
                  <FadeUp key={cap.title} delay={i * 50}>
                    <article
                      style={{
                        height: capabilityCardHeight,
                        padding: isMobile ? '28px 20px' : '40px 24px',
                        borderRight: isMobile ? 'none' : isTablet ? (col % 2 === 0 ? '1px solid #2A2A2A' : 'none') : col < 3 ? '1px solid #2A2A2A' : 'none',
                        borderBottom: isMobile ? (i < capabilities.length - 1 ? '1px solid #2A2A2A' : 'none') : isTablet ? (i < capabilities.length - 2 ? '1px solid #2A2A2A' : 'none') : isLastRow ? 'none' : '1px solid #2A2A2A',
                        boxSizing: 'border-box',
                        backgroundColor: dark2
                      }}
                    >
                      <div
                        style={{
                          width: 40, height: 40,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          marginBottom: 12,
                          fontSize: 24,
                        }}
                        aria-hidden="true"
                      >
                        {cap.icon}
                      </div>
                      <h3
                        style={{
                          fontFamily: sans, fontWeight: 600,
                          fontSize: 18, lineHeight: '26px',
                          color: '#FFFFFF', margin: '0 0 12px',
                        }}
                      >
                        {cap.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: sans, fontWeight: 400,
                          fontSize: 14, lineHeight: '18px',
                          color: '#949494', margin: 0,
                        }}
                      >
                        {cap.description}
                      </p>
                    </article>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          LARGE CTA BANNER
      ═══════════════════════════════════════════════════════════════════ */}
      <section aria-label="Get started with AI Studio" style={{ backgroundColor: '#FFFFFF' }}>
        <div style={{ ...inner, paddingTop: sectionPaddingY, paddingBottom: sectionPaddingY }}>
          <CTABanner
            size="large"
            label="LET'S BUILD SOMETHING"
            heading="Bring us your toughest AI challenge."
            body="Whether you are exploring your first use case or preparing to move a validated idea toward production, Technossus AI Studio gives you the demos, accelerators, practitioners, and delivery framework to move with confidence."
            primaryCta="Request AI Studio Membership"
            secondaryCta="Talk to an Expert"
            contactFormTopic="AI Studio Membership"
            centerOnMobile
            style={{ width: '100%', maxWidth: 'none' }}
          />
        </div>
      </section>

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
