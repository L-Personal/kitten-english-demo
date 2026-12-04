import {CHAT_TOPICS, applyTurn, createSession, getChoices} from './scenes.mjs';

const dom = Object.fromEntries([
  'mode-badge', 'open-settings', 'close-settings', 'settings-modal', 'key-box', 'api-key-input', 'key-status',
  'view-home', 'view-stage', 'start-bear', 'start-chest', 'start-chat',
  'btn-home', 'btn-sound', 'stars', 'orb-ring', 'orb-art', 'phase-pill', 'phase-text',
  'ai-en', 'ai-zh', 'btn-replay', 'coach-box', 'target-full', 'hint-sub',
  'topic-bar', 'input-zone', 'btn-mic', 'mic-label', 'wave-bars', 'sim-grid',
  'win-actions', 'btn-again', 'btn-to-chat', 'audio',
].map(id => [id, document.getElementById(id)]));

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let soundOn = true;
let state = null;
let riddleCounter = 0;
let audioCtx = null;
let recording = false;
let waveTimer = null;
let micStream = null;
let micAnalyser = null;

function ensureCtx() {
  if (!soundOn || !AudioCtx) return null;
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
  if (!soundOn) return;
  if (kind === 'win') {
    playTone([[523.25, 0, 0.16, 0.14], [659.25, 0.11, 0.16, 0.14], [783.99, 0.22, 0.18, 0.14], [1046.5, 0.34, 0.42, 0.16]]);
  } else if (kind === 'unlock') {
    playTone([[587.33, 0, 0.14, 0.12], [880, 0.1, 0.24, 0.13]]);
  } else if (kind === 'ping') {
    playTone([[660, 0, 0.12, 0.09]]);
  }
}

function playHumanClip(clipName) {
  if (!soundOn || !clipName) return;
  const audio = dom.audio;
  audio.pause();
  audio.src = new URL(`./audio/${clipName}.mp3`, import.meta.url).href;
  setPhase('speaking', '正在播放真人英语示范…');
  const done = () => {
    if (!state) return;
    if (state.mood === 'win') setPhase('win', '太棒啦！这一关通过了！');
    else setPhase('listening', '轮到你开口说啦');
  };
  audio.onended = done;
  audio.onerror = done;
  audio.play().catch(done);
}

function setPhase(phase, text) {
  dom['orb-ring'].dataset.phase = phase;
  dom['phase-pill'].dataset.phase = phase;
  dom['phase-text'].textContent = text;
}

// ---- Dynamic hand-crafted SVGs for each mode -----------------------------
function renderBearSvg(s) {
  const win = s.mood === 'win';
  const mouth = win
    ? '<path d="M68 95q10 10 20 0" fill="#d9483b" stroke="#3a2314" stroke-width="2.6" stroke-linecap="round"/>'
    : '<path d="M71 96q7 5 14 0" fill="none" stroke="#3a2314" stroke-width="2.8" stroke-linecap="round"/>';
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
      pet = `<g class="anim-pop"><polygon points="56,42 64,62 48,60" fill="${r.colorHex}"/><polygon points="100,42 92,62 108,60" fill="${r.colorHex}"/><circle cx="78" cy="68" r="22" fill="${r.colorHex}" stroke="#7a5315" stroke-width="2"/><circle cx="70" cy="65" r="3" fill="#231811"/><circle cx="86" cy="65" r="3" fill="#231811"/><path d="M74 74q4 4 8 0" fill="none" stroke="#231811" stroke-width="2" stroke-linecap="round"/></g>`;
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

function renderChatSvg(s) {
  const accents = {today: '#1a5c4b', food: '#d47d1e', animal: '#2c6687', weekend: '#5d4b8a'};
  const fill = accents[s.topic?.id] || '#1a5c4b';
  return `<svg viewBox="0 0 156 156" class="anim-float">
    <circle cx="78" cy="78" r="52" fill="${fill}"/>
    <circle cx="60" cy="70" r="6" fill="#fff"/><circle cx="96" cy="70" r="6" fill="#fff"/>
    <circle cx="58" cy="68" r="2" fill="#1a5c4b"/><circle cx="94" cy="68" r="2" fill="#1a5c4b"/>
    <path d="M58 92q20 15 40 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="46" cy="84" r="6" fill="#ffffff33"/><circle cx="110" cy="84" r="6" fill="#ffffff33"/>
  </svg>`;
}

function render() {
  if (!state) return;
  // Stars
  const slots = dom.stars.querySelectorAll('.star-slot');
  slots.forEach((el, idx) => {
    const lit = state.mode === 'chest'
      ? (state.won ? true : idx < state.unlocked.length)
      : idx < state.step;
    el.classList.toggle('lit', lit);
  });

  // Dynamic SVG art
  dom['orb-art'].innerHTML = state.mode === 'bear'
    ? renderBearSvg(state)
    : state.mode === 'chest'
      ? renderChestSvg(state)
      : renderChatSvg(state);

  // Text + full sentence coach
  dom['ai-en'].textContent = state.aiEn;
  dom['ai-zh'].textContent = state.aiZh;
  dom['target-full'].textContent = state.targetFull;
  dom['hint-sub'].textContent = state.hintSub;

  // Topic pills for free chat
  if (state.mode === 'chat') {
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

  // Choices vs win actions
  const won = state.mood === 'win';
  dom['input-zone'].hidden = won;
  dom['win-actions'].hidden = !won;

  if (!won) {
    const choices = getChoices(state);
    dom['sim-grid'].innerHTML = '';
    for (const c of choices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sim-btn';
      btn.dataset.choiceId = c.id;
      const textSpan = document.createElement('span');
      textSpan.className = 'sim-text';
      textSpan.textContent = c.text;
      const chipSpan = document.createElement('span');
      chipSpan.className = `sim-chip ${c.style}`;
      chipSpan.textContent = c.tag;
      btn.append(textSpan, chipSpan);
      btn.onclick = () => commitChoice(c);
      dom['sim-grid'].appendChild(btn);
    }
    setPhase('listening', state.mode === 'chat' ? '随时开口，聊什么都能接' : '轮到你开口说啦');
  } else {
    dom['btn-again'].textContent = state.mode === 'chest' ? '换新谜底再玩' : '换水果颜色再玩';
    setPhase('win', '太棒啦！这一关通过了！');
  }
}

function commitChoice(choice) {
  if (!state) return;
  stopMicSim();
  state = applyTurn(state, choice);
  render();
  if (state.sfx) playSfx(state.sfx);
  if (state.clip) {
    setTimeout(() => playHumanClip(state.clip), state.sfx === 'win' ? 420 : 180);
  }
}

// ---- Optional live mic visualizer / simulated hold-to-speak ---------------
function animateBars(level) {
  const bars = dom['wave-bars'].querySelectorAll('i');
  bars.forEach((b, i) => {
    const h = Math.max(5, Math.min(18, Math.round(5 + level * (10 + (i % 2) * 5) + Math.random() * 4)));
    b.style.height = `${h}px`;
  });
}

function stopMicSim() {
  recording = false;
  clearInterval(waveTimer);
  waveTimer = null;
  dom['btn-mic'].dataset.active = 'false';
  dom['mic-label'].textContent = '按住开口说话（演示直接触发）';
  dom['wave-bars'].querySelectorAll('i').forEach(b => { b.style.height = '6px'; });
  if (micStream) {
    for (const t of micStream.getTracks()) t.stop();
    micStream = null;
    micAnalyser = null;
  }
}

async function startMicSim() {
  if (!state || state.mood === 'win' || recording) return;
  recording = true;
  dom.audio.pause();
  dom['btn-mic'].dataset.active = 'true';
  dom['mic-label'].textContent = '正在听你说… 松手继续';
  setPhase('recording', '正在收音，说完松手就行…');
  ensureCtx();
  // Try reading real mic volume for lively wave animation; gracefully fall back if blocked
  if (navigator.mediaDevices?.getUserMedia && audioCtx) {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({audio: true, video: false});
      if (!recording) { stopMicSim(); return; }
      const src = audioCtx.createMediaStreamSource(micStream);
      micAnalyser = audioCtx.createAnalyser();
      micAnalyser.fftSize = 256;
      src.connect(micAnalyser);
    } catch {
      micAnalyser = null;
    }
  }
  const buf = new Uint8Array(128);
  waveTimer = setInterval(() => {
    let lv = 0.45;
    if (micAnalyser) {
      micAnalyser.getByteTimeDomainData(buf);
      let sum = 0;
      for (const v of buf) sum += Math.abs(v - 128);
      lv = Math.min(1, sum / buf.length / 26);
    }
    animateBars(lv);
  }, 90);
}

function finishMicSim() {
  if (!recording || !state) return;
  stopMicSim();
  const choices = getChoices(state);
  // Pick the full-sentence progression choice so speaking naturally advances the quest
  const pick = choices.find(c => c.style === 'full') || choices[0];
  if (pick) commitChoice(pick);
}

function openMode(mode) {
  dom['view-home'].hidden = true;
  dom['view-stage'].hidden = false;
  state = createSession(mode, mode === 'chest' ? {riddleIndex: riddleCounter++} : {});
  render();
  playSfx('ping');
  playHumanClip(state.clip);
}

function goHome() {
  stopMicSim();
  dom.audio.pause();
  state = null;
  dom['view-stage'].hidden = true;
  dom['view-home'].hidden = false;
}

// ---- Wire controls -------------------------------------------------------
dom['start-bear'].onclick = () => openMode('bear');
dom['start-chest'].onclick = () => openMode('chest');
dom['start-chat'].onclick = () => openMode('chat');
dom['btn-home'].onclick = goHome;
dom['btn-sound'].onclick = () => {
  soundOn = !soundOn;
  dom['btn-sound'].setAttribute('aria-pressed', String(soundOn));
  dom['btn-sound'].textContent = soundOn ? '原声 开' : '原声 关';
  if (!soundOn) dom.audio.pause();
};
dom['btn-replay'].onclick = () => {
  if (!state) return;
  if (state.clip) playHumanClip(state.clip);
  else playSfx('ping');
};
dom['btn-mic'].addEventListener('pointerdown', e => { e.preventDefault(); void startMicSim(); });
dom['btn-mic'].addEventListener('pointerup', finishMicSim);
dom['btn-mic'].addEventListener('pointercancel', stopMicSim);
dom['btn-mic'].addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finishMicSim(); }
});
dom['btn-again'].onclick = () => { if (state) openMode(state.mode); };
dom['btn-to-chat'].onclick = () => openMode('chat');

// Settings modal (previewing upcoming live model choice)
const PROVIDER_LABELS = {
  demo: '免 Key 动态演示',
  qwen: '待接入 · 千问 Realtime',
  gemini: '待接入 · Gemini Live',
  doubao: '待接入 · 豆包 Realtime',
};
dom['open-settings'].onclick = () => { dom['settings-modal'].hidden = false; };
dom['close-settings'].onclick = () => { dom['settings-modal'].hidden = true; };
dom['settings-modal'].onclick = e => { if (e.target === dom['settings-modal']) dom['settings-modal'].hidden = true; };
document.querySelectorAll('.provider').forEach(btn => {
  btn.onclick = () => {
    const id = btn.dataset.provider;
    document.querySelectorAll('.provider').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    dom['mode-badge'].textContent = PROVIDER_LABELS[id] || PROVIDER_LABELS.demo;
    dom['key-box'].hidden = id === 'demo';
  };
});
window.addEventListener('pagehide', stopMicSim);
