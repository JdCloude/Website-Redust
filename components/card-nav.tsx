"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./card-nav.module.css";
import { ArrowUpRight } from "lucide-react";

type NavLink = { label: string; href?: string; ariaLabel?: string };
type NavItem = { label: string; bgColor: string; textColor: string; links: NavLink[] };

export default function CardNav({
  logoSrc = "/redust-logo.png",
  logoAlt = "Redust",
  items,
  ease = "power3.out",
  baseColor = "#fff",
  menuColor = "#000",
  buttonBgColor = "#111",
  buttonTextColor = "#fff",
}: {
  logoSrc?: string;
  logoAlt?: string;
  items: NavItem[];
  ease?: string;
  baseColor?: string;
  menuColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
}) {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const calculateHeight = () => {
    const navEl = navRef.current;
    if (!navEl) return 260;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) {
      const contentEl = navEl.querySelector("." + styles.content) as HTMLElement | null;
      if (contentEl) {
        const was = {
          visibility: contentEl.style.visibility,
          pointerEvents: contentEl.style.pointerEvents,
          position: contentEl.style.position,
          height: contentEl.style.height,
        };
        contentEl.style.visibility = "visible";
        contentEl.style.pointerEvents = "auto";
        contentEl.style.position = "static";
        contentEl.style.height = "auto";
        contentEl.offsetHeight;
        const topBar = 60;
        const padding = 16;
        const contentHeight = contentEl.scrollHeight;
        contentEl.style.visibility = was.visibility;
        contentEl.style.pointerEvents = was.pointerEvents;
        contentEl.style.position = was.position;
        contentEl.style.height = was.height;
        return topBar + contentHeight + padding;
      }
    }
    return 260;
  };

  const createTimeline = () => {
    const navEl = navRef.current;
    if (!navEl) return null;
    gsap.set(navEl, { height: 60, overflow: "hidden" });
    gsap.set(cardsRef.current, { y: 50, opacity: 0 });
    const tl = gsap.timeline({ paused: true });
    tl.to(navEl, { height: calculateHeight, duration: 0.4, ease: ease as any });
    tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.4, ease: ease as any, stagger: 0.08 }, "-=0.1");
    return tl;
  };

  useLayoutEffect(() => {
    const tl = createTimeline();
    tlRef.current = tl;
    return () => { tl?.kill(); tlRef.current = null; };
  }, [ease, items]);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return;
      if (isExpanded) {
        const newHeight = calculateHeight();
        gsap.set(navRef.current, { height: newHeight });
        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) { newTl.progress(1); tlRef.current = newTl; }
      } else {
        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) { tlRef.current = newTl; }
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isExpanded]);

  const toggleMenu = () => {
    const tl = tlRef.current; if (!tl) return;
    if (!isExpanded) { setIsHamburgerOpen(true); setIsExpanded(true); tl.play(0); }
    else { setIsHamburgerOpen(false); tl.eventCallback("onReverseComplete", () => setIsExpanded(false)); tl.reverse(); }
  };

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => { if (el) cardsRef.current[i] = el; };

  return (
    <div className={styles.container}>
      <nav ref={navRef} className={`${styles.nav} ${isExpanded ? "open" : ""}`} style={{ backgroundColor: baseColor }}>
        <div className={styles.top}>
          <div className={`${styles.hamburger} ${isHamburgerOpen ? "open" : ""}`} onClick={toggleMenu} role="button" aria-label={isExpanded ? "Close menu" : "Open menu"} tabIndex={0} style={{ color: menuColor }}>
            <div className={styles.line} />
            <div className={styles.line} />
            <div className={styles.line} />
          </div>
          <div className={styles.logoWrap}>
            <Image src={logoSrc} alt={logoAlt} width={120} height={28} className={styles.logo} />
          </div>
          <a href="#contacto" className={styles.cta} style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}>Get Started</a>
        </div>
        <div className={styles.content} aria-hidden={!isExpanded}>
          {(items || []).slice(0, 3).map((item, idx) => (
            <div key={`${item.label}-${idx}`} className={styles.card} ref={setCardRef(idx)} style={{ backgroundColor: item.bgColor, color: item.textColor }}>
              <div className={styles.label}>{item.label}</div>
              <div className={styles.links}>
                {item.links?.map((lnk, i) => (
                  <a key={`${lnk.label}-${i}`} className={styles.link} href={lnk.href} aria-label={lnk.ariaLabel}>
                    <ArrowUpRight size={16} aria-hidden="true" />
                    {lnk.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}


