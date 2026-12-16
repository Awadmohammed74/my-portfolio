import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  SiWordpress,
  SiShopify,
  SiReact,
  SiPhp,
  SiLighthouse,
} from "react-icons/si";

const services = [
  {
    icon: SiWordpress,
    title: "WordPress & WooCommerce",
    desc: "Custom themes, plugins, and high-converting WooCommerce stores engineered for speed, security, and clean maintainable code.",
    highlights: ["Custom themes", "WooCommerce", "ACF / CPT"],
  },
  {
    icon: SiShopify,
    title: "Shopify Custom Development",
    desc: "Fully custom-coded Shopify stores — bespoke Liquid sections, product page buy-boxes, and tailored pages engineered for conversions.",
    highlights: ["Custom Liquid", "Custom Sections", "Custom Code"],
  },
  {
    icon: SiReact,
    title: "React & Headless Frontends",
    desc: "Fast single-page applications and headless CMS integrations bringing modern, dynamic interfaces to your product.",
    highlights: ["React 19", "Vite", "Tailwind CSS"],
  },
  {
    icon: SiPhp,
    title: "Custom Plugin Architecture",
    desc: "Robust PHP OOP plugins and REST API automations that extend WordPress exactly how your business needs.",
    highlights: ["PHP OOP / MVC", "REST APIs", "Hooks"],
  },
  {
    icon: SiLighthouse,
    title: "Performance, SEO & DevOps",
    desc: "Core Web Vitals optimization, caching strategies, and cloud infrastructure that keep sites fast under load.",
    highlights: ["Lighthouse 90+", "LiteSpeed / Redis", "VPS & Bash"],
  },
];

export default function Services() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(services.length - 1, index));
    const card = track.children[clamped];
    if (!card) return;
    const targetLeft =
      card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({ left: targetLeft, behavior: "smooth" });
    setActiveIndex(clamped);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <div className="container-x">
        <div
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          data-reveal
        >
          <div className="relative">
            <span
              aria-hidden="true"
              className="section-num absolute -top-10 -left-2 -z-10"
            >
              02
            </span>
            <p className="eyebrow">What I do</p>
            <h2
              id="services-heading"
              className="mt-4 max-w-xl text-3xl font-extrabold text-ink sm:text-4xl"
            >
              Services built around{" "}
              <span className="text-gradient">performance</span> &amp; code
              quality
            </h2>
          </div>
          <a
            href="#contact"
            className="btn btn-ghost shrink-0 px-5! py-2.5! text-sm"
          >
            Start a project <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile: horizontal snap slider · Tablet: 2-col · Desktop: 3+2 Bento grid */}
        <div data-reveal className="mt-12">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="max-sm:relative max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-4 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:px-5 max-sm:pb-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-6"
          >
            {services.map((service, i) => {
              const spanClass =
                i < 3
                  ? "lg:col-span-2"
                  : i === 4
                    ? "sm:col-span-2 lg:col-span-3"
                    : "lg:col-span-3";

              return (
                <article
                  key={service.title}
                  className={`card group flex flex-col p-6 max-sm:w-[85%] max-sm:shrink-0 max-sm:snap-center ${spanClass}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="service-index">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-ink transition-transform duration-300 group-hover:-translate-y-1">
                      <service.icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">
                    {service.desc}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {service.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full bg-mist px-2.5 py-1 text-[11px] font-semibold text-ink transition-colors group-hover:bg-accent/60"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Mobile slider controls */}
          <div className="mt-5 flex items-center justify-between sm:hidden">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Service slides">
              {services.map((service, i) => (
                <button
                  key={service.title}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === i}
                  aria-label={`Go to ${service.title}`}
                  onClick={() => scrollToCard(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === i
                      ? "w-6 bg-ink"
                      : "w-2 bg-line hover:bg-accent-strong/60"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous service"
                onClick={() => scrollToCard(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next service"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex === services.length - 1}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}