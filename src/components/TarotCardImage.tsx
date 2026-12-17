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
