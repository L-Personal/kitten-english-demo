// Browser WebRTC client for Alibaba Cloud Bailian qwen3.8-omni-flash-realtime.
// Exchanges Offer/Answer SDP via same-origin /api/rtc -> user's private FC relay
// so the API key stays in FC env vars and never enters the browser.

export const DEFAULT_MODEL = 'qwen3.8-omni-flash-realtime';
export const ECHO_TAIL_MS = 900;

export function buildInstructions(mode) {
  if (mode === 'bear') {
    return [
      'You are Barnaby Bear, a warm, playful, funny English friend talking to a 6-year-old Chinese child who mostly knows single English words.',
      'Speak warmly in ONE very short, lively English sentence (under 12 words) per turn, then STOP and wait silently for the child.',
      'Never test, grade, or lecture.',
      'Play a 3-turn imaginative snack adventure: (1) You are super hungry—ask what yummy food they want to feed you (accept ANY food—apple, banana, pizza, noodles, ice cream, even Chinese words—translate happily into English!).',
      '(2) After they feed you, react with joy and ask for a fun drink or colored cup (red, blue, yellow, milk, juice—anything works!).',
      '(3) Finally, invite them to say one easy cheerful complete sentence with you (like "Here is your banana!" or "Let\'s eat together!") to celebrate.',
      'Include silent bracket tags in your text transcript when a turn completes so the stars light up: [STEP:1], [STEP:2], [WIN], plus optional [FRUIT:apple|banana|orange] or [CUP:red|blue|yellow] if mentioned. Never read brackets out loud.',
    ].join(' ');
  }
  if (mode === 'chest') {
    return [
      'You are a playful English treasure-chest host talking to a 10-year-old Chinese child.',
      'Speak in ONE short, lively, natural English sentence (under 15 words) per turn, then STOP and wait silently for the child.',
      'Secretly pick ONE fun animal (for example a yellow cat, green frog, white rabbit, panda, or penguin) and keep it secret until the child guesses it!',
      'Give one playful starter clue right away, then invite the child to ask questions or guess freely (size, color, sound, food, habitat). If they speak Chinese or fragments, understand them warmly, model the natural English question, and answer right away.',
      'Include silent bracket tags in text transcript as clues are unlocked: [LOCK:size], [LOCK:color], [LOCK:sound], and [WIN:cat|frog|rabbit] (or [WIN]) when solved. Never pronounce brackets.',
    ].join(' ');
  }
  return [
    'You are a lively, curious English puppy pal chatting freely after school with a Chinese child (6 to 10 years old).',
    'Speak warmly in ONE short, natural English sentence (under 14 words) per turn, then STOP and wait silently for the child.',
    'Start with a fun, easy two-choice question (like "Did you have a fun day, or a sleepy day?").',
    'Follow whatever topic the child brings up—games, pets, cartoons, snacks, school, or Chinese words. Echo back one natural easy English sentence without scolding, and end with one concrete easy question.',
    'Include [STEP:1], [STEP:2], [STEP:3] silently as the conversation reaches 1, 2, and 3 happy exchanges. Never pronounce brackets.',
  ].join(' ');
}

export function buildSessionUpdate(instructions, voice = 'Tina') {
  return {
    event_id: `evt_${Date.now()}`,
    type: 'session.update',
    session: {
      modalities: ['text', 'audio'],
      voice,
      instructions,
      input_audio_transcription: {model: 'qwen3-asr-flash-realtime'},
      turn_detection: {
        type: 'server_vad',
        threshold: 0.5,
        prefix_padding_ms: 500,
        silence_duration_ms: 3000,
      },
    },
  };
}

export function buildGreetingEvents(instructions, greetingPrompt) {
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
          text: greetingPrompt || 'Start the game with one short, lively English greeting and a fun easy question!',
        }],
      },
    },
    {
      event_id: `greet_go_${now}`,
      type: 'response.create',
      response: {
        modalities: ['text', 'audio'],
        instructions,
      },
    },
  ];
}

export function stripAnyTags(text) {
  return String(text || '').replace(/\[[A-Z0-9_:-]+\]/gi, '').replace(/\s{2,}/g, ' ').trim();
}

export function normalizeSdp(sdp) {
  const trimmed = String(sdp || '').trim().replace(/\r?\n/g, '\r\n');
  return trimmed ? trimmed + '\r\n' : '';
}

export function estimateSpeechHoldMs(text, minMs = ECHO_TAIL_MS) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  // Server emits response.done while WebRTC audio is still playing out on the phone speaker.
  return Math.max(minMs, Math.min(7500, words * 430 + 900));
}

// Pure event controller: click-to-talk (mic stays OFF by default until tapped).
export function createRtcEventController({
  instructions,
  greetingPrompt,
  setMicOpen,
  sendJson,
  onPhase,
  onEvent,
  onError,
  onMicChange,
  onAiTurnDone,
  isRemoteAudioActive = () => false,
  waitForAudioReady = null,
  echoTailMs = 800,
}) {
  let currentInstructions = instructions;
  let initialized = false;
  let greeted = false;
  let disposed = false;
  let aiBusy = true;
  let micRequested = false;
  let activeResponseId = null;
  let transcriptBuf = '';
  let lastTranscript = '';
  let userSpokeInTurn = false;
  let readyTimer = null;

  const clearTimer = () => {
    if (readyTimer) {
      clearTimeout(readyTimer);
      readyTimer = null;
    }
  };

  const applyMic = () => {
    const open = Boolean(!aiBusy && micRequested && greeted);
    setMicOpen(open);
    onMicChange?.(open);
    return open;
  };

  const lockMicForAi = (phaseText = '伙伴正在说话…') => {
    clearTimer();
    aiBusy = true;
    micRequested = false;
    userSpokeInTurn = false;
    applyMic();
    onPhase?.('speaking', phaseText);
  };

  const scheduleReady = (delayMs = echoTailMs) => {
    clearTimer();
    const wait = Math.max(80, delayMs);
    const checkReady = () => {
      if (isRemoteAudioActive()) {
        readyTimer = setTimeout(checkReady, 250);
        return;
      }
      readyTimer = null;
      aiBusy = false;
      micRequested = false;
      applyMic();
      onPhase?.('listening', '点下方麦克风说话');
    };
    readyTimer = setTimeout(checkReady, wait);
  };

  const handleEvent = evt => {
    if (!evt || typeof evt !== 'object') return;
    const type = evt.type;

    if (type === 'session.created') {
      if (initialized) return;
      initialized = true;
      aiBusy = true;
      micRequested = false;
      applyMic();
      sendJson(buildSessionUpdate(currentInstructions));
      onPhase?.('connecting', '正在唤醒伙伴…');
      return;
    }

    if (type === 'session.updated') {
      if (greeted) return;
      greeted = true;
      lockMicForAi('伙伴正在打招呼…');
      const fireGreeting = () => {
        if (disposed) return;
        for (const msg of buildGreetingEvents(currentInstructions, greetingPrompt)) sendJson(msg);
      };
      if (typeof waitForAudioReady === 'function') {
        Promise.resolve(waitForAudioReady()).then(fireGreeting, fireGreeting);
      } else {
        fireGreeting();
      }
      return;
    }

    if (type === 'input_audio_buffer.speech_started') {
      if (!micRequested || aiBusy) return;
      userSpokeInTurn = true;
      onPhase?.('recording', '正在听你说… 想好了再说，说完点红键或停3秒');
      return;
    }

    if (type === 'input_audio_buffer.speech_stopped') {
      if (!micRequested || aiBusy) return;
      lockMicForAi('正在想怎么回复…');
      return;
    }

    if (type === 'conversation.item.input_audio_transcription.completed') {
      const heard = String(evt.transcript || '').trim();
      if (heard) onEvent?.({type: 'heard', text: heard});
      return;
    }

    if (type === 'response.created') {
      activeResponseId = evt.response?.id || activeResponseId;
      transcriptBuf = '';
      lastTranscript = '';
      lockMicForAi('伙伴正在说话…');
      return;
    }

    if (type === 'output_audio_buffer.started') {
      lockMicForAi('伙伴正在说话…');
      return;
    }

    if (type === 'response.audio_transcript.delta' || type === 'response.text.delta') {
      if (evt.response_id && activeResponseId && evt.response_id !== activeResponseId) return;
      lockMicForAi('伙伴正在说话…');
      transcriptBuf += evt.delta || '';
      const clean = stripAnyTags(transcriptBuf);
      lastTranscript = clean || lastTranscript;
      onEvent?.({type: 'transcript', text: clean, done: false});
      return;
    }

    if (type === 'response.audio_transcript.done' || type === 'response.text.done') {
      if (evt.response_id && activeResponseId && evt.response_id !== activeResponseId) return;
      const full = evt.transcript || evt.text || transcriptBuf;
      transcriptBuf = '';
      const clean = stripAnyTags(full);
      lastTranscript = clean || lastTranscript;
      onEvent?.({type: 'transcript', text: clean, done: true});
      if (clean) onAiTurnDone?.(clean);
      return;
    }

    if (type === 'output_audio_buffer.stopped') {
      scheduleReady(echoTailMs);
      return;
    }

    if (type === 'response.done') {
      transcriptBuf = '';
      activeResponseId = null;
      scheduleReady(estimateSpeechHoldMs(lastTranscript, echoTailMs));
      return;
    }

    if (type === 'error') {
      onError?.(evt.error?.message || '模型返回错误');
      scheduleReady(350);
    }
  };

  return {
    handleEvent,
    updateInstructions(nextInstructions) {
      if (!nextInstructions || nextInstructions === currentInstructions) return;
      currentInstructions = nextInstructions;
      if (initialized) {
        sendJson(buildSessionUpdate(currentInstructions));
      }
    },
    toggleMic() {
      if (!greeted) return false;
      if (micRequested) {
        const hadSpeech = userSpokeInTurn;
        micRequested = false;
        userSpokeInTurn = false;
        applyMic();
        if (hadSpeech) {
          // User tapped red button right after finishing -> submit immediately without waiting full 3s
          lockMicForAi('正在想怎么回复…');
          sendJson({event_id: `commit_${Date.now()}`, type: 'input_audio_buffer.commit'});
          sendJson({
            event_id: `manual_go_${Date.now()}`,
            type: 'response.create',
            response: {modalities: ['text', 'audio'], instructions: currentInstructions},
          });
        } else {
          onPhase?.('listening', '点下方麦克风说话');
        }
        return false;
      }
      clearTimer();
      aiBusy = false;
      micRequested = true;
      userSpokeInTurn = false;
      const open = applyMic();
      if (open) onPhase?.('recording', '慢慢想，正在听… 说完可点红键或停3秒');
      return open;
    },
    isMicOpen: () => Boolean(!aiBusy && micRequested && greeted),
    isAiBusy: () => aiBusy,
    promptAgain() {
      if (aiBusy) return;
      lockMicForAi('伙伴再说一遍…');
      sendJson({
        event_id: `rep_${Date.now()}`,
        type: 'response.create',
        response: {modalities: ['text', 'audio'], instructions: currentInstructions},
      });
    },
    askCustom(promptText, statusText = '正在回应…') {
      if (!greeted) return;
      lockMicForAi(statusText);
      sendJson({
        event_id: `custom_item_${Date.now()}`,
        type: 'conversation.item.create',
        item: {
          type: 'message',
          role: 'user',
          content: [{type: 'input_text', text: promptText}],
        },
      });
      sendJson({
        event_id: `custom_go_${Date.now()}`,
        type: 'response.create',
        response: {modalities: ['text', 'audio'], instructions: currentInstructions},
      });
    },
    askHint() {
      if (aiBusy) return;
      lockMicForAi('正在给提示…');
      sendJson({
        event_id: `hint_item_${Date.now()}`,
        type: 'conversation.item.create',
        item: {
          type: 'message',
          role: 'user',
          content: [{
            type: 'input_text',
            text: 'The child is shy and unsure what to say. Cheerfully give one tiny, easy English phrase they can repeat right now to move the game forward!',
          }],
        },
      });
      sendJson({
        event_id: `hint_go_${Date.now()}`,
        type: 'response.create',
        response: {modalities: ['text', 'audio'], instructions: currentInstructions},
      });
    },
    dispose() {
      disposed = true;
      clearTimer();
      micRequested = false;
      setMicOpen(false);
    },
  };
}

export async function connectBailianRtc({relayUrl, passcode, instructions, greetingPrompt, model = DEFAULT_MODEL, audioEl, onEvent, onPhase, onError, onMicChange, onAiTurnDone, onConnectedAudioReady}) {
  const url = String(relayUrl || '').trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(url)) throw new Error('请先在模型设置里填写正确的 FC 转发地址');

  let pc = null;
  let dc = null;
  let stream = null;
  let closed = false;
  let ctrl = null;

  const close = () => {
    if (closed) return;
    closed = true;
    try { ctrl?.dispose(); } catch {}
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
    // Keep mic muted by default until user taps the mic button
    micTrack.enabled = false;

    pc = new RTCPeerConnection({iceServers: []});
    const audioSender = pc.addTrack(micTrack, stream);
    await audioSender.replaceTrack(null);
    let trackAttached = false;

    let resolveAudioReady;
    let audioReadyDone = false;
    let remoteTrackStarted = false;
    let peerConnected = false;
    let warmupTimer = null;
    const markAudioReady = () => {
      if (audioReadyDone) return;
      audioReadyDone = true;
      if (warmupTimer) { clearTimeout(warmupTimer); warmupTimer = null; }
      resolveAudioReady?.();
    };
    const maybeStartWarmup = () => {
      if (audioReadyDone || warmupTimer) return;
      if (remoteTrackStarted && peerConnected) {
        onConnectedAudioReady?.();
        // Wait 650ms AFTER both ICE/DTLS connected AND audioEl.play() started so iOS speaker pipeline never clips word 1
        warmupTimer = setTimeout(markAudioReady, 650);
      }
    };
    const audioReadyPromise = new Promise(resolve => {
      resolveAudioReady = resolve;
    });
    const audioReadyFallback = setTimeout(markAudioReady, 2600);

    pc.ontrack = ev => {
      if (closed || !audioEl) return;
      const remoteStream = ev.streams[0] || new MediaStream([ev.track]);
      audioEl.srcObject = remoteStream;
      Promise.resolve(audioEl.play?.()).catch(() => {}).finally(() => {
        remoteTrackStarted = true;
        maybeStartWarmup();
      });
    };

    let activeChannel = null;
    const sendJson = obj => {
      if (closed) return;
      const ch = activeChannel && activeChannel.readyState === 'open' ? activeChannel : dc;
      if (ch && ch.readyState === 'open') {
        ch.send(JSON.stringify(obj));
      }
    };

    ctrl = createRtcEventController({
      instructions,
      greetingPrompt,
      waitForAudioReady: () => audioReadyPromise,
      setMicOpen(open) {
        if (closed) return;
        micTrack.enabled = Boolean(open);
        if (open && !trackAttached) {
          trackAttached = true;
          audioSender.replaceTrack(micTrack).catch(() => {});
        }
      },
      sendJson,
      onPhase,
      onEvent,
      onError,
      onMicChange,
      onAiTurnDone,
    });

    let gotSession = false;
    const attachChannel = channel => {
      if (!dc) dc = channel;
      channel.onmessage = ({data}) => {
        if (closed) return;
        activeChannel = channel;
        let evt;
        try { evt = JSON.parse(data); } catch { return; }
        if (evt.type === 'session.created') {
          gotSession = true;
          peerConnected = true;
          maybeStartWarmup();
          if (!trackAttached) {
            trackAttached = true;
            // Attach track while muted (micTrack.enabled === false) so RTP negotiates without leaking echo
            audioSender.replaceTrack(micTrack).catch(() => {});
          }
        }
        ctrl.handleEvent(evt);
      };
    };

    attachChannel(pc.createDataChannel('oai-events'));
    pc.ondatachannel = ev => attachChannel(ev.channel);

    const checkConnected = () => {
      if (closed || !pc) return;
      if (pc.connectionState === 'connected' || pc.iceConnectionState === 'connected' || pc.iceConnectionState === 'completed') {
        peerConnected = true;
        maybeStartWarmup();
      }
      if (pc.connectionState === 'failed' || pc.connectionState === 'disconnected') {
        onError?.('语音通道断开，请点重新连接');
      }
    };
    pc.onconnectionstatechange = checkConnected;
    pc.oniceconnectionstatechange = checkConnected;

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
    onPhase?.('connecting', '已握手，等待千问语音通道…');

    const readyGuard = setTimeout(() => {
      if (!closed && !gotSession) {
        onError?.('语音通道建立超时，请点「重新连接千问」重试');
      }
    }, 10000);
    const origClose = close;
    const closeAll = () => {
      clearTimeout(readyGuard);
      clearTimeout(audioReadyFallback);
      markAudioReady();
      origClose();
    };

    return {
      close: closeAll,
      updateInstructions(next) { ctrl?.updateInstructions(next); },
      toggleMic() { return ctrl ? ctrl.toggleMic() : false; },
      isMicOpen() { return ctrl ? ctrl.isMicOpen() : false; },
      promptAgain() { ctrl?.promptAgain(); },
      askCustom(text, statusText) { ctrl?.askCustom(text, statusText); },
      askHint() { ctrl?.askHint(); },
    };
  } catch (err) {
    close();
    throw err;
  }
}
