import { useMemo, useState } from "react";
import { ArrowRight, Star } from "lucide-react";

import ChipPicker from "@/components/quiz/ChipPicker";
import Panel from "@/components/quiz/Panel";
import QuizButton from "@/components/quiz/QuizButton";
import SectionLabel from "@/components/quiz/SectionLabel";
import {
  bookmarkId,
  removeBookmark,
  toggleBookmark,
  useBookmarks,
} from "@/lib/bookmarks";
import { cn } from "@/lib/utils";

// Star toggle that saves one fact to the player's bookmarks.
function BookmarkButton({ saved, onToggle, what }) {
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove from saved: ${what}` : `Save: ${what}`}
      onClick={onToggle}
      className="-my-1.5 -mr-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Star
        className={cn(
          "size-4",
          saved && "fill-amber-400 text-amber-500 dark:text-amber-400",
        )}
      />
    </button>
  );
}

function FactTable({ title, rows, savedIds, onToggle, topicId }) {
  if (!rows.length) return null;
  return (
    <div>
      <SectionLabel className="mb-2">{title}</SectionLabel>
      <ul className="divide-y rounded-xl border">
        {rows.map((r) => {
          const text = `${r.main} — ${r.side}`;
          const key = `${title}:${r.key}`;
          return (
            <li key={r.key} className="flex items-start gap-2 px-3 py-2.5 text-sm">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="font-semibold">{r.main}</span>
                  <span className="text-cyan-700 dark:text-cyan-400">{r.side}</span>
                </div>
                {r.note && (
                  <p className="mt-0.5 text-xs text-muted-foreground">{r.note}</p>
                )}
              </div>
              <BookmarkButton
                what={r.main}
                saved={savedIds.has(bookmarkId(topicId, key))}
                onToggle={() => onToggle(text, r.note, key)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SavedList({ bookmarks, topics, gameId }) {
  if (!bookmarks.length) {
    return (
      <p className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
        Nothing saved yet. Tap the <Star className="inline size-3.5 align-[-2px]" /> next
        to any note, date or fact to keep it here for quick revision.
      </p>
    );
  }

  const groups = topics
    .map((t) => ({ topic: t, items: bookmarks.filter((b) => b.topicId === t.id) }))
    .filter((g) => g.items.length);

  return (
    <div className="space-y-5">
      {groups.map(({ topic, items }) => (
        <div key={topic.id}>
          <SectionLabel className="mb-2">
            {topic.emoji} {topic.short}
          </SectionLabel>
          <ul className="divide-y rounded-xl border">
            {items.map((b) => (
              <li key={b.id} className="flex items-start gap-2 px-3 py-2.5 text-sm">
                <div className="min-w-0 flex-1">
                  <p>{b.text}</p>
                  {b.detail && (
                    <p className="mt-0.5 text-xs text-muted-foreground">{b.detail}</p>
                  )}
                </div>
                <BookmarkButton
                  what={b.text}
                  saved
                  onToggle={() => removeBookmark(gameId, b.id)}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * Study screen for a topic game: topic picker, then Notes / Timeline / Quick
 * facts / Saved tabs. Any note, date or fact can be starred into Saved.
 */
export default function TopicStudy({ config, initialTopic, onPractice }) {
  const { gameId, topics, factTables } = config;
  const [topicId, setTopicId] = useState(
    initialTopic && initialTopic !== "all" ? initialTopic : topics[0].id,
  );
  const [tab, setTab] = useState("notes");
  const topic = topics.find((t) => t.id === topicId) ?? topics[0];

  const bookmarks = useBookmarks(gameId);
  const savedIds = useMemo(() => new Set(bookmarks.map((b) => b.id)), [bookmarks]);
  const isSaved = (text) => savedIds.has(bookmarkId(topic.id, text));
  const toggle = (text, detail = null, key = text) =>
    toggleBookmark({ gameId, topicId: topic.id, text, detail, key });

  const tabs = [
    { id: "notes", label: "Notes" },
    { id: "timeline", label: "Timeline" },
    { id: "facts", label: "Facts" },
    { id: "saved", label: `Saved${bookmarks.length ? ` (${bookmarks.length})` : ""}` },
  ];

  return (
    <>
      <Panel className="p-4">
        <SectionLabel className="mb-3">Choose a topic to revise</SectionLabel>
        <ChipPicker
          label="Topics"
          items={topics.map((t) => ({ id: t.id, label: `${t.emoji} ${t.short}` }))}
          value={topic.id}
          onChange={setTopicId}
        />
      </Panel>

      <Panel
        title={
          tab === "saved" ? (
            <span>Saved facts</span>
          ) : (
            <span className="flex items-center gap-2">
              <span aria-hidden="true">{topic.emoji}</span>
              <span className="truncate">{topic.title}</span>
            </span>
          )
        }
        tag={tab === "saved" ? "All topics" : topic.period}
      >
        <div className="space-y-4 p-4">
          {tab !== "saved" && <p className="text-sm">{topic.summary}</p>}

          <div
            className="flex gap-1 rounded-xl bg-muted p-1"
            role="group"
            aria-label="Study section"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "min-h-11 flex-1 rounded-lg px-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  tab === t.id
                    ? "bg-card text-foreground shadow-sm dark:bg-input/50"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "notes" && (
            <ul className="space-y-2.5 text-sm leading-relaxed">
              {topic.points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-500" />
                  <span className="min-w-0 flex-1">{p}</span>
                  <BookmarkButton
                    what={p.slice(0, 60)}
                    saved={isSaved(p)}
                    onToggle={() => toggle(p)}
                  />
                </li>
              ))}
            </ul>
          )}

          {tab === "timeline" && (
            <ol className="relative space-y-4 border-l-2 border-cyan-500/40 pl-5">
              {topic.timeline.map((e) => {
                const text = `${e.year}: ${e.event}`;
                return (
                  <li key={text} className="relative flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[27px] size-3 rounded-full border-2 border-card bg-cyan-500"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold tabular-nums text-cyan-700 dark:text-cyan-400">
                        {e.year}
                      </p>
                      <p className="text-sm">{e.event}</p>
                    </div>
                    <BookmarkButton
                      what={text}
                      saved={isSaved(text)}
                      onToggle={() => toggle(text)}
                    />
                  </li>
                );
              })}
            </ol>
          )}

          {tab === "facts" && (
            <div className="space-y-5">
              {factTables(topic.id).map((table) => (
                <FactTable
                  key={table.title}
                  title={table.title}
                  rows={table.rows}
                  topicId={topic.id}
                  savedIds={savedIds}
                  onToggle={toggle}
                />
              ))}
            </div>
          )}

          {tab === "saved" && (
            <SavedList bookmarks={bookmarks} topics={topics} gameId={gameId} />
          )}

          {tab !== "saved" && (
            <QuizButton onClick={() => onPractice(topic.id)}>
              Practice {topic.short} <ArrowRight className="size-4" />
            </QuizButton>
          )}
        </div>
      </Panel>
    </>
  );
}
