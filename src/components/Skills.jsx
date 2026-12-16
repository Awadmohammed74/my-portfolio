import { useRef, useState } from "react";
import { Boxes, ChevronLeft, ChevronRight, Droplets, LayoutGrid, Zap } from "lucide-react";
import {
  SiWordpress, SiPhp, SiWoocommerce, SiHetzner, SiMake, SiZapier,
  SiReact, SiRedux, SiJavascript, SiTailwindcss, SiHtml5, SiCss, SiFigma,
  SiGit, SiGithub, SiDocker,
  SiFirebase, SiSupabase,
  SiShopify,
  SiLighthouse, SiGoogleanalytics, SiRedis,
} from "react-icons/si";

const skillCategories = [
  {
    id: "wordpress",
    title: "WordPress Core",
    skills: [
      { name: "Theme Development (PHP OOP)", level: 95 },
      { name: "Plugin Development (Hooks & REST API)", level: 90 },
      { name: "Advanced Custom Fields (ACF Pro)", level: 92 },
      { name: "WooCommerce Engine Customization", level: 88 },
      { name: "Gutenberg Block Architectures", level: 78 },
    ],
    logos: [SiWordpress, SiPhp, SiWoocommerce, Boxes],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    skills: [
      { name: "React & Advanced Architecture", level: 90 },
      { name: "Global State (Redux / Context / Hooks)", level: 85 },
      { name: "JavaScript ES6+", level: 90 },
      { name: "Tailwind CSS v4 & Responsive Grid", level: 85 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Figma to Interface", level: 75 },
    ],
    logos: [SiReact, SiRedux, SiJavascript, SiTailwindcss, SiHtml5, SiCss, SiFigma],
  },

  {
    id: "devops",
    title: "DevOps & Cloud",
    skills: [
      { name: "VPS Infrastructure (Hetzner)", level: 82 },
      { name: "LiteSpeed Enterprise Server", level: 80 },
      { name: "Workflow Automation (Zapier / Make)", level: 85 },
      { name: "Git & GitHub workflows", level: 80 },
    ],
    logos: [SiGit, SiGithub, SiDocker, SiHetzner, Zap, SiZapier, SiMake],
  },
  {
    id: "firebase",
    title: "Firebase, Supabase & Auth",
    skills: [
      { name: "Supabase PostgreSQL & Auth", level: 85 },
      { name: "Firebase Firestore & Realtime", level: 85 },
      { name: "Firebase Authentication", level: 88 },
      { name: "Firebase Cloud Messaging", level: 80 },
      { name: "Firebase Hosting & Functions", level: 75 },
    ],
    logos: [SiFirebase, SiSupabase],
  },
  {
    id: "shopify",
    title: "Shopify Development",
    skills: [
      { name: "Custom Theme Development (Liquid)", level: 88 },
      { name: "Custom Sections & Schema Blocks", level: 86 },
      { name: "Custom HTML/CSS/JS Integration", level: 92 },
      { name: "Product & Collection Page Customization", level: 85 },
      { name: "Checkout & Conversion Optimization", level: 80 },
    ],
    logos: [SiShopify, Droplets, SiJavascript],
  },
  {
    id: "seo",
    title: "Performance & SEO",
    skills: [
      { name: "Lighthouse Speed Indexing", level: 92 },
      { name: "Core Web Vitals Optimization", level: 88 },
      { name: "Caching (LiteSpeed / Redis)", level: 82 },
      { name: "Search Console & Schema JSON", level: 80 },
    ],
    logos: [SiLighthouse, SiGoogleanalytics, Zap, SiRedis],
  },
];

const filters = [
  { id: "all", label: "All", icon: LayoutGrid },
  { id: "wordpress", label: "WordPress", icon: SiWordpress },
  { id: "frontend", label: "Frontend", icon: SiReact },
  { id: "devops", label: "DevOps", icon: SiGit },
  { id: "firebase", label: "Firebase", icon: SiFirebase },
  { id: "shopify", label: "Shopify", icon: SiShopify },
  { id: "seo", label: "SEO", icon: SiLighthouse },
];

export default function Skills() {
  const [active, setActive] = useState("all");
  const [activeSlide, setActiveSlide] = useState(0);
  const tabRefs = useRef([]);
  const trackRef = useRef(null);

  const visible =
    active === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === active);

  const selectTab = (id) => {
    setActive(id);
    setActiveSlide(0);
  };

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(visible.length - 1, index));
    const card = track.children[clamped];
    if (!card) return;
    const targetLeft =
      card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({ left: targetLeft, behavior: "smooth" });
    setActiveSlide(clamped);
  };

  const handleTrackScroll = () => {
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
    setActiveSlide(closest);
  };

  // Roving tab stop: arrow keys / Home / End move focus and activate the tab.
  const onTabKeyDown = (event, index) => {
    const last = filters.length - 1;
    let next;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectTab(filters[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="skills" className="section relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-28 bottom-10 h-72 w-72 rounded-full bg-accent/12 blur-3xl" />
      </div>

      <div className="container-x">
        <div
          className="relative mx-auto max-w-2xl pb-4 text-center"
          data-reveal
        >
          <span
            aria-hidden="true"
            className="section-num absolute -top-6 left-1/2 -z-10 -translate-x-1/2"
          >
            03
          </span>
          <p className="eyebrow justify-center">Skills</p>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
            A focused <span className="text-gradient">engineering toolkit</span>
          </h2>
          <p className="mt-4 text-mute">
            The tools and technologies I use to ship fast, reliable products.
          </p>
        </div>

        <div
          className="mt-8"
          data-reveal
          role="tablist"
          aria-label="Filter skills by category"
        >
          <div className="tab-group">
            {filters.map((f, index) => (
              <button
                key={f.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active === f.id}
                tabIndex={active === f.id ? 0 : -1}
                onClick={() => selectTab(f.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`tab flex items-center gap-1.5 ${active === f.id ? "is-active" : ""}`}
              >
                {f.icon && <f.icon className={f.id === "wordpress" ? "h-[14px] w-[14px] flex-shrink-0" : "h-3 w-3"} />}
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div data-reveal className="mt-10">
          <div
            key={active}
            ref={trackRef}
            onScroll={handleTrackScroll}
            className={`skills-grid sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 ${visible.length > 1
                ? "max-sm:relative max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-4 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:px-5 max-sm:pb-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden"
                : "max-sm:grid max-sm:gap-6"
              }`}
          >
            {visible.map((category) => (
              <article
                key={category.id}
                className={`card flex flex-col p-5 sm:p-6 ${visible.length > 1
                    ? "max-sm:w-[88%] max-sm:shrink-0 max-sm:snap-center"
                    : ""
                  }`}
              >
                <h3 className="font-display text-lg font-bold text-ink">
                  {category.title}
                </h3>
                <p className="mb-4 mt-1 text-xs font-medium text-mute sm:mb-5">
                  {category.skills.length} competencies
                </p>

                <ul className="space-y-3 sm:space-y-3.5">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="mb-1.5 flex items-baseline justify-between gap-2">
                        <span className="text-[12.5px] font-medium leading-snug text-ink sm:text-[13.5px]">
                          {skill.name}
                        </span>
                        <span className="shrink-0 text-[11px] font-semibold tabular-nums text-mute sm:text-xs">
                          {skill.level}%
                        </span>
                      </div>
                      <div
                        className="h-1.5 overflow-hidden rounded-full bg-line"
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={skill.name}
                      >
                        <div
                          className="h-full rounded-full bg-accent-strong"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5 flex flex-wrap items-center gap-2 border-t border-line">
                  {(category.logos || []).map((Icon, idx) => (
                    <span
                      key={idx}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink/5 text-ink/70"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Mobile slider controls */}
          {visible.length > 1 && (
            <div className="mt-5 flex items-center justify-between sm:hidden">
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Skill category slides"
              >
                {visible.map((category, i) => (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSlide === i}
                    aria-label={`Go to ${category.title}`}
                    onClick={() => scrollToCard(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${activeSlide === i
                        ? "w-6 bg-ink"
                        : "w-2 bg-line hover:bg-accent-strong/60"
                      }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous skill category"
                  onClick={() => scrollToCard(activeSlide - 1)}
                  disabled={activeSlide === 0}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next skill category"
                  onClick={() => scrollToCard(activeSlide + 1)}
                  disabled={activeSlide === visible.length - 1}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
