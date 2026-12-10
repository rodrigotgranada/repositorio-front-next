const PT_BR_LOCALE = "pt-BR";

export function formatUtcDatePtBr(isoUtc: string | null | undefined): string {
  if (!isoUtc) {
    return "";
  }
  const date = new Date(isoUtc);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat(PT_BR_LOCALE, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatUtcMonthYearPtBr(isoUtc: string | null | undefined): string {
  if (!isoUtc) {
    return "";
  }
  const date = new Date(isoUtc);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat(PT_BR_LOCALE, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatPeriodPtBr(
  startIso: string,
  endIso: string | null | undefined,
  current: boolean,
  currentLabel = "Atual"
): string {
  const start = formatUtcMonthYearPtBr(startIso);
  if (!start) {
    return "";
  }
  if (current || !endIso) {
    return `${start} — ${currentLabel}`;
  }
  const end = formatUtcMonthYearPtBr(endIso);
  return end ? `${start} — ${end}` : start;
}
