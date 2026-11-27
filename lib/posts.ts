import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Post, PostFrontmatter } from "@/types";

const postsDirectory = path.join(process.cwd(), "content", "posts");

/**
 * Drafts (frontmatter `draft: true`) are only visible during development.
 * In a production build they are filtered out everywhere: lists, feed,
 * sitemap, search index and direct /blog/<slug> access (the slug page's
 * generateStaticParams never sees them, so they 404).
 */
function isDraftVisible(): boolean {
  return process.env.NODE_ENV === "development";
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return [];
  const fileNames = fs.readdirSync(postsDirectory);
  const posts = fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        frontmatter: data as PostFrontmatter,
        content,
      };
    })
    .filter((post) => isDraftVisible() || !post.frontmatter.draft)
    .sort((a, b) => (a.frontmatter.date < b.frontmatter.date ? 1 : -1));

  return posts;
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as PostFrontmatter;
  // Drafts resolve to null in production so the slug page renders notFound().
  if (frontmatter.draft && !isDraftVisible()) return null;
  return {
    slug,
    frontmatter,
    content,
  };
}
