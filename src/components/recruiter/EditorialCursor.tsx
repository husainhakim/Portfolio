"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./EditorialCursor.module.css";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, [data-cursor="interactive"]';

function ChikoritaSvg() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      {/* Leaf on head (pointing top-left as cursor tip) */}
      <path
        d="M8 10 C18 6, 32 10, 34 22 C24 23, 13 18, 8 10 Z"
        fill="#4ea832"
        stroke="#18181b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M11 11 Q22 14 31 20" fill="none" stroke="#2d6a1e" strokeWidth="1.8" />
      {/* Body */}
      <path
        d="M25 22 C25 14, 43 13, 45 24 C47 32, 49 41, 45 49 C43 53, 40 57, 37 56 C35 55, 36 51, 35 49 C32 50, 29 50, 27 49 C26 52, 24 56, 21 55 C19 54, 21 49, 22 46 C18 42, 20 33, 25 29 Z"
        fill="#d9f5c4"
        stroke="#18181b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Tail */}
      <path
        d="M46 42 L53 40 L47 47 Z"
        fill="#d9f5c4"
        stroke="#18181b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Neck buds */}
      <circle cx="24" cy="34" r="2.2" fill="#4ea832" stroke="#18181b" strokeWidth="1.4" />
      <circle cx="30" cy="36" r="2.2" fill="#4ea832" stroke="#18181b" strokeWidth="1.4" />
      <circle cx="37" cy="35" r="2.2" fill="#4ea832" stroke="#18181b" strokeWidth="1.4" />
      <circle cx="43" cy="32" r="2" fill="#4ea832" stroke="#18181b" strokeWidth="1.4" />
      {/* Eyes */}
      <ellipse cx="30" cy="23" rx="2.3" ry="3.4" fill="#dc2626" stroke="#18181b" strokeWidth="1.2" />
      <ellipse cx="40" cy="22" rx="2.1" ry="3.2" fill="#dc2626" stroke="#18181b" strokeWidth="1.2" />
      <circle cx="29.6" cy="21.8" r="0.9" fill="#ffffff" />
      <circle cx="39.6" cy="20.8" r="0.9" fill="#ffffff" />
      {/* Happy mouth */}
      <path
        d="M32 28 Q36 33 40 27 Z"
        fill="#ef4444"
        stroke="#18181b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BulbasaurSvg() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      {/* Bulb */}
      <path
        d="M28 24 C24 12, 34 6, 40 10 C48 12, 54 20, 48 30 Z"
        fill="#57a639"
        stroke="#18181b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M36 10 Q38 18 35 24" fill="none" stroke="#2f6b1c" strokeWidth="1.8" />
      {/* Body */}
      <path
        d="M12 31 C10 23, 21 19, 30 23 C40 23, 50 28, 52 38 C53 45, 49 52, 44 52 C42 52, 42 47, 40 47 C36 48, 30 48, 26 47 C25 51, 22 53, 19 52 C17 51, 18 47, 17 45 C12 43, 11 36, 12 31 Z"
        fill="#73c2b3"
        stroke="#18181b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Spots */}
      <polygon points="35,32 41,30 40,36" fill="#2f6d63" />
      <polygon points="44,39 48,37 47,42" fill="#2f6d63" />
      {/* Ears */}
      <path d="M16 23 L13 17 L21 21 Z" fill="#73c2b3" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
      <path d="M27 21 L29 15 L33 21 Z" fill="#73c2b3" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
      {/* Eyes */}
      <ellipse cx="18" cy="30" rx="2.4" ry="3.2" fill="#dc2626" stroke="#18181b" strokeWidth="1.2" />
      <ellipse cx="27" cy="30" rx="2.4" ry="3.2" fill="#dc2626" stroke="#18181b" strokeWidth="1.2" />
      <circle cx="17.5" cy="28.8" r="0.9" fill="#ffffff" />
      <circle cx="26.5" cy="28.8" r="0.9" fill="#ffffff" />
      {/* Smile */}
      <path d="M18 37 Q23 40 28 37" fill="none" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function EditorialCursor() {
  const layerRef = useRef<HTMLDivElement | null>(null);
  const spriteRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const coarseOnly = window.matchMedia("(pointer: coarse)");
    const anyFine = window.matchMedia("(any-pointer: fine)");

    const updateEnabled = () => {
      const isTouchOnly = coarseOnly.matches && !anyFine.matches;
      const shouldEnable = !isTouchOnly;
      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.documentElement.setAttribute("data-editorial-cursor", "true");
      } else {
        document.documentElement.removeAttribute("data-editorial-cursor");
      }
    };

    updateEnabled();
    coarseOnly.addEventListener("change", updateEnabled);
    anyFine.addEventListener("change", updateEnabled);

    return () => {
      coarseOnly.removeEventListener("change", updateEnabled);
      anyFine.removeEventListener("change", updateEnabled);
      document.documentElement.removeAttribute("data-editorial-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let isVisible = false;
    let isHover = false;

    const showLayer = () => {
      if (!isVisible && layerRef.current) {
        isVisible = true;
        layerRef.current.style.opacity = "1";
      }
    };

    const hideLayer = () => {
      if (layerRef.current) {
        isVisible = false;
        layerRef.current.style.opacity = "0";
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) showLayer();

      if (spriteRef.current) {
        spriteRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-18%, -15%)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const nextHover = Boolean(target.closest(INTERACTIVE_SELECTOR));
        if (nextHover !== isHover) {
          isHover = nextHover;
          setHovering(nextHover);
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", hideLayer);
    document.addEventListener("mouseenter", showLayer);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", hideLayer);
      document.removeEventListener("mouseenter", showLayer);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={layerRef} className={styles.cursorLayer} aria-hidden="true">
      <div
        ref={spriteRef}
        className={`${styles.cursorSprite} ${hovering ? styles.cursorSpriteHover : ""}`}
      >
        {hovering ? <BulbasaurSvg /> : <ChikoritaSvg />}
      </div>
    </div>
  );
}
