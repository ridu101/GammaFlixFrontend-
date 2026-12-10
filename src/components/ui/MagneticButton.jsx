"use client";

import { useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsapConfig.js";

export default function MagneticButton({
  children,
  className = "",
  onClick,
  type = "button",
  ariaLabel,
  disabled = false,
}) {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled || prefersReducedMotion()) return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.14, y: relY * 0.18 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`transition-transform duration-150 ease-out whitespace-nowrap shrink-0 ${className}`}
    >
      {children}
    </button>
  );
}
