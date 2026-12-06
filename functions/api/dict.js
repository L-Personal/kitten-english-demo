// Cloudflare Pages Function: /api/dict?w=<english-word>
// Same-origin fallback English->Chinese word lookup so domestic phones need zero proxy
// and word lookups NEVER disturb the live voice conversation.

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

export function extractChineseMeaning(data, word) {
  if (!Array.isArray(data)) return null;
  const parts = [];
  // Primary translation
  const main = data[0]?.[0]?.[0];
  if (typeof main === 'string' && /[\u4e00-\u9fff]/.test(main)) {
    parts.push(main.trim());
  }
  // Dictionary meanings (top 2 concise Chinese terms)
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

export async function onRequestGet({request}) {
  const url = new URL(request.url);
  const word = (url.searchParams.get('w') || '').trim().toLowerCase();
  if (!WORD_RE.test(word)) {
    return jsonResp({error: 'Invalid word'}, 400);
  }
  try {
    const target = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&dt=bd&q=${encodeURIComponent(word)}`;
    const upstream = await fetch(target, {
      headers: {'user-agent': 'StoryQuestDict/1.0'},
    });
    if (!upstream.ok) return jsonResp({word, zh: null}, 200);
    const data = await upstream.json();
    return jsonResp({word, zh: extractChineseMeaning(data, word)}, 200);
  } catch {
    return jsonResp({word, zh: null}, 200);
  }
}
