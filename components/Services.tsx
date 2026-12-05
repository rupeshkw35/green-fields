"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import rawContent from "@/data/content.json";
import type { ServicesVariantContent, SiteContent } from "@/data/type";
import { smoothScrollToHref } from "@/lib/navigation";

const content: SiteContent = rawContent;
const servicesData: ServicesVariantContent =
  content.NexOilGas.sections.Services.variants.NexOilGasServices1;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER = "[@media(hover:hover)]";

function ServiceIcon({ icon }: { icon: string }) {
  if (icon === "users") {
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

  if (icon === "plant") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
      >
        <path
          d="M12 21V9M12 9C12 5.8 14.7 3.5 18.2 3.5C18.2 7.1 15.6 9.5 12 9.5M12 12.5C12 9.4 9.5 7.2 6 7.2C6 10.5 8.5 12.9 12 12.9M12 16C12 13.4 14.3 11.5 17.2 11.5C17.2 14.3 15 16.3 12 16.3"
          stroke="currentColor"
          strokeWidth="1.7"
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
        d="M12 20V11M12 11C12 7.5 14.8 5 18.5 5C18.5 8.8 15.8 11.5 12 11.5M12 13C12 9.8 9.4 7.5 5.5 7.5C5.5 11 8.2 13.5 12 13.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Services() {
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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const rise = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
  }`;

  const delay = (ms: number) => ({
    transitionDelay: visible ? `${ms}ms` : "0ms",
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className={`${jakarta.className} relative w-full overflow-hidden bg-[#F7F9F2] py-16 sm:py-20 lg:py-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-36 opacity-90 sm:w-44"
      >
        <Image
          src={servicesData.backgroundAccentImage}
          alt={servicesData.backgroundAccentAlt}
          width={180}
          height={180}
          className="h-auto w-full select-none"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-10 md:px-14 lg:px-[max(2.5rem,calc(7.35vw_-_max(0px,(100vw_-_1280px)/2)))]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className={`mb-3.5 flex items-center gap-3.5 ${rise}`} style={delay(40)}>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7D937A] sm:text-[11px]">
                {servicesData.eyebrow}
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
              id="services-heading"
              className="text-[28px] font-bold leading-[1.16] tracking-[-0.025em] text-[#144630] sm:text-[34px] lg:text-[36px]"
            >
              {servicesData.titleLines.map((line, index) => (
                <span
                  key={line}
                  className="-mb-[0.16em] block overflow-hidden pb-[0.16em]"
                >
                  <span
                    className={`block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                      visible ? "translate-y-0" : "translate-y-[115%]"
                    }`}
                    style={delay(120 + index * 90)}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <p
            className={`max-w-[360px] text-[14px] leading-[1.6] text-[#606E63] sm:text-[14.5px] lg:pb-1 ${rise}`}
            style={delay(220)}
          >
            {servicesData.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-3 lg:gap-7">
          {servicesData.items.map((item, index) => (
            <article
              key={item.slug}
              className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_28px_rgba(20,70,48,0.045)] transition-[opacity,transform,box-shadow] duration-500 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${HOVER}:hover:-translate-y-1.5 ${HOVER}:hover:shadow-[0_18px_42px_rgba(20,70,48,0.1)] ${
                visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={delay(240 + index * 110)}
            >
              <div className="relative h-[185px] w-full overflow-hidden sm:h-[200px]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`object-cover object-center transition-transform duration-700 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:scale-[1.06]`}
                />
              </div>

              <div className="relative z-10 -mt-6 ml-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#D6EFBE] text-[#35721C] shadow-[0_4px_12px_rgba(20,70,48,0.08)] transition-[background-color,color,transform] duration-300 ease-out group-hover:scale-105 group-hover:bg-[#76B52B] group-hover:text-white">
                <ServiceIcon icon={item.icon} />
              </div>

              <div className="flex flex-1 flex-col px-6 pt-4 pb-7">
                <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#144630] sm:text-[20px]">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-[#58665C]">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  onClick={(event) => {
                    if (smoothScrollToHref(item.href)) {
                      event.preventDefault();
                    }
                  }}
                  className="group/link mt-5 inline-flex w-fit items-center gap-2 text-[14px] font-semibold text-[#5B8E2E] transition-colors duration-200 hover:text-[#144630] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144630]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover/link:translate-x-1 ${HOVER}:group-hover:translate-x-1`}
                  >
                    <path
                      d="M3 8h10M9.5 4.5 13 8l-3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{item.linkText}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
