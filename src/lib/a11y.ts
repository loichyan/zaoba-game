import type { KeyboardEvent } from 'react';

export function handleRovingKeyDown(
  event: KeyboardEvent<HTMLElement>,
  index: number,
  count: number,
  select: (next: number) => void,
): void {
  if (count < 2) return;
  let next: number | null = null;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = count - 1;
  if (next === null) return;
  event.preventDefault();
  select(next);
  const group = event.currentTarget.parentElement;
  window.requestAnimationFrame(() => {
    group?.querySelectorAll<HTMLElement>('[role="tab"], [role="radio"]')[next]?.focus();
  });
}
