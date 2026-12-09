"use client";

import React, { useCallback, useRef, useState } from "react";

interface Glass3DCardProps {
  className?: string;
  intensity?: number;
  children: React.ReactNode;
}

export function Glass3DCard({
  className = "",
  intensity = 12,
  children,
}: Glass3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    mx: 50,
    my: 50,
    active: false,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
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
      const ry = (x - 0.5) * intensity;
      const rx = (0.5 - y) * intensity;
      setTilt({
        rx,
        ry,
        mx: Math.round(x * 100),
        my: Math.round(y * 100),
        active: true,
      });
    },
    [intensity]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  }, []);

  return (
    <div
      className="tilt-3d"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        className={`tilt-3d__card ${className}${
          tilt.active ? " is-tilting" : ""
        }`.trim()}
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
        {children}
        <div className="tilt-3d__glare" aria-hidden="true" />
      </div>
    </div>
  );
}
