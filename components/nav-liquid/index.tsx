"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { List, X } from "phosphor-react";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";

type NavLink = { label: string; href: string; ariaLabel?: string };
type NavSection = { label: string; links: NavLink[] };

const sections: NavSection[] = [
  {
    label: "Company",
    links: [
      { label: "About", href: "/company/about" },
      { label: "Manifesto", href: "/company/manifesto" },
    ],
  },
  {
    label: "Products",
    links: [
      { label: "Agents", href: "/products/agents" },
      { label: "Automations", href: "/products/automations" },
      { label: "Personalized Agents", href: "/products/personalized-agents" },
      { label: "Systems", href: "/products/systems" },
    ],
  },
  {
    label: "Solutions",
    links: [
      { label: "For Founders", href: "/solutions/founders" },
      { label: "For Marketing", href: "/solutions/marketing" },
      { label: "For Sales", href: "/solutions/sales" },
      { label: "For Developers", href: "/solutions/developers" },
    ],
  },
];

export default function NavLiquid() {
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const pathname = usePathname();

  // Create timeline
  useLayoutEffect(() => {
    const dropdown = dropdownRef.current;
    const items = contentRef.current?.querySelectorAll("[data-nav-item]") ?? [];
    if (!dropdown) return;

    gsap.set(dropdown, { height: 0, opacity: 0, overflow: "visible", zIndex: 130 });
    if (items.length) gsap.set(items, { y: 30, opacity: 0 });

    const tl = gsap.timeline({ paused: true });
    const panel = contentRef.current?.parentElement as HTMLElement | undefined;
    const overlay = overlayRef.current as HTMLElement | null;
    if (overlay) gsap.set(overlay, { opacity: 0, backdropFilter: "blur(0px)", pointerEvents: "none" });
    tl.to(dropdown, {
      height: () => contentRef.current?.scrollHeight || 0,
      opacity: 1,
      duration: 0.35,
      ease: "power3.out",
    });
    if (overlay) {
      tl.to(overlay, { opacity: 0.2, backdropFilter: "blur(6px)", duration: 0.28, ease: "power3.out", onStart: () => gsap.set(overlay, { pointerEvents: "auto" }) }, 0);
    }
    if (panel) {
      tl.to(panel, { backdropFilter: "blur(22px) saturate(1.7)", duration: 0.28, ease: "power3.out" }, 0);
    }
    if (items.length) {
      tl.to(
        items,
        { y: 0, opacity: 1, duration: 0.28, ease: "power3.out", stagger: 0.08 },
        "-=0.12"
      );
    }
    tlRef.current = tl;

    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, []);

  // Close on route change
  useEffect(() => {
    if (!expanded) return;
    setExpanded(false);
    tlRef.current?.reverse();
  }, [pathname]);

  // Body scroll lock when open (mobile)
  useEffect(() => {
    if (expanded) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [expanded]);

  // Click outside and ESC to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(false);
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const root = rootRef.current;
      if (expanded && (target === overlayRef.current || (root && !root.contains(target)))) {
        // allow clicks inside topbar; if outside dropdown and not on button, close
        setExpanded(false);
      }
    };
    if (expanded) {
      window.addEventListener("keydown", onKey);
      window.addEventListener("click", onClick);
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, [expanded]);

  const toggle = () => {
    const tl = tlRef.current; if (!tl) return;
    if (!expanded) {
      setExpanded(true);
      tl.play(0);
      // focus first link shortly after open
      setTimeout(() => {
        const firstLink = contentRef.current?.querySelector<HTMLAnchorElement>("a");
        firstLink?.focus();
      }, 220);
    }
    else { tl.eventCallback("onReverseComplete", () => setExpanded(false)); tl.reverse(); }
  };

  return (
    <div ref={rootRef} className="relative w-full z-[130]">
      <div ref={overlayRef} id="nav-overlay" aria-hidden className="pointer-events-none fixed inset-0 z-[129] bg-black/20 backdrop-blur-[0px] opacity-0"></div>
      {/* Top bar */}
      <div className="relative z-[131] h-14">
        <div className="mx-auto w-full max-w-[1200px] px-2 sm:px-3 h-full flex items-center justify-between">
        <button
          aria-label={expanded ? "Close menu" : "Open menu"}
          aria-expanded={expanded}
          onClick={toggle}
          className="inline-flex items-center justify-center rounded-md p-2 text-[#0B0F14] hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-black/30"
        >
          {expanded ? <X size={26} weight="light" /> : <List size={26} weight="light" />}
        </button>
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <Image src="/redust-logo.png" alt="Redust" width={120} height={28} priority className="h-7 w-auto" />
        </Link>
        <Link href="#contacto" className="ml-auto hidden sm:inline-flex h-9 items-center rounded-md bg-[#111] px-3 text-sm font-medium text-white hover:bg-black/80">
          Get Started
        </Link>
        </div>
      </div>

      {/* Dropdown */}
      <div
        ref={dropdownRef}
        id="nav-dropdown"
        className="absolute left-0 right-0 top-14 px-0"
        aria-hidden={!expanded}
      >
        <div className="mx-auto w-full max-w-[1200px] px-2 sm:px-3">
          <div ref={contentRef} className="rounded-2xl border border-[--border] bg-white/80 dark:bg-black/55 shadow-md backdrop-blur-xl backdrop-saturate-150 dark:border-[--dark-border]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-3">
            {sections.map((section) => (
              <div
                key={section.label}
                data-nav-item
                className="rounded-xl bg-neutral-900/5 p-4 dark:bg-white/5"
              >
                <div className="mb-2 text-lg font-medium text-[--text-primary] dark:text-[--dark-text-primary]">
                  {section.label}
                </div>
                <ul className="space-y-1">
                  {section.links.map((lnk) => (
                    <li key={lnk.href}>
                      <Link href={lnk.href} className="inline-flex items-center gap-2 leading-6 text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]">
                        <ArrowUpRight size={16} /> {lnk.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-[--border] p-3 dark:border-[--dark-border]">
            <div className="flex gap-4 text-sm">
              <Link href="/pricing" className="underline-offset-4 hover:underline">Pricing</Link>
              <Link href="/blog" className="underline-offset-4 hover:underline">Blog</Link>
            </div>
            <Link href="#contacto" className="inline-flex h-9 items-center rounded-md bg-[#111] px-3 text-sm font-medium text-white hover:bg-black/80">
              Get Started
            </Link>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}


