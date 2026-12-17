"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export interface AppSettings {
  theme: ThemePreference;
  soundAndHaptics: boolean;
  allowReversed: boolean;
  dailyReminderEnabled: boolean;
  dailyReminderTime: string;
}

interface SettingsContextValue extends AppSettings {
  resolvedTheme: ResolvedTheme;
  hydrated: boolean;
  setTheme: (theme: ThemePreference) => void;
  toggleQuickTheme: () => void;
  setSoundAndHaptics: (enabled: boolean) => void;
  toggleSoundAndHaptics: () => void;
  setAllowReversed: (enabled: boolean) => void;
  setDailyReminderEnabled: (enabled: boolean) => void;
  setDailyReminderTime: (time: string) => void;
}

const STORAGE_KEY = "ay_gunes_tarot_settings_v1";

const DEFAULT_SETTINGS: AppSettings = {
  theme: "dark",
  soundAndHaptics: true,
  allowReversed: true,
  dailyReminderEnabled: false,
  dailyReminderTime: "09:00",
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>("dark");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AppSettings>;
        setSettings((prev) => ({
          ...prev,
          ...parsed,
        }));
      }
    } catch {
      // Ignore storage read error
    }

    const media = window.matchMedia("(prefers-color-scheme: light)");
    setSystemTheme(media.matches ? "light" : "dark");

    const listener = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? "light" : "dark");
    };
    media.addEventListener("change", listener);
    setHydrated(true);
    return () => media.removeEventListener("change", listener);
  }, []);

  const resolvedTheme: ResolvedTheme =
    settings.theme === "system" ? systemTheme : settings.theme;

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.setAttribute("data-theme", resolvedTheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolvedTheme === "dark" ? "#0C1021" : "#FBF8F2");
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore quota error
    }
  }, [settings, resolvedTheme, hydrated]);

  const update = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const value: SettingsContextValue = {
    ...settings,
    resolvedTheme,
    hydrated,
    setTheme: (theme) => update({ theme }),
    toggleQuickTheme: () =>
      update({ theme: resolvedTheme === "dark" ? "light" : "dark" }),
    setSoundAndHaptics: (soundAndHaptics) => update({ soundAndHaptics }),
    toggleSoundAndHaptics: () =>
      update({ soundAndHaptics: !settings.soundAndHaptics }),
    setAllowReversed: (allowReversed) => update({ allowReversed }),
    setDailyReminderEnabled: (dailyReminderEnabled) =>
      update({ dailyReminderEnabled }),
    setDailyReminderTime: (dailyReminderTime) => update({ dailyReminderTime }),
  };

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be used inside SettingsProvider");
  }
  return ctx;
}
