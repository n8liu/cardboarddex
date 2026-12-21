export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette";

export function openCommandPalette(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT));
}
