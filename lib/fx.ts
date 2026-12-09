const BASE = "https://api.fxtwitter.com";

export type Post = {
  id: string;
  url: string;
  date: string;
  text: string;
  isReply: boolean;
  isRepost: boolean;
};

export function toPost(raw: any): Post {
  return {
    id: String(raw.id),
    url: raw.url,
    date: raw.created_at,
    text: raw.text ?? "",
    isReply: raw.replying_to != null,
    isRepost: raw.reposted_by != null,
  };
}

export async function fx(path: string, signal?: AbortSignal) {
  let status = 0;
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(BASE + path, { signal, headers: { "user-agent": "RatioAgent/0.1 (read-only)" } });
    if (res.ok) return (await res.json()) as any;
    status = res.status;
    if (status !== 404 && status !== 429 && status < 500) break;
    await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
  }
  throw new Error(`FxTwitter responded ${status}`);
}

export const norm = (s: string) =>
  s.normalize("NFKC").replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();
