import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const REORDER_LABELS = {
  moveUp: "Move goal up",
  moveDown: "Move goal down",
  dragHandle: "Drag to reorder",
} as const;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
