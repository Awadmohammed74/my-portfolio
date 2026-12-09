import {
  ArrowUpRight,
  Briefcase,
  Mail,
  MapPin,
  Zap,
} from "lucide-react";

const differentiators = [
  "Custom WordPress themes & plugins (PHP OOP, Hooks, REST API)",
  "High-converting WooCommerce stores with custom logic",
  "Custom-coded Shopify stores (Liquid, HTML/CSS/JS)",
  "Performance & Core Web Vitals optimization (Lighthouse 90+)",
  "React / headless frontends and automated DevOps workflows",
];

const facts = [
  { label: "Role", value: "Engineering Lead", icon: Briefcase },
  { label: "Location", value: "Egypt (GMT+3)", icon: MapPin },
  {
    label: "Email",
    value: "awadmhmd666@gmail.com",
    href: "mailto:awadmhmd666@gmail.com",
    icon: Mail,
  },
  { label: "Status", value: "Open for projects", icon: Zap },
];

export default function About() {
  return (
    <section
      id="about"
      className="section bg-soft-accent"
      aria-labelledby="about-heading"
    >
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Narrative, quick facts & CTA */}
          <div data-reveal className="relative">
            <span
              aria-hidden="true"
              className="section-num absolute -top-8 -left-2 -z-10"
            >
              01
            </span>
            <p className="eyebrow">About me</p>
            <h2
              id="about-heading"
              className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl"
            >
              A developer focused on{" "}
              <span className="text-gradient">performance &amp; impact</span>
            </h2>

            {/* Intro — editorial style with accent rule */}
            <div className="mt-6 border-l-[3px] border-accent-strong pl-5">
              <p className="text-base leading-relaxed text-mute sm:text-lg">
                Hello, I&apos;m{" "}
                <strong className="font-semibold text-ink">
                  Awad Mohammed AbdelAal
                </strong>
                , a WordPress &amp; Shopify specialist with 3+ years of
                professional experience developing custom plugins,
                high-converting WooCommerce stores, fully custom-coded Shopify
                stores, REST API automations, and optimized servers.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-mute sm:text-[15px]">
                I combine the robustness of PHP MVC/OOP architecture with the
                performance of the React ecosystem and the flexibility of
                custom-coded Shopify themes to craft clean, maintainable code.
                I&apos;m currently completing my computer engineering studies
                at Misr Higher Institute.
              </p>
            </div>

            {/* Quick facts — icon cards */}
            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  title={fact.value}
                  className="flex items-center gap-3 rounded-xl border border-line bg-white/80 px-4 py-3.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-strong/50 hover:bg-white hover:shadow-[0_14px_28px_-18px_rgba(22,51,0,0.35)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent-strong">
                    <fact.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-bold uppercase tracking-widest text-mute">
                      {fact.label}
                    </dt>
                    <dd className="truncate text-sm font-semibold text-ink">
                      {fact.href ? (
                        <a
                          href={fact.href}
                          className="transition-colors hover:text-accent-strong"
                        >
                          {fact.value}
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:gap-2.5 hover:bg-accent-strong hover:text-ink"
              >
                See my work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>
          </div>

          {/* Differentiators — dark contrast panel */}
          <div
            data-reveal
            style={{ transitionDelay: "100ms" }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 -z-10 h-40 w-40 rounded-full bg-accent/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -left-6 -z-10 h-40 w-40 rounded-full bg-accent-strong/15 blur-3xl"
            />

            <div className="gradient-ring shadow-[0_32px_64px_-32px_rgba(22,51,0,0.6)]">
              <div className="relative overflow-hidden bg-ink p-6 text-white sm:p-8">
                {/* Decorative grid + glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-28 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(159,232,112,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(159,232,112,0.4) 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                    maskImage: "linear-gradient(to bottom, black, transparent)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black, transparent)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-accent/20 blur-3xl"
                />

                <div className="relative">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                    What I bring to the table
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Core engineering strengths
                  </h3>
                </div>

                <ul className="relative mt-6 grid gap-3">
                  {differentiators.map((item, i) => (
                    <li
                      key={item}
                      className="group flex items-center gap-3.5 rounded-xl bg-white/[0.06] px-4 py-3.5 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:ring-accent/40"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent font-display text-xs font-extrabold text-ink transition-transform duration-300 group-hover:scale-105">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-medium leading-snug text-white/90">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
