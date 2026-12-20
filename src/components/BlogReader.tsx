import { useEffect, useRef } from "react";
import { formatPostDate, type BlogPost } from "../data/blogs";
import { Markdown } from "../lib/markdown";
import { ArrowLeftIcon, CloseIcon } from "./Icons";
import "./reader.css";

type BlogReaderProps = {
  post: BlogPost;
  onClose: () => void;
};

export function BlogReader({ post, onClose }: BlogReaderProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    backButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="reader"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-title"
      ref={dialogRef}
    >
      <div className="reader-bar">
        <button type="button" className="reader-back" onClick={onClose} ref={backButtonRef}>
          <ArrowLeftIcon />
          Back to Blogs
        </button>

        <div className="reader-bar-meta mono">
          <span>{post.category}</span>
          <span className="reader-bar-sep" aria-hidden="true">
            ·
          </span>
          <span>{post.readTime}</span>
          <button
            type="button"
            className="reader-close"
            onClick={onClose}
            aria-label="Close article"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      <article className="reader-article">
        <header className="reader-head">
          <div className="reader-tags">
            <span className="tag tag-accent">{post.category}</span>
            {post.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <h1 id="reader-title" className="reader-title">
            {post.title}
          </h1>
          <div className="reader-meta mono">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span className="reader-meta-dot" aria-hidden="true" />
            <span>{post.readTime}</span>
          </div>
        </header>

        <div className="reader-divider" aria-hidden="true" />

        <Markdown source={post.content} />

        <footer className="reader-footer">
          <p className="reader-footer-note mono">Thanks for reading.</p>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            <ArrowLeftIcon />
            Back to Blogs
          </button>
        </footer>
      </article>
    </div>
  );
}
