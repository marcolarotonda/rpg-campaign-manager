const VIDEO_ID_PATTERN = /^[\w-]{11}$/;
const PATH_VIDEO_ID_PATTERN = /^\/(?:embed|shorts|live)\/([^/]+)/;

/**
 * Extracts the video id from a YouTube link (watch, youtu.be, shorts, embed, live)
 * or from a bare video id. Returns null when the input is not recognized.
 */
export function parseYouTubeVideoId(input: string): string | null {
  const value = input.trim();
  if (VIDEO_ID_PATTERN.test(value)) return value;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^(www|m|music)\./, '');
  let videoId: string | null = null;

  if (host === 'youtu.be') {
    videoId = url.pathname.split('/')[1] ?? null;
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    videoId = url.searchParams.get('v') ?? url.pathname.match(PATH_VIDEO_ID_PATTERN)?.[1] ?? null;
  }

  return videoId && VIDEO_ID_PATTERN.test(videoId) ? videoId : null;
}
