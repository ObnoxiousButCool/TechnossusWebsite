'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { useBreakpoint } from '../../ts/breakpoints';

// Asset URLs from Figma
const imgGroupDark    = '/assets/848a2b3ff5faeffd006796fa2fd67e06f439fc5a.svg';
const imgVectorDark   = '/assets/efd5f1d9f9e1ddeffb9a2c0e8bdb4bf929613739.svg';
const imgVector1Dark  = '/assets/6124ed745a3f456ad8224b80fd39bfef3a22bf3d.svg';
const imgGroupMobile  = '/assets/695666a5f2eb0d5292832164ad938ed7569216fd.svg';
const imgVectorMobile = '/assets/d87fac3a6d6d9e25c67b5a01544bc22857c3f986.svg';
const imgVector1Mobile= '/assets/8b570c1a688d9313d655e94f4df2d62c83009b0e.svg';
const imgArrowForward = '/assets/5ab4759937e9a9e8b7e9cb731f7784df694959c0.svg';
const imgChevronDown  = '/assets/f88d5745dbe17d6eba516dff8c1ec66ec8f95eab.svg';
const imgChevronDownRed = '/assets/872f59963a8db7797238fb9af0174f8aafeeae1e.svg';
const imgDehaze       = '/assets/6e17ae7884a4c0e898213f199f1e02dde4bf9183.svg';
const imgClose        = '/assets/9e2c1bf0fb472642f558f6a71e09a2760043da15.svg';
const imgChevronMobile= '/assets/c1a9ec4c00df07c37e0547669be3582f3fea68da.svg';
const imgChevronMobile2= '/assets/2b83e41f03742bdfe0c3187ec66114fe384b11e1.svg';

// Design tokens
const sans = '"General Sans", system-ui, -apple-system, sans-serif';
const red  = '#ED2939';
const dark = '#383838';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  children?: { label: string; href: string; description?: string }[];
}

export interface MainHeaderProps {
  navItems?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
  style?: React.CSSProperties;
}

// Figma default nav items
const defaultNavItems: NavItem[] = [
  { label: 'AI Studio', href: '/ai-studio' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'AI Led Business Transformation',  href: '/services/ai-business-transformation' },
      { label: 'Cloud Consulting & Support',   href: '/services/cloud-consulting-support' },
      { label: 'Data Intelligence & Analytics',   href: '/services/data-intelligence-analytics' },
      { label: 'Digital Experience Design',       href: '/services/digital-experience-design' },
      { label: 'Product Engineering',             href: '/services/product-engineering' },
      { label: 'Quality Engineering & Automation', href: '/services/quality-engineering' },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { label: 'Financial Services', href: '/industries/financial-services' },
      { label: 'Healthcare',         href: '/industries/healthcare' },
      { label: 'HiTech / SaaS',      href: '/industries/hitech-saas' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources',
    children: [
      { label: 'Insights',     href: '/insights' },
      { label: 'Case Studies', href: '/case-studies' },
    ],
  },
  { label: 'About Us',  href: '/about' },
  { label: 'Careers',   href: '/careers' },
];

// ── Mega menu link with hover animation ─────────────────────────────────────
function MegaMenuLink({ child, onClose }: { child: { label: string; href: string; description?: string }; onClose: () => void }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <a
      href={child.href}
      onClick={onClose}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ display: 'flex', flexDirection: 'column', gap: 8, textDecoration: 'none' }}
    >
      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span
          style={{
            fontFamily: sans, fontWeight: 600, fontSize: 20, lineHeight: '28px',
            color: isHovered ? red : dark,
            transition: 'color 0.15s ease',
            borderBottom: '1px solid transparent',
            borderBottomColor: isHovered ? red : 'transparent',
            paddingBottom: 1,
          }}
        >
          {child.label}
        </span>
        <span
          style={{
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? 'translateX(0px)' : 'translateX(-6px)',
            transition: 'opacity 0.18s ease, transform 0.18s ease',
            color: red,
            fontSize: 18,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          ›
        </span>
      </span>
      {child.description && (
        <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 16, lineHeight: '24px', color: isHovered ? '#ED2939' : '#949494', transition: 'color 0.15s ease' }}>
          {child.description}
        </span>
      )}
    </a>
  );
}

export function MainHeader({
  navItems = defaultNavItems,
  ctaLabel = 'Contact us',
  ctaHref  = '/contact',
  className = '',
  style,
}: MainHeaderProps) {
  const { width, isMobile } = useBreakpoint();
  const useMobileNav = isMobile || width < 1280;
  const headerPaddingX = isMobile ? 20 : width < 1024 ? 32 : 80;
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [dropdownMounted, setDropdownMounted] = useState<string | null>(null);
  const [dropdownVisible, setDropdownVisible] = useState<string | null>(null);
  const [hoveredNav,   setHoveredNav]   = useState<string | null>(null);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('Service Offerings');
  const [mobilePressed, setMobilePressed] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Hover intent helpers ─────────────────────────────────────────────────
  const clearTimers = useCallback(() => {
    if (openTimerRef.current)  { clearTimeout(openTimerRef.current);  openTimerRef.current  = null; }
    if (closeTimerRef.current) { clearTimeout(closeTimerRef.current); closeTimerRef.current = null; }
  }, []);

  const handleNavEnter = useCallback((label: string) => {
    clearTimers();
    // open after a short intent delay so fast mouse-overs don't flash the menu
    openTimerRef.current = setTimeout(() => {
      setOpenDropdown(label);
    }, 120);
  }, [clearTimers]);

  const handleNavLeave = useCallback(() => {
    clearTimers();
    // keep menu alive long enough for the mouse to reach it
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  }, [clearTimers]);

  const handleDropdownEnter = useCallback(() => {
    clearTimers(); // mouse is on the panel — cancel any pending close
  }, [clearTimers]);

  const handleDropdownLeave = useCallback(() => {
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  }, [clearTimers]);

  const isItemActive = (item: NavItem): boolean => {
    const path = pathname ?? '/';
    if (item.children) {
      return item.children.some(c => path.startsWith(c.href)) || path === item.href;
    }
    if (item.href === '/') return path === '/';
    return path === item.href || path.startsWith(item.href + '/');
  };

  // Animate dropdown mount/unmount (separate timer from hover timers)
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (animTimerRef.current) { clearTimeout(animTimerRef.current); animTimerRef.current = null; }
    if (openDropdown !== null) {
      setDropdownMounted(openDropdown);
      setDropdownVisible(openDropdown);
    } else {
      setDropdownVisible(null);
      animTimerRef.current = setTimeout(() => {
        setDropdownMounted(null);
        animTimerRef.current = null;
      }, 220);
    }
    return () => { if (animTimerRef.current) clearTimeout(animTimerRef.current); };
  }, [openDropdown]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Scroll shadow effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Desktop logo
  const DesktopLogo = () => (
    <div style={{ height: 32, position: 'relative', flexShrink: 0, width: 192.849, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '24.85%', right: '7.54%', bottom: '24.85%', left: '8.11%' }}>
        <img alt="Technossus" src={imgGroupDark} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
      </div>
      <div style={{ position: 'absolute', top: 0, right: '95.74%', bottom: 0, left: 0 }}>
        <img alt="" src={imgVectorDark} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
      </div>
      <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: '95.93%' }}>
        <img alt="" src={imgVector1Dark} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
      </div>
    </div>
  );

  // ── Mobile logo
  const MobileLogo = () => (
    <div style={{ height: 24, position: 'relative', flexShrink: 0, width: 144.637, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '24.85%', right: '7.54%', bottom: '24.85%', left: '8.11%' }}>
        <img alt="Technossus" src={imgGroupMobile} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
      </div>
      <div style={{ position: 'absolute', top: 0, right: '95.74%', bottom: 0, left: 0 }}>
        <img alt="" src={imgVectorMobile} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
      </div>
      <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: '95.93%' }}>
        <img alt="" src={imgVector1Mobile} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
      </div>
    </div>
  );

  return (
    <header
      ref={headerRef}
      className={className}
      data-node-id={useMobileNav ? '85:590' : '38:842'}
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #EEEEEE',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        width: '100%',
        maxWidth: '100%',
        overflowX: useMobileNav ? 'hidden' : 'visible',
        overflowY: 'visible',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.07)' : 'none',
        transition: 'box-shadow 0.3s ease',
        ...style,
      }}
    >
      {/* ── Desktop header bar ── */}
      {!useMobileNav && (
        <div
          style={{
            display: 'flex',
            gap: 40,
            height: 80,
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 1,
            paddingLeft: headerPaddingX,
            paddingRight: headerPaddingX,
            width: '100%',
            maxWidth: 1440,
            margin: '0 auto',
            boxSizing: 'border-box',
            position: 'relative',
          }}
        >
          <a href="/" style={{ display: 'inline-flex', flexShrink: 0, lineHeight: 0 }}>
            <DesktopLogo />
          </a>

          {/* Nav */}
          <nav
            style={{
              flex: '1 0 0',
              minWidth: 0,
              position: 'relative',
              display: 'flex',
            }}
          >
            <div style={{ display: 'flex', gap: 32, alignItems: 'center', justifyContent: 'center', width: '100%' }}>
              {navItems.map((item) => {
                const isActive = isItemActive(item);
                const isOpen = openDropdown === item.label;
                const isHovered = hoveredNav === item.label;
                const highlight = isActive || isOpen || isHovered;

                if (item.children) {
                  return (
                    <div
                      key={item.label}
                      style={{ position: 'relative' }}
                      onMouseEnter={() => { setHoveredNav(item.label); handleNavEnter(item.label); }}
                      onMouseLeave={() => { setHoveredNav(null); handleNavLeave(); }}
                    >
                      <button
                        aria-expanded={isOpen}
                        onClick={() => { clearTimers(); setOpenDropdown(isOpen ? null : item.label); }}
                        style={{
                          display: 'flex',
                          gap: 4,
                          alignItems: 'center',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '8px 0',
                          fontFamily: sans,
                          fontWeight: 500,
                          fontSize: 14,
                          lineHeight: '20px',
                          color: highlight ? red : dark,
                          whiteSpace: 'nowrap',
                          transition: 'color 0.15s ease',
                        }}
                      >
                        {item.label}
                        <div style={{ width: 16, height: 16, position: 'relative', flexShrink: 0 }}>
                          <img
                            alt=""
                            src={highlight ? imgChevronDownRed : imgChevronDown}
                            style={{
                              position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block',
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.22s ease',
                            }}
                          />
                        </div>
                      </button>
                    </div>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.label)}
                    onMouseLeave={() => setHoveredNav(null)}
                    style={{
                      fontFamily: sans,
                      fontWeight: 500,
                      fontSize: 14,
                      lineHeight: '20px',
                      color: highlight ? red : dark,
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                      transition: 'color 0.15s ease',
                    }}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>

          {/* CTA button */}
          <a
            href={ctaHref}
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            style={{
              backgroundColor: ctaHovered ? red : '#1E1E1E',
              color: '#FFFFFF',
              fontFamily: sans,
              fontWeight: 600,
              fontSize: 14,
              lineHeight: '20px',
              padding: '8px 24px',
              height: 48,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              width: 122,
              boxSizing: 'border-box',
              transition: 'background-color 0.15s ease',
            }}
          >
            {ctaLabel}
          </a>
        </div>
      )}

      {/* ── Desktop mega menu with CSS Grid and animation ── */}
      {!useMobileNav && dropdownMounted && (() => {
        const active = navItems.find(i => i.label === dropdownMounted);
        if (!active?.children) return null;

        return (
          <div
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid #EEEEEE',
              boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
              paddingTop: 48,
              paddingBottom: 63,
              opacity: dropdownVisible ? 1 : 0,
              transform: dropdownVisible ? 'translateY(0)' : 'translateY(-10px)',
              transition: 'opacity 0.22s cubic-bezier(0.16,1,0.3,1), transform 0.22s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <div
              style={{
                maxWidth: 1440,
                margin: '0 auto',
                padding: `0 ${headerPaddingX}px`,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '40px 80px',
                boxSizing: 'border-box',
              }}
            >
              {active.children.map((child) => (
                <MegaMenuLink key={child.label} child={child} onClose={() => setOpenDropdown(null)} />
              ))}
            </div>
          </div>
        );
      })()}

      {/* ── Mobile default bar ── */}
      {useMobileNav && !mobileOpen && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: 80,
            paddingBottom: 1,
            paddingLeft: headerPaddingX,
            paddingRight: headerPaddingX,
            width: '100%',
            maxWidth: 1440,
            margin: '0 auto',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', gap: 24, alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <div style={{ display: 'flex', flex: '1 0 0', flexDirection: 'column', alignItems: 'flex-start', minWidth: 0 }}>
              <a href="/" style={{ display: 'inline-flex', lineHeight: 0 }}>
                <MobileLogo />
              </a>
            </div>
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', flexShrink: 0 }}
            >
              <div style={{ width: 32, height: 32, position: 'relative' }}>
                <img alt="" src={imgDehaze} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
              </div>
            </button>
          </div>
        </div>
      )}

      {/* ── Mobile expanded menu ── */}
      {useMobileNav && mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#FFFFFF',
            zIndex: 998,
            overflowY: 'auto',
            overflowX: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            alignItems: 'center',
            paddingBottom: 25,
            paddingTop: 24,
            paddingLeft: headerPaddingX,
            paddingRight: headerPaddingX,
            borderBottom: '1px solid #E5E7EB',
            width: '100%',
            maxWidth: '100%',
            boxSizing: 'border-box',
          }}
        >
          {/* Logo + close */}
          <div style={{ display: 'flex', gap: 24, alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: '100%' }}>
            <div style={{ display: 'flex', flex: '1 0 0', flexDirection: 'column', alignItems: 'flex-start', minWidth: 0 }}>
              <MobileLogo />
            </div>
            <button
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', flexShrink: 0 }}
            >
              <div style={{ width: 32, height: 32, position: 'relative' }}>
                <img alt="" src={imgClose} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
              </div>
            </button>
          </div>

          {/* Nav items */}
          <nav style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', flexShrink: 0, width: '100%' }}>
            {navItems.map((item) => {
              const isExpanded = mobileExpanded === item.label;

              if (item.children) {
                return (
                  <div key={item.label} style={{ width: '100%' }}>
                    <button
                      aria-expanded={isExpanded}
                      onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                      style={{
                        width: '100%',
                        minWidth: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: 24,
                        paddingBottom: 24,
                        borderBottom: '1px solid #C6C6C7',
                        background: 'none',
                        border: 'none',
                        borderBottomWidth: 1,
                        borderBottomStyle: 'solid',
                        borderBottomColor: '#C6C6C7',
                        cursor: 'pointer',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: sans,
                          fontWeight: 600,
                          fontSize: 20,
                          lineHeight: '28px',
                          color: dark,
                          whiteSpace: 'normal',
                          textAlign: 'left',
                          overflowWrap: 'anywhere',
                          minWidth: 0,
                        }}
                      >
                        {item.label === 'Services' ? 'Service Offerings' : item.label}
                      </span>
                      <div style={{ width: 24, height: 24, position: 'relative', flexShrink: 0 }}>
                        <img
                          alt=""
                          src={isExpanded ? imgChevronMobile2 : imgChevronMobile}
                          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
                        />
                      </div>
                    </button>

                    {isExpanded && item.children && (
                      <div>
                        {item.children.map((child) => (
                          <a
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            onMouseDown={() => setMobilePressed(child.label)}
                            onMouseUp={() => setMobilePressed(null)}
                            onTouchStart={() => setMobilePressed(child.label)}
                            onTouchEnd={() => setMobilePressed(null)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              padding: '20px 16px',
                              fontFamily: sans,
                              fontWeight: 500,
                              fontSize: 18,
                              lineHeight: '24px',
                              color: mobilePressed === child.label ? red : dark,
                              textDecoration: 'none',
                              whiteSpace: 'normal',
                              overflowWrap: 'anywhere',
                              backgroundColor: mobilePressed === child.label ? '#F5F5F5' : 'transparent',
                              transition: 'color 0.1s ease, background-color 0.1s ease',
                            }}
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={item.label}
                  style={{ width: '100%', borderBottom: '1px solid #C6C6C7' }}
                >
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    onMouseDown={() => setMobilePressed(item.label)}
                    onMouseUp={() => setMobilePressed(null)}
                    onTouchStart={() => setMobilePressed(item.label)}
                    onTouchEnd={() => setMobilePressed(null)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingTop: 24,
                      paddingBottom: 24,
                      width: '100%',
                      backgroundColor: mobilePressed === item.label ? '#F5F5F5' : 'transparent',
                      transition: 'background-color 0.1s ease',
                    }}
                  >
                    <span
                      style={{
                        flex: '1 0 0',
                        minWidth: 0,
                        fontFamily: sans,
                        fontWeight: 600,
                        fontSize: 20,
                        lineHeight: '28px',
                        color: mobilePressed === item.label ? red : dark,
                        textDecoration: 'none',
                        overflowWrap: 'anywhere',
                        transition: 'color 0.1s ease',
                      }}
                    >
                      {item.label}
                    </span>
                  </a>
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

export default MainHeader;

