import { currently } from "../data/currently";
import { BookOpenIcon, NetworkIcon } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import "./currently.css";

const QUEST_ICONS = [BookOpenIcon, NetworkIcon];

export function Currently() {
  return (
    <section id="currently" className="section" aria-labelledby="currently-title">
      <div className="container">
        <SectionHeader
          headingId="currently-title"
          index="02"
          label="Live Focus"
          title="Currently Working On"
          description="What's holding my attention right now — updated every few weeks."
        />

        <article className="focus-card" data-reveal>
          <svg className="focus-glyph" viewBox="0 0 200 200" fill="none" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient
                id="focusGlyphStroke"
                x1="40"
                y1="30"
                x2="170"
                y2="180"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#00E5FF" stopOpacity="0.85" />
                <stop offset="0.55" stopColor="#8B7BFF" stopOpacity="0.5" />
                <stop offset="1" stopColor="#00E5FF" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <g stroke="url(#focusGlyphStroke)" strokeWidth="1.2" strokeLinecap="round">
              <rect x="62" y="62" width="76" height="76" rx="15" />
              <rect x="82" y="82" width="36" height="36" rx="9" />
              <circle cx="100" cy="100" r="5" />
              <path d="M62 82H42M62 100H30M62 118H50M138 82H160M138 100H154M138 118H170" />
              <path d="M82 62V42M100 62V28M118 62V50M82 138V158M100 138V172M118 138V150" />
            </g>
            <circle cx="30" cy="100" r="2.4" fill="#00E5FF" />
            <circle cx="154" cy="100" r="2.4" fill="#8B7BFF" />
            <circle cx="100" cy="28" r="2.4" fill="#00E5FF" />
            <circle cx="170" cy="118" r="2" fill="#8B7BFF" />
          </svg>

          <div className="focus-top">
            <span className="live-badge">
              <span className="live-dot" aria-hidden="true" />
              Currently Building &amp; Exploring
            </span>
            <span className="focus-updated mono">Updated {currently.updated}</span>
          </div>

          <div className="focus-primary">
            <p className="mini-label">Primary Focus</p>
            <h3 className="focus-title">{currently.primary.title}</h3>
            <p className="focus-desc">{currently.primary.description}</p>

            <div className="focus-tags">
              <div className="tag-row">
                <span className="tag-row-label">Status</span>
                <div className="tag-values">
                  {currently.primary.statusTags.map((tag) => (
                    <span className="tag tag-accent" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="tag-row">
                <span className="tag-row-label">Stack</span>
                <div className="tag-values">
                  {currently.primary.techTags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="focus-divider" aria-hidden="true" />

          <div className="side-quests">
            <p className="mini-label">Side Quests &amp; Learning</p>
            <div className="quest-grid">
              {currently.sideQuests.map((quest, index) => {
                const QuestIcon = QUEST_ICONS[index % QUEST_ICONS.length] ?? BookOpenIcon;
                return (
                  <article className="quest-card" key={quest.title}>
                    <div className="quest-head">
                      <span className="quest-icon" aria-hidden="true">
                        <QuestIcon />
                      </span>
                      <span className="quest-label">{quest.label}</span>
                    </div>
                    <h4 className="quest-title">{quest.title}</h4>
                    <p className="quest-desc">{quest.description}</p>
                    {quest.meta ? <span className="quest-meta mono">{quest.meta}</span> : null}
                  </article>
                );
              })}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
