// Cloudflare Pages Function: /api/rtc
// Same-origin proxy from quest.yuanl.me to the user's private Alibaba Cloud FC
// relay so mobile browsers need zero CORS/OPTIONS preflight and FC needs no edits.

const ALLOWED_RELAY = /^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.(fcapp\.run|fc\.aliyuncs\.com)(\/[^\s?#]*)?$/i;

export function onRequestGet() {
  return new Response(JSON.stringify({ok: true, relay: 'ready'}), {
    status: 200,
    headers: {'Content-Type': 'application/json', 'Cache-Control': 'no-store'},
  });
}

export async function onRequestPost(context) {
  const {request} = context;
  const relayRaw = (request.headers.get('x-quest-relay') || '').trim().replace(/\/+$/, '');
  if (!ALLOWED_RELAY.test(relayRaw)) {
    return new Response('Invalid FC relay URL', {status: 400, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
  }
  const reqUrl = new URL(request.url);
  const model = reqUrl.searchParams.get('model') || 'qwen3.8-omni-flash-realtime';
  const target = `${relayRaw}${relayRaw.includes('?') ? '&' : '?'}model=${encodeURIComponent(model)}`;

  const forwardHeaders = {
    'Content-Type': request.headers.get('content-type') || 'application/sdp',
  };
  const pass = request.headers.get('x-quest-pass');
  if (pass) forwardHeaders['x-quest-pass'] = pass;

  const sdp = await request.text();
  try {
    const upstream = await fetch(target, {
      method: 'POST',
      headers: forwardHeaders,
      body: sdp,
    });
    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: {
        'Content-Type': upstream.headers.get('content-type') || 'application/sdp',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return new Response(`FC upstream unreachable: ${err?.message || err}`, {
      status: 502,
      headers: {'Content-Type': 'text/plain; charset=utf-8'},
    });
  }
}
