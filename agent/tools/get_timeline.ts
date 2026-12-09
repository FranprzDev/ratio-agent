import { defineTool } from "eve/tools";
import { z } from "zod";
import { fx, toPost } from "../../lib/fx";

export default defineTool({
  description:
    "Read a page of a public account's own posts, newest first (about 20 per page). Reposts are left out. Pass the `nextCursor` of the previous page to go further back. Call it several times to cover a longer history, and tell the user how far back you actually looked.",
  inputSchema: z.object({
    handle: z.string().regex(/^@?[A-Za-z0-9_]{1,15}$/),
    cursor: z.string().optional(),
  }),
  async execute({ handle, cursor }, ctx) {
    const h = handle.replace(/^@/, "");
    const q = cursor ? `?count=20&cursor=${encodeURIComponent(cursor)}` : "?count=20";
    const data = await fx(`/2/profile/${h}/statuses${q}`, ctx.abortSignal);
    const posts = (data.results ?? [])
      .map(toPost)
      .filter((p: any) => !p.isRepost);
    return {
      handle: h,
      count: posts.length,
      oldest: posts.at(-1)?.date,
      nextCursor: data.cursor?.bottom,
      posts,
    };
  },
});
