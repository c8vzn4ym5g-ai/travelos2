export const TRAVELPAYOUTS_DRIVE_SCRIPT_ID = "travelpayouts-drive";
/**
 * The one Travelpayouts project this site is bound to: Travelos2-63r3
 * (source 550243, marker 750888). Rebound 2026-12-27 — the previous
 * emrldtp.cc scripts pointed at two other projects whose reports never
 * recorded this site's clicks. Both hosts now serve this project's script.
 */
export const TRAVELPAYOUTS_DRIVE_SCRIPT_URL = "https://tp-em.com/NTUwMjQz.js?t=550243";
/** Cloudflare workers.dev host: same Travelos2-63r3 project script. */
export const TRAVELPAYOUTS_DRIVE_SCRIPT_CLOUDFLARE_URL = TRAVELPAYOUTS_DRIVE_SCRIPT_URL;
/** Vercel cold-spare host: same Travelos2-63r3 project script. */
export const TRAVELPAYOUTS_DRIVE_SCRIPT_VERCEL_URL = TRAVELPAYOUTS_DRIVE_SCRIPT_URL;
export const TRAVELOS_DRIVE_SRC_ENV = "TRAVELOS_TRAVELPAYOUTS_DRIVE_SRC";
export const TRAVELOS_PATHNAME_HEADER = "x-travelos-pathname";

type DriveScriptOptions = {
  host?: string | null;
};

function normalizeHost(host: string | null | undefined) {
  const raw = host?.split(",")[0]?.trim().toLowerCase() ?? "";
  return raw.split(":")[0] ?? "";
}

function driveScriptFromEnv(raw: string | undefined) {
  const value = raw?.trim();
  if (!value) {
    return null;
  }

  if (value === "550243" || value.includes("NTUwMjQz") || value === TRAVELPAYOUTS_DRIVE_SCRIPT_URL) {
    return TRAVELPAYOUTS_DRIVE_SCRIPT_URL;
  }

  return null;
}

export function travelpayoutsDriveScriptUrl(options: DriveScriptOptions = {}) {
  const override = driveScriptFromEnv(process.env[TRAVELOS_DRIVE_SRC_ENV]);
  if (override) {
    return override;
  }

  const host = normalizeHost(options.host);
  if (host.endsWith(".vercel.app")) {
    return TRAVELPAYOUTS_DRIVE_SCRIPT_VERCEL_URL;
  }

  if (host.endsWith(".workers.dev")) {
    return TRAVELPAYOUTS_DRIVE_SCRIPT_CLOUDFLARE_URL;
  }

  if (process.env.VERCEL) {
    return TRAVELPAYOUTS_DRIVE_SCRIPT_VERCEL_URL;
  }

  return TRAVELPAYOUTS_DRIVE_SCRIPT_CLOUDFLARE_URL;
}

const privateDriveRoutes = [
  "/family",
  "/trips/write",
  "/trips/admin",
  "/trips/new",
  "/coffee/admin",
  "/coffee/new",
  "/admin",
  "/api",
] as const;

function normalizePathname(pathname: string) {
  const pathOnly = pathname.split("?")[0]?.split("#")[0] ?? pathname;
  if (pathOnly.length > 1 && pathOnly.endsWith("/")) {
    return pathOnly.slice(0, -1);
  }
  return pathOnly || "/";
}

function matchesRoute(pathname: string, route: string) {
  return pathname === route || pathname.startsWith(`${route}/`);
}

/**
 * Travelpayouts Drive (tp-em.com) patches <a href> / click handling and stays
 * in the persistent root layout after client navigations.
 *
 * Loaded on every public page since 2026-12-27 (previously /drive only):
 * Travelpayouts counts a "visitor" only on pages that carry its tools, and
 * locked programs (Booking.com, Agoda) unlock at 1,000 unique monthly
 * visitors — a /drive-only install could never reach that count. Private
 * family/editor surfaces stay excluded. Attribution does not depend on
 * Drive: every booking link is wrapped in a tp.media URL carrying this
 * project's marker (see lib/travelpayouts.ts).
 */
export function shouldLoadTravelpayoutsDrive(pathname: string | null | undefined) {
  if (!pathname) {
    return false;
  }

  const normalized = normalizePathname(pathname);
  if (privateDriveRoutes.some((route) => matchesRoute(normalized, route))) {
    return false;
  }

  return true;
}

export function pathnameFromRequestHeaders(headerStore: { get(name: string): string | null }) {
  const explicit = headerStore.get(TRAVELOS_PATHNAME_HEADER);
  if (explicit) {
    return normalizePathname(explicit);
  }

  const nextUrl = headerStore.get("next-url");
  if (nextUrl) {
    try {
      return normalizePathname(new URL(nextUrl, "http://localhost").pathname);
    } catch {
      if (nextUrl.startsWith("/")) {
        return normalizePathname(nextUrl);
      }
    }
  }

  const invokePath = headerStore.get("x-invoke-path") ?? headerStore.get("x-matched-path");
  if (invokePath) {
    return normalizePathname(invokePath.startsWith("/") ? invokePath : `/${invokePath}`);
  }

  return "";
}

export function travelpayoutsDriveScriptHtml(pathname: string | null | undefined, options: DriveScriptOptions = {}) {
  if (!shouldLoadTravelpayoutsDrive(pathname)) {
    return "";
  }

  const src = travelpayoutsDriveScriptUrl(options);
  return `<script async data-cfasync="false" data-no-defer="1" data-noptimize="1" data-wpfc-render="false" id="${TRAVELPAYOUTS_DRIVE_SCRIPT_ID}" seraph-accel-crit="1" src="${src}"></script>`;
}
