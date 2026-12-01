import type { RoleType } from './types.js';

export const COSTS: Record<RoleType, number> = { H: 6, L: 3 };
export const THRESHOLDS: Record<RoleType, number> = { L: 1 / 7, H: 5 / 14 };
export const ATTEND_CALLED = 10;
export const ATTEND_SAFE = 6;
export const SKIP_CALLED = -5;
export const SKIP_SAFE = 5;

export function attendPayoff(type: RoleType, called: boolean): number {
  return (called ? ATTEND_CALLED : ATTEND_SAFE) - COSTS[type];
}

export function skipPayoff(called: boolean): number {
  return called ? SKIP_CALLED : SKIP_SAFE;
}
