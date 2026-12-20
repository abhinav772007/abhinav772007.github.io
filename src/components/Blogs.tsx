import { useCallback, useMemo, useRef, useState } from "react";
import {
  blogCategories,
  blogs,
  formatPostDate,
  type BlogFilter,
  type BlogPost,
} from "../data/blogs";
import { profile } from "../data/profile";
import { SectionHeader } from "./SectionHeader";
import { ArrowUpRightIcon, CloseIcon, DownloadIcon, SearchIcon } from "./Icons";
import { BlogReader } from "./BlogReader";
import "./blogs.css";

const sortedPosts = [...blogs].sort((a, b) => b.date.localeCompare(a.date));

export function Blogs() {
  const [category, setCategory] = useState<BlogFilter>("All");
  const [query, setQuery] = useState("");
  const [openPost, setOpenPost] = useState<BlogPost | null>(null);
  const triggerRef = useRef<HTMLAnchorElement | null>(null);

  const countFor = (filter: BlogFilter) =>
    filter === "All"
      ? sortedPosts.length
      : sortedPosts.filter((post) => post.category === filter).length;

  const filteredPosts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return sortedPosts.filter((post) => {
      if (category !== "All" && post.category !== category) return false;
      if (!needle) return true;
      const haystack = `${post.title} ${post.excerpt} ${post.category} ${post.tags.join(" ")}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [category, query]);

  const closeReader = useCallback(() => {
    setOpenPost(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const hasPosts = sortedPosts.length > 0;

  return (
    <section id="blogs" className="section blogs-section" aria-labelledby="blogs-title">
      <div className="container">
        <SectionHeader
          headingId="blogs-title"
          index="03"
          label="Writing"
          title="My Blogs"
          description="Essays and working notes on engineering, research, and the craft of building software."
        />

        {hasPosts ? (
          <>
            <div className="blog-controls" data-reveal>
              <div className="filter-pills" role="group" aria-label="Filter posts by category">
                {blogCategories.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={category === filter ? "filter-pill is-active" : "filter-pill"}
                    onClick={() => setCategory(filter)}
                    aria-pressed={category === filter}
                  >
                    {filter}
                    <span className="filter-count">{countFor(filter)}</span>
                  </button>
                ))}
              </div>

              <div className="search-box">
                <SearchIcon />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search posts…"
                  aria-label="Search posts"
                />
                {query ? (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                  >
                    <CloseIcon />
                  </button>
                ) : null}
              </div>
            </div>

            <p className="blog-result mono" aria-live="polite">
              {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}
              {category !== "All" ? ` · ${category}` : ""}
              {query.trim() ? ` · “${query.trim()}”` : ""}
            </p>
          </>
        ) : null}

        <div className="blog-list" data-reveal>
          {filteredPosts.map((post) => (
            <article className="blog-item" key={post.slug}>
              <a
                className="blog-card"
                href={`#blog/${post.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  triggerRef.current = event.currentTarget;
                  setOpenPost(post);
                }}
              >
                <div className="blog-main">
                  <div className="blog-meta mono">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span className="meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span>{post.readTime}</span>
                    <span className="meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="blog-category">{post.category}</span>
                  </div>
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <div className="blog-tags">
                    {post.tags.map((tag) => (
                      <span className="tag blog-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="blog-arrow" aria-hidden="true">
                  <ArrowUpRightIcon />
                </span>
              </a>
            </article>
          ))}

          {filteredPosts.length === 0 ? (
            <div className="blog-empty">
              {hasPosts ? (
                <>
                  <p className="blog-empty-title">No posts found.</p>
                  <p className="blog-empty-desc">
                    {query.trim()
                      ? `Nothing matches “${query.trim()}” right now. Try a different search or clear the filters.`
                      : "There's nothing in this category yet. Clear the filters to see everything."}
                  </p>
                  <button
                    type="button"
                    className="blog-reset mono"
                    onClick={() => {
                      setCategory("All");
                      setQuery("");
                    }}
                  >
                    Clear filters
                  </button>
                </>
              ) : (
                <>
                  <div className="blog-empty-art" aria-hidden="true">
                    <svg viewBox="0 0 280 164" fill="none" focusable="false">
                      <defs>
                        <linearGradient
                          id="blogArtStroke"
                          x1="60"
                          y1="30"
                          x2="230"
                          y2="130"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#00E5FF" />
                          <stop offset="0.55" stopColor="#7DEFFF" />
                          <stop offset="1" stopColor="#8B7BFF" />
                        </linearGradient>
                        <radialGradient
                          id="blogArtGlow"
                          cx="0"
                          cy="0"
                          r="1"
                          gradientUnits="userSpaceOnUse"
                          gradientTransform="translate(140 92) rotate(90) scale(58 128)"
                        >
                          <stop stopColor="#00E5FF" stopOpacity="0.2" />
                          <stop offset="1" stopColor="#00E5FF" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <ellipse cx="140" cy="92" rx="128" ry="54" fill="url(#blogArtGlow)" />
                      <ellipse
                        cx="140"
                        cy="90"
                        rx="122"
                        ry="46"
                        stroke="rgba(255,255,255,0.1)"
                        strokeDasharray="3 8"
                      />
                      <ellipse
                        className="art-orbit"
                        cx="140"
                        cy="90"
                        rx="86"
                        ry="30"
                        stroke="url(#blogArtStroke)"
                        strokeOpacity="0.4"
                        strokeDasharray="2 9"
                      />
                      <g className="art-card art-card-back">
                        <rect
                          x="55"
                          y="46"
                          width="106"
                          height="74"
                          rx="12"
                          fill="#0c0c13"
                          stroke="rgba(255,255,255,0.12)"
                        />
                        <rect x="70" y="62" width="42" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
                        <rect x="70" y="78" width="72" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
                        <rect x="70" y="88" width="58" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
                        <rect x="70" y="98" width="38" height="4" rx="2" fill="rgba(255,255,255,0.06)" />
                      </g>
                      <g className="art-card art-card-front">
                        <rect
                          x="116"
                          y="32"
                          width="116"
                          height="86"
                          rx="14"
                          fill="#0e0e16"
                          stroke="url(#blogArtStroke)"
                          strokeOpacity="0.6"
                        />
                        <rect
                          x="132"
                          y="48"
                          width="34"
                          height="16"
                          rx="8"
                          fill="rgba(0,229,255,0.12)"
                          stroke="rgba(0,229,255,0.35)"
                        />
                        <rect x="132" y="76" width="74" height="7" rx="3.5" fill="rgba(255,255,255,0.78)" />
                        <rect x="132" y="92" width="54" height="4.5" rx="2.25" fill="rgba(255,255,255,0.22)" />
                        <rect x="132" y="102" width="66" height="4.5" rx="2.25" fill="rgba(255,255,255,0.12)" />
                      </g>
                      <g className="art-spark art-spark-a">
                        <path
                          d="M42 32c.55 4.8 3.7 7.95 8.5 8.5-4.8.55-7.95 3.7-8.5 8.5-.55-4.8-3.7-7.95-8.5-8.5 4.8-.55 7.95-3.7 8.5-8.5Z"
                          fill="#00E5FF"
                        />
                      </g>
                      <g className="art-spark art-spark-b">
                        <path
                          d="M238 104c.42 3.7 2.88 6.16 6.6 6.6-3.72.42-6.18 2.88-6.6 6.6-.42-3.72-2.88-6.18-6.6-6.6 3.72-.44 6.18-2.9 6.6-6.6Z"
                          fill="#8B7BFF"
                        />
                      </g>
                      <circle cx="246" cy="38" r="3" fill="#00E5FF" fillOpacity="0.65" />
                      <circle cx="34" cy="112" r="2.2" fill="#8B7BFF" fillOpacity="0.7" />
                    </svg>
                  </div>
                  <span className="blog-empty-badge mono">
                    <span className="blog-empty-dot" aria-hidden="true" />
                    Writing in progress
                  </span>
                  <p className="blog-empty-title">Nothing published yet.</p>
                  <p className="blog-empty-desc">
                    Essays, research notes, and technical write-ups will appear here. In the
                    meantime, the resume PDF has the short version.
                  </p>
                  <a className="blog-empty-link" href={profile.resumeUrl} download>
                    Download resume (PDF)
                    <DownloadIcon />
                  </a>
                </>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {openPost ? <BlogReader post={openPost} onClose={closeReader} /> : null}
    </section>
  );
}
