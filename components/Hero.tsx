"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import rawContent from "@/data/content.json";
import type { HeroVariantContent, SiteContent } from "@/data/type";
import { smoothScrollToHref } from "@/lib/navigation";

const content: SiteContent = rawContent;
const heroData: HeroVariantContent =
  content.NexOilGas.sections.Hero.variants.NexOilGasHero1;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER = "[@media(hover:hover)]";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) {
      return;
    }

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
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = parallaxRef.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || media.matches) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = Math.min(Math.max(window.scrollY, 0), 300) * 0.033;
      node.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.07)`;
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  const lineCount = heroData.titleLines.length;
  const descDelay = 160 + lineCount * 90;
  const ctaDelay = descDelay + 80;

  const rise = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
  }`;

  const delay = (ms: number) => ({
    transitionDelay: visible ? `${ms}ms` : "0ms",
  });

  const handleCtaClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (smoothScrollToHref(href)) {
      event.preventDefault();
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className={`${jakarta.className} relative w-full overflow-hidden bg-[#F9FAF3]`}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col lg:min-h-[580px] lg:justify-center xl:min-h-[640px]">
        <div className="relative z-20 flex w-full flex-col justify-center px-6 py-20 sm:px-10 sm:py-24 md:px-14 lg:w-[48%] lg:py-[clamp(84px,7.5vw,116px)] lg:pr-8 lg:pl-[max(2.5rem,calc(7.35vw_-_max(0px,(100vw_-_1280px)/2)))]">
          <div
            className={`mb-4 flex items-center gap-3 ${rise}`}
            style={delay(0)}
          >
            <span
              aria-hidden="true"
              className={`h-[1.5px] w-6 shrink-0 origin-left bg-[#8FA28C] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                visible ? "scale-x-100" : "scale-x-0"
              }`}
              style={delay(120)}
            />
            <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.11em] text-[#829384] sm:text-[10.5px] sm:tracking-[0.16em] lg:text-[clamp(10px,0.8vw,11.5px)]">
              {heroData.eyebrow}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-[clamp(24px,6.8vw,38px)] font-bold leading-[1.12] tracking-[-0.025em] text-[#144630] sm:text-[40px] lg:text-[clamp(28px,2.45vw,38px)]"
          >
            {heroData.titleLines.map((line, index) => (
              <span
                key={line}
                className="-mb-[0.16em] block overflow-hidden pb-[0.16em]"
              >
                <span
                  className={`block whitespace-nowrap transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                    visible ? "translate-y-0" : "translate-y-[115%]"
                  }`}
                  style={delay(160 + index * 90)}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className={`mt-5 max-w-[360px] text-balance text-[15px] leading-[1.6] text-[#3E4E44] sm:text-[16px] lg:max-w-[clamp(300px,25vw,360px)] lg:text-[clamp(14px,1.02vw,15.5px)] lg:leading-[1.55] ${rise}`}
            style={delay(descDelay)}
          >
            {heroData.description}
          </p>

          <div
            className={`mt-8 flex flex-wrap items-center gap-4 ${rise}`}
            style={delay(ctaDelay)}
          >
            <Link
              href={heroData.primaryButton.href}
              onClick={(event) =>
                handleCtaClick(event, heroData.primaryButton.href)
              }
              className={`group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#76B52B] px-6 py-2.5 text-[14px] font-semibold tracking-[-0.01em] text-white transition-[transform,background-color,box-shadow] duration-300 ${EASE} motion-reduce:transition-none active:translate-y-0 active:scale-[0.98] active:bg-[#659E22] ${HOVER}:hover:-translate-y-0.5 ${HOVER}:hover:bg-[#67A324] ${HOVER}:hover:shadow-[0_10px_24px_rgba(118,181,43,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144630]`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[1200ms] ease-out motion-reduce:hidden ${
                  visible ? "translate-x-[420%]" : "-translate-x-[160%]"
                }`}
                style={delay(ctaDelay + 700)}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className={`relative h-4 w-4 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:translate-x-0.5 ${HOVER}:group-hover:-translate-y-0.5`}
              >
                <path
                  d="M17.5 2.5L9.16667 10.8333M17.5 2.5L12.0833 17.5L9.16667 10.8333M17.5 2.5L2.5 7.91667L9.16667 10.8333"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="relative">{heroData.primaryButton.text}</span>
            </Link>
          </div>
        </div>

        <div
          className={`group relative h-[360px] w-full overflow-hidden transition-[clip-path] duration-[1400ms] ${EASE} motion-reduce:transition-none motion-reduce:[clip-path:inset(0)] sm:h-[440px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56.5%] ${
            visible
              ? "[clip-path:inset(0_0_0_0)]"
              : "[clip-path:inset(0_0_0_100%)]"
          }`}
        >
          <div
            ref={parallaxRef}
            className="absolute inset-0 will-change-transform"
            style={{ transform: "translate3d(0, 0, 0) scale(1.07)" }}
          >
            <Image
              src={heroData.image}
              alt={heroData.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 57vw"
              className={`object-cover object-[62%_40%] transition-transform duration-700 ease-out motion-reduce:transition-none ${HOVER}:group-hover:scale-[1.04]`}
            />
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-4 w-full sm:h-5 lg:hidden"
          >
            <path d="M0 0 L100 0 L100 3 C70 10 30 10 0 3 Z" fill="#F9FAF3" />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -left-px top-0 z-10 hidden h-full w-[15%] lg:block"
          >
            <path d="M0 0 L89 0 C66 30 32 66 0 100 Z" fill="#F9FAF3" />
          </svg>
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-[38.8%] z-30 hidden w-[clamp(64px,6.2vw,96px)] lg:block ${rise}`}
          style={delay(ctaDelay + 200)}
        >
          <div className="hero-leaf-sway">
            <Image
              src={heroData.decorativeLeafImage}
              alt={heroData.decorativeLeafAlt}
              width={120}
              height={120}
              className="h-auto w-full select-none"
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes hero-leaf-sway {
          0%, 100% { transform: rotate(-1.5deg); }
          50% { transform: rotate(2deg); }
        }
        .hero-leaf-sway {
          transform-origin: 50% 100%;
          animation: hero-leaf-sway 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-leaf-sway { animation: none; }
        }
      `}</style>
    </section>
  );
}
