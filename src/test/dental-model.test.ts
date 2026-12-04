import { describe, expect, it } from "vitest";
import { model, paperModel } from "@/components/dental/model";

describe("dental model()", () => {
  it("matches the brief's savings math at defaults", () => {
    const r = model({ claims: 360, pay: 145, hrs: 6, rate: 21, days: 30 });
    expect(r.postToday).toBe(6 * 52 * 21);
    expect(r.postWith).toBe(r.postToday * 0.5);
    expect(r.daily).toBeCloseTo((360 * 145) / 30);
    expect(r.tied).toBeCloseTo(r.daily * 30);
    expect(r.tiedWith).toBeCloseTo(r.daily);
    expect(r.freed).toBeCloseTo(r.daily * 29);
  });
  it("never returns negative freed cash", () => {
    expect(model({ claims: 100, pay: 100, hrs: 0, rate: 21, days: 0 }).freed).toBe(0);
  });
});

describe("dental paperModel()", () => {
  it("matches the brief's paper math at defaults", () => {
    const r = paperModel({ paper: 150, paperMin: 10, letters: 40, letterMin: 6, eraEx: 80, eraExMin: 4, rate: 21 });
    const hrs = (150 * 10 + 40 * 6 + 80 * 4) / 60;
    expect(r.hrs).toBeCloseTo(hrs);
    expect(r.cost).toBeCloseTo(hrs * 21 * 12);
    expect(r.fte).toBeCloseTo((hrs * 0.5 * 12) / 2080);
  });
});
