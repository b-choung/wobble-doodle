const formatter = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "UTC" });

/** Formats a validated "YYYY-MM-DD" string, e.g. "2026년 12월 7일". */
export function formatDate(date: string): string {
  return formatter.format(new Date(`${date}T00:00:00Z`));
}
