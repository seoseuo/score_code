import { useSyncExternalStore } from "react";

// Keep in step with the 800px / 801px breakpoints in src/styles.
export const MOBILE_QUERY = "(max-width: 800px)";

export const isMobileViewport = () => window.matchMedia(MOBILE_QUERY).matches;

function subscribe(callback) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function useMobileViewport() {
  return useSyncExternalStore(subscribe, isMobileViewport);
}
