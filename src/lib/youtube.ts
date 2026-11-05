// Reads Abi's channel from YouTube's public RSS feeds (no API key needed).
// "Popular uploads" is YouTube's own auto-playlist: UULP + the channel id without "UC".
import { YOUTUBE_CHANNEL_ID } from '../site';

export interface Video {
  id: string;
  title: string;
  published: string; // ISO date
  views: number;
}

const FEEDS = {
  latest: `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
  popular: `https://www.youtube.com/feeds/videos.xml?playlist_id=UULP${YOUTUBE_CHANNEL_ID.slice(2)}`,
};

// Used if YouTube can't be reached. Snapshot taken November 2026.
const FALLBACK: Record<keyof typeof FEEDS, Video[]> = {
  latest: [
    { id: 'bswaI62zPO8', title: 'Sewing Machine Thread keeps breaking - check the timing on a jammed machine', published: '2026-11-02', views: 542 },
    { id: 'eJ00HN6V6-8', title: 'BEGINNER GUIDE: Mini Sewing Machine Tutorial: How to Thread It & Use It', published: '2026-10-12', views: 1988 },
    { id: 'c6ma88n-tY0', title: 'Your Needle Can’t Catch the Bobbin thread & Bad Zigzag Stitches (And How to Fix It)', published: '2026-10-02', views: 2038 },
  ],
  popular: [
    { id: '26afIWYrmNs', title: 'Beginners how to thread up a sewing machine. Brother LS14, Lidl lx3817a', published: '2017-11-03', views: 511345 },
    { id: 'mC1LZDlDaA0', title: 'Argh! Sewing Stretch Fabric EASILY - Abi', published: '2020-09-06', views: 412653 },
    { id: 'eA588mwQ4h8', title: 'First Overlocker Project- Zip Purse on Lidl Singer S14-78 S0230 Necchi OV234 Machine', published: '2019-10-04', views: 281903 },
  ],
};

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

// Drop hashtags and emoji so titles read cleanly on the page.
const clean = (s: string) =>
  decode(s)
    .replace(/#[\p{L}\p{N}_]+/gu, '')
    .replace(/\p{Extended_Pictographic}|️/gu, '')
    .replace(/\s+/g, ' ')
    .replace(/[\s|\-–]+$/, '')
    .trim();

function parse(xml: string): Video[] {
  const videos: Video[] = [];
  for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const link = entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1] ?? '';
    if (link.includes('/shorts/')) continue; // vertical shorts don't suit the 16:9 layout
    const id = entry.match(/<yt:videoId>([^<]+)</)?.[1];
    const title = entry.match(/<title>([^<]*)</)?.[1];
    if (!id || !title) continue;
    videos.push({
      id,
      title: clean(title),
      published: entry.match(/<published>([^<]+)</)?.[1] ?? '',
      views: Number(entry.match(/views="(\d+)"/)?.[1] ?? 0),
    });
  }
  return videos;
}

async function load(kind: keyof typeof FEEDS, count: number): Promise<Video[]> {
  try {
    const res = await fetch(FEEDS[kind], { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const videos = parse(await res.text());
    if (!videos.length) throw new Error('empty feed');
    return videos.slice(0, count);
  } catch (err) {
    console.warn(`[youtube] ${kind} feed failed, using snapshot:`, err);
    return FALLBACK[kind].slice(0, count);
  }
}

export async function getVideos(count = 3) {
  const [latest, popular] = await Promise.all([load('latest', count), load('popular', count)]);
  return { latest, popular };
}

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export function formatViews(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M views`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1).replace(/\.0$/, '')}K views`;
  return `${n} views`;
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
