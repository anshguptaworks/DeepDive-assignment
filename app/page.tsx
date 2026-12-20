"use client";

import { useRef, useState } from "react";
import { mentions, sentiments, sources, topics } from "./mentions";

const all = { source: "", topic: "", sentiment: "", search: "" };
const dateFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
const selectFilters = [
  { key: "source", label: "Source", options: sources },
  { key: "topic", label: "Topic", options: topics },
  { key: "sentiment", label: "Sentiment", options: sentiments },
] as const;

export default function Dashboard() {
  const [filters, setFilters] = useState(all);
  const postsHeading = useRef<HTMLHeadingElement>(null);
  const query = filters.search.trim().toLowerCase();

  const matching = mentions.filter((post) =>
    (!filters.source || post.source === filters.source) &&
    (!filters.topic || post.topic === filters.topic) &&
    (!filters.sentiment || post.sentiment === filters.sentiment) &&
    post.text.toLowerCase().includes(query)
  );
  const rankedTopics = topics.map((topic) => ({
    topic, count: matching.filter((post) => post.topic === topic).length,
  })).filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic));
  const topCount = rankedTopics[0]?.count;
  const topTopics = rankedTopics.filter(({ count }) => count === topCount);
  const negativeCount = matching.filter(({ sentiment }) => sentiment === "Negative").length;

  function updateFilter(key: keyof typeof all, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function drillDown(topic: string) {
    updateFilter("topic", topic);
    postsHeading.current?.focus();
  }

  return (
    <>
      <header className="masthead">
        <div className="shell flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="brand-icon" aria-hidden="true"><span /><span /><span /></span>
            <span className="font-bold tracking-tight">Brand Mention Tracker</span>
          </div>
          <span className="sample"><span aria-hidden="true" /> Sample data</span>
        </div>
      </header>
      <main className="shell main">
        <div className="intro">
          <p className="eyebrow">BRAND LISTENING</p>
          <h1>Northline Coffee</h1>
          <p>See what people are talking about and find the posts behind each topic.</p>
        </div>
        <section aria-label="Mention filters" className="panel filters">
          <div className="filter-heading">
            <h2>Filters</h2>
            <button type="button" className="reset" onClick={() => setFilters(all)}>Reset filters</button>
          </div>
          <div className="filter-grid">
            <label>Search mentions
              <span className="searchbox">
                <span aria-hidden="true" className="search-icon" />
                <input type="search" placeholder="Search post text…" value={filters.search} onChange={(event) => updateFilter("search", event.target.value)} />
              </span>
            </label>
            {selectFilters.map(({ key, label, options }) => (
              <label key={key}>{label}
                <select value={filters[key]} onChange={(event) => updateFilter(key, event.target.value)}>
                  <option value="">All {key === "sentiment" ? "sentiments" : label.toLowerCase() + "s"}</option>
                  {options.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
            ))}
          </div>
        </section>

        <dl aria-label="Filtered mention summary" className="stats grid gap-3 sm:grid-cols-3">
          <div className="panel stat"><dt>Total mentions</dt><dd>{matching.length}</dd><p>of {mentions.length} sample posts</p></div>
          <div className="panel stat"><dt>Negative mentions</dt><dd>{negativeCount}</dd><p>in the current results</p></div>
          <div className="panel stat"><dt>Top topic</dt><dd className="top-value">{topTopics.map(({ topic }) => topic).join(", ") || "None"}</dd>
            <p>{topCount ? `${topCount} ${topCount === 1 ? "mention" : "mentions"}${topTopics.length > 1 ? " each · tied" : ""}` : "No matching mentions"}</p></div>
        </dl>

        <div className="dashboard-grid">
          <section aria-labelledby="topics-heading" className="panel topic-panel">
            <h2 id="topics-heading">Most discussed topics</h2>
            <p className="muted mt-1">Select a topic to see its posts.</p>
            {rankedTopics.length ? (
              <ul className="topic-list">
                {rankedTopics.map(({ topic, count }) => (
                  <li key={topic}>
                    <button type="button" aria-pressed={filters.topic === topic} className="topic" onClick={() => drillDown(topic)}>
                      <span className="topic-label"><span>{topic}</span><span>{count}<span className="sr-only"> {count === 1 ? "mention" : "mentions"}</span></span></span>
                      <span className="bar" aria-hidden="true"><span style={{ width: `${count / (topCount ?? 1) * 100}%` }} /></span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : <p className="muted py-6">No topics match these filters.</p>}
          </section>
          <section aria-labelledby="posts-heading" className="panel posts-panel">
            <div className="posts-head flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 id="posts-heading" ref={postsHeading} tabIndex={-1}>{filters.topic ? `${filters.topic} mentions` : "Mention feed"}</h2>
                <p className="muted mt-1" role="status">{matching.length} {matching.length === 1 ? "post" : "posts"} · Newest first</p>
              </div>
              {filters.topic && <button type="button" className="reset" onClick={() => updateFilter("topic", "")}>Clear topic</button>}
            </div>
            {matching.length ? (
              <ul className="posts">
                {matching.map((post) => (
                  <li key={post.author}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="post-meta flex flex-wrap items-center gap-x-2 gap-y-1">
                        <strong>@{post.author}</strong><span>{post.source}</span>
                        <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                      </div>
                      <span className={`sentiment ${post.sentiment.toLowerCase()}`}>{post.sentiment}</span>
                    </div>
                    <p className="post-text">{post.text}</p>
                    <span className="post-topic">{post.topic}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty">
                <h3>No mentions found</h3>
                <p className="muted">Try another search or reset the filters to see all {mentions.length} sample posts.</p>
                <button type="button" className="reset" onClick={() => setFilters(all)}>Reset filters</button>
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
