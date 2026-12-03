"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Caveat, Plus_Jakarta_Sans } from "next/font/google";
import rawContent from "@/data/content.json";
import type { ContactVariantContent, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const contactData: ContactVariantContent =
  content.NexOilGas.sections.Contact.variants.NexOilGasContact1;

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const HOVER = "[@media(hover:hover)]";

function ContactIcon({ icon }: { icon: string }) {
  if (icon === "mail") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="h-3.5 w-3.5"
      >
        <path
          d="M3.5 5.5h13v9h-13v-9Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m4 6 6 4.5L16 6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "pin") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="h-3.5 w-3.5"
      >
        <path
          d="M10 17.2s5-4.4 5-8.4a5 5 0 1 0-10 0c0 4 5 8.4 5 8.4Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="8.8" r="1.6" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-3.5 w-3.5"
    >
      <path
        d="M4.8 3.8h2.6l1.1 3.1-1.6 1.3a9.5 9.5 0 0 0 4.9 4.9l1.3-1.6 3.1 1.1v2.6a1.5 1.5 0 0 1-1.6 1.5A12.4 12.4 0 0 1 3.3 5.4a1.5 1.5 0 0 1 1.5-1.6Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  const rise = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;

  const delay = (ms: number) => ({
    transitionDelay: visible ? `${ms}ms` : "0ms",
  });

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className={`${jakarta.className} relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 md:px-14 lg:px-[max(2.5rem,calc(7.35vw_-_max(0px,(100vw_-_1280px)/2)))]">
        <div
          className={`grid grid-cols-1 items-center gap-8 rounded-[24px] bg-[#F4F7EE] p-5 shadow-[0_8px_32px_rgba(20,70,48,0.035)] sm:p-7 lg:grid-cols-[1.04fr_0.98fr_1.16fr] lg:gap-9 lg:p-8 ${rise}`}
          style={delay(60)}
        >
          <div className="group relative h-[220px] w-full overflow-hidden rounded-[18px] bg-[#1D422A] sm:h-[250px] lg:h-full lg:min-h-[248px]">
            <Image
              src={contactData.image}
              alt={contactData.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className={`object-cover object-center transition-transform duration-700 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:scale-[1.05]`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0D2717]/45 via-[#0D2717]/20 to-transparent"
            />
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <div className="-rotate-3 text-center text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                {contactData.overlayLines.map((line, index) => (
                  <span
                    key={line}
                    className={`${caveat.className} block text-[36px] font-bold leading-[0.95] sm:text-[42px] ${
                      index === 1 ? "pl-6" : ""
                    }`}
                  >
                    {line}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-2.5 flex items-center gap-3.5">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7D937A] sm:text-[11px]">
                {contactData.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className={`h-[1.5px] w-10 origin-left bg-[#B4C3AE] transition-transform duration-[900ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
                  visible ? "scale-x-100" : "scale-x-0"
                }`}
                style={delay(200)}
              />
            </div>

            <h2
              id="contact-heading"
              className="text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-[#144630] sm:text-[30px] lg:text-[32px]"
            >
              {contactData.title}
            </h2>

            <p className="mt-2.5 max-w-[290px] text-[13.5px] leading-[1.55] text-[#58665C]">
              {contactData.description}
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              {contactData.infoItems.map((item) => {
                const isExternal = item.href.startsWith("http");

                return (
                  <li key={item.text}>
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-3 text-[13px] font-medium text-[#173A28] transition-colors duration-200 hover:text-[#5B8E2E] sm:text-[13.5px]"
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#76B52B] text-white transition-transform duration-300 ${EASE} ${HOVER}:group-hover:scale-110`}
                      >
                        <ContactIcon icon={item.icon} />
                      </span>
                      <span>{item.text}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={contactData.form.namePlaceholder}
                aria-label={contactData.form.namePlaceholder}
                className="w-full rounded-xl border border-transparent bg-white px-4 py-3 text-[13.5px] text-[#144630] placeholder:text-[#88968A] transition-colors duration-200 focus:border-[#76B52B] focus:outline-none focus:ring-2 focus:ring-[#76B52B]/20"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={contactData.form.emailPlaceholder}
                aria-label={contactData.form.emailPlaceholder}
                className="w-full rounded-xl border border-transparent bg-white px-4 py-3 text-[13.5px] text-[#144630] placeholder:text-[#88968A] transition-colors duration-200 focus:border-[#76B52B] focus:outline-none focus:ring-2 focus:ring-[#76B52B]/20"
              />
            </div>

            <textarea
              required
              rows={4}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder={contactData.form.messagePlaceholder}
              aria-label={contactData.form.messagePlaceholder}
              className="mt-3 w-full resize-none rounded-xl border border-transparent bg-white px-4 py-3 text-[13.5px] text-[#144630] placeholder:text-[#88968A] transition-colors duration-200 focus:border-[#76B52B] focus:outline-none focus:ring-2 focus:ring-[#76B52B]/20"
            />

            <button
              type="submit"
              className={`group mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0C3522] px-6 py-3 text-[14px] font-semibold tracking-[-0.01em] text-white transition-[transform,background-color,box-shadow] duration-300 ${EASE} motion-reduce:transition-none active:translate-y-0 active:scale-[0.99] ${HOVER}:hover:-translate-y-0.5 ${HOVER}:hover:bg-[#144630] ${HOVER}:hover:shadow-[0_10px_24px_rgba(12,53,34,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C3522]`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className={`h-4 w-4 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:translate-x-0.5 ${HOVER}:group-hover:-translate-y-0.5`}
              >
                <path
                  d="M17.5 2.5L9.16667 10.8333M17.5 2.5L12.0833 17.5L9.16667 10.8333M17.5 2.5L2.5 7.91667L9.16667 10.8333"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{contactData.form.submitText}</span>
            </button>

            {submitted && (
              <p
                role="status"
                className="mt-2.5 text-center text-[13px] font-medium text-[#3D7422]"
              >
                {contactData.form.successMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
