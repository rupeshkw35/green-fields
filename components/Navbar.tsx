"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import rawContent from "@/data/content.json";
import type { HeaderVariantContent, SiteContent } from "@/data/type";
import { getSectionId, smoothScrollToHref } from "@/lib/navigation";

const content: SiteContent = rawContent;
const headerData: HeaderVariantContent =
  content.NexOilGas.sections.Header.variants.NexOilGasHeader1;

const defaultSectionId = getSectionId(headerData.links[0]?.href ?? "/");

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(
    defaultSectionId
  );

  useEffect(() => {
    let frame = 0;

    const updateScrollState = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 12);

      if (pathname !== "/") {
        setActiveSection(null);
        return;
      }

      const sectionIds = Array.from(
        new Set(
          [
            ...headerData.links.map((link) => getSectionId(link.href)),
            getSectionId(headerData.buttonHref),
          ].filter(Boolean)
        )
      );

      const sections = sectionIds
        .map((id) => ({ id, element: document.getElementById(id) }))
        .filter(
          (entry): entry is { id: string; element: HTMLElement } =>
            entry.element !== null
        );

      if (sections.length === 0) {
        setActiveSection(null);
        return;
      }

      const viewportAnchor = Math.min(window.innerHeight * 0.35, 260);
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (reachedBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      let currentId: string | null = sections[0].id;
      for (const { id, element } of sections) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= viewportAnchor && rect.bottom > 84) {
          currentId = id;
        }
      }

      setActiveSection(currentId);
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }, [pathname]);

  const isLinkActive = (href: string): boolean => {
    const sectionId = getSectionId(href);
    if (pathname === "/" && sectionId) {
      return activeSection === sectionId;
    }
    return pathname === href;
  };

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);
    const sectionId = getSectionId(href);
    if (pathname === "/" && sectionId) {
      if (smoothScrollToHref(href)) {
        event.preventDefault();
        setActiveSection(sectionId);
      }
    }
  };

  return (
    <header
      className={`animate-navbar-enter sticky top-0 z-50 w-full transition-all duration-300 ease-out ${
        isScrolled
          ? "border-b border-[#E6ECE4] bg-white/95 shadow-[0_6px_24px_rgba(22,51,34,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-white"
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1260px] items-center justify-between px-6 transition-all duration-300 ease-out sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10 ${
          isScrolled ? "h-[74px]" : "h-[86px]"
        }`}
      >
        <div className="flex items-center justify-start">
          <Link
            href="/"
            onClick={(event) => handleLinkClick(event, "/")}
            aria-label={headerData.logoAlt}
            className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7BB928] focus-visible:ring-offset-2"
          >
            <Image
              src={headerData.logo}
              alt={headerData.logoAlt}
              width={340}
              height={88}
              priority
              className={`w-auto transition-[height,transform] duration-300 ease-out group-hover:scale-[1.015] ${
                isScrolled ? "h-18" : "h-16"
              }`}
            />
          </Link>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center justify-center gap-7 lg:flex xl:gap-9"
        >
          {headerData.links.map((link) => {
            const isActive = isLinkActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => handleLinkClick(event, link.href)}
                aria-current={isActive ? "location" : undefined}
                className={`group relative py-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                  isActive
                    ? "text-[#5B8E2E]"
                    : "text-[#323B36] hover:text-[#163322]"
                }`}
              >
                <span>{link.name}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#7BB928] transition-transform duration-300 ease-out ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-4">
          <Link
            href={headerData.buttonHref}
            onClick={(event) => handleLinkClick(event, headerData.buttonHref)}
            aria-current={
              isLinkActive(headerData.buttonHref) ? "location" : undefined
            }
            className={`hidden items-center justify-center rounded-full px-7 py-2.5 text-[15px] font-medium tracking-[-0.01em] text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#69A31E] hover:shadow-[0_8px_20px_rgba(123,185,40,0.28)] active:translate-y-0 lg:inline-flex ${
              isLinkActive(headerData.buttonHref)
                ? "bg-[#5D9919] ring-2 ring-[#7BB928]/35 ring-offset-2"
                : "bg-[#7BB928]"
            }`}
          >
            {headerData.button}
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#163322] transition-colors duration-200 hover:bg-[#F3F7F1] lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
                  isMobileMenuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ${
                  isMobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
                  isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-[#EEF2EC] bg-white transition-all duration-300 ease-out lg:hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto flex max-w-[1260px] flex-col gap-1 px-6 py-4 sm:px-8"
        >
          {headerData.links.map((link) => {
            const isActive = isLinkActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => handleLinkClick(event, link.href)}
                aria-current={isActive ? "location" : undefined}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-[#F3F8EE] text-[#5B8E2E]"
                    : "text-[#323B36] hover:bg-[#F7FAF5] hover:text-[#163322]"
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#7BB928]"
                  />
                )}
              </Link>
            );
          })}
          <Link
            href={headerData.buttonHref}
            onClick={(event) => handleLinkClick(event, headerData.buttonHref)}
            className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#7BB928] px-7 py-2.5 text-[15px] font-medium text-white transition-all duration-300 ease-out hover:bg-[#69A31E]"
          >
            {headerData.button}
          </Link>
        </nav>
      </div>
    </header>
  );
}
