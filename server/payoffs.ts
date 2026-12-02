import type { PayoffMatrix, PayoffPreset, RoleType } from './types.js';

export const TEACHING_PAYOFFS: PayoffMatrix = {
  L: { attendCalled: 7, attendSafe: 3, skipCalled: -5, skipSafe: 5 },
  H: { attendCalled: 4, attendSafe: 0, skipCalled: -5, skipSafe: 5 },
};

export const FUN_PAYOFFS: PayoffMatrix = {
  L: { attendCalled: 4, attendSafe: 0, skipCalled: -6, skipSafe: 8 },
  H: { attendCalled: 2, attendSafe: -2, skipCalled: -6, skipSafe: 10 },
};

export const PAYOFF_PRESETS: Record<Exclude<PayoffPreset, 'custom'>, PayoffMatrix> = {
  teaching: TEACHING_PAYOFFS,
  fun: FUN_PAYOFFS,
};

export const PAYOFF_PRESET_IDS: PayoffPreset[] = ['teaching', 'fun', 'custom'];
export const CUSTOM_PAYOFF_MIN = -20;
export const CUSTOM_PAYOFF_MAX = 20;

export const THRESHOLDS: Record<RoleType, number> = { L: 1 / 7, H: 5 / 14 };

export function clonePayoffMatrix(matrix: PayoffMatrix): PayoffMatrix {
  return {
    L: { ...matrix.L },
    H: { ...matrix.H },
  };
}

export function attendPayoff(matrix: PayoffMatrix, type: RoleType, called: boolean): number {
  return called ? matrix[type].attendCalled : matrix[type].attendSafe;
}

export function skipPayoff(matrix: PayoffMatrix, type: RoleType, called: boolean): number {
  return called ? matrix[type].skipCalled : matrix[type].skipSafe;
}
