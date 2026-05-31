import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getImageSrc(image: any): string {
  if (!image) return "";
  if (typeof image === "string") return image;
  return image.src || "";
}
