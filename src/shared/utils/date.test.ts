import { formatPeriodPtBr, formatUtcDatePtBr, formatUtcMonthYearPtBr } from "./date";

describe("date utils", () => {
  it("formats valid UTC ISO dates to pt-BR", () => {
    expect(formatUtcDatePtBr("2025-03-15T12:00:00Z")).toBe("15/03/2025");
    expect(formatUtcMonthYearPtBr("2025-03-15T12:00:00Z")).toContain("2025");
  });

  it("handles null or invalid dates safely", () => {
    expect(formatUtcDatePtBr(null)).toBe("");
    expect(formatUtcDatePtBr("invalid-date")).toBe("");
    expect(formatUtcMonthYearPtBr(undefined)).toBe("");
  });

  it("formats periods for current and finished ranges", () => {
    expect(formatPeriodPtBr("2024-01-01T00:00:00Z", null, true)).toContain("Atual");
    expect(formatPeriodPtBr("2024-01-01T00:00:00Z", "2025-06-01T00:00:00Z", false)).toContain("2025");
    expect(formatPeriodPtBr("invalid", null, true)).toBe("");
  });
});
