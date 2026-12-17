export function downloadDailyReminderIcs(timeStr: string) {
  const [hourRaw, minRaw] = timeStr.split(":");
  const hour = String(Math.min(23, Math.max(0, Number(hourRaw) || 9))).padStart(2, "0");
  const minute = String(Math.min(59, Math.max(0, Number(minRaw) || 0))).padStart(2, "0");

  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");

  const dtStart = `${yyyy}${mm}${dd}T${hour}${minute}00`;
  const endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Number(hour), Number(minute) + 10);
  const endHour = String(endDate.getHours()).padStart(2, "0");
  const endMin = String(endDate.getMinutes()).padStart(2, "0");
  const dtEnd = `${yyyy}${mm}${dd}T${endHour}${endMin}00`;

  const uid = `ay-gunes-tarot-daily-${yyyy}${mm}${dd}@tarot.local`;
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ay ve Gunes Tarot//Gunluk Hatirlatici//TR",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${yyyy}${mm}${dd}T000000Z`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    "RRULE:FREQ=DAILY",
    "SUMMARY:Ay & Güneş Tarot — Günün Kartını Çek",
    "DESCRIPTION:Bugünün rehberlik kartını görmek için Ay & Güneş Tarot uygulamasını aç.",
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Günün Tarot kartı seni bekliyor.",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ay-gunes-gunluk-tarot.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
