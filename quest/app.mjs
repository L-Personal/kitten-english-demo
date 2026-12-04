import {CHAT_TOPICS, CHEST_RIDDLES, CUPS, FRUITS, applyTurn, createSession, getChoices} from './scenes.mjs';
import {connectBailianRtc} from './rtc.mjs';

const STORAGE_KEY = 'storyquest_cfg_v1';
const dom = Object.fromEntries([
  'open-settings-home', 'open-settings-stage', 'close-settings', 'settings-modal', 'key-box',
  'relay-url-input', 'relay-pass-input', 'save-settings', 'key-hint',
  'view-home', 'view-stage', 'start-bear', 'start-chest', 'start-chat',
  'btn-home', 'stars', 'orb-ring', 'orb-art', 'prompt-card', 'prompt-en', 'prompt-zh',
  'live-error', 'live-error-text', 'btn-retry-live', 'btn-fix-settings',
  'topic-bar', 'input-zone', 'btn-mic', 'mic-caption', 'chip-row',
  'win-actions', 'btn-again', 'btn-to-chat', 'audio',
].map(id => [id, document.getElementById(id)]));

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let state = null;
let riddleCounter = 0;
let audioCtx = null;
let recording = false;
let micStream = null;
let liveSession = null;
let liveMuted = false;

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {provider: 'demo', relayUrl: '', passcode: ''};
}
function saveConfig(next) {
  cfg = next;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch {}
  syncSettingsUi();
}
let cfg = loadConfig();

const isLiveMode = () => cfg.provider === 'qwen' && Boolean(cfg.relayUrl);

function syncSettingsUi() {
  document.querySelectorAll('.provider').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.provider === cfg.provider));
  });
  dom['key-box'].hidden = cfg.provider !== 'qwen';
  dom['relay-url-input'].value = cfg.relayUrl || '';
  dom['relay-pass-input'].value = cfg.passcode || '';
  dom['open-settings-home'].textContent = isLiveMode() ? '千问真语音' : '模型设置';
}

function ensureCtx() {
  if (!AudioCtx) return null;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playTone(notes) {
  const ctx = ensureCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  notes.forEach(([freq, delay, dur, gain = 0.12]) => {
    try {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + delay);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(gain, now + delay + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    } catch {}
  });
}

function playSfx(kind) {
  if (kind === 'win') {
    playTone([[523.25, 0, 0.16, 0.14], [659.25, 0.11, 0.16, 0.14], [783.99, 0.22, 0.18, 0.14], [1046.5, 0.34, 0.42, 0.16]]);
  } else if (kind === 'unlock') {
    playTone([[587.33, 0, 0.14, 0.12], [880, 0.1, 0.24, 0.13]]);
  } else if (kind === 'ping') {
    playTone([[660, 0, 0.12, 0.09]]);
  }
}

function playHumanClip(clipName) {
  if (!clipName || liveSession) return;
  const audio = dom.audio;
  audio.pause();
  audio.src = new URL(`./audio/${clipName}.mp3`, import.meta.url).href;
  dom['orb-ring'].dataset.phase = 'speaking';
  const done = () => {
    if (!state || liveSession) return;
    dom['orb-ring'].dataset.phase = state.mood === 'win' ? 'win' : 'listening';
  };
  audio.onended = done;
  audio.onerror = done;
  audio.play().catch(done);
}

function renderBearSvg(s) {
  const win = s.mood === 'win';
  const mouth = win
    ? '<path d="M68 93q10 10 20 0" fill="#d9483b" stroke="#3a2314" stroke-width="2.6" stroke-linecap="round"/>'
    : '<path d="M71 94q7 5 14 0" fill="none" stroke="#3a2314" stroke-width="2.8" stroke-linecap="round"/>';
  let fruitSvg = '';
  if (s.fruit) {
    if (s.fruit.id === 'apple') {
      fruitSvg = '<g class="anim-pop"><circle cx="31" cy="113" r="14" fill="#d9483b" stroke="#6c1c14" stroke-width="1.8"/><path d="M31 99c1-5 5-7 7-6" fill="none" stroke="#5b3a1d" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="38" cy="96" rx="5.5" ry="3.2" fill="#469653" transform="rotate(-20 38 96)"/></g>';
    } else if (s.fruit.id === 'banana') {
      fruitSvg = '<g class="anim-pop"><path d="M16 116c8 12 27 8 33-8-9 5-19 6-26 1-2-1-5 2-7 7z" fill="#f5c623" stroke="#8f6308" stroke-width="2" stroke-linejoin="round"/><path d="M47 107l4-4" stroke="#6b4413" stroke-width="3" stroke-linecap="round"/></g>';
    } else {
      fruitSvg = '<g class="anim-pop"><circle cx="31" cy="113" r="14" fill="#f0821c" stroke="#7d3c09" stroke-width="1.8"/><circle cx="27" cy="109" r="2.2" fill="#ffd299"/><ellipse cx="37" cy="98" rx="5.5" ry="3.2" fill="#469653"/></g>';
    }
  }
  const cupColors = {red: '#e0483e', blue: '#2e86de', yellow: '#f2be22'};
  const cupFill = s.cup ? (cupColors[s.cup.id] || s.cup.color) : '';
  const cupSvg = s.cup
    ? `<g class="anim-pop"><rect x="112" y="102" width="23" height="25" rx="5" fill="${cupFill}" stroke="#24352d" stroke-width="2"/><path d="M135 107h5a4.5 4.5 0 0 1 0 12h-5" fill="none" stroke="${cupFill}" stroke-width="3.5"/><rect x="116" y="106" width="4" height="15" rx="2" fill="#ffffff77"/></g>`
    : '';
  const sparkles = win
    ? '<g class="anim-pop"><path d="M26 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#e09a1e"/><path d="M128 28l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#d9483b"/><path d="M78 14l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#1a5c4b"/></g>'
    : '';
  return `<svg viewBox="0 0 156 156" class="anim-float">
    ${sparkles}
    <circle cx="48" cy="46" r="17" fill="#a66939"/><circle cx="108" cy="46" r="17" fill="#a66939"/>
    <circle cx="48" cy="46" r="9" fill="#dfae82"/><circle cx="108" cy="46" r="9" fill="#dfae82"/>
    <ellipse cx="78" cy="126" rx="34" ry="22" fill="#b87643"/>
    <ellipse cx="78" cy="128" rx="19" ry="13" fill="#efd2b2"/>
    <circle cx="78" cy="76" r="38" fill="#b87643"/>
    <ellipse cx="78" cy="88" rx="19" ry="14" fill="#f3d6b6"/>
    <circle cx="62" cy="70" r="4.8" fill="#231811"/><circle cx="94" cy="70" r="4.8" fill="#231811"/>
    <circle cx="60.5" cy="68.5" r="1.6" fill="#fff"/><circle cx="92.5" cy="68.5" r="1.6" fill="#fff"/>
    <circle cx="52" cy="82" r="5" fill="#e8928266"/><circle cx="104" cy="82" r="5" fill="#e8928266"/>
    <ellipse cx="78" cy="82" rx="6" ry="4.4" fill="#3a2314"/>
    ${mouth}
    <ellipse cx="44" cy="124" rx="11" ry="8" fill="#a66939" transform="rotate(-18 44 124)"/>
    <ellipse cx="112" cy="124" rx="11" ry="8" fill="#a66939" transform="rotate(18 112 124)"/>
    ${fruitSvg}${cupSvg}
  </svg>`;
}

function renderChestSvg(s) {
  const locks = ['size', 'color', 'sound'].map((key, idx) => {
    const x = 44 + idx * 34;
    const open = s.unlocked.includes(key);
    return open
      ? `<g class="anim-pop"><circle cx="${x}" cy="112" r="11" fill="#1a5c4b"/><path d="M${x - 4} 112l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`
      : `<g><rect x="${x - 8}" y="106" width="16" height="13" rx="3" fill="#e8b84b" stroke="#5c3614" stroke-width="2"/><path d="M${x - 4} 106v-4a4 4 0 0 1 8 0v4" fill="none" stroke="#5c3614" stroke-width="2"/></g>`;
  }).join('');

  if (s.won) {
    const r = s.riddle;
    let pet = '';
    if (r.id === 'cat') {
      pet = `<g class="anim-pop"><polygon points="58,38 68,54 53,58" fill="${r.colorHex}" stroke="#7a5315" stroke-width="2" stroke-linejoin="round"/><polygon points="98,38 88,54 103,58" fill="${r.colorHex}" stroke="#7a5315" stroke-width="2" stroke-linejoin="round"/><circle cx="78" cy="68" r="22" fill="${r.colorHex}" stroke="#7a5315" stroke-width="2"/><circle cx="70" cy="65" r="3" fill="#231811"/><circle cx="86" cy="65" r="3" fill="#231811"/><ellipse cx="78" cy="70" rx="2.4" ry="1.8" fill="#d9756c"/><path d="M73 74q2.5 3 5 0q2.5 3 5 0" fill="none" stroke="#231811" stroke-width="1.8" stroke-linecap="round"/><path d="M52 68h9M53 73h8M95 68h9M95 73h8" stroke="#7a5315" stroke-width="1.6" stroke-linecap="round"/></g>`;
    } else if (r.id === 'frog') {
      pet = `<g class="anim-pop"><circle cx="64" cy="52" r="9" fill="${r.colorHex}" stroke="#235c2c" stroke-width="2"/><circle cx="92" cy="52" r="9" fill="${r.colorHex}" stroke="#235c2c" stroke-width="2"/><circle cx="64" cy="52" r="3.5" fill="#111"/><circle cx="92" cy="52" r="3.5" fill="#111"/><ellipse cx="78" cy="70" rx="24" ry="18" fill="${r.colorHex}" stroke="#235c2c" stroke-width="2"/><path d="M68 74q10 7 20 0" fill="none" stroke="#1f352d" stroke-width="2.4" stroke-linecap="round"/></g>`;
    } else {
      pet = `<g class="anim-pop"><ellipse cx="66" cy="38" rx="6" ry="18" fill="#fff" stroke="#9aa39c" stroke-width="2"/><ellipse cx="90" cy="38" rx="6" ry="18" fill="#fff" stroke="#9aa39c" stroke-width="2"/><ellipse cx="66" cy="39" rx="2.8" ry="11" fill="#f2b8bc"/><ellipse cx="90" cy="39" rx="2.8" ry="11" fill="#f2b8bc"/><circle cx="78" cy="68" r="21" fill="#fff" stroke="#9aa39c" stroke-width="2"/><circle cx="70" cy="65" r="3" fill="#231811"/><circle cx="86" cy="65" r="3" fill="#231811"/><circle cx="78" cy="71" r="2.6" fill="#e5888e"/></g>`;
    }
    return `<svg viewBox="0 0 156 156">
      <path d="M24 26l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#e09a1e"/>
      <path d="M132 28l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#1a5c4b"/>
      <path d="M28 88l-10-28 96-14 14 42z" fill="#7d4a1e" stroke="#5c3614" stroke-width="2.5"/>
      ${pet}
      <rect x="28" y="88" width="100" height="46" rx="10" fill="#9c622d" stroke="#5c3614" stroke-width="3"/>
      <rect x="28" y="96" width="100" height="8" fill="#e4b24c"/>
    </svg>`;
  }

  return `<svg viewBox="0 0 156 156" class="anim-float">
    <path d="M32 66c0-20 18-30 46-30s46 10 46 30" fill="#b87638" stroke="#5c3614" stroke-width="3"/>
    <rect x="28" y="64" width="100" height="66" rx="10" fill="#9c622d" stroke="#5c3614" stroke-width="3"/>
    <rect x="28" y="76" width="100" height="9" fill="#e4b24c"/>
    <text x="78" y="57" text-anchor="middle" font-size="22" font-weight="800" fill="#fff8e0">?</text>
    ${locks}
  </svg>`;
}

function renderChatSvg() {
  return `<svg viewBox="0 0 156 156" class="anim-float">
    <ellipse cx="42" cy="84" rx="16" ry="30" fill="#c98d4b" stroke="#5c3614" stroke-width="2.5" transform="rotate(14 42 84)"/>
    <ellipse cx="114" cy="84" rx="16" ry="30" fill="#c98d4b" stroke="#5c3614" stroke-width="2.5" transform="rotate(-14 114 84)"/>
    <circle cx="78" cy="80" r="44" fill="#f2c98a" stroke="#5c3614" stroke-width="2.5"/>
    <ellipse cx="78" cy="96" rx="20" ry="15" fill="#fff3de"/>
    <circle cx="62" cy="74" r="5" fill="#231811"/><circle cx="94" cy="74" r="5" fill="#231811"/>
    <circle cx="60.5" cy="72.5" r="1.7" fill="#fff"/><circle cx="92.5" cy="72.5" r="1.7" fill="#fff"/>
    <circle cx="50" cy="88" r="6" fill="#e8928288"/><circle cx="106" cy="88" r="6" fill="#e8928288"/>
    <ellipse cx="78" cy="89" rx="6.5" ry="4.5" fill="#3a2314"/>
    <path d="M68 100q10 8 20 0" fill="none" stroke="#3a2314" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

function render() {
  if (!state) return;
  const slots = dom.stars.querySelectorAll('.star-slot');
  slots.forEach((el, idx) => {
    const lit = state.mode === 'chest'
      ? (state.won ? true : idx < state.unlocked.length)
      : idx < state.step;
    el.classList.toggle('lit', lit);
  });

  dom['orb-art'].innerHTML = state.mode === 'bear'
    ? renderBearSvg(state)
    : state.mode === 'chest'
      ? renderChestSvg(state)
      : renderChatSvg();

  dom['prompt-en'].textContent = state.promptEn;
  dom['prompt-zh'].textContent = state.subZh;

  if (state.mode === 'chat' && !liveSession) {
    dom['topic-bar'].hidden = false;
    dom['topic-bar'].innerHTML = '';
    CHAT_TOPICS.forEach((t, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topic-pill';
      btn.textContent = t.label;
      btn.setAttribute('aria-pressed', String(idx === state.topicIndex));
      btn.onclick = () => {
        state = createSession('chat', {topicIndex: idx});
        render();
        playHumanClip(state.clip);
      };
      dom['topic-bar'].appendChild(btn);
    });
  } else {
    dom['topic-bar'].hidden = true;
  }

  const won = state.mood === 'win';
  dom['input-zone'].hidden = won;
  dom['win-actions'].hidden = !won;
  dom['prompt-card'].dataset.highlight = String(!won);

  if (isLiveMode()) {
    dom['chip-row'].hidden = true;
    dom['chip-row'].innerHTML = '';
    dom['btn-mic'].dataset.active = String(Boolean(liveSession && !liveMuted));
    if (liveSession) {
      dom['live-error'].hidden = true;
      dom['mic-caption'].textContent = liveMuted ? '已静音 · 点一下继续说' : '千问实时语音已接通 · 直接开口说';
    }
    return;
  }

  dom['live-error'].hidden = true;
  dom['chip-row'].hidden = false;
  if (!won) {
    const choices = getChoices(state);
    dom['chip-row'].style.gridTemplateColumns = `repeat(${choices.length}, 1fr)`;
    dom['chip-row'].innerHTML = '';
    for (const c of choices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip-btn ${c.style === 'full' ? 'full' : ''}`;
      btn.dataset.choiceId = c.id;
      btn.textContent = c.label;
      btn.onclick = () => commitChoice(c);
      dom['chip-row'].appendChild(btn);
    }
    dom['orb-ring'].dataset.phase = 'listening';
    dom['mic-caption'].textContent = '演示预览模式 · 点右上角接千问真语音';
  } else {
    dom['btn-again'].textContent = state.mode === 'chest' ? '换新谜底' : '换组合再玩';
    dom['orb-ring'].dataset.phase = 'win';
  }
}

function applyLiveTags(tags) {
  if (!state || !tags) return;
  let changed = false;
  if (state.mode === 'bear') {
    if (tags.FRUIT && !state.fruit) {
      const f = FRUITS.find(x => x.id === tags.FRUIT);
      if (f) { state.fruit = f; state.step = Math.max(state.step, 1); playSfx('unlock'); changed = true; }
    }
    if (tags.CUP && !state.cup) {
      const c = CUPS.find(x => x.id === tags.CUP);
      if (c) { state.cup = c; state.step = Math.max(state.step, 2); playSfx('unlock'); changed = true; }
    }
    if (tags.WIN && state.mood !== 'win') {
      state.step = 3; state.mood = 'win'; playSfx('win'); changed = true;
    }
  } else if (state.mode === 'chest') {
    if (tags.LOCK && ['size', 'color', 'sound'].includes(tags.LOCK) && !state.unlocked.includes(tags.LOCK)) {
      state.unlocked = [...state.unlocked, tags.LOCK];
      state.step = state.unlocked.length;
      playSfx('unlock');
      changed = true;
    }
    if (tags.WIN && !state.won) {
      const match = CHEST_RIDDLES.find(r => r.id === tags.WIN);
      if (match) state.riddle = match;
      state.won = true; state.step = 3; state.mood = 'win'; playSfx('win'); changed = true;
    }
  }
  if (changed) render();
}

function stopLive() {
  if (liveSession) {
    liveSession.close();
    liveSession = null;
  }
  liveMuted = false;
}

async function startLive(mode) {
  stopLive();
  dom['live-error'].hidden = true;
  dom['chip-row'].hidden = true;
  dom['chip-row'].innerHTML = '';
  dom['mic-caption'].textContent = '正在连接千问实时语音…';
  try {
    liveSession = await connectBailianRtc({
      relayUrl: cfg.relayUrl,
      passcode: cfg.passcode,
      mode,
      audioEl: dom.audio,
      onPhase(phase, text) {
        if (!state) return;
        dom['orb-ring'].dataset.phase = state.mood === 'win' ? 'win' : phase;
        dom['mic-caption'].textContent = text;
      },
      onEvent(ev) {
        if (!state || ev.type !== 'transcript') return;
        if (ev.text) {
          state.promptEn = ev.text;
          dom['prompt-en'].textContent = ev.text;
        }
        applyLiveTags(ev.tags);
      },
      onError(msg) {
        if (!state) return;
        dom['live-error-text'].textContent = `千问语音报错：${msg}`;
        dom['live-error'].hidden = false;
      },
    });
    render();
  } catch (err) {
    liveSession = null;
    if (!state) return;
    dom['orb-ring'].dataset.phase = 'idle';
    dom['mic-caption'].textContent = '千问未连接，请先解决上方提示';
    dom['live-error-text'].textContent = `千问未连上：${err.message}`;
    dom['live-error'].hidden = false;
  }
}

function commitChoice(choice) {
  if (!state) return;
  stopMicSim();
  state = applyTurn(state, choice);
  render();
  if (state.sfx) playSfx(state.sfx);
  const clip = state.clip;
  if (clip) {
    setTimeout(() => { if (state) playHumanClip(clip); }, state.sfx === 'win' ? 420 : 180);
  }
}

function stopMicSim() {
  recording = false;
  dom['btn-mic'].dataset.active = 'false';
  if (!isLiveMode()) dom['mic-caption'].textContent = '演示预览模式 · 点右上角接千问真语音';
  if (micStream) {
    for (const t of micStream.getTracks()) t.stop();
    micStream = null;
  }
}

async function startMicSim() {
  if (!state || state.mood === 'win' || recording) return;
  if (isLiveMode()) {
    if (liveSession) {
      liveMuted = !liveMuted;
      liveSession.setMuted(liveMuted);
      render();
    } else {
      void startLive(state.mode);
    }
    return;
  }
  recording = true;
  dom.audio.pause();
  dom['btn-mic'].dataset.active = 'true';
  dom['mic-caption'].textContent = '正在听… 说完松手';
  dom['orb-ring'].dataset.phase = 'recording';
  ensureCtx();
  if (navigator.mediaDevices?.getUserMedia) {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({audio: true, video: false});
      if (!recording) stopMicSim();
    } catch {}
  }
}

function finishMicSim() {
  if (isLiveMode() || liveSession || !recording || !state) return;
  stopMicSim();
  const choices = getChoices(state);
  const pick = choices.find(c => c.style === 'full') || choices[0];
  if (pick) commitChoice(pick);
}

function openMode(mode) {
  stopLive();
  ensureCtx();
  dom.audio.muted = false;
  dom['view-home'].hidden = true;
  dom['view-stage'].hidden = false;
  state = createSession(mode, mode === 'chest' ? {riddleIndex: riddleCounter++} : {});
  render();
  if (isLiveMode()) {
    void startLive(mode);
  } else {
    playSfx('ping');
    playHumanClip(state.clip);
  }
}

function goHome() {
  stopLive();
  stopMicSim();
  dom.audio.pause();
  state = null;
  dom['view-stage'].hidden = true;
  dom['view-home'].hidden = false;
}

dom['start-bear'].onclick = () => openMode('bear');
dom['start-chest'].onclick = () => openMode('chest');
dom['start-chat'].onclick = () => openMode('chat');
dom['btn-home'].onclick = goHome;
dom['orb-ring'].onclick = () => {
  if (liveSession) liveSession.promptAgain();
  else if (state?.clip) playHumanClip(state.clip);
  else playSfx('ping');
};
dom['btn-mic'].addEventListener('pointerdown', e => { e.preventDefault(); void startMicSim(); });
dom['btn-mic'].addEventListener('pointerup', finishMicSim);
dom['btn-mic'].addEventListener('pointercancel', stopMicSim);
dom['btn-again'].onclick = () => { if (state) openMode(state.mode); };
dom['btn-to-chat'].onclick = () => openMode('chat');

const openModal = () => { syncSettingsUi(); dom['settings-modal'].hidden = false; };
dom['open-settings-home'].onclick = openModal;
dom['open-settings-stage'].onclick = openModal;
dom['btn-fix-settings'].onclick = openModal;
dom['btn-retry-live'].onclick = () => { if (state && isLiveMode()) void startLive(state.mode); };
dom['close-settings'].onclick = () => { dom['settings-modal'].hidden = true; };
dom['settings-modal'].onclick = e => { if (e.target === dom['settings-modal']) dom['settings-modal'].hidden = true; };
document.querySelectorAll('.provider').forEach(btn => {
  btn.onclick = () => {
    const id = btn.dataset.provider;
    document.querySelectorAll('.provider').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    dom['key-box'].hidden = id !== 'qwen';
    if (id === 'demo') {
      saveConfig({...cfg, provider: 'demo'});
    }
  };
});
dom['save-settings'].onclick = () => {
  const relayUrl = dom['relay-url-input'].value.trim();
  const passcode = dom['relay-pass-input'].value.trim();
  if (!/^https?:\/\//i.test(relayUrl)) {
    dom['key-hint'].textContent = '请填写以 https:// 开头的 FC 触发器地址';
    return;
  }
  saveConfig({provider: 'qwen', relayUrl, passcode});
  dom['settings-modal'].hidden = true;
  if (state) void startLive(state.mode);
};
syncSettingsUi();
window.addEventListener('pagehide', () => { stopLive(); stopMicSim(); });
