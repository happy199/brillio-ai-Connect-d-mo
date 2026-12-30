# Brillio Africa x AI Connect

A small demo by [Happy Tidjani](https://github.com/happy199), founder of [Brillio Africa](https://brillio.africa), built with [AI Connect](https://github.com/tensorpass/aiconnect), the open source SDK from TensorPass.

Brillio Africa helps young people in Africa choose a career, with certified counsellors and mentors at the centre and AI in support. This demo shows how AI Connect could power the first conversation: the chat searches a career catalog through an MCP tool, and every answer runs on the visitor's own ChatGPT, Claude or Gemini account. The site pays nothing per answer and holds no provider key, which matters for a startup serving thousands of young people across 25 countries.

## What it does

- One script tag adds `<aiconnect-chat>` to a plain HTML page, no build step.
- A small Node server serves the page and an MCP server at `/api/mcp`.
- The `search_careers` tool filters careers by interest and years of study, and returns the outlook in Africa and the outlook next to AI for each career.
- The chat answers in French by default, in the visitor's language, and reminds them a human Brillio counsellor can take over.

## Run it

```bash
npm install
npm start
```

The page is at http://localhost:7108. Open it in its own tab, connect your AI from the chat, and ask for a career.

## Tests

```bash
npm test
```

## Notes from building it

Adapted from the AI Connect web-components example. The catalog, tool and system prompt are the Brillio part; `cors.mjs` and `discovery.mjs` come from the example with names changed. Two things stood out: the tool enum keeps the model honest about interests, and the locale attribute made the French chat work with no extra code. Next step for Brillio would be a real catalog of universities and mentors behind the same tool shape.
