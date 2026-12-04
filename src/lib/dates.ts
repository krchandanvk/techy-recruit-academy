// All dates shown to people are in India time. Servers run in UTC, so a
// payment at 12:30 AM IST would otherwise show as the previous day.
const TZ = "Asia/Kolkata";

/** 5 Dec 2026 */
export const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: TZ });

/** 5 Dec 2026, 12:24 am */
export const fmtDateTime = (d: Date) =>
  d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: TZ });
