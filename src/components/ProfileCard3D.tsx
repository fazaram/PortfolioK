"use client";

import React, { useCallback, useRef, useState } from "react";

interface ProfileCard3DProps {
  src: string;
  alt: string;
  name: string;
  subtitle: string;
}

export function ProfileCard3D({
  src,
  alt,
  name,
  subtitle,
}: ProfileCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 18;
    const rx = (0.5 - y) * 18;
    setTilt({
      rx,
      ry,
      mx: Math.round(x * 100),
      my: Math.round(y * 100),
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  }, []);

  return (
    <div
      className="profile-card-3d"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className={`profile-card${tilt.active ? " is-tilting" : ""}`}
        style={
          {
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)${
              tilt.active ? " scale3d(1.02, 1.02, 1.02)" : ""
            }`,
            "--mx": `${tilt.mx}%`,
            "--my": `${tilt.my}%`,
          } as React.CSSProperties
        }
      >
        <div className="profile-card__frame">
          <img
            className="about__photo"
            src={src}
            alt={alt}
            loading="lazy"
            width={600}
            height={600}
          />
          <div className="profile-card__glare" aria-hidden="true" />
          <div className="profile-card__glass-badge">
            <span className="profile-card__name">{name}</span>
            <span className="profile-card__role">{subtitle}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
