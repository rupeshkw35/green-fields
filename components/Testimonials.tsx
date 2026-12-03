"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import rawContent from "@/data/content.json";
import type { SiteContent, TestimonialsVariantContent } from "@/data/type";

const content: SiteContent = rawContent;
const testimonialsData: TestimonialsVariantContent =
  content.NexOilGas.sections.Testimonials.variants.NexOilGasTestimonials1;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER = "[@media(hover:hover)]";

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const total = testimonialsData.items.length;
  const current = testimonialsData.items[activeIndex];

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const rise = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
  }`;

  const delay = (ms: number) => ({
    transitionDelay: visible ? `${ms}ms` : "0ms",
  });

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className={`${jakarta.className} relative w-full overflow-hidden bg-[#F7F9F2] py-16 sm:py-20 lg:py-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-36 opacity-90 sm:w-44"
      >
        <Image
          src={testimonialsData.backgroundAccentImage}
          alt={testimonialsData.backgroundAccentAlt}
          width={180}
          height={180}
          className="h-auto w-full select-none"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-6 sm:px-10 md:px-14 lg:grid-cols-[0.36fr_0.64fr] lg:gap-10 lg:px-[max(2.5rem,calc(7.35vw_-_max(0px,(100vw_-_1280px)/2)))]">
        <div>
          <div className={`mb-3 flex items-center gap-3.5 ${rise}`} style={delay(40)}>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7D937A] sm:text-[11px]">
              {testimonialsData.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className={`h-[1.5px] w-10 origin-left bg-[#B4C3AE] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                visible ? "scale-x-100" : "scale-x-0"
              }`}
              style={delay(160)}
            />
          </div>

          <h2
            id="testimonials-heading"
            className="-mb-[0.16em] overflow-hidden pb-[0.16em] text-[26px] font-bold leading-[1.16] tracking-[-0.025em] text-[#144630] sm:text-[32px] lg:text-[34px]"
          >
            <span
              className={`block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                visible ? "translate-y-0" : "translate-y-[115%]"
              }`}
              style={delay(120)}
            >
              {testimonialsData.title}
            </span>
          </h2>
        </div>

        <div
          className={`group rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgba(20,70,48,0.045)] transition-[opacity,transform,box-shadow] duration-500 ${EASE} sm:px-8 sm:py-8 ${HOVER}:hover:shadow-[0_16px_38px_rgba(20,70,48,0.08)] ${rise}`}
          style={delay(200)}
        >
          <div
            aria-live="polite"
            className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div
              key={`${activeIndex}-slide`}
              className="testimonial-fade-slide flex flex-1 flex-col gap-5 sm:flex-row sm:items-center sm:gap-7"
            >
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-[#EAF2E2] sm:h-32 sm:w-32">
                <Image
                  src={current.avatar}
                  alt={current.avatarAlt}
                  fill
                  sizes="128px"
                  className={`object-cover object-center transition-transform duration-700 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:scale-[1.05]`}
                />
              </div>

              <div className="relative flex-1 pl-6 sm:pl-7">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 20"
                  fill="currentColor"
                  className="absolute top-0 left-0 h-4 w-4 text-[#76B52B]"
                >
                  <path d="M9.6 0H4.8L0 9.6V20h9.6V9.6H4.8L9.6 0ZM24 0h-4.8L14.4 9.6V20H24V9.6h-4.8L24 0Z" />
                </svg>

                <blockquote className="text-[14px] leading-[1.65] text-[#45544A] sm:text-[14.5px]">
                  {current.quote}
                </blockquote>

                <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                  <span className="text-[13.5px] font-bold text-[#144630]">
                    {current.name}
                  </span>
                  <span className="text-[12.5px] font-medium text-[#7A897D]">
                    {current.role}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5 self-end sm:self-center">
              <button
                type="button"
                onClick={handlePrevious}
                aria-label={testimonialsData.previousLabel}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E6F1D8] text-[#437E24] transition-[background-color,color,transform] duration-200 ${EASE} motion-reduce:transition-none active:scale-95 ${HOVER}:hover:-translate-x-0.5 ${HOVER}:hover:bg-[#76B52B] ${HOVER}:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144630]`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5"
                >
                  <path
                    d="M13 8H3M6.5 4.5 3 8l3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label={testimonialsData.nextLabel}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E6F1D8] text-[#437E24] transition-[background-color,color,transform] duration-200 ${EASE} motion-reduce:transition-none active:scale-95 ${HOVER}:hover:translate-x-0.5 ${HOVER}:hover:bg-[#76B52B] ${HOVER}:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144630]`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5"
                >
                  <path
                    d="M3 8h10M9.5 4.5 13 8l-3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes testimonial-fade-slide {
          0% {
            opacity: 0;
            transform: translateX(10px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .testimonial-fade-slide {
          animation: testimonial-fade-slide 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .testimonial-fade-slide {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
