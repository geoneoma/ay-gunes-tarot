"use client";

import React, { useEffect, useState } from "react";
import {
  Bell,
  CalendarPlus,
  CheckCircle2,
  Monitor,
  Moon,
  RotateCw,
  Send,
  ShieldCheck,
  Smartphone,
  Sun,
  Volume2,
} from "lucide-react";
import { ThemePreference, useSettings } from "@/context/SettingsContext";
import { triggerTapFeedback } from "@/lib/feedback";
import { downloadDailyReminderIcs } from "@/lib/ics";

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

interface PushConfigStatus {
  vapidPublicKey: string | null;
  backgroundPushReady: boolean;
}

export default function SettingsPage() {
  const {
    theme,
    setTheme,
    soundAndHaptics,
    setSoundAndHaptics,
    allowReversed,
    setAllowReversed,
    dailyReminderEnabled,
    setDailyReminderEnabled,
    dailyReminderTime,
    setDailyReminderTime,
  } = useSettings();

  const [pushConfig, setPushConfig] = useState<PushConfigStatus | null>(null);
  const [pushMessage, setPushMessage] = useState<string | null>(null);
  const [pushBusy, setPushBusy] = useState(false);
  const [isIosNotStandalone, setIsIosNotStandalone] = useState(false);

  useEffect(() => {
    fetch("/api/push/config")
      .then((res) => res.json())
      .then((data: PushConfigStatus) => setPushConfig(data))
      .catch(() => {});

    const ua = navigator.userAgent || "";
    const isIos = /iPad|iPhone|iPod/.test(ua);
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsIosNotStandalone(isIos && !isStandalone);
  }, []);

  const handleThemeSelect = (choice: ThemePreference) => {
    triggerTapFeedback(soundAndHaptics);
    setTheme(choice);
  };

  const syncPushSubscription = async (
    enable: boolean,
    time: string
  ): Promise<void> => {
    setPushMessage(null);
    if (!enable) {
      setDailyReminderEnabled(false);
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        const sub = await reg?.pushManager.getSubscription();
        if (sub) {
          await fetch("/api/push/subscribe", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ endpoint: sub.endpoint }),
          }).catch(() => {});
          await sub.unsubscribe().catch(() => {});
        }
      }
      setPushMessage("Günlük hatırlatma kapatıldı.");
      return;
    }

    setPushBusy(true);
    try {
      if (typeof Notification !== "undefined") {
        const perm = await Notification.requestPermission();
        if (perm !== "granted") {
          setDailyReminderEnabled(false);
          setPushMessage(
            "Bildirim izni verilmedi. Tarayıcı ayarlarından izin verebilir veya alttan takvim hatırlatıcısı ekleyebilirsin."
          );
          return;
        }
      }

      setDailyReminderEnabled(true);

      if (
        pushConfig?.backgroundPushReady &&
        pushConfig.vapidPublicKey &&
        "serviceWorker" in navigator &&
        "PushManager" in window
      ) {
        const reg = await navigator.serviceWorker.ready;
        let sub = await reg.pushManager.getSubscription();
        if (!sub) {
          const appKey = urlBase64ToUint8Array(pushConfig.vapidPublicKey);
          sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: appKey.buffer as ArrayBuffer,
          });
        }

        const res = await fetch("/api/push/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subscription: sub.toJSON(),
            time,
            tzOffsetMinutes: new Date().getTimezoneOffset(),
          }),
        });
        if (res.ok) {
          setPushMessage(
            `Arka plan Web Push bildirimleri ${time} için aktifleştirildi.`
          );
          return;
        }
      }

      setPushMessage(
        "Uygulama içi hatırlatma açık. Telefon kapalıyken kesin alarm için aşağıdaki 'Takvime Günlük Ekle' düğmesini kullanabilirsin."
      );
    } catch {
      setPushMessage(
        "Bildirim aboneliği kurulamadı; takvim hatırlatıcısı (.ics) ile günlük alarm kurabilirsin."
      );
    } finally {
      setPushBusy(false);
    }
  };

  const handleTestPush = async () => {
    triggerTapFeedback(soundAndHaptics);
    setPushBusy(true);
    setPushMessage(null);
    try {
      if (
        pushConfig?.backgroundPushReady &&
        "serviceWorker" in navigator &&
        "PushManager" in window
      ) {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        if (sub) {
          const res = await fetch("/api/push/test", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ subscription: sub.toJSON() }),
          });
          if (res.ok) {
            setPushMessage("Test Web Push bildirimi gönderildi!");
            return;
          }
        }
      }

      if (
        typeof Notification !== "undefined" &&
        Notification.permission === "granted"
      ) {
        const reg = await navigator.serviceWorker?.getRegistration();
        if (reg) {
          await reg.showNotification("Ay & Güneş Tarot • Test", {
            body: "Günün kartı bildirimin sorunsuz çalışıyor.",
            icon: "/icons/icon-192.png",
          });
          setPushMessage("Yerel test bildirimi gönderildi.");
          return;
        }
      }
      setPushMessage("Test için önce yukarıdan bildirim iznini açmalısın.");
    } finally {
      setPushBusy(false);
    }
  };

  return (
    <div className="px-4 pt-5 pb-8 space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold font-serif-celestial gold-gradient-text">
          Ayarlar
        </h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Tema, ses, ters kartlar ve günlük hatırlatma tercihlerin.
        </p>
      </div>

      {/* Theme Selector */}
      <section className="celestial-surface rounded-2xl p-4 space-y-3">
        <div className="space-y-0.5">
          <h2 className="text-sm font-semibold">Görünüm ve Tema</h2>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Alacakaranlık Kadifesi veya Göksel İkilik arasında geçiş yap.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            {
              id: "dark" as const,
              label: "Karanlık",
              sub: "Kadife",
              icon: <Moon className="w-4 h-4" />,
            },
            {
              id: "light" as const,
              label: "Açık",
              sub: "Göksel",
              icon: <Sun className="w-4 h-4" />,
            },
            {
              id: "system" as const,
              label: "Sistem",
              sub: "Otomatik",
              icon: <Monitor className="w-4 h-4" />,
            },
          ].map((item) => {
            const active = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleThemeSelect(item.id)}
                className="p-3 rounded-xl border flex flex-col items-center gap-1 text-center transition-all cursor-pointer"
                style={{
                  backgroundColor: active
                    ? "var(--accent-soft)"
                    : "var(--bg-elevated)",
                  borderColor: active
                    ? "var(--accent-gold)"
                    : "var(--border-subtle)",
                  color: active ? "var(--accent-gold)" : "var(--text-primary)",
                }}
              >
                {item.icon}
                <span className="text-xs font-semibold">{item.label}</span>
                <span
                  className="text-[10px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.sub}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sound & Haptics + Reversed Cards */}
      <section className="celestial-surface rounded-2xl divide-y divide-[var(--border-subtle)]">
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Volume2
              className="w-5 h-5 mt-0.5 shrink-0"
              style={{ color: "var(--accent-gold)" }}
            />
            <div>
              <div className="text-sm font-semibold">Ses ve Titreşim</div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Kart seçimi ve açılış efektlerini tek tuşla aç veya kapat.
              </div>
            </div>
          </div>
          <ToggleSwitch
            checked={soundAndHaptics}
            onChange={(next) => {
              setSoundAndHaptics(next);
              if (next) triggerTapFeedback(true);
            }}
            label="Ses ve titreşim"
          />
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <RotateCw
              className="w-5 h-5 mt-0.5 shrink-0"
              style={{ color: "var(--accent-gold)" }}
            />
            <div>
              <div className="text-sm font-semibold">
                Dijital Çekimde Ters Kartlar
              </div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Açıkken dijital açılımlarda kartlar ters (baş aşağı) gelebilir.
              </div>
            </div>
          </div>
          <ToggleSwitch
            checked={allowReversed}
            onChange={(next) => {
              triggerTapFeedback(soundAndHaptics);
              setAllowReversed(next);
            }}
            label="Ters kart desteği"
          />
        </div>
      </section>

      {/* Daily Reminder & Hybrid Web Push */}
      <section className="celestial-surface rounded-2xl p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Bell
              className="w-5 h-5 mt-0.5 shrink-0"
              style={{ color: "var(--accent-gold)" }}
            />
            <div>
              <div className="text-sm font-semibold">
                Günün Kartı Hatırlatması
              </div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Seçtiğin saatte günlük tarot hatırlatıcısı.
              </div>
            </div>
          </div>
          <ToggleSwitch
            checked={dailyReminderEnabled}
            disabled={pushBusy}
            onChange={(next) => {
              triggerTapFeedback(soundAndHaptics);
              syncPushSubscription(next, dailyReminderTime);
            }}
            label="Günlük hatırlatma"
          />
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <label
            htmlFor="reminder-time"
            className="text-xs font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            Hatırlatma Saati
          </label>
          <input
            id="reminder-time"
            type="time"
            value={dailyReminderTime}
            onChange={(e) => {
              const newTime = e.target.value || "09:00";
              setDailyReminderTime(newTime);
              if (dailyReminderEnabled) {
                syncPushSubscription(true, newTime);
              }
            }}
            className="px-3 py-1.5 rounded-xl text-sm border outline-none"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          />
        </div>

        {isIosNotStandalone && (
          <div
            className="rounded-xl p-3 border text-xs flex items-start gap-2.5 leading-relaxed"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            <Smartphone
              className="w-4 h-4 mt-0.5 shrink-0"
              style={{ color: "var(--accent-gold)" }}
            />
            <span>
              <strong>iPhone (iOS 16.4+) İpucu:</strong> Arka plan Web Push
              bildirimleri için Safari’de Paylaş →{" "}
              <strong>Ana Ekrana Ekle</strong> adımını tamamlayıp uygulamayı ana
              ekrandan açmalısın.
            </span>
          </div>
        )}

        {pushMessage && (
          <div
            className="rounded-xl p-3 text-xs flex items-start gap-2"
            style={{
              backgroundColor: "var(--bg-elevated)",
              color: "var(--text-primary)",
            }}
          >
            <CheckCircle2
              className="w-4 h-4 mt-0.5 shrink-0"
              style={{ color: "var(--accent-gold)" }}
            />
            <span>{pushMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            disabled={pushBusy}
            onClick={handleTestPush}
            className="py-2.5 px-3 rounded-xl celestial-elevated text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" style={{ color: "var(--accent-gold)" }} />
            Test Bildirimi
          </button>

          <button
            type="button"
            onClick={() => {
              triggerTapFeedback(soundAndHaptics);
              downloadDailyReminderIcs(dailyReminderTime);
            }}
            className="py-2.5 px-3 rounded-xl celestial-elevated text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <CalendarPlus
              className="w-3.5 h-3.5"
              style={{ color: "var(--accent-gold)" }}
            />
            Takvime Ekle (.ics)
          </button>
        </div>
      </section>

      {/* Privacy & Deck Info */}
      <section className="celestial-surface rounded-2xl p-4 space-y-2">
        <div className="flex items-center gap-2">
          <ShieldCheck
            className="w-4 h-4 shrink-0"
            style={{ color: "var(--accent-gold)" }}
          />
          <h2 className="text-sm font-semibold">Gizlilik ve Deste Hakkında</h2>
        </div>
        <p
          className="text-xs leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          Bu uygulamada hiçbir tarot açılımı, soru veya fotoğraf veritabanına
          kaydedilmez; tüm oturum verileri yalnızca o anki oturum boyunca
          bellekte tutulur. Kart illüstrasyonları 1909 tarihli kamu malı
          klasik Rider–Waite–Smith (Pamela Colman Smith) destesidir.
        </p>
      </section>
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer disabled:opacity-50"
      style={{
        backgroundColor: checked ? "var(--accent-gold)" : "var(--bg-elevated)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      <div
        className={`w-5 h-5 rounded-full transition-transform ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
        style={{
          backgroundColor: checked ? "#0C1021" : "var(--text-secondary)",
        }}
      />
    </button>
  );
}
