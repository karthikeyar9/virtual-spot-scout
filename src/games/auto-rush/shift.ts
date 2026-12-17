export const rides = [
  { name: "Auto", top: 250, power: 158, turn: 2.65, length: 2.92 },
  { name: "City", top: 285, power: 135, turn: 2.25, length: 3.9 },
  { name: "Tourer", top: 315, power: 119, turn: 2, length: 4.1 },
];

export const chapters = [
  { title: "The last show", line: "Asha’s cinema closes tonight. Take a fare in the Auto to fund one last screening.", ride: 0 },
  { title: "A reel turns up", line: "A projectionist found Dad’s lost film. Finish a City fare to bring it back.", ride: 1 },
  { title: "House lights", line: "Mum still hasn’t seen the ending. Take one last fare in the Tourer to get her there.", ride: 2 },
  { title: "Sold out", line: "Mum hears Dad’s voice as the credits roll. Asha adds a midnight show. Keep driving for tips.", ride: null },
];

export function advance(stage: number, ride: number) {
  return chapters[stage]?.ride === ride ? stage + 1 : stage;
}

export const saveKey = "auto-rush.last-show.v1";
export function loadStage() {
  try {
    const stage = Number(localStorage.getItem(saveKey));
    if (Number.isInteger(stage) && chapters[stage]) return stage;
  } catch { /* Storage can be unavailable in private windows. */ }
  return 0;
}
