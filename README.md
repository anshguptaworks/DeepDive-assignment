# Brand Mention Tracker

A one-page brand listening dashboard for fictional Northline Coffee. It answers a simple question: What are people talking about, and which posts explain it?

## Run locally

Use Node.js 20.9+ and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Try selecting **Negative**, then **Shipping** in the topic list to see which posts explain the count. **Reset filters** brings back all 30 posts.

Run `npm run build` for a production static export in `out/`. Serve that directory with a static web server to preview it.

## Code walkthrough

- `app/mentions.ts` contains 30 fictional posts, listed newest first. Each record has an ISO date, author handle, source, topic, sentiment, and post text. Topic and sentiment are assigned in the sample data.
- `app/page.tsx` stores the four filters in React state. It derives the feed, summary counts, and topic ranking from the same matching posts. Topic selection updates the topic filter and moves keyboard focus to the feed heading. Clearing the topic preserves the other filters, and reset clears all four.
- `app/globals.css` and Tailwind utilities handle layout, responsive breakpoints, and focus styles.

## Trade-offs

A bundled dataset and browser-side filtering keep the demo fast and easy to run. The labels are manually assigned, search matches text substrings, and filters reset on page reload. A live version would need ingestion, original post links, and a way to track coverage by source.

## Deploy on Vercel

Push this folder to GitHub and import the repository in Vercel as a Next.js project. Use the default settings and deploy. No environment variables are needed. Use the production URL and open it in a private window to check reviewer access.
