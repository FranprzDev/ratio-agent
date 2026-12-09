import { defineTool } from "eve/tools";
import { z } from "zod";
import { fx, toPost } from "../../lib/fx";

export default defineTool({
  description:
    "Read one public X post from its URL (x.com/<handle>/status/<id>). Returns the author handle, date and exact text. Use it to read the post the user wants to rebut.",
  inputSchema: z.object({ url: z.string().url() }),
  async execute({ url }, ctx) {
    const m = url.match(/(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)/);
    if (!m) throw new Error("Expected an x.com/<handle>/status/<id> URL");
    const data = await fx(`/${m[1]}/status/${m[2]}`, ctx.abortSignal);
    const t = data.tweet;
    if (!t) throw new Error("Post not found or not public");
    return { handle: t.author?.screen_name, post: toPost(t) };
  },
});
