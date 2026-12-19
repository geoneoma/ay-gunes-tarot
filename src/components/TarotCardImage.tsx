"use client";

import React, { useState } from "react";
import { TarotCard } from "@/data/tarot-deck";

interface TarotCardImageProps {
  card: TarotCard;
  isReversed?: boolean;
  className?: string;
  showReversedBadge?: boolean;
  onClick?: () => void;
}

export function TarotCardImage({
  card,
  isReversed = false,
  className = "",
  showReversedBadge = true,
  onClick,
}: TarotCardImageProps) {
  const [imgError, setImgError] = useState(false);
  const isKatina = card.id.startsWith("katina-") || card.deck === "katina";

  if (isKatina) {
    return (
      <div
        onClick={onClick}
        className={`relative aspect-[108/180] overflow-hidden rounded-xl border select-none transition-transform duration-300 ${
          onClick ? "cursor-pointer active:scale-[0.98]" : ""
        } ${className}`}
        style={{
          backgroundColor: "#0F162E",
          borderColor: "#D4AF37",
          boxShadow: "var(--card-shadow)",
        }}
      >
        <div
          className={`w-full h-full flex flex-col justify-between p-[5%] transition-transform duration-500 ${
            isReversed ? "rotate-180" : ""
          }`}
        >
          {/* Ornate Celestial SVG Frame Overlay */}
          <svg
            viewBox="0 0 108 180"
            className="pointer-events-none absolute inset-0 w-full h-full z-10"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect
              x="3.5"
              y="3.5"
              width="101"
              height="173"
              rx="6"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="0.9"
              opacity="0.85"
            />
            <rect
              x="6"
              y="6"
              width="96"
              height="168"
              rx="4.5"
              fill="none"
              stroke="#F3E5AB"
              strokeWidth="0.45"
              opacity="0.45"
            />
            {/* Corner sun & crescent accents */}
            <circle cx="10" cy="10" r="1.4" fill="#F3E5AB" opacity="0.8" />
            <circle cx="98" cy="10" r="1.4" fill="#F3E5AB" opacity="0.8" />
            <circle cx="10" cy="170" r="1.4" fill="#F3E5AB" opacity="0.8" />
            <circle cx="98" cy="170" r="1.4" fill="#F3E5AB" opacity="0.8" />
            <path d="M14 6 L14 14 L6 14" stroke="#D4AF37" strokeWidth="0.7" fill="none" opacity="0.75" />
            <path d="M94 6 L94 14 L102 14" stroke="#D4AF37" strokeWidth="0.7" fill="none" opacity="0.75" />
            <path d="M14 174 L14 166 L6 166" stroke="#D4AF37" strokeWidth="0.7" fill="none" opacity="0.75" />
            <path d="M94 174 L94 166 L102 166" stroke="#D4AF37" strokeWidth="0.7" fill="none" opacity="0.75" />
          </svg>

          {/* Top Numeral Pill */}
          <div className="relative z-20 flex justify-center pt-[2%]">
            <span
              className="px-2 py-0.5 rounded-full text-[9px] font-semibold tracking-widest border leading-none"
              style={{
                backgroundColor: "#0B1024",
                borderColor: "rgba(212, 175, 55, 0.72)",
                color: "#F3E5AB",
              }}
            >
              {card.numeral}
            </span>
          </div>

          {/* Center Artwork */}
          <div className="relative flex-1 my-[3%] overflow-hidden rounded-md flex items-center justify-center">
            {!imgError ? (
              <img
                src={card.image}
                alt={`${card.nameTr}${isReversed ? " (Ters)" : ""}`}
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span
                className="text-lg font-serif-celestial"
                style={{ color: "#D4AF37" }}
              >
                ✦
              </span>
            )}
          </div>

          {/* Bottom Serif Turkish Nameplate */}
          <div className="relative z-20 pb-[2%] px-0.5">
            <div
              className="text-center font-serif-celestial font-semibold uppercase tracking-[0.06em] leading-none truncate"
              style={{
                color: "#F3E5AB",
                fontSize: "clamp(7px, 2.3vw, 11px)",
              }}
            >
              {card.nameTr}
            </div>
          </div>
        </div>

        {isReversed && showReversedBadge && (
          <span
            className="absolute top-1.5 right-1.5 z-30 px-1.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase backdrop-blur-md"
            style={{
              backgroundColor: "rgba(12, 16, 33, 0.9)",
              color: "#F3E5AB",
              border: "1px solid rgba(212, 175, 55, 0.75)",
            }}
          >
            Ters
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`relative aspect-[108/180] overflow-hidden rounded-xl border select-none transition-transform duration-300 ${
        onClick ? "cursor-pointer active:scale-[0.98]" : ""
      } ${className}`}
      style={{
        borderColor: "var(--border-strong)",
        backgroundColor: "var(--bg-elevated)",
        boxShadow: "var(--card-shadow)",
      }}
    >
      {!imgError ? (
        <img
          src={card.image}
          alt={`${card.nameTr}${isReversed ? " (Ters)" : ""}`}
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isReversed ? "rotate-180" : ""
          }`}
        />
      ) : (
        <div
          className={`w-full h-full flex flex-col items-center justify-center p-2 text-center ${
            isReversed ? "rotate-180" : ""
          }`}
        >
          <span className="text-xs font-semibold" style={{ color: "var(--accent-gold)" }}>
            {card.numeral}
          </span>
          <span className="text-xs mt-1 font-serif-celestial">{card.nameTr}</span>
        </div>
      )}

      {isReversed && showReversedBadge && (
        <span
          className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase backdrop-blur-md"
          style={{
            backgroundColor: "rgba(12, 16, 33, 0.84)",
            color: "#F3E5AB",
            border: "1px solid rgba(212, 175, 55, 0.65)",
          }}
        >
          Ters
        </span>
      )}
    </div>
  );
}
