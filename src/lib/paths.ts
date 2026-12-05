/**
 * The site is served from the root of a custom domain, or from /my-digital-hub/ on GitHub Pages.
 * Root-absolute paths like "/projects/x.jpg" break on GitHub Pages, so build every link to a file
 * in `public/` with `publicUrl` instead.
 */
export const BASE_PATH = window.location.hostname === "vtmhieu.github.io" ? "/my-digital-hub" : "";

/** URL for a file in `public/`, e.g. publicUrl("projects/diagram.jpg"). */
export const publicUrl = (path: string) => `${BASE_PATH}/${path.replace(/^\/+/, "")}`;
