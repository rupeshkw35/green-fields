import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import rawContent from "@/data/content.json";
import type { ServicesVariantContent, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const servicesData: ServicesVariantContent =
  content.NexOilGas.sections.Services.variants.NexOilGasServices1;

export function generateStaticParams() {
  return servicesData.items.map((item) => ({
    slug: item.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.items.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <section className="w-full bg-[#F9FAF3] py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1160px] px-6 sm:px-10">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#5B8E2E] transition-colors duration-200 hover:text-[#144630]"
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
          <span>{service.backLabel}</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 rounded-3xl bg-white p-6 shadow-[0_12px_40px_rgba(20,70,48,0.06)] sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D937A]">
              {servicesData.eyebrow}
            </p>
            <h1 className="mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-[#144630] sm:text-[40px]">
              {service.title}
            </h1>
            <p className="mt-2 text-[16px] font-semibold text-[#5B8E2E]">
              {service.subtitle}
            </p>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#45544A]">
              {service.overview}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-3">
              {service.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-[#2F3E34]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D6EFBE] text-[#35721C]"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3 w-3"
                    >
                      <path
                        d="m3.5 8.5 3 3 6-6.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href={service.ctaHref}
                className="inline-flex items-center justify-center rounded-full bg-[#7BB928] px-7 py-3 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#69A31E] hover:shadow-[0_10px_24px_rgba(123,185,40,0.3)]"
              >
                {service.ctaText}
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EEF3E8]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
