const PRIMARY = "https://berita-indo-api-next.vercel.app/api";
const BACKUP = "https://api-berita-indonesia-iota.vercel.app";
const CACHE_TTL = 5 * 60 * 1000; // 5 menit
const cache = new Map();
let primaryDown = false; // jadi true setelah API utama gagal sekali

const primaryUrl = (source, category) =>
  `${PRIMARY}/${source}-news/${category}`;
const backupUrl = (source, category) => `${BACKUP}/${source}/${category}`;

function pickList(json) {
  if (Array.isArray(json?.data?.posts)) return json.data.posts;
  if (Array.isArray(json?.data)) return json.data;
  return null;
}

function stripHtml(text = "") {
  const doc = new DOMParser().parseFromString(text, "text/html");
  return doc.body.textContent?.trim() ?? "";
}

function normalize(item, source) {
  return {
    title: stripHtml(item.title),
    link: item.link,
    description: stripHtml(item.description || item.contentSnippet || ""),
    date: item.pubDate || item.isoDate || null,
    image: item.thumbnail || item.image?.large || item.image?.small || "",
    source,
  };
}

function withTimeout(signal, ms) {
  if (!AbortSignal.any || !AbortSignal.timeout) return signal;
  return AbortSignal.any([signal, AbortSignal.timeout(ms)]);
}

async function getList(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const list = pickList(await res.json());
  if (!list) throw new Error("Format data tidak dikenali");
  return list;
}

export async function fetchNews(source, category, signal) {
  const key = `${source}/${category}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.time < CACHE_TTL) return hit.items;

  let list;
  if (!primaryDown) {
    try {
      list = await getList(
        primaryUrl(source, category),
        withTimeout(signal, 6000),
      );
    } catch (err) {
      if (signal.aborted) throw err;
      primaryDown = true;
    }
  }
  if (!list) list = await getList(backupUrl(source, category), signal);

  const items = list
    .map((item) => normalize(item, source))
    .filter((n) => n.title && n.link?.startsWith("https://"));

  cache.set(key, { time: Date.now(), items });
  return items;
}
