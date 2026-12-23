import { centerNow, weekdayOf } from "./centerTime";

// 10:30 on Saturday 19 Dec in Sydney, 17:30 on Friday 18 Dec in Dallas.
const MOMENT = new Date("2026-12-18T23:30:00Z");

test("each centre has its own date and time", () => {
  expect(centerNow("Australia/Sydney", MOMENT)).toEqual({ date: "2026-12-19", time: "10:30" });
  expect(centerNow("Australia/Melbourne", MOMENT)).toEqual({ date: "2026-12-19", time: "10:30" });
  expect(centerNow("America/Chicago", MOMENT)).toEqual({ date: "2026-12-18", time: "17:30" });
});

test("a missing or unknown timezone falls back to Sydney", () => {
  expect(centerNow(undefined, MOMENT).date).toBe("2026-12-19");
  expect(centerNow("Not/AZone", MOMENT).date).toBe("2026-12-19");
});

test("the weekday of a date doesn't depend on the device", () => {
  expect(weekdayOf("2026-12-19")).toBe("Saturday");
});
