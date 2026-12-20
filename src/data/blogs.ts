export type BlogCategory = "Tech" | "Research" | "Notes";

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: BlogCategory;
  tags: string[];
  excerpt: string;
  content: string;
};

export const blogCategories = ["All", "Tech", "Research", "Notes"] as const;

export type BlogFilter = (typeof blogCategories)[number];

export const blogs: BlogPost[] = [];

export function formatPostDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
