import { useMemo } from "react";
import type { ReactNode } from "react";

type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "blockquote"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "hr" };

const INLINE_PATTERN = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)]+\))/g;
const FENCE_PATTERN = /^```([\w+-]*)\s*$/;
const FENCE_CLOSE_PATTERN = /^```\s*$/;
const HEADING_PATTERN = /^(#{1,6})\s+(.*)$/;
const HR_PATTERN = /^(-{3,}|\*{3,}|_{3,})\s*$/;
const QUOTE_PATTERN = /^>\s?/;
const UNORDERED_PATTERN = /^\s*[-*+]\s+/;
const ORDERED_PATTERN = /^\s*\d+[.)]\s+/;

function isBlockStart(line: string): boolean {
  return (
    FENCE_PATTERN.test(line) ||
    HEADING_PATTERN.test(line) ||
    HR_PATTERN.test(line) ||
    QUOTE_PATTERN.test(line) ||
    UNORDERED_PATTERN.test(line) ||
    ORDERED_PATTERN.test(line)
  );
}

function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index += 1;
      continue;
    }

    const fence = FENCE_PATTERN.exec(line);
    if (fence) {
      const lang = fence[1] ?? "";
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !FENCE_CLOSE_PATTERN.test(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push({ type: "code", lang, code: code.join("\n") });
      continue;
    }

    const heading = HEADING_PATTERN.exec(line);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2].trim() });
      index += 1;
      continue;
    }

    if (HR_PATTERN.test(line)) {
      blocks.push({ type: "hr" });
      index += 1;
      continue;
    }

    if (QUOTE_PATTERN.test(line)) {
      const quoteLines: string[] = [];
      while (index < lines.length && QUOTE_PATTERN.test(lines[index])) {
        quoteLines.push(lines[index].replace(QUOTE_PATTERN, ""));
        index += 1;
      }
      blocks.push({ type: "blockquote", text: quoteLines.join(" ").trim() });
      continue;
    }

    if (UNORDERED_PATTERN.test(line)) {
      const items: string[] = [];
      while (index < lines.length && UNORDERED_PATTERN.test(lines[index])) {
        items.push(lines[index].replace(UNORDERED_PATTERN, ""));
        index += 1;
      }
      blocks.push({ type: "list", ordered: false, items });
      continue;
    }

    if (ORDERED_PATTERN.test(line)) {
      const items: string[] = [];
      while (index < lines.length && ORDERED_PATTERN.test(lines[index])) {
        items.push(lines[index].replace(ORDERED_PATTERN, ""));
        index += 1;
      }
      blocks.push({ type: "list", ordered: true, items });
      continue;
    }

    const paragraph: string[] = [line.trim()];
    index += 1;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index])) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: "paragraph", text: paragraph.join(" ") });
  }

  return blocks;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let tokenIndex = 0;
  let match: RegExpExecArray | null;
  const pattern = new RegExp(INLINE_PATTERN.source, "g");

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${tokenIndex}`;
    tokenIndex += 1;

    if (token.startsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{renderInline(token.slice(2, -2), key)}</strong>);
    } else if (token.startsWith("*")) {
      nodes.push(<em key={key}>{renderInline(token.slice(1, -1), key)}</em>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (link) {
        const [, label, href] = link;
        const external = /^https?:\/\//.test(href);
        nodes.push(
          <a
            key={key}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {renderInline(label, key)}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function Markdown({ source }: { source: string }) {
  const blocks = useMemo(() => parseMarkdown(source), [source]);

  return (
    <div className="prose">
      {blocks.map((block, blockIndex) => {
        switch (block.type) {
          case "heading":
            return block.level <= 2 ? (
              <h2 key={blockIndex}>{renderInline(block.text, `h-${blockIndex}`)}</h2>
            ) : (
              <h3 key={blockIndex}>{renderInline(block.text, `h-${blockIndex}`)}</h3>
            );
          case "paragraph":
            return <p key={blockIndex}>{renderInline(block.text, `p-${blockIndex}`)}</p>;
          case "code":
            return (
              <div className="code-block" key={blockIndex}>
                <div className="code-block-head">
                  <span className="code-lang">{block.lang || "code"}</span>
                </div>
                <pre>
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          case "blockquote":
            return (
              <blockquote key={blockIndex}>
                <p>{renderInline(block.text, `q-${blockIndex}`)}</p>
              </blockquote>
            );
          case "list":
            return block.ordered ? (
              <ol key={blockIndex}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item, `l-${blockIndex}-${itemIndex}`)}</li>
                ))}
              </ol>
            ) : (
              <ul key={blockIndex}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item, `l-${blockIndex}-${itemIndex}`)}</li>
                ))}
              </ul>
            );
          case "hr":
            return <hr key={blockIndex} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
