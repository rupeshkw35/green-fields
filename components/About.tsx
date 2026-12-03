"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import rawContent from "@/data/content.json";
import type { AboutVariantContent, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const aboutData: AboutVariantContent =
  content.NexOilGas.sections.About.variants.NexOilGasAbout1;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER = "[@media(hover:hover)]";

function StatIcon({ icon }: { icon: string }) {
  if (icon === "sprout") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
      >
        <path
          d="M12 20V11M12 11C12 7.5 14.8 5 18.5 5C18.5 8.8 15.8 11.5 12 11.5M12 13C12 9.8 9.4 7.5 5.5 7.5C5.5 11 8.2 13.5 12 13.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
    >
      <path
        d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-3A3.5 3.5 0 0 0 6 17.5V19M20 19v-1.2a2.8 2.8 0 0 0-2.1-2.7M4 19v-1.2a2.8 2.8 0 0 1 2.1-2.7M11 10.5a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5ZM16.8 11.2a2.25 2.25 0 1 0 0-4.5M5.2 11.2a2.25 2.25 0 1 1 0-4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AnimatedStatValue({
  value,
  active,
}: {
  value: string;
  active: boolean;
}) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const hasNumericValue = Boolean(match);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active || !hasNumericValue) {
      return;
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      const immediate = setTimeout(() => setDisplay(target), 0);
      return () => clearTimeout(immediate);
    }

    let frame = 0;
    const duration = 1000;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, hasNumericValue, target]);

  if (!hasNumericValue) {
    return <span>{value}</span>;
  }

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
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

  const rise = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;

  const delay = (ms: number) => ({
    transitionDelay: visible ? `${ms}ms` : "0ms",
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className={`${jakarta.className} relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24`}
    >
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <clipPath id="about-blob-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.34,0.03 C 0.50,0.00 0.59,0.12 0.72,0.16 C 0.87,0.21 0.99,0.34 0.97,0.54 C 0.95,0.74 0.83,0.92 0.62,0.96 C 0.42,1.00 0.20,0.95 0.09,0.78 C -0.02,0.61 0.01,0.36 0.11,0.20 C 0.19,0.08 0.25,0.05 0.34,0.03 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-6 sm:px-10 md:px-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:pr-[max(2.5rem,calc(7.35vw_-_max(0px,(100vw_-_1280px)/2)))] lg:pl-[max(2.5rem,calc(7.35vw_-_max(0px,(100vw_-_1280px)/2)))]">
        <div
          className={`relative mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[400px] lg:mx-0 ${rise}`}
          style={delay(60)}
        >
          <div
            aria-hidden="true"
            className="about-accent-float pointer-events-none absolute -bottom-3 -left-8 z-0 w-44 sm:-left-10 sm:w-48"
          >
            <Image
              src={aboutData.accentImage}
              alt={aboutData.accentAlt}
              width={180}
              height={180}
              className="h-auto w-full select-none"
            />
          </div>

          <div
            className={`group relative z-10 aspect-[1.03/1] w-full overflow-hidden drop-shadow-[0_18px_36px_rgba(20,70,48,0.08)] transition-transform duration-500 ${EASE} motion-reduce:transition-none ${HOVER}:hover:-translate-y-1`}
            style={{ clipPath: "url(#about-blob-clip)" }}
          >
            <Image
              src={aboutData.image}
              alt={aboutData.imageAlt}
              fill
              sizes="(max-width: 1024px) 90vw, 400px"
              className={`scale-[1.12] object-cover object-[50%_26%] transition-transform duration-700 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:scale-[1.16]`}
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className={`mb-4 flex items-center gap-3.5 ${rise}`} style={delay(100)}>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7D937A] sm:text-[11px]">
              {aboutData.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className={`h-[1.5px] w-10 origin-left bg-[#B4C3AE] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                visible ? "scale-x-100" : "scale-x-0"
              }`}
              style={delay(220)}
            />
          </div>

          <h2
            id="about-heading"
            className="text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#144630] sm:text-[36px] lg:text-[38px]"
          >
            {aboutData.titleLines.map((line, index) => (
              <span
                key={line}
                className="-mb-[0.16em] block overflow-hidden pb-[0.16em]"
              >
                <span
                  className={`block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                    visible ? "translate-y-0" : "translate-y-[115%]"
                  }`}
                  style={delay(160 + index * 90)}
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <p
            className={`mt-5 max-w-[500px] text-[15px] leading-[1.65] text-[#45544A] sm:text-[15.5px] ${rise}`}
            style={delay(320)}
          >
            {aboutData.description}
          </p>

          <div
            className={`mt-9 flex flex-wrap items-center gap-8 sm:gap-12 ${rise}`}
            style={delay(420)}
          >
            {aboutData.stats.map((stat) => (
              <div
                key={stat.label}
                className={`group flex items-center gap-4 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:hover:-translate-y-0.5`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF4DF] text-[#55942B] transition-colors duration-300 ${HOVER}:group-hover:bg-[#76B52B] ${HOVER}:group-hover:text-white`}
                >
                  <StatIcon icon={stat.icon} />
                </div>
                <div>
                  <div className="text-[24px] font-bold leading-none tracking-[-0.02em] text-[#144630] sm:text-[26px]">
                    <AnimatedStatValue value={stat.value} active={visible} />
                  </div>
                  <div className="mt-1.5 text-[13.5px] font-medium text-[#56645A]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes about-accent-float {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(0, -4px, 0) rotate(1.5deg); }
        }
        .about-accent-float {
          animation: about-accent-float 8s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-accent-float { animation: none; }
        }
      `}</style>
    </section>
  );
}
