"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { CommandPalette } from "./CommandPalette";
import { Glass3DCard } from "./Glass3DCard";
import { Icon } from "./Icons";
import { ProfileCard3D } from "./ProfileCard3D";
import {
  PALETTES,
  PaletteName,
  SITE,
  STYLES,
  StyleName,
  TimelineItem,
} from "@/data/site";

function extLinkProps(url: string) {
  return /^https?:\/\//i.test(url)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

function SocialLinks({ extraClass = "" }: { extraClass?: string }) {
  const items = SITE.social.filter((s) => Boolean(s.url));
  return (
    <>
      {items.map((s) => (
        <a
          key={s.label}
          className={`social-link ${extraClass}`.trim()}
          href={s.url}
          aria-label={s.label}
          {...extLinkProps(s.url)}
        >
          <Icon name={s.icon} />
        </a>
      ))}
    </>
  );
}

function TimelineList({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="timeline reveal">
      {items.map((it) => (
        <li key={`${it.title}-${it.org}`} className="timeline__item">
          <div className="timeline__head">
            {it.logo ? (
              <img className="timeline__logo" src={it.logo} alt="" />
            ) : null}
            <span className="timeline__title">{it.title}</span>
            <span className="timeline__org">{it.org}</span>
            <span className="timeline__dates">{it.dates}</span>
          </div>
          {it.bullets.length > 0 && (
            <ul className="timeline__bullets">
              {it.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
          {it.tags && it.tags.length > 0 && (
            <div className="project__tags">
              {it.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function parseStat(txt: string) {
  const m = String(txt).match(/^(\D*)(\d[\d,]*)(.*)$/);
  return m
    ? {
        prefix: m[1],
        num: parseInt(m[2].replace(/,/g, ""), 10),
        suffix: m[3],
      }
    : null;
}

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getThemeServerSnapshot(): "light" | "dark" {
  return "light";
}

export function PortfolioClient() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isStuck, setIsStuck] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFilter, setActiveFilter] = useState<string>("*");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMsg, setToastMsg] = useState<string>("");
  const [toastVisible, setToastVisible] = useState(false);
  const [typedName, setTypedName] = useState<string>(SITE.hero.name);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reduceMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
    );
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }, []);

  // Sync initial palette and style from DOM/localStorage
  useEffect(() => {
    const root = document.documentElement;
    try {
      const savedPalette = localStorage.getItem("palette") as PaletteName | null;
      if (savedPalette && PALETTES.includes(savedPalette)) {
        root.setAttribute("data-palette", savedPalette);
      } else {
        root.setAttribute("data-palette", SITE.theme.palette);
      }

      const savedStyle = localStorage.getItem("style") as StyleName | null;
      if (savedStyle && STYLES.includes(savedStyle)) {
        root.setAttribute("data-style", savedStyle);
      } else {
        root.setAttribute("data-style", SITE.theme.style);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore
    }
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", next === "dark" ? "#0b1120" : "#ffffff");
  }, []);

  const applyPalette = useCallback((p: PaletteName) => {
    if (!PALETTES.includes(p)) return;
    document.documentElement.setAttribute("data-palette", p);
    try {
      localStorage.setItem("palette", p);
    } catch {
      // ignore
    }
  }, []);

  const applyStyle = useCallback((s: StyleName) => {
    if (!STYLES.includes(s)) return;
    document.documentElement.setAttribute("data-style", s);
    try {
      localStorage.setItem("style", s);
    } catch {
      // ignore
    }
  }, []);

  const smoothScrollTo = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      setMenuOpen(false);
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      if (history.replaceState) history.replaceState(null, "", `#${id}`);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    },
    [reduceMotion]
  );

  const scrollToTop = useCallback(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }, [reduceMotion]);

  const copyEmail = useCallback(
    (email: string) => {
      const done = () => {
        showToast("Email address copied");
        setCopiedEmail(true);
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 1400);
      };

      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(done)
          .catch(() => showToast(email));
      } else {
        try {
          const ta = document.createElement("textarea");
          ta.value = email;
          ta.setAttribute("readonly", "");
          ta.style.position = "absolute";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
          done();
        } catch {
          showToast(email);
        }
      }
    },
    [showToast]
  );

  // Scroll listener (progress bar, sticky navbar, back-to-top)
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY || window.pageYOffset;
      setIsStuck(y > 8);
      setShowBackTop(y > 600);
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setScrollProgress(max > 0 ? Math.min(1, y / max) : 0);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-reveal & active section spy & stats count-up
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    let revealObs: IntersectionObserver | null = null;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObs?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      reveals.forEach((el) => revealObs?.observe(el));
    }

    const sectionEls = Array.from(
      document.querySelectorAll<HTMLElement>("main .section")
    );
    let spyObs: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && sectionEls.length) {
      spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(entry.target.id);
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      sectionEls.forEach((s) => spyObs?.observe(s));
    }

    const statValues = document.querySelectorAll<HTMLElement>(".stat__value");
    let statObs: IntersectionObserver | null = null;
    if (
      statValues.length &&
      !reduceMotion &&
      "IntersectionObserver" in window
    ) {
      const run = (el: HTMLElement) => {
        const raw = el.getAttribute("data-value") || "";
        const p = parseStat(raw);
        if (!p) return;
        const dur = 1100;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent =
            p.prefix + Math.round(p.num * eased).toLocaleString() + p.suffix;
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = raw;
        };
        requestAnimationFrame(step);
      };

      statObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              run(entry.target as HTMLElement);
              statObs?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      statValues.forEach((el) => {
        const p = parseStat(el.getAttribute("data-value") || "");
        if (p) el.textContent = `${p.prefix}0${p.suffix}`;
        statObs?.observe(el);
      });
    }

    return () => {
      revealObs?.disconnect();
      spyObs?.disconnect();
      statObs?.disconnect();
    };
  }, [reduceMotion]);

  // Typewriter on hero name
  useEffect(() => {
    if (!SITE.hero.typewriter || reduceMotion) return;
    const full = SITE.hero.name || "";
    if (!full) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const type = () => {
      setTypedName(full.slice(0, i));
      i += 1;
      if (i <= full.length) {
        timer = setTimeout(type, 65);
      }
    };
    type();
    return () => clearTimeout(timer);
  }, [reduceMotion]);

  const visibleSections = useMemo(
    () => SITE.sections.filter((s) => s.show),
    []
  );

  const uniqueProjectTags = useMemo(() => {
    const seen = new Set<string>();
    const tags: string[] = [];
    SITE.projects.items.forEach((p) => {
      p.tags.forEach((t) => {
        const key = t.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          tags.push(t);
        }
      });
    });
    return tags;
  }, []);

  const renderNameWithHighlight = () => {
    const hl = SITE.hero.nameHighlight;
    if (!hl || !typedName.includes(hl)) {
      return typedName;
    }
    const idx = typedName.indexOf(hl);
    return (
      <>
        {typedName.slice(0, idx)}
        <span className="hl">{hl}</span>
        {typedName.slice(idx + hl.length)}
      </>
    );
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    if (!id) return;
    e.preventDefault();
    if (id === "top") scrollToTop();
    else smoothScrollTo(id);
  };

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <div
        className="scroll-progress"
        id="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <header
        id="navbar"
        className={`navbar${isStuck ? " is-stuck" : ""}`}
        aria-label="Primary"
      >
        <div className="navbar__inner">
          <a
            className="navbar__brand"
            href="#top"
            onClick={(e) => handleAnchorClick(e, "#top")}
          >
            {SITE.nav.brand}
          </a>

          <nav aria-label="Sections">
            <ul
              className={`navbar__links${menuOpen ? " is-open" : ""}`}
              id="nav-links"
            >
              {visibleSections.map((s) => (
                <li key={s.id}>
                  <a
                    className={`navbar__link${
                      activeSection === s.id ? " is-active" : ""
                    }`}
                    href={`#${s.id}`}
                    onClick={(e) => handleAnchorClick(e, `#${s.id}`)}
                  >
                    {s.nav}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            {SITE.nav.commandPalette && (
              <button
                className="cmdk-open"
                id="cmdk-open"
                type="button"
                aria-label="Search and quick actions"
                aria-haspopup="dialog"
                title="Search  (Ctrl / ⌘ + K)"
                onClick={() => setCmdkOpen(true)}
              >
                <Icon name="search" />
                <span className="cmdk-open__hint" aria-hidden="true">
                  <kbd>⌘</kbd>
                  <kbd>K</kbd>
                </span>
              </button>
            )}

            <button
              className="icon-btn nav-toggle"
              id="nav-toggle"
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="nav-links"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>

            {SITE.nav.showThemeToggle && (
              <button
                className="icon-btn theme-toggle"
                id="theme-toggle"
                type="button"
                aria-label={
                  theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                onClick={toggleTheme}
              >
                <Icon name={theme === "dark" ? "sun" : "moon"} />
              </button>
            )}
          </div>
        </div>
      </header>

      {SITE.nav.showDotRail && (
        <nav
          id="dot-rail"
          className="dot-rail"
          aria-label="Section navigation"
        >
          {visibleSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-label={s.nav}
              className={activeSection === s.id ? "is-active" : undefined}
              onClick={(e) => handleAnchorClick(e, `#${s.id}`)}
            >
              <span className="dot-rail__label">{s.nav}</span>
            </a>
          ))}
        </nav>
      )}

      <main id="content">
        {/* HERO */}
        <section className="hero" id="top">
          <div className="container hero__grid">
            <div className="hero__intro reveal">
              <span className="pill">
                <span
                  className={`pill__dot${
                    SITE.hero.statusOpen ? " pill__dot--open" : ""
                  }`}
                />
                {SITE.hero.statusText}
              </span>
              <p className="hero__eyebrow">{SITE.hero.eyebrow}</p>
              <h1 className="hero__name">{renderNameWithHighlight()}</h1>
              <p className="hero__tagline">{SITE.hero.tagline}</p>

              <div className="hero__cta">
                <a
                  className="btn btn--primary"
                  href={SITE.hero.primaryCta.href}
                  onClick={(e) =>
                    handleAnchorClick(e, SITE.hero.primaryCta.href)
                  }
                >
                  {SITE.hero.primaryCta.label}
                  <Icon name="arrow-right" />
                </a>
                <a
                  className="btn btn--ghost"
                  href={SITE.hero.secondaryCta.href}
                  onClick={(e) =>
                    handleAnchorClick(e, SITE.hero.secondaryCta.href)
                  }
                >
                  {SITE.hero.secondaryCta.label}
                </a>
                {SITE.hero.cv.show && (
                  <a
                    className="btn btn--ghost"
                    href={SITE.hero.cv.file}
                    download
                  >
                    <Icon name="download" />
                    {SITE.hero.cv.label}
                  </a>
                )}
              </div>

              <div className="hero__social">
                <SocialLinks />
              </div>
            </div>

            <div className="hero__aside reveal">
              <Glass3DCard className="glance" intensity={10}>
                <p className="glance__title">{SITE.hero.glanceTitle}</p>
                {SITE.hero.glance.map((g) => (
                  <a
                    key={g.label}
                    className="glance__row"
                    href={g.href}
                    onClick={(e) => handleAnchorClick(e, g.href)}
                  >
                    <span className="glance__icon">
                      <Icon name={g.icon} />
                    </span>
                    <span className="glance__text">
                      <span className="glance__label">{g.label}</span>
                      <span className="glance__value">{g.value}</span>
                    </span>
                    <span className="glance__chev">
                      <Icon name="chevron-right" />
                    </span>
                  </a>
                ))}
              </Glass3DCard>
            </div>
          </div>

          <div className="container">
            <div className="scroll-hint">
              Scroll
              <Icon name="arrow-down" />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about" aria-labelledby="about-title">
          <div className="container">
            <header className="section__head reveal">
              <div className="section__divider">
                <span className="em-dash">—</span>
                <h2 className="section__title" id="about-title">
                  About
                </h2>
              </div>
              <p className="section__intro">{SITE.about.intro}</p>
            </header>

            <div className="about__grid reveal">
              <ProfileCard3D
                src={SITE.about.photo}
                alt={SITE.about.photoAlt}
              />
              <div className="about__bio">
                {SITE.about.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <div className="about__interests">
                  {SITE.about.interests.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
                <ul className="about__facts">
                  {SITE.about.quickFacts.map((f) => (
                    <li key={f.label}>
                      <span className="fact-label">{f.label}</span>
                      <span className="fact-value">{f.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* NOW / FOCUS */}
        <section className="section" id="now" aria-labelledby="now-title">
          <div className="container">
            <header className="section__head reveal">
              <div className="section__divider">
                <span className="em-dash">—</span>
                <h2 className="section__title" id="now-title">
                  Focus
                </h2>
              </div>
              <p className="section__intro">{SITE.now.intro}</p>
            </header>

            <ul className="now__list reveal">
              {SITE.now.items.map((it, i) => (
                <li key={i} className="now__item">
                  <span className="now__icon">
                    <Icon name={it.icon} />
                  </span>
                  <span>{it.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* STATS */}
        <section className="section" id="stats" aria-labelledby="stats-title">
          <div className="container">
            <header className="section__head reveal">
              <div className="section__divider">
                <span className="em-dash">—</span>
                <h2 className="section__title" id="stats-title">
                  Highlights
                </h2>
              </div>
              <p className="section__intro">{SITE.stats.intro}</p>
            </header>

            <div className="stats__grid reveal">
              {SITE.stats.items.map((it) => (
                <Glass3DCard key={it.label} className="stat" intensity={14}>
                  <div className="stat__value" data-value={it.value}>
                    {it.value}
                  </div>
                  <div className="stat__label">{it.label}</div>
                </Glass3DCard>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          className="section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="container">
            <header className="section__head reveal">
              <div className="section__divider">
                <span className="em-dash">—</span>
                <h2 className="section__title" id="experience-title">
                  Experience
                </h2>
              </div>
              <p className="section__intro">{SITE.experience.intro}</p>
            </header>

            <TimelineList items={SITE.experience.items} />
          </div>
        </section>

        {/* EDUCATION */}
        <section
          className="section"
          id="education"
          aria-labelledby="education-title"
        >
          <div className="container">
            <header className="section__head reveal">
              <div className="section__divider">
                <span className="em-dash">—</span>
                <h2 className="section__title" id="education-title">
                  Education
                </h2>
              </div>
              <p className="section__intro">{SITE.education.intro}</p>
            </header>

            <TimelineList items={SITE.education.items} />
          </div>
        </section>

        {/* PROJECTS */}
        <section
          className="section"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="container">
            <header className="section__head reveal">
              <div className="section__divider">
                <span className="em-dash">—</span>
                <h2 className="section__title" id="projects-title">
                  Projects
                </h2>
              </div>
              <p className="section__intro">{SITE.projects.intro}</p>
            </header>

            {SITE.projects.filters && uniqueProjectTags.length > 1 && (
              <div
                className="projects__filters reveal"
                role="group"
                aria-label="Filter projects by tag"
              >
                <button
                  className={`filter-btn${
                    activeFilter === "*" ? " is-active" : ""
                  }`}
                  type="button"
                  aria-pressed={activeFilter === "*"}
                  onClick={() => setActiveFilter("*")}
                >
                  All
                </button>
                {uniqueProjectTags.map((t) => {
                  const key = t.toLowerCase();
                  const active = activeFilter === key;
                  return (
                    <button
                      key={t}
                      className={`filter-btn${active ? " is-active" : ""}`}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveFilter(key)}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="projects__grid reveal">
              {SITE.projects.items.map((p) => {
                const visibleLinks = p.links.filter((l) => Boolean(l.url));
                const demoLink = visibleLinks.find((l) => l.type === "demo");
                const show =
                  activeFilter === "*" ||
                  p.tags.some((t) => t.toLowerCase() === activeFilter);
                return (
                  <article
                    key={p.title}
                    className={`project${
                      p.featured ? " project--featured" : ""
                    }${show && activeFilter !== "*" ? " filter-in" : ""}`}
                    hidden={!show}
                  >
                    <div className="project__media">
                      {demoLink ? (
                        <a
                          href={demoLink.url}
                          aria-label={`Open ${p.title}`}
                          {...extLinkProps(demoLink.url)}
                        >
                          <img
                            src={p.image || "/assets/img/placeholder.svg"}
                            alt={`${p.title} preview`}
                            loading="lazy"
                          />
                        </a>
                      ) : (
                        <img
                          src={p.image || "/assets/img/placeholder.svg"}
                          alt={`${p.title} preview`}
                          loading="lazy"
                        />
                      )}
                    </div>
                    <div className="project__body">
                      <h3 className="project__title">{p.title}</h3>
                      <p className="project__desc">{p.description}</p>
                      {p.tags.length > 0 && (
                        <div className="project__tags">
                          {p.tags.map((t) => (
                            <span key={t} className="tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                      {visibleLinks.length > 0 && (
                        <div className="project__links">
                          {visibleLinks.map((l) => (
                            <a
                              key={l.label}
                              className={`btn ${
                                l.type === "demo"
                                  ? "btn--primary"
                                  : "btn--ghost"
                              } btn--small`}
                              href={l.url}
                              {...extLinkProps(l.url)}
                            >
                              {l.label}
                              <Icon
                                name={
                                  l.type === "source"
                                    ? "github"
                                    : "external-link"
                                }
                              />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          className="section"
          id="skills"
          aria-labelledby="skills-title"
        >
          <div className="container">
            <header className="section__head reveal">
              <div className="section__divider">
                <span className="em-dash">—</span>
                <h2 className="section__title" id="skills-title">
                  Skills
                </h2>
              </div>
              <p className="section__intro">{SITE.skills.intro}</p>
            </header>

            <div className="skills__grid reveal">
              {SITE.skills.groups.map((g) => (
                <Glass3DCard key={g.name} className="skills__group" intensity={10}>
                  <h3>{g.name}</h3>
                  <div className="skills__tags">
                    {g.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </Glass3DCard>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          className="section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="container">
            <header className="section__head reveal">
              <div className="section__divider">
                <span className="em-dash">—</span>
                <h2 className="section__title" id="contact-title">
                  Contact
                </h2>
              </div>
              <p className="section__intro">{SITE.contact.intro}</p>
            </header>

            <div className="contact__card reveal">
              <h3 className="contact__heading">{SITE.contact.heading}</h3>
              <p className="contact__text">{SITE.contact.text}</p>
              <div className="contact__actions">
                <a
                  className="btn btn--primary"
                  href={`mailto:${SITE.contact.email}`}
                >
                  <Icon name="mail" />
                  {SITE.contact.emailButtonLabel}
                </a>
                {SITE.contact.email && (
                  <button
                    className="btn btn--ghost"
                    type="button"
                    aria-label="Copy email address to clipboard"
                    onClick={() => copyEmail(SITE.contact.email)}
                  >
                    <Icon name="copy" />
                    <span>{copiedEmail ? "Copied!" : "Copy email"}</span>
                  </button>
                )}
              </div>
              <div className="contact__social">
                <SocialLinks />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="site-footer" className="footer">
        <div className="container footer__inner">
          {SITE.footer.tagline && (
            <p className="footer__tagline">{SITE.footer.tagline}</p>
          )}
          {SITE.contact.email && (
            <a
              className="btn btn--ghost btn--small"
              href={`mailto:${SITE.contact.email}`}
            >
              <Icon name="mail" />
              {SITE.contact.email}
            </a>
          )}
          <div className="footer__social">
            <SocialLinks />
          </div>
        </div>
      </footer>

      <button
        id="back-to-top"
        className={`back-to-top${showBackTop ? " is-visible" : ""}`}
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <Icon name="arrow-up" />
      </button>

      <CommandPalette
        open={cmdkOpen}
        onClose={() => setCmdkOpen(false)}
        onOpen={() => setCmdkOpen(true)}
        onNavigate={smoothScrollTo}
        onScrollTop={scrollToTop}
        onToggleTheme={toggleTheme}
        onApplyPalette={applyPalette}
        onApplyStyle={applyStyle}
        onToast={showToast}
        onCopyEmail={copyEmail}
      />

      <div
        className={`toast${toastVisible ? " is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </>
  );
}
