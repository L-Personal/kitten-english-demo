// Cloudflare Pages Function:
// - GET /api/dict?w=<word>          -> JSON {word, zh} Chinese meaning
// - GET /api/dict?w=<word>&audio=1  -> MP3 pronunciation audio (safe with iOS WebRTC mic; avoids speechSynthesis!)

const WORD_RE = /^[a-zA-Z][a-zA-Z'-]{0,38}$/;

function jsonResp(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=86400',
    },
  });
}

export function extractChineseMeaning(data) {
  if (!Array.isArray(data)) return null;
  const parts = [];
  const main = data[0]?.[0]?.[0];
  if (typeof main === 'string' && /[\u4e00-\u9fff]/.test(main)) {
    parts.push(main.trim());
  }
  if (Array.isArray(data[1])) {
    for (const group of data[1].slice(0, 2)) {
      const terms = Array.isArray(group?.[1]) ? group[1].slice(0, 2) : [];
      for (const t of terms) {
        if (typeof t === 'string' && /[\u4e00-\u9fff]/.test(t) && !parts.includes(t.trim())) {
          parts.push(t.trim());
        }
      }
    }
  }
  if (!parts.length) return null;
  return parts.slice(0, 3).join(' / ');
}

async function fetchWordAudio(word) {
  const sources = [
    `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(word)}&type=2`,
    `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(word)}`,
  ];
  for (const src of sources) {
    try {
      const r = await fetch(src, {headers: {'user-agent': 'StoryQuestDict/1.0'}});
      if (r.ok) {
        const buf = await r.arrayBuffer();
        if (buf.byteLength > 256) {
          return new Response(buf, {
            status: 200,
            headers: {
              'content-type': 'audio/mpeg',
              'cache-control': 'public, max-age=604800',
            },
          });
        }
      }
    } catch {}
  }
  return new Response('Audio unavailable', {status: 404});
}

export async function onRequestGet({request}) {
  const url = new URL(request.url);
  const word = (url.searchParams.get('w') || '').trim().toLowerCase();
  if (!WORD_RE.test(word)) {
    return jsonResp({error: 'Invalid word'}, 400);
  }
  if (url.searchParams.get('audio') === '1') {
    return fetchWordAudio(word);
  }
  try {
    const target = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&dt=bd&q=${encodeURIComponent(word)}`;
    const upstream = await fetch(target, {
      headers: {'user-agent': 'StoryQuestDict/1.0'},
    });
    if (!upstream.ok) return jsonResp({word, zh: null}, 200);
    const data = await upstream.json();
    return jsonResp({word, zh: extractChineseMeaning(data)}, 200);
  } catch {
    return jsonResp({word, zh: null}, 200);
  }
}
