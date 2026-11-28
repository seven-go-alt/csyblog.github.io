"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useHydrated } from "@/lib/use-hydrated";

/**
 * giscus comments (GitHub Discussions powered).
 *
 * Setup (one-time, repo admin):
 *   1. Enable Discussions on the GitHub repo.
 *   2. Install the giscus app: https://github.com/apps/giscus
 *   3. Get the values at https://giscus.app — repoId and categoryId
 *      (category: pick an "Announcements"-type category so only maintainers
 *      can open threads; everyone can still reply).
 *   4. Done — the IDs are committed below as defaults (they are public
 *      identifiers; giscus.app sends them to every browser anyway).
 *      NEXT_PUBLIC_GISCUS_REPO_ID / NEXT_PUBLIC_GISCUS_CATEGORY_ID can
 *      still override them if the comments ever move to another repo.
 *
 * IMPORTANT: these defaults assume the giscus app is authorised on the
 * repository (steps 1–2). If Discussions or the app is ever removed,
 * delete the DEFAULT_* values below (or the component) to turn the
 * comment section off.
 */

// Public identifiers (giscus.app sends them to the browser anyway).
const DEFAULT_REPO_ID = "R_kgDONXx0uA";
const DEFAULT_CATEGORY_ID = "DIC_kwDONXx0uM4DMGzZ";

export function GiscusComments() {
  const mounted = useHydrated();
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const postedRef = useRef(false);

  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID || DEFAULT_REPO_ID;
  const categoryId =
    process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || DEFAULT_CATEGORY_ID;

  useEffect(() => {
    if (!mounted || !repoId || !categoryId || !containerRef.current) return;
    // giscus replaces its own iframe content; don't re-post on theme toggles
    if (postedRef.current) return;
    postedRef.current = true;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", "seven-go-alt/csyblog.github.io");
    script.setAttribute("data-repo-id", repoId);
    script.setAttribute("data-category", "Announcements");
    script.setAttribute("data-category-id", categoryId);
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "1");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    // giscus theme is set once at load; visitors switching theme mid-page
    // will get a consistent-looking box either way.
    script.setAttribute("data-theme", resolvedTheme === "dark" ? "dark" : "light");
    script.setAttribute("data-lang", "zh-CN");

    containerRef.current.appendChild(script);
  }, [mounted, repoId, categoryId, resolvedTheme]);

  if (!mounted || !repoId || !categoryId) return null;

  return (
    <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">评论</h2>
      <div ref={containerRef} />
    </div>
  );
}
