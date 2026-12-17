"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Moon,
  Settings,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useSettings } from "@/context/SettingsContext";
import { triggerTapFeedback } from "@/lib/feedback";
import { CelestialBackdrop, SunMoonEmblem } from "./CelestialArtwork";
import { AccessGate } from "./AccessGate";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    resolvedTheme,
    toggleQuickTheme,
    soundAndHaptics,
    toggleSoundAndHaptics,
  } = useSettings();

  const [accessChecked, setAccessChecked] = useState(false);
  const [accessBlocked, setAccessBlocked] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    fetch("/api/access")
      .then((res) => res.json())
      .then((data: { required?: boolean; authorized?: boolean }) => {
        if (data.required && !data.authorized) {
          setAccessBlocked(true);
        }
      })
      .catch(() => {})
      .finally(() => setAccessChecked(true));
  }, []);

  const hideBottomBar =
    pathname.startsWith("/secim") ||
    pathname.startsWith("/yorum") ||
    pathname.startsWith("/fotograf");

  const handleThemeToggle = () => {
    triggerTapFeedback(soundAndHaptics);
    toggleQuickTheme();
  };

  const handleSoundToggle = () => {
    const next = !soundAndHaptics;
    toggleSoundAndHaptics();
    if (next) {
      triggerTapFeedback(true);
    }
  };

  return (
    <div className="isolate relative min-h-dvh flex flex-col">
      <CelestialBackdrop />

      {accessChecked && accessBlocked && (
        <AccessGate onSuccess={() => setAccessBlocked(false)} />
      )}

      {/* Top Sticky Header */}
      {!hideBottomBar && (
        <header
          className="sticky top-0 z-30 border-b celestial-glass pt-safe"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
            <Link
              href="/"
              onClick={() => triggerTapFeedback(soundAndHaptics)}
              className="flex items-center gap-2.5"
            >
              <SunMoonEmblem className="w-7 h-7" />
              <span className="font-serif-celestial text-lg font-semibold tracking-wide gold-gradient-text">
                AY & GÜNEŞ TAROT
              </span>
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleSoundToggle}
                aria-label={soundAndHaptics ? "Sesi ve titreşimi kapat" : "Sesi ve titreşimi aç"}
                title={soundAndHaptics ? "Ses & Titreşim Açık" : "Ses & Titreşim Kapalı"}
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: soundAndHaptics ? "var(--accent-gold)" : "var(--text-muted)",
                }}
              >
                {soundAndHaptics ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={handleThemeToggle}
                aria-label="Temayı değiştir"
                title={resolvedTheme === "dark" ? "Açık Temaya Geç" : "Karanlık Temaya Geç"}
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--accent-gold)",
                }}
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Mobile Container */}
      <main
        className={`relative flex-1 w-full max-w-md mx-auto ${
          hideBottomBar ? "" : "pb-24"
        }`}
      >
        {children}
      </main>

      {/* 3-Tab Sticky Bottom Bar */}
      {!hideBottomBar && (
        <nav
          aria-label="Alt Menü"
          className="fixed bottom-0 inset-x-0 z-30 border-t celestial-glass pb-safe"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="max-w-md mx-auto px-4 pt-2 flex items-center justify-around">
            <NavTab
              href="/"
              active={pathname === "/"}
              icon={<Home className="w-5 h-5" />}
              label="Ana Sayfa"
              onTap={() => triggerTapFeedback(soundAndHaptics)}
            />
            <NavTab
              href="/gunun-karti"
              active={pathname.startsWith("/gunun-karti")}
              icon={<Sparkles className="w-5 h-5" />}
              label="Günün Kartı"
              onTap={() => triggerTapFeedback(soundAndHaptics)}
            />
            <NavTab
              href="/ayarlar"
              active={pathname.startsWith("/ayarlar")}
              icon={<Settings className="w-5 h-5" />}
              label="Ayarlar"
              onTap={() => triggerTapFeedback(soundAndHaptics)}
            />
          </div>
        </nav>
      )}
    </div>
  );
}

function NavTab({
  href,
  active,
  icon,
  label,
  onTap,
}: {
  href: string;
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onTap: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onTap}
      className="flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-colors"
      style={{
        color: active ? "var(--accent-gold)" : "var(--text-secondary)",
      }}
    >
      <div
        className="px-3 py-1 rounded-full transition-colors"
        style={{
          backgroundColor: active ? "var(--accent-soft)" : "transparent",
        }}
      >
        {icon}
      </div>
      <span className="text-[11px] font-medium">{label}</span>
    </Link>
  );
}
