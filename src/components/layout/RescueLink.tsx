"use client";

import { useEffect } from "react";
import { BASE_PATH, sitePath } from "@/lib/utils";

/** The working address for a broken one, or "" when there is none. */
function workingAddress(path: string, query: string): string {
  const page = sitePath(path);
  // A project added after the last deploy has no page of its own yet, but the details page can show it
  const project = page.match(/^\/projects\/([^/]+)\/?$/);
  if (project) return `${BASE_PATH}/projects/project-details/?id=${project[1]}`;
  // The old sign in redirect wrote the base path twice, and such links may be bookmarked
  return path.startsWith(`${BASE_PATH}${BASE_PATH}`) ? `${BASE_PATH}${page}${query}` : "";
}

/** Sits on the 404 page and forwards links that are known to be broken. */
export default function RescueLink() {
  useEffect(() => {
    const target = workingAddress(window.location.pathname, window.location.search);
    if (target) window.location.replace(target);
  }, []);
  return null;
}
