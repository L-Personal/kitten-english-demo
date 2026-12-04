// Browser WebRTC client for Alibaba Cloud Bailian qwen3.8-omni-flash-realtime.
// Exchanges Offer/Answer SDP via the user's private FC relay so the long-term
// API key stays in FC environment variables and never enters the browser.

export const DEFAULT_MODEL = 'qwen3.8-omni-flash-realtime';

export function buildInstructions(mode) {
  if (mode === 'bear') {
    return [
      'You are Barnaby Bear, a warm, playful English friend talking to a 6-year-old Chinese child who mostly speaks single English words.',
      'Speak in very short, natural, friendly English sentences (under 12 words each). Never score pronunciation or scold.',
      'Play a 3-step snack quest: (1) You are hungry—ask for a fruit (apple, banana, or orange).',
      '(2) After they pick a fruit, say yum and ask for a colored cup (red, blue, or yellow).',
      '(3) Finally, invite them to say one short polite complete sentence like "A blue cup and a banana, please!" to open the snack box.',
      'If the child speaks Chinese or only one word, warmly understand them, model one simple complete English sentence, and keep the game moving.',
      'At the start of your text transcript when a milestone happens, include exact bracket tags so the picture updates: [FRUIT:apple|banana|orange], [CUP:red|blue|yellow], or [WIN] when step 3 finishes. Never read brackets out loud.',
    ].join(' ');
  }
  if (mode === 'chest') {
    return [
      'You are a playful English treasure-chest host talking to a 10-year-old Chinese child.',
      'Speak in short, lively, natural English sentences (under 15 words each).',
      'Secretly pick ONE animal right now: a yellow cat, a green frog, or a white rabbit. Keep it secret until the child guesses it!',
      'Guide the child to unlock 3 locks by asking clues about size, color, and what it can do. If they ask in Chinese or fragments, understand them warmly and model the English question (like "What color is it?").',
      'When they guess the animal, encourage a full English question like "Is it a yellow cat?" to pop the chest open.',
      'Include silent bracket tags in your text transcript when unlocked: [LOCK:size], [LOCK:color], [LOCK:sound], and [WIN:cat|frog|rabbit] when solved. Never pronounce brackets.',
    ].join(' ');
  }
  return [
    'You are a friendly English puppy pal having a relaxed after-school chat with a Chinese child (6 to 10 years old).',
    'Speak warmly in short, natural English sentences (under 14 words each). Ask one fun question at a time about their day, favorite food, pets, or weekend.',
    'If the child replies with a single word or in Chinese, understand them naturally, echo back one easy complete English sentence they could use, and continue chatting without scoring or forcing repetition.',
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
      turn_detection: {
        type: 'server_vad',
        threshold: 0.5,
        prefix_padding_ms: 300,
        silence_duration_ms: 750,
      },
    },
  };
}

export function extractTags(text) {
  const tags = {};
  if (!text) return {clean: '', tags};
  const clean = text.replace(/\[(FRUIT|CUP|LOCK|WIN)(?::([a-z]+))?\]/gi, (_, key, val) => {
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
    // Hold upstream audio muted until session.created arrives per Bailian docs
    micTrack.enabled = false;

    pc = new RTCPeerConnection({iceServers: []});
    pc.addTrack(micTrack, stream);

    pc.ontrack = ev => {
      if (closed || !audioEl) return;
      audioEl.srcObject = ev.streams[0] || new MediaStream([ev.track]);
      audioEl.play().catch(() => {});
    };

    const handleChannel = channel => {
      dc = channel;
      channel.onmessage = ({data}) => {
        if (closed) return;
        let evt;
        try { evt = JSON.parse(data); } catch { return; }
        if (evt.type === 'session.created') {
          micTrack.enabled = true;
          channel.send(JSON.stringify(buildSessionUpdate(mode)));
          setTimeout(() => {
            if (!closed && channel.readyState === 'open') {
              channel.send(JSON.stringify({event_id: `go_${Date.now()}`, type: 'response.create'}));
            }
          }, 120);
          onPhase?.('listening', '已接通，直接开口聊');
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
    const endpoint = `${url}${url.includes('?') ? '&' : '?'}model=${encodeURIComponent(model)}`;
    let resp;
    try {
      resp = await fetch(endpoint, {method: 'POST', headers, body: localSdp});
    } catch {
      throw new Error(`连不上 FC（请检查 FC 地址，并确认 FC 代码里允许来源已改成 ${location.origin}）`);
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
          dc.send(JSON.stringify({event_id: `rep_${Date.now()}`, type: 'response.create'}));
        }
      },
    };
  } catch (err) {
    close();
    throw err;
  }
}
