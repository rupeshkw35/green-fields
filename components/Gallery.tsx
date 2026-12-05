"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import rawContent from "@/data/content.json";
import type { GalleryVariantContent, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const galleryData: GalleryVariantContent =
  content.NexOilGas.sections.Gallery.variants.NexOilGasGallery1;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER = "[@media(hover:hover)]";

const TILE_SPANS: Record<string, string> = {
  "tall-wide": "sm:col-span-2 lg:col-span-1 lg:row-span-2 h-[220px] sm:h-[260px] lg:h-full",
  tall: "sm:col-span-1 lg:row-span-2 h-[220px] sm:h-[260px] lg:h-full",
  stacked: "h-[180px] sm:h-[200px] lg:h-full",
};

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryData.items.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryData.items.length) % galleryData.items.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const rise = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;

  const delay = (ms: number) => ({
    transitionDelay: visible ? `${ms}ms` : "0ms",
  });

  const activePhoto =
    activeIndex !== null ? galleryData.items[activeIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className={`${jakarta.className} relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 md:px-14 lg:px-[max(2.5rem,calc(7.35vw_-_max(0px,(100vw_-_1280px)/2)))]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className={`mb-3 flex items-center gap-3.5 ${rise}`} style={delay(40)}>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7D937A] sm:text-[11px]">
                {galleryData.eyebrow}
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
              id="gallery-heading"
              className="-mb-[0.16em] overflow-hidden pb-[0.16em] text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#144630] sm:text-[34px] lg:text-[36px]"
            >
              <span
                className={`block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                  visible ? "translate-y-0" : "translate-y-[115%]"
                }`}
                style={delay(120)}
              >
                {galleryData.title}
              </span>
            </h2>
          </div>

          <Link
            href={galleryData.ctaHref}
            className={`group inline-flex w-fit items-center gap-2 text-[13.5px] font-semibold text-[#5B8E2E] transition-colors duration-200 hover:text-[#144630] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144630] sm:text-[14px] ${rise}`}
            style={delay(180)}
          >
            <span>{galleryData.ctaText}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className={`h-3.5 w-3.5 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:translate-x-1`}
            >
              <path
                d="M3 8h10M9.5 4.5 13 8l-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:h-[310px] lg:grid-flow-col lg:grid-cols-[1.52fr_1.04fr_1.04fr_1.04fr] lg:grid-rows-2 xl:h-[340px]">
          {galleryData.items.map((item, index) => (
            <button
              key={`${item.image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={item.imageAlt}
              className={`group relative overflow-hidden rounded-[14px] bg-[#EEF3E8] text-left shadow-[0_4px_18px_rgba(20,70,48,0.05)] transition-[opacity,transform,box-shadow] duration-500 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144630] ${HOVER}:hover:-translate-y-0.5 ${HOVER}:hover:shadow-[0_14px_32px_rgba(20,70,48,0.12)] ${
                TILE_SPANS[item.layout] ?? TILE_SPANS.stacked
              } ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
              style={delay(180 + index * 80)}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                className={`object-cover object-center transition-transform duration-700 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:scale-[1.06]`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102E1E]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="pointer-events-none absolute right-3 bottom-3 left-3 translate-y-2 text-[12.5px] font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.imageAlt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2015]/85 p-4 backdrop-blur-sm transition-opacity duration-300"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-[#EFF4EA]">
              <Image
                key={activePhoto.image}
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                fill
                sizes="90vw"
                className="object-cover"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + galleryData.items.length) %
                          galleryData.items.length
                  )
                }
                aria-label={galleryData.previousLabel}
                className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0C2015]/60 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#76B52B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-4 sm:h-11 sm:w-11"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="M12.5 8h-9M7 4.5 3.5 8 7 11.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) =>
                      prev === null
                        ? 0
                        : (prev + 1) % galleryData.items.length
                  )
                }
                aria-label={galleryData.nextLabel}
                className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#0C2015]/60 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#76B52B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4 sm:h-11 sm:w-11"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="M3.5 8h9M9 4.5 12.5 8 9 11.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#EEF4E6] px-2.5 py-0.5 text-[12px] font-semibold text-[#558A28]">
                  {activeIndex + 1} / {galleryData.items.length}
                </span>
                <p className="text-[14px] font-semibold text-[#144630]">
                  {activePhoto.caption}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + galleryData.items.length) %
                            galleryData.items.length
                    )
                  }
                  aria-label={galleryData.previousLabel}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF4E6] text-[#144630] transition-colors duration-200 hover:bg-[#76B52B] hover:text-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-3.5 w-3.5"
                  >
                    <path
                      d="M12.5 8h-9M7 4.5 3.5 8 7 11.5"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        prev === null
                          ? 0
                          : (prev + 1) % galleryData.items.length
                    )
                  }
                  aria-label={galleryData.nextLabel}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF4E6] text-[#144630] transition-colors duration-200 hover:bg-[#76B52B] hover:text-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-3.5 w-3.5"
                  >
                    <path
                      d="M3.5 8h9M9 4.5 12.5 8 9 11.5"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="rounded-full bg-[#EEF4E6] px-4 py-1.5 text-[13px] font-semibold text-[#144630] transition-colors duration-200 hover:bg-[#76B52B] hover:text-white"
                >
                  {galleryData.closeLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
