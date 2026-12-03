"use client";

import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import rawContent from "@/data/content.json";
import type { FaqVariantContent, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const faqData: FaqVariantContent =
  content.NexOilGas.sections.FAQ.variants.NexOilGasFaq1;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER = "[@media(hover:hover)]";

export default function Faq() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

  const rise = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;

  const delay = (ms: number) => ({
    transitionDelay: visible ? `${ms}ms` : "0ms",
  });

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className={`${jakarta.className} relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24`}
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-10 px-6 sm:px-10 md:px-14 lg:grid-cols-[0.38fr_0.62fr] lg:gap-14 lg:px-[max(2.5rem,calc(7.35vw_-_max(0px,(100vw_-_1280px)/2)))]">
        <div>
          <div className={`mb-3 flex items-center gap-3.5 ${rise}`} style={delay(40)}>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7D937A] sm:text-[11px]">
              {faqData.eyebrow}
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
            id="faq-heading"
            className="-mb-[0.16em] overflow-hidden pb-[0.16em] text-[28px] font-bold leading-[1.16] tracking-[-0.025em] text-[#144630] sm:text-[34px] lg:text-[36px]"
          >
            <span
              className={`block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                visible ? "translate-y-0" : "translate-y-[115%]"
              }`}
              style={delay(120)}
            >
              {faqData.title}
            </span>
          </h2>

          <p
            className={`mt-4 max-w-[330px] text-[14px] leading-[1.65] text-[#58665C] sm:text-[14.5px] ${rise}`}
            style={delay(220)}
          >
            {faqData.description}
          </p>
        </div>

        <div
          className={`overflow-hidden rounded-2xl border border-[#EEF2EA] bg-white shadow-[0_6px_28px_rgba(20,70,48,0.04)] ${rise}`}
          style={delay(180)}
        >
          <div className="divide-y divide-[#F0F4EC]">
            {faqData.items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;

              return (
                <div
                  key={item.question}
                  className={`transition-colors duration-200 ${
                    isOpen ? "bg-[#FAFDF7]" : `${HOVER}:hover:bg-[#FAFDF7]`
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#144630] sm:px-7 sm:py-5"
                  >
                    <span className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#173A28] sm:text-[15px]">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="relative flex h-5 w-5 shrink-0 items-center justify-center text-[#3D7422]"
                    >
                      <span className="h-[1.75px] w-3.5 rounded-full bg-current" />
                      <span
                        className={`absolute h-3.5 w-[1.75px] rounded-full bg-current transition-transform duration-300 ${EASE} motion-reduce:transition-none ${
                          isOpen ? "scale-y-0 rotate-90" : "scale-y-100 rotate-0"
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${EASE} motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-[14px] leading-[1.65] text-[#56645A] sm:px-7">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
