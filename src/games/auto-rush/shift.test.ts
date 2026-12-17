import { describe, expect, it } from "vitest";
import { advance, loadStage, rides, saveKey } from "./shift";
import { GameMap, stepCar } from "./shared";

const map: GameMap = {
  tile: 100, roadTiles: 100, roadCols: [0], roadRows: [0], width: 10000, height: 10000,
  blocks: [], stops: [], buses: [],
};
function drive(ride: number, throttle: number, frames: number, fps = 60, brake = false, s = 0) {
  const car = { ride, x: 5000, y: 5000, a: 0, s, steer: 0, stunnedUntil: 0, busGraceUntil: 0, carGraceUntil: 0 };
  for (let i = 0; i < frames; i++) stepCar(car, { throttle, steer: 0, brake }, map, false, i * 1000 / fps, 1 / fps);
  return car;
}
describe("Auto Rush", () => {
  it.each(rides.map((r, index) => [index, r.top]))("limits vehicle %i", (index, top) => {
    expect(drive(index, 1, 600).s).toBe(top);
  });
  it("brakes in either direction without changing gear", () => {
    for (const speed of [-80, 230]) expect(Math.abs(drive(1, 1, 120, 60, true, speed).s)).toBe(0);
  });
  it("keeps acceleration consistent at different frame rates", () => {
    expect(Math.abs(drive(0, 1, 30, 30).x - drive(0, 1, 120, 120).x)).toBeLessThan(3);
  });
  it("requires the right ride for each chapter and stops at the finale", () => {
    expect([2,0,0,2,1,2,2].reduce(advance,0)).toBe(3);
    expect(advance(0,1)).toBe(0);
  });
  it("restores progress and recovers from invalid saves", () => {
    localStorage.setItem(saveKey,"2");
    expect(loadStage()).toBe(2);
    localStorage.setItem(saveKey,"-1");
    expect(loadStage()).toBe(0);
    localStorage.removeItem(saveKey);
  });
});
