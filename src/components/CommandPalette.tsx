"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icons";
import { PALETTES, SITE, STYLES, PaletteName, StyleName } from "@/data/site";

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
  onNavigate: (id: string) => void;
  onScrollTop: () => void;
  onToggleTheme: () => void;
  onApplyPalette: (palette: PaletteName) => void;
  onApplyStyle: (style: StyleName) => void;
  onToast: (message: string) => void;
  onCopyEmail: (email: string) => void;
}

interface ActionItem {
  group: string;
  label: string;
  icon: string;
  keywords: string;
  run: () => void;
}

const STYLE_LABELS: Record<StyleName, string> = {
  soft: "Soft (rounded)",
  flat: "Flat (editorial)",
};

export function CommandPalette({
  open,
  onClose,
  onOpen,
  onNavigate,
  onScrollTop,
  onToggleTheme,
  onApplyPalette,
  onApplyStyle,
  onToast,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const actions = useMemo<ActionItem[]>(() => {
    const items: ActionItem[] = [];

    SITE.sections
      .filter((s) => s.show)
      .forEach((s) => {
        items.push({
          group: "Go to",
          label: s.nav,
          icon: "arrow-right",
          keywords: `section jump navigate ${s.id}`,
          run: () => onNavigate(s.id),
        });
      });

    items.push({
      group: "Go to",
      label: "Top of page",
      icon: "arrow-up",
      keywords: "home hero start top",
      run: onScrollTop,
    });

    items.push({
      group: "Theme",
      label: "Toggle light / dark mode",
      icon: "moon",
      keywords: "dark light night day theme mode contrast",
      run: onToggleTheme,
    });

    PALETTES.forEach((p) => {
      const name = p.charAt(0).toUpperCase() + p.slice(1);
      items.push({
        group: "Theme",
        label: `Accent colour · ${name}`,
        icon: "palette",
        keywords: `colour color accent palette ${p}`,
        run: () => {
          onApplyPalette(p);
          onToast(`Accent colour: ${name}`);
        },
      });
    });

    STYLES.forEach((s) => {
      items.push({
        group: "Theme",
        label: `Layout style · ${STYLE_LABELS[s] || s}`,
        icon: "palette",
        keywords: `layout style look view shape flat soft rounded editorial minimal ${s}`,
        run: () => {
          onApplyStyle(s);
          onToast(`Layout style: ${STYLE_LABELS[s] || s}`);
        },
      });
    });

    if (SITE.hero.cv.show && SITE.hero.cv.file) {
      items.push({
        group: "Actions",
        label: SITE.hero.cv.label || "Download CV",
        icon: "download",
        keywords: "cv resume download pdf curriculum",
        run: () => {
          const a = document.createElement("a");
          a.href = SITE.hero.cv.file;
          a.download = "";
          document.body.appendChild(a);
          a.click();
          a.remove();
        },
      });
    }

    const email = SITE.contact.email || "";
    if (email) {
      items.push({
        group: "Actions",
        label: "Copy email address",
        icon: "copy",
        keywords: `copy email address contact ${email}`,
        run: () => onCopyEmail(email),
      });
      items.push({
        group: "Actions",
        label: "Send an email",
        icon: "mail",
        keywords: `email mail write message contact ${email}`,
        run: () => {
          window.location.assign(`mailto:${email}`);
        },
      });
    }

    SITE.social
      .filter((s) => s.url && /^https?:\/\//i.test(s.url))
      .forEach((s) => {
        items.push({
          group: "Links",
          label: `Open ${s.label || s.icon}`,
          icon: s.icon,
          keywords: `social open link ${s.label || ""} ${s.icon}`,
          run: () => {
            window.open(s.url, "_blank", "noopener");
          },
        });
      });

    return items;
  }, [
    onApplyPalette,
    onApplyStyle,
    onCopyEmail,
    onNavigate,
    onScrollTop,
    onToast,
    onToggleTheme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) =>
      `${a.label} ${a.keywords} ${a.group}`.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        e.preventDefault();
        onClose();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        if (open) onClose();
        else onOpen();
        return;
      }
      if (e.key === "/" && !open) {
        const target = e.target as HTMLElement | null;
        const tag = (target?.tagName || "").toLowerCase();
        const typing =
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          Boolean(target?.isContentEditable);
        if (!typing) {
          e.preventDefault();
          onOpen();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, onOpen]);

  useEffect(() => {
    if (open) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        setQuery("");
        setActiveIndex(0);
        inputRef.current?.focus();
      });
    } else {
      document.body.style.overflow = "";
      lastFocusedRef.current?.focus?.();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-i="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const runAction = (index: number) => {
    const item = filtered[index];
    if (!item) return;
    onClose();
    item.run();
  };

  if (!open) return null;

  let lastGroup: string | null = null;

  return (
    <div
      className="cmdk"
      role="dialog"
      aria-modal="true"
      aria-label="Search and quick actions"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmdk__panel">
        <div className="cmdk__search">
          <Icon name="search" />
          <input
            ref={inputRef}
            className="cmdk__input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-autocomplete="list"
            aria-activedescendant={
              filtered.length ? `cmdk-opt-${activeIndex}` : ""
            }
            placeholder="Search sections, theme, links…"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                if (filtered.length)
                  setActiveIndex((prev) => (prev + 1) % filtered.length);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                if (filtered.length)
                  setActiveIndex(
                    (prev) => (prev - 1 + filtered.length) % filtered.length
                  );
              } else if (e.key === "Enter") {
                e.preventDefault();
                runAction(activeIndex);
              } else if (e.key === "Home") {
                e.preventDefault();
                setActiveIndex(0);
              } else if (e.key === "End") {
                e.preventDefault();
                setActiveIndex(Math.max(0, filtered.length - 1));
              } else if (e.key === "Tab") {
                e.preventDefault();
              }
            }}
          />
          <kbd className="cmdk__esc">Esc</kbd>
        </div>

        <ul
          ref={listRef}
          className="cmdk__list"
          id="cmdk-list"
          role="listbox"
          aria-label="Results"
        >
          {!filtered.length ? (
            <li className="cmdk__empty">
              No matches — try &ldquo;about&rdquo;, &ldquo;dark&rdquo;, or
              &ldquo;email&rdquo;.
            </li>
          ) : (
            filtered.map((a, i) => {
              const showGroup = a.group !== lastGroup;
              lastGroup = a.group;
              const isActive = i === activeIndex;
              return (
                <React.Fragment key={`${a.group}-${a.label}`}>
                  {showGroup && (
                    <li className="cmdk__group" role="presentation">
                      {a.group}
                    </li>
                  )}
                  <li
                    className={`cmdk__item${isActive ? " is-active" : ""}`}
                    role="option"
                    id={`cmdk-opt-${i}`}
                    data-i={i}
                    aria-selected={isActive ? "true" : undefined}
                    onClick={() => runAction(i)}
                    onMouseMove={() => {
                      if (i !== activeIndex) setActiveIndex(i);
                    }}
                  >
                    <span className="cmdk__item-icon">
                      <Icon name={a.icon} />
                    </span>
                    <span className="cmdk__item-label">{a.label}</span>
                  </li>
                </React.Fragment>
              );
            })
          )}
        </ul>

        <div className="cmdk__foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> select
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
