'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Tag } from '../../../components/Tag';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { CTABanner } from '../../../components/CTABanner';
import { FadeUp } from '../../../components/Animate/FadeUp';
import imgHero from '../../../assets/Website_Images/Services/Ai-studio-image.png';

// ─── Design Tokens ────────────────────────────────────────────────────────────
const sans  = '"General Sans", system-ui, -apple-system, sans-serif';
const serif = '"Roboto Serif", Georgia, serif';

// Colors (mapped from tokens/colors.json + variables.css)
const red    = 'var(--color-brand-primary)';      // #ED2939
const dark1  = 'var(--color-brand-black)';        // #1E1E1E
const gray700 = 'var(--color-text-700)';          // #5C5C5C
const gray500 = 'var(--color-text-500)';          // #ADADAD
const gray200 = 'var(--color-text-200)';          // #F5F5F5
const gray300 = 'var(--color-text-300)';          // #E1E0E0
const bgDark  = 'var(--color-bg-dark-1)';         // #1B1B1B
const white   = 'var(--color-text-100)';          // #FFFFFF

// ─── Corner Accent (red L-shaped brackets) ───────────────────────────────────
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

// ─── Data ─────────────────────────────────────────────────────────────────────
const coreCapabilities = [
  { num: '01', title: 'Multi-format data ingestion' },
  { num: '02', title: 'AI-powered vendor and tax entity recognition' },
  { num: '03', title: 'Automated ERP data entry and validation' },
  { num: '04', title: 'Semantic search across financial documents' },
  { num: '05', title: 'Duplicate detection and anomaly identification' },
  { num: '06', title: 'Privacy-first local AI deployment' },
];

const acceleratesItems = [
  'Intelligent document processing',
  'ERP and enterprise workflow automation',
  'Semantic search and enterprise knowledge retrieval',
  'AI-powered classification and entity recognition',
  'Financial, operational, and compliance intelligence',
  'Human-in-the-loop validation workflows',
];

const breadcrumbItems = [
  { label: 'Home page', href: '/' },
  { label: 'Intelligent Processing Engine', active: true },
];

// ─── Checkmark Icon (task_alt) ────────────────────────────────────────────────
const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path
      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z"
      fill={gray300}
    />
  </svg>
);

// ─── Capability Card ──────────────────────────────────────────────────────────
interface CapabilityCardProps {
  num: string;
  title: string;
}

const CapabilityCard = ({ num, title }: CapabilityCardProps) => (
  <div
    style={{
      flex: '1 0 0',
      background: gray200,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      minHeight: 140,
    }}
  >
    {/* Number — Labels/L1: General Sans Semibold 16px #ADADAD */}
    <span
      style={{
        fontFamily: sans,
        fontWeight: 600,
        fontSize: 'var(--text-l1-size)',      // 16px
        lineHeight: 'var(--text-l1-lh)',      // 28px
        color: gray500,
      }}
    >
      {num}
    </span>
    {/* Title — Body/B1: General Sans Medium 18px #1E1E1E */}
    <span
      style={{
        fontFamily: sans,
        fontWeight: 500,
        fontSize: 'var(--text-b1-size)',      // 18px
        lineHeight: 'var(--text-b1-lh)',      // 24px
        color: dark1,
      }}
    >
      {title}
    </span>
  </div>
);

// ─── Page Component ───────────────────────────────────────────────────────────
export default function Accelerator() {
  return (
    <div style={{ background: white, display: 'flex', flexDirection: 'column' }}>

      {/* ── 1. HERO SECTION ─────────────────────────────────────────────────── */}
      <section
        style={{
          padding: '0 var(--grid-margin-desktop)',  // 80px
          paddingBottom: 0,
        }}
      >
        {/* Breadcrumb */}
        <div style={{ paddingTop: 8, paddingBottom: 8 }}>
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* Hero: Title + Image */}
        <div
          style={{
            display: 'flex',
            gap: 80,
            alignItems: 'center',
            height: 540,
            overflow: 'hidden',
          }}
        >
          {/* Left: Heading + Subtitle */}
          <FadeUp style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Displays/D1: Roboto Serif Medium 48px #1E1E1E tracking -0.02em */}
            <h1
              style={{
                fontFamily: serif,
                fontWeight: 'var(--text-d1-weight)' as React.CSSProperties['fontWeight'],
                fontSize: 'var(--text-d1-size)',
                lineHeight: 'var(--text-d1-lh)',
                letterSpacing: 'var(--text-d1-ls)',
                color: dark1,
                margin: 0,
              }}
            >
              Intelligent Processing Engine
            </h1>
            {/* Body/B1: General Sans Medium 18px #5C5C5C */}
            <p
              style={{
                fontFamily: sans,
                fontWeight: 500,
                fontSize: 'var(--text-b1-size)',
                lineHeight: 'var(--text-b1-lh)',
                color: gray700,
                margin: 0,
              }}
            >
              Convert complex enterprise data into structured, ERP-ready intelligence using OCR, semantic AI, and workflow orchestration.
            </p>
          </FadeUp>

          {/* Right: Hero Image */}
          <div style={{ flex: '1 0 0', height: 540, overflow: 'hidden', position: 'relative' }}>
            <CornerTL />
            <CornerBR />
            <Image
              src={imgHero}
              alt="Intelligent Processing Engine"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              priority
            />
          </div>
        </div>
      </section>

      {/* ── 2. MAIN CONTENT ─────────────────────────────────────────────────── */}
      <section
        style={{
          padding: 'var(--space-80) var(--grid-margin-desktop)',  // 80px sides
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-48)',   // 48px between sub-sections
        }}
      >

        {/* 2A: Business Challenge — Tag + Title + Body */}
        <FadeUp style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
          <Tag label="THE BUSINESS CHALLENGE" variant="dark" />

          <div style={{ display: 'flex', gap: 'var(--space-80)', alignItems: 'flex-start' }}>
            {/* Left: Section heading — Headings/H3: General Sans Semibold 24px */}
            <div style={{ width: 300, flexShrink: 0 }}>
              {/* Headings/H3: General Sans Semibold 24px */}
              <h2
                style={{
                  fontFamily: sans,
                  fontWeight: 600,
                  fontSize: 'var(--text-h3-size)',    // 24px
                  lineHeight: 'var(--text-h3-lh)',    // 32px
                  color: dark1,
                  margin: 0,
                }}
              >
                Processing Engine{' '}
                <span style={{ color: red }}>(OCR + Vector Embedding)</span>
              </h2>
            </div>

            {/* Right: Body copy — Body/B2: General Sans Medium 16px #5C5C5C */}
            <ul
              style={{
                flex: '1 0 0',
                fontFamily: sans,
                fontWeight: 500,
                fontSize: 'var(--text-b2-size)',    // 16px
                lineHeight: 'var(--text-b2-lh)',    // 24px
                color: gray700,
                margin: 0,
                paddingLeft: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <li>The Intelligence Layer Behind Faster Enterprise AI</li>
              <li>Our Processing Engine accelerates how enterprises ingest, understand, and operationalize unstructured data across documents, workflows, and business systems.</li>
              <li>Built as a reusable AI accelerator, the engine combines OCR, semantic intelligence, vector embeddings, workflow orchestration, and local LLM capabilities to rapidly convert complex enterprise data into structured, actionable intelligence.</li>
              <li>Instead of building AI workflows from scratch, organizations can leverage the Processing Engine to speed up document understanding, automate decision-heavy processes, and integrate intelligence directly into existing enterprise ecosystems.</li>
            </ul>
          </div>
        </FadeUp>

        {/* 2B: Core Capabilities — 3×2 card grid */}
        <FadeUp style={{ display: 'flex', gap: 'var(--space-80)', alignItems: 'flex-start' }}>
          {/* Left: Label — Headings/H3: General Sans Semibold 24px red */}
          <h2
            style={{
              fontFamily: sans,
              fontWeight: 600,
              fontSize: 'var(--text-h3-size)',
              lineHeight: 'var(--text-h3-lh)',
              color: red,
              margin: 0,
              width: 300,
              flexShrink: 0,
            }}
          >
            Core Capabilities
          </h2>

          {/* Right: 3×2 grid */}
          <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Row 1 */}
            <div style={{ display: 'flex', gap: 24 }}>
              {coreCapabilities.slice(0, 3).map((cap) => (
                <CapabilityCard key={cap.num} num={cap.num} title={cap.title} />
              ))}
            </div>
            {/* Row 2 */}
            <div style={{ display: 'flex', gap: 24 }}>
              {coreCapabilities.slice(3, 6).map((cap) => (
                <CapabilityCard key={cap.num} num={cap.num} title={cap.title} />
              ))}
            </div>
          </div>
        </FadeUp>

        {/* 2C: What it accelerates — Dark banner */}
        <FadeUp>
          <div
            style={{
              background: bgDark,
              padding: 56,
              display: 'flex',
              gap: 36,
              alignItems: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Corner decorators (red quarter-circles from Figma Subtract shape) */}
            <CornerTL />
            <CornerBR />

            {/* Left: Title + Description */}
            <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Headings/H1: Roboto Serif Medium 36px white */}
              <h2
                style={{
                  fontFamily: serif,
                  fontWeight: 500,
                  fontSize: 'var(--text-h1-size)',    // 36px
                  lineHeight: 'var(--text-h1-lh)',    // 40px
                  color: white,
                  margin: 0,
                }}
              >
                What it accelerates
              </h2>
              {/* Body/B1: General Sans Medium 18px white */}
              <p
                style={{
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: 'var(--text-b1-size)',
                  lineHeight: 'var(--text-b1-lh)',
                  color: white,
                  margin: 0,
                }}
              >
                Powering enterprise AI with a unified processing engine that transforms unstructured data into actionable intelligence. From document understanding and workflow automation to semantic search and compliance analysis, it helps organizations move faster with scalable, human-aware operations.
              </p>
            </div>

            {/* Right: Checklist — Body/B1: General Sans Medium 18px #E1E0E0 */}
            <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {acceleratesItems.map((item) => (
                <div key={item} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <CheckIcon />
                  <span
                    style={{
                      fontFamily: sans,
                      fontWeight: 500,
                      fontSize: 'var(--text-b1-size)',
                      lineHeight: 'var(--text-b1-lh)',
                      color: gray300,
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* 2D: Business Value */}
        <FadeUp style={{ display: 'flex', gap: 'var(--space-80)', alignItems: 'flex-start' }}>
          {/* Left: Label — Headings/H3: General Sans Semibold 24px red */}
          <h2
            style={{
              fontFamily: sans,
              fontWeight: 600,
              fontSize: 'var(--text-h3-size)',
              lineHeight: 'var(--text-h3-lh)',
              color: red,
              margin: 0,
              width: 300,
              flexShrink: 0,
            }}
          >
            Business Value
          </h2>

          {/* Right: Body copy — Body/B2: General Sans Medium 16px #5C5C5C */}
          <p
            style={{
              flex: '1 0 0',
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 'var(--text-b2-size)',
              lineHeight: 'var(--text-b2-lh)',
              color: gray700,
              margin: 0,
            }}
          >
            The Processing Engine helps organizations reduce implementation complexity, accelerate time-to-value, and scale AI initiatives faster across multiple enterprise functions.
            <br /><br />
            By transforming unstructured data into operational intelligence, it enables faster decisions, reduced manual effort, and more connected enterprise workflows.
          </p>
        </FadeUp>

      </section>

      {/* ── 3. CTA BANNER ───────────────────────────────────────────────────── */}
      <CTABanner
        size="large"
        label="LET'S BUILD SOMETHING"
        heading="Ready to put the Intelligent Processing Engine to work?"
        body="Eliminate manual data entry and transform complex enterprise documents into structured, ERP-ready intelligence. Let's scope it for your stack."
        primaryCta="Request a Demo"
        secondaryCta="Talk to an Expert"
        contactFormTopic="Intelligent Processing Engine"
      />

    </div>
  );
}
