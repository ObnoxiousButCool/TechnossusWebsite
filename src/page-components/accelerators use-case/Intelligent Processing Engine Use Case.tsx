'use client';

import React from 'react';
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
const gray700 = 'var(--color-text-700)';         // #5C5C5C
const gray500 = 'var(--color-text-500)';         // #ADADAD
const gray300 = 'var(--color-text-300)';         // #E1E0E0
const gray200 = 'var(--color-text-200)';         // #F5F5F5
const white   = 'var(--color-text-100)';         // #FFFFFF
const bgDark  = 'var(--color-bg-dark-1)';        // #1B1B1B

// ─── Corner Accents ───────────────────────────────────────────────────────────
const CornerTL = () => (
  <>
    <div style={{ position: 'absolute', top: 0, left: 0, width: 118, height: 10, background: red, pointerEvents: 'none', zIndex: 3 }} />
    <div style={{ position: 'absolute', top: 0, left: 0, width: 10, height: 118, background: red, pointerEvents: 'none', zIndex: 3 }} />
  </>
);
const CornerBR = () => (
  <>
    <div style={{ position: 'absolute', bottom: 0, right: 0, width: 118, height: 10, background: red, pointerEvents: 'none', zIndex: 3 }} />
    <div style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 118, background: red, pointerEvents: 'none', zIndex: 3 }} />
  </>
);

// ─── Check Icon ───────────────────────────────────────────────────────────────
const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill={gray300} />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const keyCapabilities = [
  { num: '01', title: 'Intelligent invoice and receipt processing' },
  { num: '02', title: 'OCR and layout intelligence' },
  { num: '03', title: 'Vector embeddings and semantic understanding' },
  { num: '04', title: 'Semantic search across financial documents' },
  { num: '05', title: 'Duplicate detection and anomaly identification' },
  { num: '06', title: 'Privacy-first local AI deployment' },
];

const businessImpact = [
  'Up to 75% reduction in invoice processing time',
  'Significant decrease in manual ERP entry effort',
  'Improved financial accuracy and reconciliation speed',
  'Enhanced compliance and operational visibility',
  'Faster, insight-driven financial decision-making',
];

// ─── Capability Card ──────────────────────────────────────────────────────────
const CapabilityCard = ({ num, title }: { num: string; title: string }) => (
  <div style={{ flex: '1 0 0', background: gray200, padding: 24, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 140 }}>
    <span style={{ fontFamily: sans, fontWeight: 600, fontSize: 'var(--text-l1-size)', lineHeight: 'var(--text-l1-lh)', color: gray500 }}>
      {num}
    </span>
    <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 'var(--text-b1-size)', lineHeight: 'var(--text-b1-lh)', color: dark1 }}>
      {title}
    </span>
  </div>
);

const breadcrumbItems = [
  { label: 'Home page', href: '/' },
  { label: 'Intelligent Processing Engine', active: true },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function UseCase() {
  return (
    <div style={{ background: white, display: 'flex', flexDirection: 'column' }}>

      {/* ── 1. HERO — full-bleed image with gradient overlay ────────────────── */}
      <section>
        {/* Breadcrumb */}
        <div style={{ padding: '8px var(--grid-margin-desktop)' }}>
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* Full-width hero */}
        <div
          style={{
            position: 'relative',
            height: 540,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* Background image */}
          <Image
            src={imgHero}
            alt="BillSage AI hero"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center bottom' }}
            priority
          />
          {/* Gradient overlay: transparent right → dark left (Figma spec) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(-89.47deg, rgba(30,30,30,0) 19.22%, rgba(30,30,30,0.91) 71.21%)',
              zIndex: 1,
            }}
          />

          {/* Hero content */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              padding: '0 var(--grid-margin-desktop)',
              maxWidth: 960,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {/* Displays/D1: Roboto Serif Medium 48px white tracking -0.02em */}
            <h1
              style={{
                fontFamily: serif,
                fontWeight: 'var(--text-d1-weight)' as React.CSSProperties['fontWeight'],
                fontSize: 'var(--text-d1-size)',
                lineHeight: '56px',
                letterSpacing: 'var(--text-d1-ls)',
                color: white,
                margin: 0,
                maxWidth: 711,
              }}
            >
              BillSage AI: Enterprise Financial Intelligence Platform
            </h1>
            {/* Body/B1: General Sans Medium 18px gray200 */}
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
              Transform invoices, receipts, and vendor records into structured financial intelligence with AI-powered automation and ERP integration.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. CONTENT SECTIONS ─────────────────────────────────────────────── */}
      <section
        style={{
          padding: 'var(--space-80) var(--grid-margin-desktop)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-80)',
        }}
      >
        {/* 2A: The Business Challenge */}
        <FadeUp style={{ display: 'flex', gap: 'var(--space-80)', alignItems: 'flex-start' }}>
          {/* Headings/H3: General Sans Semibold 24px red */}
          <h2 style={{ fontFamily: sans, fontWeight: 600, fontSize: 'var(--text-h3-size)', lineHeight: 'var(--text-h3-lh)', color: red, margin: 0, width: 300, flexShrink: 0 }}>
            The Business Challenge
          </h2>
          {/* Body/B1: General Sans Medium 18px #5C5C5C */}
          <p style={{ fontFamily: sans, fontWeight: 500, fontSize: 'var(--text-b1-size)', lineHeight: 'var(--text-b1-lh)', color: gray700, margin: 0, flex: '1 0 0' }}>
            Finance teams manage thousands of invoices, receipts, vendor records, and tax documents across multiple formats and systems. Despite ERP investments, much of the workflow still depends on manual data extraction, validation, and entry, leading to operational delays, inefficiencies, and increased risk of human error.
          </p>
        </FadeUp>

        {/* 2B: The AI-Powered Solution */}
        <FadeUp style={{ display: 'flex', gap: 'var(--space-80)', alignItems: 'flex-start' }}>
          <h2 style={{ fontFamily: sans, fontWeight: 600, fontSize: 'var(--text-h3-size)', lineHeight: 'var(--text-h3-lh)', color: red, margin: 0, width: 300, flexShrink: 0 }}>
            The AI-Powered Solution
          </h2>
          <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              'BillSage AI transforms unstructured financial documents into actionable business intelligence using an intelligent processing engine powered by OCR, semantic AI, vector embeddings, and local LLM capabilities.',
              'The platform not only extracts data from invoices and financial documents but also understands document context, identifies vendor and tax entities, and converts the information into structured ERP-ready entries.',
              'BillSage AI integrates directly with enterprise platforms such as NetSuite, SAP, Oracle, and Tally to automate workflows and reduce manual intervention across finance operations.',
            ].map((para, i) => (
              <p key={i} style={{ fontFamily: sans, fontWeight: 500, fontSize: 'var(--text-b1-size)', lineHeight: 'var(--text-b1-lh)', color: gray700, margin: 0 }}>
                {para}
              </p>
            ))}
          </div>
        </FadeUp>

        {/* 2C: Key Capabilities — 3×2 cards */}
        <FadeUp style={{ display: 'flex', gap: 'var(--space-80)', alignItems: 'flex-start' }}>
          <h2 style={{ fontFamily: sans, fontWeight: 600, fontSize: 'var(--text-h3-size)', lineHeight: 'var(--text-h3-lh)', color: red, margin: 0, width: 300, flexShrink: 0 }}>
            Key Capabilities
          </h2>
          <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', gap: 24 }}>
              {keyCapabilities.slice(0, 3).map(c => <CapabilityCard key={c.num} {...c} />)}
            </div>
            <div style={{ display: 'flex', gap: 24 }}>
              {keyCapabilities.slice(3).map(c => <CapabilityCard key={c.num} {...c} />)}
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ── 3. STRATEGIC VALUE — dark banner ─────────────────────────────────── */}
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
          <CornerTL />
          <CornerBR />

          {/* Left: Strategic Value description */}
          <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Headings/H1: Roboto Serif Medium 36px white */}
            <h2 style={{ fontFamily: serif, fontWeight: 500, fontSize: 'var(--text-h1-size)', lineHeight: 'var(--text-h1-lh)', color: white, margin: 0 }}>
              Strategic Value
            </h2>
            {/* Body/B1: General Sans Medium 18px white */}
            <p style={{ fontFamily: sans, fontWeight: 500, fontSize: 'var(--text-b1-size)', lineHeight: 'var(--text-b1-lh)', color: white, margin: 0 }}>
              BillSage AI enables organizations to move beyond traditional document management toward intelligent financial operations, transforming static financial records into dynamic enterprise intelligence.
            </p>
          </div>

          {/* Right: Business Impact checklist */}
          <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Headings/H3: General Sans Semibold 24px red */}
            <h3 style={{ fontFamily: sans, fontWeight: 600, fontSize: 'var(--text-h3-size)', lineHeight: 'var(--text-h3-lh)', color: red, margin: 0 }}>
              Business Impact
            </h3>
            {businessImpact.map(item => (
              <div key={item} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <CheckIcon />
                {/* Body/B1: General Sans Medium 18px #E1E0E0 */}
                <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 'var(--text-b1-size)', lineHeight: 'var(--text-b1-lh)', color: gray300 }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>

      {/* ── 4. CTA BANNER ────────────────────────────────────────────────────── */}
      <CTABanner
        size="large"
        label="LET'S BUILD SOMETHING"
        heading="Ready to deploy BillSage AI in your enterprise?"
        body="Transform your financial document workflows with AI-powered automation and ERP integration. Let's scope it for your environment."
        primaryCta="Request a Demo"
        secondaryCta="Talk to an Expert"
        contactFormTopic="BillSage AI Use Case"
      />

    </div>
  );
}
