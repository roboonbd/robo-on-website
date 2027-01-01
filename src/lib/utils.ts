import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Same as `basePath` in next.config.ts. Next adds it to every link and router call by itself. */
export const BASE_PATH = "/robo-on-website";

/** A page of this site without the base path, ready for the router. Anything that is not one gives "". */
export function sitePath(path: string): string {
  let page = path;
  while (page === BASE_PATH || page.startsWith(`${BASE_PATH}/`)) page = page.slice(BASE_PATH.length) || "/";
  return /^\/(?![/\\])/.test(page) ? page : "";
}
