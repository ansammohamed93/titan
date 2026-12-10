import { definePalette } from './palette.js';

export function palette(c) {
  const { field, band, ground, horizon, mass, rim, accent, hot, shadow, dark = false } = c;
  return definePalette({
    line: c.line ?? '#ffffff', lineDim: c.dim ?? '#ced7da',
    face: mass, faceRim: rim, warm: accent, warmHot: hot, water: accent,
    skyBase: field, skyBand: band, glow: hot, glowDir: [-.75, .02, .4], glowPower: .28,
    groundNear: ground, groundFar: horizon, groundLightSide: .26,
    shadowColor: shadow, shadowAlpha: dark ? .36 : .20,
    gridColor: '#ffffff', gridOpacity: 0, clear: field,
    exposure: dark ? 1.02 : 1.04,
    bloom: { strength: dark ? .44 : .31, radius: .23, threshold: dark ? .64 : .74 },
    grade: { vignette: dark ? .14 : .065, grain: .004 },
  });
}
