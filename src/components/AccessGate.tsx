"use client";

import React, { useState } from "react";
import { Lock, Sparkles } from "lucide-react";
import { SunMoonEmblem } from "./CelestialArtwork";

interface AccessGateProps {
  onSuccess: () => void;
}

export function AccessGate({ onSuccess }: AccessGateProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || loading) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim() }),
      });
      const data = (await res.json()) as { authorized?: boolean; error?: string };
      if (!res.ok || !data.authorized) {
        setError(data.error || "Davet kodu doğrulanamadı.");
        return;
      }
      onSuccess();
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar dene.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="w-full max-w-sm celestial-surface rounded-3xl p-6 text-center space-y-5">
        <div className="flex justify-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center border"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <SunMoonEmblem className="w-11 h-11" />
          </div>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold font-serif-celestial gold-gradient-text">
            Ay & Güneş Tarot
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Bu özel alan yalnızca davet kodu olan yakın arkadaşlar için açıktır.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-left">
          <label className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
            Davet Kodu
          </label>
          <div className="relative">
            <Lock
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: "var(--accent-gold)" }}
            />
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Kodunu gir..."
              autoFocus
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none border transition-colors"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            />
          </div>

          {error && (
            <p className="text-xs text-rose-400 font-medium">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 gold-pill-btn disabled:opacity-50 transition-opacity cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {loading ? "Doğrulanıyor..." : "Giriş Yap"}
          </button>
        </form>
      </div>
    </div>
  );
}
