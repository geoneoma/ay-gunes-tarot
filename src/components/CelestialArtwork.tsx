"use client";

import React from "react";
import { SpreadIconKey } from "@/data/spreads";
import { DeckType } from "@/data/tarot-deck";
import { useSettings } from "@/context/SettingsContext";

export function SunMoonEmblem({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-glow)" />
          <stop offset="100%" stopColor="var(--accent-gold)" />
        </linearGradient>
      </defs>
      {/* Sun rays */}
      <g stroke="url(#crestGold)" strokeWidth="2.2" strokeLinecap="round">
        <line x1="25" y1="6" x2="25" y2="12" />
        <line x1="25" y1="52" x2="25" y2="58" />
        <line x1="4" y1="32" x2="10" y2="32" />
        <line x1="10" y1="14" x2="14" y2="18" />
        <line x1="10" y1="50" x2="14" y2="46" />
        <line x1="38" y1="12" x2="35" y2="17" />
        <line x1="38" y1="52" x2="35" y2="47" />
      </g>
      {/* Sun circle */}
      <circle cx="25" cy="32" r="13" fill="url(#crestGold)" />
      {/* Crescent Moon overlapping on right */}
      <path
        d="M44 13C35.2 13 28 20.5 28 30C28 39.5 35.2 47 44 47C47.7 47 51.1 45.6 53.8 43.3C47.8 42.7 43 37 43 30C43 23 47.8 17.3 53.8 16.7C51.1 14.4 47.7 13 44 13Z"
        fill="url(#crestGold)"
      />
      {/* Star */}
      <path
        d="M53 19L54.2 22.2L57.5 23.4L54.2 24.6L53 27.8L51.8 24.6L48.5 23.4L51.8 22.2Z"
        fill="var(--accent-glow)"
      />
    </svg>
  );
}

export function TarotCardBack({
  className = "w-full h-full",
  deck = "tarot",
}: {
  className?: string;
  deck?: DeckType;
}) {
  const { resolvedTheme } = useSettings();
  const isDark = resolvedTheme === "dark";
  const isKatina = deck === "katina";

  if (isKatina) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border transition-colors duration-300 ${className}`}
        style={{
          backgroundColor: "#0D132B",
          borderColor: "#D4AF37",
          boxShadow: isDark
            ? "inset 0 0 0 3px #0D132B, inset 0 0 0 4px rgba(212,175,55,0.55)"
            : "inset 0 0 0 3px #F5EFE4, inset 0 0 0 4.5px rgba(197,155,39,0.75)",
        }}
      >
        <svg
          viewBox="0 0 180 280"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="katinaBackGlow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#1D2752" />
              <stop offset="100%" stopColor="#0A0F24" />
            </radialGradient>
            <linearGradient id="katinaFoil" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E6B3" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#A67D1B" />
            </linearGradient>
          </defs>
          <rect width="180" height="280" fill="url(#katinaBackGlow)" />
          <rect
            x="10"
            y="10"
            width="160"
            height="260"
            rx="10"
            fill="none"
            stroke="url(#katinaFoil)"
            strokeWidth="1.5"
          />
          <rect
            x="17"
            y="17"
            width="146"
            height="246"
            rx="7"
            fill="none"
            stroke="url(#katinaFoil)"
            strokeWidth="0.8"
            strokeDasharray="4 3"
            opacity="0.7"
          />
          {/* Top & bottom crescents */}
          <path d="M90 30 L93 38 L101 41 L93 44 L90 52 L87 44 L79 41 L87 38 Z" fill="#F3E5AB" opacity="0.85" />
          <path d="M90 228 L93 236 L101 239 L93 242 L90 250 L87 242 L79 239 L87 236 Z" fill="#F3E5AB" opacity="0.85" />
          {/* Ornate Katina diamond compass & interlocked moon */}
          <path
            d="M90 78 L128 140 L90 202 L52 140 Z"
            fill="none"
            stroke="url(#katinaFoil)"
            strokeWidth="1.4"
          />
          <path
            d="M90 92 L116 140 L90 188 L64 140 Z"
            fill="none"
            stroke="url(#katinaFoil)"
            strokeWidth="0.8"
            opacity="0.75"
          />
          <circle cx="90" cy="140" r="24" fill="none" stroke="url(#katinaFoil)" strokeWidth="1.3" />
          <circle cx="90" cy="140" r="6" fill="url(#katinaFoil)" />
          <path
            d="M90 108 L93 132 L116 140 L93 148 L90 172 L87 148 L64 140 L87 132 Z"
            fill="url(#katinaFoil)"
            opacity="0.88"
          />
          <g fill="#F3E5AB" opacity="0.65">
            <circle cx="34" cy="34" r="1.8" />
            <circle cx="146" cy="34" r="1.8" />
            <circle cx="34" cy="246" r="1.8" />
            <circle cx="146" cy="246" r="1.8" />
            <circle cx="48" cy="100" r="1.2" />
            <circle cx="132" cy="100" r="1.2" />
            <circle cx="48" cy="180" r="1.2" />
            <circle cx="132" cy="180" r="1.2" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: isDark ? "#121833" : "#1E2646",
        borderColor: isDark ? "#D4AF37" : "#C59B27",
        boxShadow: isDark
          ? "inset 0 0 0 3px #121833, inset 0 0 0 4px rgba(212,175,55,0.45)"
          : "inset 0 0 0 3px #F5EFE4, inset 0 0 0 4.5px rgba(197,155,39,0.7)",
      }}
    >
      <svg
        viewBox="0 0 180 280"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="backGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={isDark ? "#232E5E" : "#273361"} />
            <stop offset="100%" stopColor={isDark ? "#0D1226" : "#18203D"} />
          </radialGradient>
          <linearGradient id="foil" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E7B2" />
            <stop offset="55%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B58A20" />
          </linearGradient>
        </defs>

        <rect width="180" height="280" fill="url(#backGlow)" />

        {/* Outer ornamental frame */}
        <rect
          x="10"
          y="10"
          width="160"
          height="260"
          rx="10"
          fill="none"
          stroke="url(#foil)"
          strokeWidth="1.4"
          opacity="0.85"
        />
        <rect
          x="16"
          y="16"
          width="148"
          height="248"
          rx="7"
          fill="none"
          stroke="url(#foil)"
          strokeWidth="0.7"
          strokeDasharray="3 3"
          opacity="0.65"
        />

        {/* Corner stars */}
        <g fill="#F3E5AB" opacity="0.8">
          <circle cx="28" cy="30" r="1.8" />
          <circle cx="152" cy="30" r="1.8" />
          <circle cx="28" cy="250" r="1.8" />
          <circle cx="152" cy="250" r="1.8" />
          <path d="M90 30L92 36L98 38L92 40L90 46L88 40L82 38L88 36Z" />
          <path d="M90 234L92 240L98 242L92 244L90 250L88 244L82 242L88 240Z" />
        </g>

        {/* Top & bottom crescent accents */}
        <path
          d="M72 64C78 57 102 57 108 64"
          stroke="url(#foil)"
          strokeWidth="1.2"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M72 216C78 223 102 223 108 216"
          stroke="url(#foil)"
          strokeWidth="1.2"
          fill="none"
          opacity="0.7"
        />

        {/* Center sun & moon medallion */}
        <circle
          cx="90"
          cy="140"
          r="46"
          fill="none"
          stroke="url(#foil)"
          strokeWidth="1.1"
          strokeDasharray="2 4"
          opacity="0.75"
        />
        <g stroke="url(#foil)" strokeWidth="1.4" strokeLinecap="round" opacity="0.9">
          <line x1="90" y1="84" x2="90" y2="96" />
          <line x1="90" y1="184" x2="90" y2="196" />
          <line x1="34" y1="140" x2="46" y2="140" />
          <line x1="134" y1="140" x2="146" y2="140" />
          <line x1="51" y1="101" x2="60" y2="110" />
          <line x1="120" y1="170" x2="129" y2="179" />
          <line x1="129" y1="101" x2="120" y2="110" />
          <line x1="60" y1="170" x2="51" y2="179" />
        </g>
        <circle cx="84" cy="140" r="22" fill="url(#foil)" opacity="0.92" />
        <path
          d="M101 119C91 121 85 130 85 140C85 150 91 159 101 161C106 161 111 158 114 154C107 154 101 148 101 140C101 132 107 126 114 126C111 122 106 119 101 119Z"
          fill="#0D1226"
          stroke="url(#foil)"
          strokeWidth="1.2"
        />

        {/* Twinkling specks */}
        <g fill="#F3E5AB" opacity="0.55">
          <circle cx="48" cy="72" r="1.2" />
          <circle cx="132" cy="72" r="1.2" />
          <circle cx="40" cy="196" r="1.2" />
          <circle cx="140" cy="196" r="1.2" />
          <circle cx="64" cy="212" r="1" />
          <circle cx="116" cy="68" r="1" />
        </g>
      </svg>
    </div>
  );
}

export function SpreadIcon({
  icon,
  className = "w-10 h-10",
}: {
  icon: SpreadIconKey;
  className?: string;
}) {
  const stroke = "var(--accent-gold)";
  const accent = "var(--accent-glow)";

  switch (icon) {
    case "single":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="15" y="7" width="18" height="34" rx="3" stroke={stroke} strokeWidth="1.7" />
          <circle cx="24" cy="24" r="5" stroke={accent} strokeWidth="1.4" />
          <line x1="24" y1="14" x2="24" y2="17" stroke={accent} strokeWidth="1.3" strokeLinecap="round" />
          <line x1="24" y1="31" x2="24" y2="34" stroke={accent} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "three":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="14"
            width="12"
            height="22"
            rx="2"
            transform="rotate(-10 12 25)"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect
            x="30"
            y="14"
            width="12"
            height="22"
            rx="2"
            transform="rotate(10 36 25)"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect
            x="18"
            y="10"
            width="12"
            height="24"
            rx="2"
            fill="var(--bg-surface)"
            stroke={accent}
            strokeWidth="1.7"
          />
          <circle cx="24" cy="22" r="3" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case "celtic":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Cross */}
          <rect x="15" y="18" width="9" height="13" rx="1.5" stroke={accent} strokeWidth="1.4" />
          <rect x="12" y="21" width="15" height="7" rx="1.2" stroke={stroke} strokeWidth="1.2" opacity="0.8" />
          <rect x="16" y="5" width="7" height="10" rx="1.2" stroke={stroke} strokeWidth="1.2" />
          <rect x="16" y="34" width="7" height="10" rx="1.2" stroke={stroke} strokeWidth="1.2" />
          <rect x="4" y="19" width="7" height="10" rx="1.2" stroke={stroke} strokeWidth="1.2" />
          <rect x="27" y="19" width="7" height="10" rx="1.2" stroke={stroke} strokeWidth="1.2" />
          {/* Staff column */}
          <rect x="38" y="6" width="6" height="8" rx="1" stroke={stroke} strokeWidth="1.2" />
          <rect x="38" y="16" width="6" height="8" rx="1" stroke={stroke} strokeWidth="1.2" />
          <rect x="38" y="26" width="6" height="8" rx="1" stroke={stroke} strokeWidth="1.2" />
          <rect x="38" y="36" width="6" height="8" rx="1" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case "love":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="9"
            y="12"
            width="15"
            height="24"
            rx="2.5"
            transform="rotate(-8 16 24)"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect
            x="24"
            y="12"
            width="15"
            height="24"
            rx="2.5"
            transform="rotate(8 31 24)"
            fill="var(--bg-surface)"
            stroke={accent}
            strokeWidth="1.6"
          />
          <path
            d="M24 27.5C24 27.5 18 23.8 18 20.4C18 18.7 19.4 17.5 21 17.5C22.2 17.5 23.3 18.2 24 19.2C24.7 18.2 25.8 17.5 27 17.5C28.6 17.5 30 18.7 30 20.4C30 23.8 24 27.5 24 27.5Z"
            fill="var(--accent-soft)"
            stroke={accent}
            strokeWidth="1.4"
          />
        </svg>
      );
    case "decision":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 38V24M24 24L13 13M24 24L35 13" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M13 19V13H19" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35 19V13H29" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="39" r="3" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "weekly":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="12" width="32" height="27" rx="4" stroke={stroke} strokeWidth="1.6" />
          <line x1="8" y1="20" x2="40" y2="20" stroke={stroke} strokeWidth="1.4" />
          <circle cx="16" cy="27" r="2" fill={accent} />
          <circle cx="24" cy="27" r="2" fill={accent} />
          <circle cx="32" cy="27" r="2" fill={accent} />
          <circle cx="16" cy="33" r="2" fill={stroke} />
          <circle cx="24" cy="33" r="2" fill={stroke} />
          <circle cx="32" cy="33" r="2" fill={stroke} />
        </svg>
      );
    case "monthly":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke={stroke} strokeWidth="1.6" strokeDasharray="3 3" />
          <path
            d="M27 14C21.5 14 17 18.5 17 24C17 29.5 21.5 34 27 34C29.5 34 31.8 33 33.5 31.4C29.5 31 26.5 27.8 26.5 24C26.5 20.2 29.5 17 33.5 16.6C31.8 15 29.5 14 27 14Z"
            stroke={accent}
            strokeWidth="1.6"
          />
        </svg>
      );
    case "return":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 24C14 18.48 18.48 14 24 14C27.5 14 30.6 15.8 32.4 18.5"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M32 12V19H25" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M34 24C34 29.52 29.52 34 24 34C20.5 34 17.4 32.2 15.6 29.5"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M16 36V29H23" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="3.5" fill="var(--accent-soft)" stroke={accent} strokeWidth="1.4" />
        </svg>
      );
    case "shah":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* 3x3 Shah Grid */}
          <rect x="9" y="9" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.3" />
          <rect x="20" y="9" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.3" />
          <rect x="31" y="9" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.3" />
          <rect x="9" y="20" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.3" />
          <rect x="20" y="20" width="8" height="8" rx="1.5" fill="var(--accent-soft)" stroke={accent} strokeWidth="1.7" />
          <rect x="31" y="20" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.3" />
          <rect x="9" y="31" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.3" />
          <rect x="20" y="31" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.3" />
          <rect x="31" y="31" width="8" height="8" rx="1.5" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="13" stroke={stroke} strokeWidth="1.6" />
          <path d="M24 14L26.5 21.5L34 24L26.5 26.5L24 34L21.5 26.5L14 24L21.5 21.5Z" stroke={accent} strokeWidth="1.5" />
        </svg>
      );
  }
}

export function CelestialBackdrop() {
  const { resolvedTheme } = useSettings();
  const isDark = resolvedTheme === "dark";

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
      aria-hidden="true"
    >
      {isDark ? (
        <>
          <div
            className="absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[340px] rounded-full blur-3xl opacity-25"
            style={{ background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)" }}
          />
          <svg
            viewBox="0 0 400 800"
            className="w-full h-full opacity-25"
            preserveAspectRatio="xMidYMid slice"
          >
            <g fill="#F3E5AB">
              <circle cx="44" cy="86" r="1.4" />
              <circle cx="92" cy="54" r="1" />
              <circle cx="342" cy="96" r="1.6" />
              <circle cx="312" cy="144" r="1" />
              <circle cx="56" cy="420" r="1.2" />
              <circle cx="358" cy="520" r="1.5" />
              <circle cx="72" cy="690" r="1.2" />
              <circle cx="328" cy="710" r="1.4" />
            </g>
            <g stroke="#D4AF37" strokeWidth="0.6" opacity="0.45">
              <line x1="44" y1="86" x2="92" y2="54" />
              <line x1="342" y1="96" x2="312" y2="144" />
            </g>
          </svg>
        </>
      ) : (
        <>
          <div
            className="absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full blur-3xl opacity-25"
            style={{ background: "radial-gradient(circle, #E2B857 0%, transparent 72%)" }}
          />
          <svg
            viewBox="0 0 400 800"
            className="w-full h-full opacity-20"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle
              cx="385"
              cy="40"
              r="95"
              fill="none"
              stroke="#C59B27"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="15"
              cy="760"
              r="110"
              fill="none"
              stroke="#C59B27"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>
        </>
      )}
    </div>
  );
}
