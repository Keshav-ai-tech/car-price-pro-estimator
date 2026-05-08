import { useEffect } from "react";

export const useCanonical = (path: string) => {
  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://carpricepro.in";
    const href = `${origin}${path}`;

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);

    return () => {
      // Cleanup: if this component unmounts, we could remove the tag,
      // but in a SPA the next page will overwrite it immediately.
      // Leave it to avoid flicker during transitions.
    };
  }, [path]);
};
