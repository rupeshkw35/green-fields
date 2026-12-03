"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import rawContent from "@/data/content.json";
import type { FooterVariantContent, SiteContent } from "@/data/type";
import { smoothScrollToHref } from "@/lib/navigation";

const content: SiteContent = rawContent;
const footerData: FooterVariantContent =
  content.NexOilGas.sections.Footer.variants.NexOilGasFooter1;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER = "[@media(hover:hover)]";

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="h-[18px] w-[18px]"
      >
        <rect
          x="3.5"
          y="3.5"
          width="13"
          height="13"
          rx="3.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="13.8" cy="6.2" r="0.9" fill="currentColor" />
      </svg>
    );
  }

  if (icon === "youtube") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-[18px] w-[18px]"
      >
        <path d="M17.2 6.2a2.1 2.1 0 0 0-1.5-1.5C14.4 4.3 10 4.3 10 4.3s-4.4 0-5.7.4a2.1 2.1 0 0 0-1.5 1.5C2.5 7.5 2.5 10 2.5 10s0 2.5.3 3.8a2.1 2.1 0 0 0 1.5 1.5c1.3.4 5.7.4 5.7.4s4.4 0 5.7-.4a2.1 2.1 0 0 0 1.5-1.5c.3-1.3.3-3.8.3-3.8s0-2.5-.3-3.8ZM8.4 12.4V7.6L12.6 10l-4.2 2.4Z" />
      </svg>
    );
  }

  if (icon === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-[18px] w-[18px]"
      >
        <path d="M5.6 7.9H3.1v8.8h2.5V7.9Zm.2-2.6a1.4 1.4 0 1 0-2.8 0 1.4 1.4 0 0 0 2.8 0Zm11.1 6.1c0-2.4-1.3-3.7-3.2-3.7-1.4 0-2.1.8-2.5 1.3V7.9H8.8v8.8h2.5v-4.6c0-1.2.4-2.1 1.6-2.1 1.1 0 1.5.9 1.5 2.1v4.6h2.5v-5.3Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-[18px] w-[18px]"
    >
      <path d="M11.6 17v-6.2h2.1l.3-2.4h-2.4V6.9c0-.7.2-1.2 1.2-1.2h1.3V3.5c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.7H6.9v2.4H9V17h2.6Z" />
    </svg>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname === "/" && smoothScrollToHref(href)) {
      event.preventDefault();
    }
  };

  useEffect(() => {
    const node = footerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setVisible(true), 0);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const rise = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
  }`;

  const delay = (ms: number) => ({
    transitionDelay: visible ? `${ms}ms` : "0ms",
  });

  return (
    <footer
      ref={footerRef}
      className={`${jakarta.className} relative isolate w-full overflow-hidden bg-[#073322] text-white`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#76B52B]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="footer-leaf-sway pointer-events-none absolute -bottom-5 right-0 z-0 w-24 opacity-80 sm:w-32"
      >
        <Image
          src={footerData.decorativeLeafImage}
          alt=""
          width={120}
          height={120}
          className="h-auto w-full select-none"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-10 md:px-14 lg:px-16">
        <div
          className={`grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16 ${rise}`}
          style={delay(60)}
        >
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Link
              href="/"
              onClick={(event) => handleLinkClick(event, "/")}
              aria-label={footerData.logoAlt}
              className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9AE056]"
            >
              <Image
                src={footerData.logo}
                alt={footerData.logoAlt}
                width={240}
                height={88}
                className="h-16 w-auto sm:h-[76px]"
              />
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-white/70">
              Growing a better future through thoughtful work, lasting
              partnerships, and care for the land.
            </p>

            <div className="mt-7 flex items-center gap-3">
              {footerData.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-[background-color,color,transform] duration-250 ${EASE} motion-reduce:transition-none active:scale-95 ${HOVER}:hover:-translate-y-0.5 ${HOVER}:hover:border-[#9AE056] ${HOVER}:hover:bg-[#9AE056] ${HOVER}:hover:text-[#0A3521} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AE056]`}
                >
                  <SocialIcon icon={item.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#9AE056] lg:text-left">
              Explore
            </p>

            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3"
            >
              {footerData.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleLinkClick(event, link.href)}
                  className="group inline-flex w-fit items-center gap-2 py-1 text-sm text-white/75 transition-colors duration-200 hover:text-[#9AE056] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AE056]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#76B52B] transition-transform duration-200 group-hover:scale-125"
                  />
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div
          className={`flex flex-col items-center justify-between gap-3 border-t border-white/15 py-5 text-center text-xs text-white/60 sm:flex-row sm:text-left ${rise}`}
          style={delay(180)}
        >
          <span>{footerData.copyright}</span>

          <span>
            {footerData.poweredBy.prefix}{" "}
            <a
              href={footerData.poweredBy.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/85 underline-offset-4 transition-colors hover:text-[#9AE056] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AE056]"
            >
              {footerData.poweredBy.name}
            </a>
          </span>
        </div>
      </div>

      <style>{`
        @keyframes footer-leaf-sway {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-2deg); }
        }
        .footer-leaf-sway {
          transform-origin: 100% 100%;
          animation: footer-leaf-sway 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-leaf-sway { animation: none; }
        }
      `}</style>
    </footer>
  );
}
