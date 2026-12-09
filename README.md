# RatioAgent

An [eve](https://eve.dev) agent for public debate. Give it a public X post and the author's @. It reads the author's earlier public posts and returns where they contradict themselves: exact quotes, each checked word for word against the source, with links and dates. If there is no real contradiction, it says so.

It only reads public posts (free FxTwitter mirror, no account, no login). It never posts, replies or messages anyone. It does not collect personal data.

## Tools

- `get_post`: read one public post from its URL.
- `get_timeline`: page through the author's own recent posts (reposts excluded).
- `verify_quote`: re-fetches the post and checks that a quote appears verbatim. The agent must verify every quote before showing it.

## MCP server

`agent/channels/mcp.ts` publishes RatioAgent as an MCP server at `/eve/v1/mcp`, so Claude Code or Cursor can hand it a post, or call `get_post`, `get_timeline` and `verify_quote` directly. Auth is `localDev()`: it only accepts requests under `eve dev`. Replace it with a real auth mode before deploying. No keys are stored in this repo.

## Run

Needs Node 24+.

    npm install
    npx eve dev

Then ask: "Find where @handle contradicts https://x.com/handle/status/123".

By default the agent runs on the Vercel AI Gateway model `openai/gpt-6-luna-fast` (connect with `/login`: Vercel account, AI Gateway key, ChatGPT, OpenAI or Anthropic). The Gateway has a free tier with a subset of models.

For a fully free local run, set `TOKENHARBOR_API_KEY` ([tokenharbor.ai](https://tokenharbor.ai), free account, no card; use a model id ending in `:free`) and the agent switches to `deepseek-v4.1-flash:free` automatically. Free routes may use what you send for their own training, so keep prompts to public posts, which is all this agent reads anyway.

Coverage is limited to the history the timeline mirror returns; the agent reports how many posts and which dates it read.

Built for the eve Builder Challenge.
