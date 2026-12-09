import { defineTool } from "eve/tools";
import { z } from "zod";
import { fx, norm, toPost } from "../../lib/fx";

export default defineTool({
  description:
    "Check that a quote is word for word inside a public post. Re-fetches the post by id and compares (ignores only case, spacing and curly quotes). Call this for EVERY quote before showing it. If it returns verified=false, do not show the quote.",
  inputSchema: z.object({
    handle: z.string().regex(/^@?[A-Za-z0-9_]{1,15}$/),
    postId: z.string().regex(/^\d+$/),
    quote: z.string().min(8),
  }),
  async execute({ handle, postId, quote }, ctx) {
    const h = handle.replace(/^@/, "");
    const data = await fx(`/${h}/status/${postId}`, ctx.abortSignal);
    if (!data.tweet) return { verified: false, reason: "post not found" };
    const p = toPost(data.tweet);
    const verified = norm(p.text).includes(norm(quote));
    return { verified, url: p.url, date: p.date, fullText: verified ? p.text : undefined };
  },
});
