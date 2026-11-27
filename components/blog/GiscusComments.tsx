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
 *   4. Set NEXT_PUBLIC_GISCUS_REPO_ID and NEXT_PUBLIC_GISCUS_CATEGORY_ID
 *      in the Vercel project (and .env.local for local preview), then redeploy.
 *
 * IMPORTANT: only enable the env vars after step 2 (app authorisation) is
 * done, or the widget shows an "app not installed" error to every visitor.
 * With the vars unset the component renders nothing, so the blog is unaffected.
 */

export function GiscusComments() {
  const mounted = useHydrated();
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const postedRef = useRef(false);

  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID;
  const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID;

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
