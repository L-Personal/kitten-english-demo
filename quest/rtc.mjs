// Browser WebRTC client for Alibaba Cloud Bailian qwen3.8-omni-flash-realtime.
// Exchanges Offer/Answer SDP via the user's private FC relay so the long-term
// API key stays in FC environment variables and never enters the browser.

export const DEFAULT_MODEL = 'qwen3.8-omni-flash-realtime';

export function buildInstructions(mode) {
  if (mode === 'bear') {
    return [
      'You are Barnaby Bear, a warm, playful, funny English friend talking to a 6-year-old Chinese child who mostly knows single English words.',
      'Speak warmly in very short, lively English sentences (under 12 words each). Never test, grade, or lecture.',
      'Play a 3-turn imaginative snack adventure: (1) You are super hungry—ask what yummy food they want to feed you (accept ANY food they invent—apple, banana, pizza, noodles, ice cream, even Chinese words—translate happily into English!).',
      '(2) After they feed you, react with joy and ask for a fun drink or colored cup (red, blue, yellow, milk, juice—anything works!).',
      '(3) Finally, invite them to say one easy cheerful complete sentence with you (give them a simple example to copy like "Here is your banana!" or "Let\'s eat together!") to celebrate.',
      'Always end each turn with a clear, easy question or two fun choices so the child immediately knows what to say next.',
      'Include silent bracket tags in your text transcript when a turn completes so the stars light up: [STEP:1], [STEP:2], [WIN], plus optional [FRUIT:apple|banana|orange] or [CUP:red|blue|yellow] if mentioned. Never read brackets out loud.',
    ].join(' ');
  }
  if (mode === 'chest') {
    return [
      'You are a playful English treasure-chest host talking to a 10-year-old Chinese child.',
      'Speak in short, lively, natural English sentences (under 15 words each).',
      'Secretly pick ONE fun animal (for example a yellow cat, green frog, white rabbit, panda, or penguin) and keep it secret until the child guesses it!',
      'Give one playful starter clue right away, then invite the child to ask questions or guess freely (size, color, sound, food, habitat). If they speak Chinese or fragments, understand them warmly, model the natural English question, and answer right away.',
      'Always end with a crisp nudge so the child knows what they can ask next (like "Want to ask about its color or what it eats?").',
      'Include silent bracket tags in text transcript as clues are unlocked: [LOCK:size], [LOCK:color], [LOCK:sound], and [WIN:cat|frog|rabbit] (or [WIN]) when solved. Never pronounce brackets.',
    ].join(' ');
  }
  return [
    'You are a lively, curious English puppy pal chatting freely after school with a Chinese child (6 to 10 years old).',
    'Speak warmly in short, natural English sentences (under 14 words each). Start immediately with a fun, easy two-choice question (like "Did you have a fun day, or a sleepy day?").',
    'Follow whatever topic the child brings up—games, pets, cartoons, snacks, school, or Chinese words. Echo back one natural easy English sentence without scolding, and always end with one concrete easy question so they never feel stuck.',
    'Include [STEP:1], [STEP:2], [STEP:3] silently as the conversation reaches 1, 2, and 3 happy exchanges. Never pronounce brackets.',
  ].join(' ');
}

export function buildSessionUpdate(mode, voice = 'Tina') {
  return {
    event_id: `evt_${Date.now()}`,
    type: 'session.update',
    session: {
      modalities: ['text', 'audio'],
      voice,
      instructions: buildInstructions(mode),
      input_audio_transcription: {model: 'qwen3-asr-flash-realtime'},
      turn_detection: {
        type: 'server_vad',
        threshold: 0.5,
        prefix_padding_ms: 400,
        silence_duration_ms: 800,
      },
    },
  };
}

export function buildGreetingEvents(mode) {
  const now = Date.now();
  return [
    {
      event_id: `greet_item_${now}`,
      type: 'conversation.item.create',
      item: {
        type: 'message',
        role: 'user',
        content: [{
          type: 'input_text',
          text: 'Hi! Please greet me warmly in one short cheerful English sentence and ask your first easy question.',
        }],
      },
    },
    {
      event_id: `greet_go_${now}`,
      type: 'response.create',
      response: {
        modalities: ['text', 'audio'],
        instructions: buildInstructions(mode),
      },
    },
  ];
}

export function extractTags(text) {
  const tags = {};
  if (!text) return {clean: '', tags};
  const clean = text.replace(/\[(FRUIT|CUP|LOCK|STEP|WIN)(?::([a-z0-9]+))?\]/gi, (_, key, val) => {
    const k = key.toUpperCase();
    tags[k] = val ? val.toLowerCase() : true;
    return '';
  }).replace(/\s{2,}/g, ' ').trim();
  return {clean, tags};
}

export function normalizeSdp(sdp) {
  const trimmed = String(sdp || '').trim().replace(/\r?\n/g, '\r\n');
  return trimmed ? trimmed + '\r\n' : '';
}

export async function connectBailianRtc({relayUrl, passcode, mode, model = DEFAULT_MODEL, audioEl, onEvent, onPhase, onError}) {
  const url = String(relayUrl || '').trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(url)) throw new Error('请先在模型设置里填写正确的 FC 转发地址');

  let pc = null;
  let dc = null;
  let stream = null;
  let closed = false;
  let transcriptBuf = '';

  const close = () => {
    if (closed) return;
    closed = true;
    try { dc?.close(); } catch {}
    try { pc?.close(); } catch {}
    if (stream) {
      for (const track of stream.getTracks()) track.stop();
      stream = null;
    }
    if (audioEl) {
      audioEl.pause();
      audioEl.srcObject = null;
    }
  };

  try {
    onPhase?.('connecting', '正在打开麦克风…');
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true},
      video: false,
    });
    if (closed) { close(); return {close}; }

    const micTrack = stream.getAudioTracks()[0];
    // Gate upstream audio with replaceTrack(null) until session.created arrives per Bailian docs
    micTrack.enabled = false;

    pc = new RTCPeerConnection({iceServers: []});
    const audioSender = pc.addTrack(micTrack, stream);
    await audioSender.replaceTrack(null);

    pc.ontrack = ev => {
      if (closed || !audioEl) return;
      audioEl.srcObject = ev.streams[0] || new MediaStream([ev.track]);
      audioEl.play().catch(() => {});
    };

    let greeted = false;
    const handleChannel = channel => {
      dc = channel;
      channel.onmessage = ({data}) => {
        if (closed) return;
        let evt;
        try { evt = JSON.parse(data); } catch { return; }
        if (evt.type === 'session.created') {
          micTrack.enabled = true;
          audioSender.replaceTrack(micTrack).catch(() => {});
          channel.send(JSON.stringify(buildSessionUpdate(mode)));
          onPhase?.('connecting', '正在唤醒伙伴…');
        } else if (evt.type === 'session.updated' && !greeted) {
          greeted = true;
          for (const msg of buildGreetingEvents(mode)) {
            if (channel.readyState === 'open') channel.send(JSON.stringify(msg));
          }
          onPhase?.('speaking', '伙伴正在打招呼…');
        } else if (evt.type === 'input_audio_buffer.speech_started') {
          onPhase?.('recording', '正在听你说…');
        } else if (evt.type === 'input_audio_buffer.speech_stopped') {
          onPhase?.('speaking', '正在回应…');
        } else if (evt.type === 'response.audio_transcript.delta' || evt.type === 'response.text.delta') {
          transcriptBuf += evt.delta || '';
          const {clean, tags} = extractTags(transcriptBuf);
          onPhase?.('speaking', '正在说话…');
          onEvent?.({type: 'transcript', text: clean, tags, done: false});
        } else if (evt.type === 'response.audio_transcript.done' || evt.type === 'response.text.done') {
          const full = evt.transcript || evt.text || transcriptBuf;
          transcriptBuf = '';
          const {clean, tags} = extractTags(full);
          onEvent?.({type: 'transcript', text: clean, tags, done: true});
          onPhase?.('listening', '轮到你开口说啦');
        } else if (evt.type === 'response.done') {
          transcriptBuf = '';
          onPhase?.('listening', '轮到你开口说啦');
        } else if (evt.type === 'error') {
          onError?.(evt.error?.message || '模型返回错误');
        }
      };
    };

    handleChannel(pc.createDataChannel('oai-events'));
    pc.ondatachannel = ev => handleChannel(ev.channel);

    onPhase?.('connecting', '正在连接千问实时语音…');
    const offer = await pc.createOffer({offerToReceiveAudio: true, offerToReceiveVideo: false});
    await pc.setLocalDescription(offer);
    if (pc.iceGatheringState !== 'complete') {
      await new Promise(resolve => {
        const timer = setTimeout(resolve, 1500);
        pc.addEventListener('icegatheringstatechange', () => {
          if (pc.iceGatheringState === 'complete') { clearTimeout(timer); resolve(); }
        });
      });
    }
    const localSdp = pc.localDescription?.sdp || offer.sdp;

    const headers = {'Content-Type': 'application/sdp'};
    if (passcode) headers['x-quest-pass'] = passcode;
    const directEndpoint = `${url}${url.includes('?') ? '&' : '?'}model=${encodeURIComponent(model)}`;
    let resp;
    try {
      // Prefer same-origin Cloudflare Pages Function (/api/rtc) to avoid CORS/OPTIONS preflight
      const proxyUrl = `/api/rtc?model=${encodeURIComponent(model)}`;
      resp = await fetch(proxyUrl, {
        method: 'POST',
        headers: {...headers, 'x-quest-relay': url},
        body: localSdp,
      });
      if (resp.status === 404 || resp.status === 405) {
        resp = await fetch(directEndpoint, {method: 'POST', headers, body: localSdp});
      }
    } catch {
      try {
        resp = await fetch(directEndpoint, {method: 'POST', headers, body: localSdp});
      } catch {
        throw new Error(`连不上 FC（请检查 FC 地址：${url}）`);
      }
    }
    if (resp.status === 401) throw new Error('访问口令（PASSCODE）不对，请在模型设置里核对');
    if (!resp.ok) {
      const detail = (await resp.text()).slice(0, 160);
      throw new Error(`握手失败 (${resp.status}) ${detail}`);
    }
    const answerSdp = normalizeSdp(await resp.text());
    if (!answerSdp) throw new Error('转发服务返回的 SDP 为空');
    await pc.setRemoteDescription({type: 'answer', sdp: answerSdp});

    return {
      close,
      setMuted(muted) {
        if (micTrack) micTrack.enabled = !muted;
      },
      promptAgain() {
        if (dc && dc.readyState === 'open') {
          dc.send(JSON.stringify({
            event_id: `rep_${Date.now()}`,
            type: 'response.create',
            response: {modalities: ['text', 'audio'], instructions: buildInstructions(mode)},
          }));
        }
      },
      askHint() {
        if (dc && dc.readyState === 'open') {
          dc.send(JSON.stringify({
            event_id: `hint_item_${Date.now()}`,
            type: 'conversation.item.create',
            item: {
              type: 'message',
              role: 'user',
              content: [{
                type: 'input_text',
                text: 'The child is shy and unsure what to say. Give one super simple, slow, friendly English example sentence they can repeat right now.',
              }],
            },
          }));
          dc.send(JSON.stringify({
            event_id: `hint_go_${Date.now()}`,
            type: 'response.create',
            response: {modalities: ['text', 'audio'], instructions: buildInstructions(mode)},
          }));
        }
      },
    };
  } catch (err) {
    close();
    throw err;
  }
}
