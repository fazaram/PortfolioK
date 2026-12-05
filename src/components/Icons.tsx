import React from "react";

interface IconProps {
  name: string;
}

function UiSvg({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function BrandSvg({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function Icon({ name }: IconProps) {
  switch (name) {
    case "arrow-right":
      return (
        <UiSvg>
          <path d="M5 12h14" />
          <path d="m13 5 7 7-7 7" />
        </UiSvg>
      );
    case "arrow-down":
      return (
        <UiSvg>
          <path d="M12 5v14" />
          <path d="m5 12 7 7 7-7" />
        </UiSvg>
      );
    case "arrow-up":
      return (
        <UiSvg>
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </UiSvg>
      );
    case "chevron-right":
      return (
        <UiSvg>
          <path d="m9 18 6-6-6-6" />
        </UiSvg>
      );
    case "chevron-left":
      return (
        <UiSvg>
          <path d="m15 18-6-6 6-6" />
        </UiSvg>
      );
    case "external-link":
      return (
        <UiSvg>
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </UiSvg>
      );
    case "download":
      return (
        <UiSvg>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="M7 10l5 5 5-5" />
          <path d="M12 15V3" />
        </UiSvg>
      );
    case "mail":
      return (
        <UiSvg>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m2 7 10 6 10-6" />
        </UiSvg>
      );
    case "map-pin":
      return (
        <UiSvg>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </UiSvg>
      );
    case "briefcase":
      return (
        <UiSvg>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </UiSvg>
      );
    case "wrench":
      return (
        <UiSvg>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </UiSvg>
      );
    case "folder":
      return (
        <UiSvg>
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </UiSvg>
      );
    case "user":
      return (
        <UiSvg>
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </UiSvg>
      );
    case "pen":
      return (
        <UiSvg>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </UiSvg>
      );
    case "graduation":
      return (
        <UiSvg>
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1 2 3 6 3s6-2 6-3v-5" />
        </UiSvg>
      );
    case "sun":
      return (
        <UiSvg>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
        </UiSvg>
      );
    case "moon":
      return (
        <UiSvg>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </UiSvg>
      );
    case "menu":
      return (
        <UiSvg>
          <path d="M4 6h16M4 12h16M4 18h16" />
        </UiSvg>
      );
    case "close":
      return (
        <UiSvg>
          <path d="M18 6 6 18M6 6l12 12" />
        </UiSvg>
      );
    case "send":
      return (
        <UiSvg>
          <path d="M22 2 11 13" />
          <path d="M22 2 15 22l-4-9-9-4 20-7z" />
        </UiSvg>
      );
    case "search":
      return (
        <UiSvg>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </UiSvg>
      );
    case "copy":
      return (
        <UiSvg>
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </UiSvg>
      );
    case "check":
      return (
        <UiSvg>
          <path d="M20 6 9 17l-5-5" />
        </UiSvg>
      );
    case "palette":
      return (
        <UiSvg>
          <circle cx="13.5" cy="6.5" r=".8" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".8" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".8" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".8" fill="currentColor" />
          <path d="M12 2a10 10 0 0 0 0 20 2.5 2.5 0 0 0 2-4 2 2 0 0 1 1.5-3.3H18a4 4 0 0 0 4-4A10 10 0 0 0 12 2Z" />
        </UiSvg>
      );
    case "globe":
      return (
        <UiSvg>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z" />
        </UiSvg>
      );
    case "quote":
      return (
        <BrandSvg>
          <path d="M9.5 5C6.46 5 4 7.46 4 10.5V19h7v-7H7.5c0-1.66 0-3 2-3V5zm9 0c-3.04 0-5.5 2.46-5.5 5.5V19h7v-7H16.5c0-1.66 0-3 2-3V5z" />
        </BrandSvg>
      );
    case "github":
      return (
        <BrandSvg>
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.52 11.52 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </BrandSvg>
      );
    case "linkedin":
      return (
        <BrandSvg>
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </BrandSvg>
      );
    default:
      return null;
  }
}
