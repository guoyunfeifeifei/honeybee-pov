// Storyboard data for the 24 s square film. Pure data: safe to import from browser or Node tools.
export const FILM = {
  title: 'APIS — Honeybee POV',
  duration: 24.0,
  fps: 24,
  width: 1080,
  height: 1080,
  shots: [
    {
      id: 'first-light', label: 'First Light', start: 0.0, end: 3.0,
      scene: 'hive', chapter: 'hive', p0: 0.22, p1: 0.40, vision: 'natural', variant: 'title',
      overlayIn: [0.16, 0.54], overlayOut: [0.83, 0.98], top: false,
    },
    {
      id: 'way-out', label: 'The Way Out', start: 3.0, end: 5.25,
      scene: 'hive', chapter: 'hive', p0: 0.76, p1: 0.992, vision: 'natural',
      kicker: 'AMBER TO GOLD', title: 'The Way Out', sub: 'WARM WAX · LIQUID GOLD · ONE BRIGHT DOORWAY',
      overlayIn: [0.16, 0.36], overlayOut: [0.62, 0.78], top: true, topRight: '01 — THE HIVE',
    },
    {
      id: 'lift-off', label: 'Lift-off', start: 5.25, end: 7.75,
      scene: 'meadow', chapter: 'meadow', p0: 0.04, p1: 0.35, vision: 'natural',
      kicker: 'FIRST BREATH OF AIR', title: 'Lift-off', sub: 'GRASS BECOMES FOREST',
      overlayIn: [0.28, 0.48], overlayOut: [0.78, 0.94], top: true, topRight: '02 — THE MEADOW',
    },
    {
      id: 'different-sky', label: 'A Different Sky', start: 7.75, end: 10.5,
      scene: 'meadow', chapter: 'meadow', p0: 0.35, p1: 0.55, vision: 'compound',
      kicker: 'COMPOUND VISION', title: 'A Different Sky', sub: 'ULTRAVIOLET · BLUE · GREEN — A WORLD WITHOUT RED',
      overlayIn: [0.16, 0.34], overlayOut: [0.80, 0.95], top: true, topRight: 'COMPOUND EYES',
    },
    {
      id: 'landing', label: 'The Landing', start: 10.5, end: 13.25,
      scene: 'meadow', chapter: 'sunflower', p0: 0.075, p1: 0.285, vision: 'natural',
      kicker: 'THE APPROACH', title: 'The Landing', sub: 'HOVER · TOUCH DOWN · HOLD ON',
      overlayIn: [0.14, 0.34], overlayOut: [0.80, 0.95], top: true, topRight: '03 — THE SUNFLOWER',
    },
    {
      id: 'golden-angle', label: '137.5°', start: 13.25, end: 16.25,
      scene: 'meadow', chapter: 'sunflower', p0: 0.545, p1: 0.735, vision: 'natural', stat: true,
      kicker: 'THE GOLDEN ANGLE', title: '137.5°', sub: '1,900 DISC FLORETS · ONE SPIRAL OF GOLD',
      overlayIn: [0.16, 0.36], overlayOut: [0.82, 0.96], top: true, topRight: '03 — THE SUNFLOWER',
    },
    {
      id: 'homecoming', label: 'Homecoming', start: 16.25, end: 19.0,
      scene: 'hive', chapter: 'honey', p0: 0.11, p1: 0.41, vision: 'natural',
      kicker: 'AMBER, CELL BY CELL', title: 'Homecoming', sub: 'CARRY THE EVENING HOME',
      overlayIn: [0.14, 0.34], overlayOut: [0.80, 0.95], top: true, topRight: '04 — HONEY LIGHT',
    },
    {
      id: 'waggle', label: 'The Waggle Dance', start: 19.0, end: 21.5,
      scene: 'hive', chapter: 'honey', p0: 0.555, p1: 0.668, vision: 'natural',
      kicker: 'A LIVING MAP', title: 'Written in Motion', sub: 'ANGLE AND DURATION ENCODE DIRECTION AND DISTANCE', targetShift: [0, -0.011, 0],
      overlayIn: [0.16, 0.36], overlayOut: [0.80, 0.95], top: true, topRight: 'THE WAGGLE DANCE',
    },
    {
      id: 'end-card', label: 'Honey Light', start: 21.5, end: 24.0,
      scene: 'hive', chapter: 'honey', p0: 0.79, p1: 0.955, vision: 'natural', variant: 'end',
      overlayIn: [0.08, 0.36], overlayOut: null, top: false,
    },
  ],
};
