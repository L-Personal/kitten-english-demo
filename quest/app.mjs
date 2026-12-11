import {
  CHAT_INTERESTS, CHEST_THEMES, ESCAPE_MISSIONS, STEP_LABELS, applySpeechUpdate,
  buildDynamicInstructions, buildFollowUpNudge, buildGreetingPrompt, buildHintPrompt,
  buildSimplerPrompt, createQuestState, isRepeatedUtterance, needsFollowUpQuestion,
} from './engine.mjs';
import {detectChatProp, renderChatSvg, renderChestSvg, renderEscapeSvg} from './art.mjs';
import {connectBailianRtc} from './rtc.mjs';
import {lookupWord, lookupWordOnline, playWordAudio, tokenizeSentence} from './vocab.mjs';

const STORAGE_KEY = 'storyquest_cfg_v1';
const STATS_KEY = 'storyquest_stats_v1';
const dom = Object.fromEntries([
  'open-settings-home', 'open-settings-stage', 'close-settings', 'settings-modal', 'key-box',
  'setup-banner', 'relay-url-input', 'relay-pass-input', 'save-settings', 'key-hint',
  'home-stars', 'home-wins', 'stage-stars',
  'view-home', 'view-stage', 'start-escape', 'start-chest', 'start-chat',
  'btn-home', 'step-bar', 'sub-picker', 'mission-goal', 'clue-bar', 'orb-ring', 'orb-art', 'prompt-card',
  'heard-line', 'scaffold-line', 'prompt-en', 'prompt-zh',
  'word-pop', 'word-pop-en', 'word-pop-zh', 'word-pop-speak', 'word-pop-close',
  'live-error', 'live-error-text', 'btn-retry-live', 'btn-fix-settings',
  'topic-bar', 'input-zone', 'btn-mic', 'mic-caption', 'live-tools',
  'btn-simpler', 'btn-ask-hint', 'btn-new-topic',
  'win-actions', 'btn-again', 'btn-to-chat', 'audio',
].map(id => [id, document.getElementById(id)]));

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let state = null;
let promptText = '';
let currentPhase = 'listening';
let pendingMode = null;
const lastPicked = {escape: null, chest: null, chat: null};
let selectedChestTheme = 'all';
let selectedMissionId = 'random';
let selectedChatInterest = 'free';
let audioCtx = null;
let liveSession = null;
let micOpen = false;
let connectSeq = 0;
let actionTimer = null;
let activeLookupWord = '';
let autoFollowUpUsed = false;
let followUpTimer = null;
let lastAiText = '';
let liveChatProp = null;

function warmUpAudioOutput() {
  // Play an inaudible 50ms pulse inside the tap gesture so iOS Safari wakes its speaker pipeline early
  const ctx = ensureCtx();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.00001, ctx.currentTime);
    osc.connect(g).connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  } catch {}
}

let lookupSeq = 0;

function showWordLookup(rawWord, triggerBtn) {
  const info = lookupWord(rawWord);
  if (!info) return;
  const seq = ++lookupSeq;
  activeLookupWord = info.word;
  document.querySelectorAll('.word-tap.picked').forEach(el => el.classList.remove('picked'));
  triggerBtn?.classList.add('picked');
  dom['word-pop-en'].textContent = info.base && info.base !== info.word ? `${info.word} (${info.base})` : info.word;
  dom['word-pop'].hidden = false;
  // Silent on tap so iOS WebRTC audio/mic session is NEVER disturbed; tap 🔊 to hear WebAudio pronunciation.
  if (info.zh) {
    dom['word-pop-zh'].textContent = `意思：${info.zh}`;
  } else {
    dom['word-pop-zh'].textContent = '正在查释义…';
    lookupWordOnline(info.word).then(zh => {
      if (seq !== lookupSeq || dom['word-pop'].hidden) return;
      dom['word-pop-zh'].textContent = zh ? `意思：${zh}` : '暂未查到中文意思，可点「读一遍」听发音';
    });
  }
}

function hideWordLookup() {
  activeLookupWord = '';
  dom['word-pop'].hidden = true;
  document.querySelectorAll('.word-tap.picked').forEach(el => el.classList.remove('picked'));
}

function renderClickableWords(container, text, prefix = '') {
  container.innerHTML = '';
  if (prefix) container.appendChild(document.createTextNode(prefix));
  const tokens = tokenizeSentence(text);
  for (const tok of tokens) {
    if (tok.type === 'word') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'word-tap';
      btn.textContent = tok.text;
      btn.onclick = ev => {
        ev.stopPropagation();
        showWordLookup(tok.text, btn);
      };
      container.appendChild(btn);
    } else {
      container.appendChild(document.createTextNode(tok.text));
    }
  }
}

function loadStats() {
  try {
    const raw = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
    return {stars: Number(raw.stars) || 0, wins: Number(raw.wins) || 0};
  } catch {
    return {stars: 0, wins: 0};
  }
}
let stats = loadStats();

function syncStatsUi(bump = false) {
  dom['home-stars'].textContent = `⭐ ${stats.stars}`;
  dom['home-wins'].textContent = `🏆 ${stats.wins} 关`;
  dom['stage-stars'].textContent = `⭐ ${stats.stars}`;
  if (bump) {
    dom['stage-stars'].classList.remove('bump');
    void dom['stage-stars'].offsetWidth;
    dom['stage-stars'].classList.add('bump');
  }
}

function awardStars(delta, label, celebrate = false) {
  if (!delta) return;
  stats = {stars: stats.stars + delta, wins: stats.wins + (celebrate ? 1 : 0)};
  try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch {}
  syncStatsUi(true);
  const toast = document.createElement('div');
  toast.className = 'reward-toast';
  toast.textContent = label;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 1450);
  if (celebrate) launchConfetti();
}

function launchConfetti() {
  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  const colors = ['#f5c623', '#e05344', '#1a5c4b', '#58b4e8', '#ff8fb1', '#84cc16'];
  for (let i = 0; i < 34; i++) {
    const dot = document.createElement('span');
    dot.className = 'confetti-dot';
    dot.style.left = `${Math.random() * 98}%`;
    dot.style.background = colors[i % colors.length];
    dot.style.animationDelay = `${(Math.random() * 0.45).toFixed(2)}s`;
    dot.style.setProperty('--dur', `${(1.4 + Math.random() * 0.9).toFixed(2)}s`);
    layer.appendChild(dot);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 2600);
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        provider: 'qwen',
        relayUrl: parsed.relayUrl || '',
        passcode: parsed.passcode || '',
        difficulty: parsed.difficulty || 'auto',
      };
    }
  } catch {}
  return {provider: 'qwen', relayUrl: '', passcode: '', difficulty: 'auto'};
}
function saveConfig(next) {
  cfg = {
    provider: 'qwen',
    relayUrl: next.relayUrl ?? cfg.relayUrl ?? '',
    passcode: next.passcode ?? cfg.passcode ?? '',
    difficulty: next.difficulty ?? cfg.difficulty ?? 'auto',
  };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch {}
  syncSettingsUi();
}
let cfg = loadConfig();

const hasRelay = () => Boolean(cfg.relayUrl);

function syncSettingsUi() {
  dom['relay-url-input'].value = cfg.relayUrl || '';
  dom['relay-pass-input'].value = cfg.passcode || '';
  dom['setup-banner'].hidden = hasRelay();
  dom['open-settings-home'].textContent = hasRelay() ? '已接千问 ⚙' : '接入千问';
  document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.diff === cfg.difficulty));
  });
}

function ensureCtx() {
  if (!AudioCtx) return null;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playTone(notes, wave = 'triangle') {
  const ctx = ensureCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  notes.forEach(([freq, delay, dur, gain = 0.13]) => {
    try {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = wave;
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

function playSfx(kind, step = 1) {
  if (kind === 'tapMic') {
    // Bouncy cartoon bubble-pop up when opening mic
    playTone([[440, 0, 0.06, 0.11], [660, 0.045, 0.09, 0.13]], 'sine');
  } else if (kind === 'closeMic') {
    // Crisp soft submit chime
    playTone([[660, 0, 0.06, 0.09], [880, 0.05, 0.08, 0.1]], 'sine');
  } else if (kind === 'unlock') {
    // Ascending magic harp chime that pitches higher on each unlocked step!
    const mult = step >= 2 ? 1.12 : 1;
    playTone([
      [523.25 * mult, 0, 0.09, 0.13],
      [659.25 * mult, 0.07, 0.09, 0.14],
      [783.99 * mult, 0.14, 0.11, 0.15],
      [1046.5 * mult, 0.21, 0.24, 0.17],
    ], 'triangle');
  } else if (kind === 'sentence') {
    // Sparkly star bell for speaking a complete English sentence
    playTone([[987.77, 0, 0.1, 0.12], [1318.5, 0.08, 0.22, 0.14]], 'sine');
  } else if (kind === 'win') {
    // Joyful cartoon fanfare with triumphant high sparkle
    playTone([
      [523.25, 0, 0.11, 0.15],
      [659.25, 0.09, 0.11, 0.15],
      [783.99, 0.18, 0.12, 0.16],
      [1046.5, 0.28, 0.16, 0.18],
      [783.99, 0.42, 0.09, 0.13],
      [1046.5, 0.50, 0.42, 0.20],
    ], 'triangle');
  } else if (kind === 'pop') {
    // Playful marimba bubble pop on new topic / button tap
    playTone([[587.33, 0, 0.06, 0.1], [783.99, 0.05, 0.08, 0.1]], 'sine');
  } else if (kind === 'ping') {
    // Gentle warm marimba nudge (friendly, never harsh)
    playTone([[523.25, 0, 0.08, 0.09], [659.25, 0.07, 0.1, 0.09]], 'sine');
  }
}

function renderStepBar() {
  if (!state) return;
  const labels = state.mode === 'chest'
    ? CHEST_THEMES[state.treasure.theme].stepLabels
    : (STEP_LABELS[state.mode] || STEP_LABELS.chat);
  dom['step-bar'].innerHTML = '';
  labels.forEach((label, idx) => {
    if (idx > 0) {
      const sep = document.createElement('span');
      sep.className = 'step-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '›';
      dom['step-bar'].appendChild(sep);
    }
    const span = document.createElement('span');
    const done = state.mode === 'chest'
      ? (state.won || state.unlocked.includes(['look', 'color', 'trait'][idx]))
      : idx < state.step;
    const active = !done && (state.mode === 'chest' ? !state.won && idx === state.unlocked.length : idx === state.step);
    span.className = `step-pill${done ? ' done' : ''}${active ? ' active' : ''}`;
    span.textContent = done ? `✓ ${label.slice(2).trim()}` : label;
    dom['step-bar'].appendChild(span);
  });
}

function renderSubPicker() {
  if (!state) {
    dom['sub-picker'].hidden = true;
    dom['sub-picker'].innerHTML = '';
    return;
  }
  dom['sub-picker'].innerHTML = '';
  const items = state.mode === 'chest'
    ? [{id: 'all', label: '🎲 全部'}, ...Object.values(CHEST_THEMES).map(t => ({id: t.id, label: t.label}))]
    : state.mode === 'escape'
      ? [{id: 'random', label: '🎲 随机'}, ...ESCAPE_MISSIONS.map(m => ({id: m.id, label: m.label}))]
      : CHAT_INTERESTS.map(i => ({id: i.id, label: i.label}));
  const current = state.mode === 'chest'
    ? selectedChestTheme
    : state.mode === 'escape'
      ? selectedMissionId
      : selectedChatInterest;
  for (const item of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sub-chip';
    btn.setAttribute('aria-pressed', String(item.id === current));
    btn.textContent = item.label;
    btn.onclick = () => {
      if (state.mode === 'chest') {
        selectedChestTheme = item.id;
        openMode('chest');
      } else if (state.mode === 'escape') {
        selectedMissionId = item.id;
        openMode('escape');
      } else {
        selectedChatInterest = item.id;
        openMode('chat');
      }
    };
    dom['sub-picker'].appendChild(btn);
  }
  dom['sub-picker'].hidden = false;
}

function renderClueBar() {
  if (!state) {
    dom['clue-bar'].hidden = true;
    dom['clue-bar'].innerHTML = '';
    return;
  }
  if (state.mode === 'escape') {
    if (!state.solved?.length) {
      dom['clue-bar'].hidden = true;
      dom['clue-bar'].innerHTML = '';
      return;
    }
    dom['clue-bar'].innerHTML = '';
    for (const pid of state.solved) {
      const p = state.mission.puzzles.find(x => x.id === pid);
      if (!p) continue;
      const b = document.createElement('span');
      b.className = 'clue-badge';
      renderClickableWords(b, p.badge);
      dom['clue-bar'].appendChild(b);
    }
    dom['clue-bar'].hidden = false;
    return;
  }
  if (state.mode !== 'chest' || !state.unlocked.length) {
    dom['clue-bar'].hidden = true;
    dom['clue-bar'].innerHTML = '';
    return;
  }
  const t = state.treasure;
  const icons = CHEST_THEMES[t.theme].lockIcons;
  const map = {
    look: `${icons.look} ${t.lookBadge}`,
    color: `${icons.color} ${t.colorBadge}`,
    trait: `${icons.trait} ${t.traitBadge}`,
  };
  dom['clue-bar'].innerHTML = '';
  for (const key of state.unlocked) {
    const b = document.createElement('span');
    b.className = 'clue-badge';
    renderClickableWords(b, map[key]);
    dom['clue-bar'].appendChild(b);
  }
  dom['clue-bar'].hidden = false;
}

function renderArt() {
  if (!state) return;
  dom['orb-art'].innerHTML = state.mode === 'escape'
    ? renderEscapeSvg(state, currentPhase)
    : state.mode === 'chest'
      ? renderChestSvg(state, currentPhase)
      : renderChatSvg(state, currentPhase, liveChatProp);
}

function render() {
  if (!state) return;
  renderStepBar();
  renderSubPicker();
  if (state.mode === 'escape') {
    dom['mission-goal'].textContent = state.mission.goalEn;
    dom['mission-goal'].hidden = false;
  } else {
    dom['mission-goal'].hidden = true;
  }
  renderClueBar();
  renderArt();

  renderClickableWords(dom['prompt-en'], promptText);
  dom['prompt-zh'].hidden = true;
  dom['topic-bar'].hidden = true;

  const won = Boolean(state.won);
  dom['input-zone'].hidden = won;
  dom['win-actions'].hidden = !won;
  dom['prompt-card'].dataset.highlight = String(!won);

  dom['live-tools'].hidden = !liveSession || won;
  dom['btn-mic'].dataset.active = String(Boolean(liveSession && micOpen));
  if (liveSession) dom['live-error'].hidden = true;
  if (won) {
    dom['btn-again'].textContent = state.mode === 'chest' ? '开下一个宝箱' : '再玩一轮';
    dom['orb-ring'].dataset.phase = 'win';
  }
}

function handleDialogueProgress(speaker, text) {
  if (!state || !text) return;
  const prevStep = state.step;
  const prevWon = state.won;
  const res = applySpeechUpdate(state, {speaker, text});
  const changed = res.state !== state && (
    res.state.step !== state.step ||
    res.state.won !== state.won ||
    res.animation !== null
  );
  state = res.state;
  if (res.scaffold) {
    dom['scaffold-line'].className = 'scaffold-line encourage';
    renderClickableWords(dom['scaffold-line'], res.scaffold, '💬 Try: ');
    dom['scaffold-line'].hidden = false;
  } else if (res.completeSentence) {
    dom['scaffold-line'].className = 'scaffold-line praise';
    dom['scaffold-line'].textContent = '🌟 Great full sentence! +2 ⭐';
    dom['scaffold-line'].hidden = false;
  }
  if (state.won && !prevWon) {
    awardStars(5, '🏆 +5 ⭐ Awesome!', true);
    playSfx('win');
  } else if (res.completeSentence) {
    awardStars(2, '🌟 +2 ⭐ Full Sentence!');
    playSfx(state.step > prevStep ? 'unlock' : 'sentence', state.step);
  } else if (state.step > prevStep) {
    awardStars(1, '🔓 +1 ⭐ Unlocked!');
    playSfx('unlock', state.step);
  } else if (res.sfx) {
    playSfx(res.sfx, state.step);
  }
  if (res.promptChanged && liveSession) {
    liveSession.updateInstructions(buildDynamicInstructions(state));
  }
  if (changed) {
    render();
    clearTimeout(actionTimer);
    if (!state.won && state.action !== 'idle') {
      actionTimer = setTimeout(() => {
        if (state && !state.won) {
          state = {...state, action: 'idle'};
          renderArt();
        }
      }, 2200);
    }
  }
}

function stopLive() {
  connectSeq += 1;
  clearTimeout(actionTimer);
  clearTimeout(followUpTimer);
  autoFollowUpUsed = false;
  lastAiText = '';
  if (liveSession) {
    liveSession.close();
    liveSession = null;
  }
  micOpen = false;
}

async function startLive() {
  if (!state) return;
  stopLive();
  const mySeq = connectSeq;
  dom['live-error'].hidden = true;
  dom['live-tools'].hidden = true;
  dom['heard-line'].hidden = true;
  dom['heard-line'].textContent = '';
  dom['scaffold-line'].hidden = true;
  dom['scaffold-line'].textContent = '';
  hideWordLookup();
  dom['mic-caption'].textContent = '正在连接千问…';
  try {
    const session = await connectBailianRtc({
      relayUrl: cfg.relayUrl,
      passcode: cfg.passcode,
      instructions: buildDynamicInstructions(state),
      greetingPrompt: buildGreetingPrompt(state),
      audioEl: dom.audio,
      onPhase(phase, text) {
        if (!state || mySeq !== connectSeq) return;
        currentPhase = phase;
        dom['orb-ring'].dataset.phase = state.won ? 'win' : phase;
        dom['mic-caption'].textContent = text;
        if (phase === 'listening' && promptText === '正在连接伙伴…') {
          promptText = '准备好了，点下方麦克风说话';
          dom['prompt-en'].textContent = promptText;
        }
        renderArt();
      },
      onMicChange(open) {
        if (!state || mySeq !== connectSeq) return;
        micOpen = Boolean(open);
        dom['btn-mic'].dataset.active = String(micOpen);
      },
      onConnectedAudioReady() {
        if (!state || mySeq !== connectSeq) return;
        // Soft chime wakes the iOS hardware audio DAC cleanly right before the AI speaks word 1
        playTone([[523.25, 0, 0.09, 0.06], [659.25, 0.07, 0.12, 0.06]], 'sine');
      },
      onAiTurnDone(finalText) {
        if (!state || mySeq !== connectSeq || state.won || !liveSession) return;
        const aiRepeated = Boolean(lastAiText && isRepeatedUtterance(lastAiText, finalText));
        lastAiText = finalText;
        if (aiRepeated && !autoFollowUpUsed) {
          autoFollowUpUsed = true;
          clearTimeout(followUpTimer);
          followUpTimer = setTimeout(() => {
            if (!state || mySeq !== connectSeq || !liveSession || micOpen) return;
            liveSession.askCustom(buildSimplerPrompt(state), '换个更简单的说法…');
          }, 900);
          return;
        }
        if ((state.mode === 'chat' || state.mode === 'escape') && !autoFollowUpUsed && needsFollowUpQuestion(finalText)) {
          autoFollowUpUsed = true;
          clearTimeout(followUpTimer);
          followUpTimer = setTimeout(() => {
            if (!state || mySeq !== connectSeq || !liveSession || micOpen) return;
            liveSession.askCustom(buildFollowUpNudge(state), '伙伴还想问你一句…');
          }, 900);
        }
      },
      onEvent(ev) {
        if (!state || mySeq !== connectSeq) return;
        dom['live-error'].hidden = true;
        if (ev.type === 'heard' && ev.text) {
          autoFollowUpUsed = false;
          clearTimeout(followUpTimer);
          const maybeProp = state.mode === 'chat' ? detectChatProp(ev.text) : null;
          if (maybeProp && maybeProp !== liveChatProp) {
            liveChatProp = maybeProp;
            playSfx('pop');
            renderArt();
          }
          dom['heard-line'].textContent = `🎤 ${ev.text}`;
          dom['heard-line'].hidden = false;
          handleDialogueProgress('user', ev.text);
          return;
        }
        if (ev.type !== 'transcript') return;
        if (ev.text) {
          promptText = ev.text;
          renderClickableWords(dom['prompt-en'], promptText);
          if (state.mode === 'chat') {
            const aiProp = detectChatProp(ev.text);
            if (aiProp && aiProp !== liveChatProp) {
              liveChatProp = aiProp;
              renderArt();
            }
          }
        }
      },
      onError(msg) {
        if (!state || mySeq !== connectSeq) return;
        dom['live-error-text'].textContent = `千问语音报错：${msg}`;
        dom['live-error'].hidden = false;
      },
    });
    if (mySeq !== connectSeq || !state) {
      session.close();
      return;
    }
    liveSession = session;
    render();
  } catch (err) {
    if (mySeq !== connectSeq || !state) return;
    liveSession = null;
    micOpen = false;
    currentPhase = 'idle';
    dom['orb-ring'].dataset.phase = 'idle';
    dom['mic-caption'].textContent = '未连上千问';
    promptText = '未连接';
    dom['live-error-text'].textContent = `千问未连上：${err.message}`;
    dom['live-error'].hidden = false;
    render();
  }
}

function openModal(modeAfterSave = null) {
  pendingMode = modeAfterSave;
  syncSettingsUi();
  dom['settings-modal'].hidden = false;
}

function openMode(mode) {
  if (!hasRelay()) {
    openModal(mode);
    return;
  }
  stopLive();
  ensureCtx();
  warmUpAudioOutput();
  dom.audio.muted = false;
  dom['view-home'].hidden = true;
  dom['view-stage'].hidden = false;
  state = createQuestState(mode, {
    lastId: lastPicked[mode],
    difficulty: cfg.difficulty,
    theme: selectedChestTheme,
    missionId: selectedMissionId,
    interest: selectedChatInterest,
  });
  lastPicked[mode] = mode === 'escape' ? state.mission.id : (mode === 'chest' ? state.treasure.id : state.interest.id);
  liveChatProp = mode === 'chat'
    ? ({games: 'game', cartoons: 'game', sports: 'sport', science: 'space', food: 'food'}[selectedChatInterest] || null)
    : null;
  playSfx('pop');
  dom['btn-new-topic'].textContent = mode === 'chest' ? '🎲 换个宝藏' : (mode === 'escape' ? '🎲 换个密室' : '🎲 重开聊');
  promptText = '正在连接伙伴…';
  currentPhase = 'connecting';
  render();
  void startLive();
}

function goHome() {
  stopLive();
  dom.audio.pause();
  state = null;
  dom['view-stage'].hidden = true;
  dom['view-home'].hidden = false;
  syncSettingsUi();
}

dom['start-escape'].onclick = () => openMode('escape');
dom['start-chest'].onclick = () => openMode('chest');
dom['start-chat'].onclick = () => openMode('chat');
dom['btn-home'].onclick = goHome;
dom['orb-ring'].onclick = () => {
  if (liveSession) liveSession.promptAgain();
  else if (state && hasRelay()) void startLive();
};
dom['btn-mic'].onclick = () => {
  if (!state || state.won) return;
  if (liveSession) {
    micOpen = liveSession.toggleMic();
    dom['btn-mic'].dataset.active = String(micOpen);
    playSfx(micOpen ? 'tapMic' : 'closeMic');
  } else if (hasRelay()) {
    void startLive();
  } else {
    openModal(state.mode);
  }
};
dom['btn-simpler'].onclick = () => {
  if (liveSession && state) {
    playSfx('ping');
    liveSession.askCustom(buildSimplerPrompt(state), '正在换更简单的话说…');
  }
};
dom['btn-ask-hint'].onclick = () => {
  if (liveSession && state) {
    playSfx('ping');
    liveSession.askCustom(buildHintPrompt(state), '正在给提示…');
  }
};
dom['btn-new-topic'].onclick = () => {
  if (state) openMode(state.mode);
};
dom['btn-again'].onclick = () => { if (state) openMode(state.mode); };
dom['btn-to-chat'].onclick = () => openMode('chat');
dom['word-pop-speak'].onclick = () => {
  if (activeLookupWord) void playWordAudio(activeLookupWord, ensureCtx());
};
dom['word-pop-close'].onclick = hideWordLookup;

dom['setup-banner'].onclick = () => openModal(null);
dom['open-settings-home'].onclick = () => openModal(null);
dom['open-settings-stage'].onclick = () => openModal(null);
dom['btn-fix-settings'].onclick = () => openModal(null);
dom['btn-retry-live'].onclick = () => { if (state && hasRelay()) void startLive(); };
dom['close-settings'].onclick = () => { dom['settings-modal'].hidden = true; };
dom['settings-modal'].onclick = e => { if (e.target === dom['settings-modal']) dom['settings-modal'].hidden = true; };
dom['save-settings'].onclick = () => {
  const relayUrl = dom['relay-url-input'].value.trim();
  const passcode = dom['relay-pass-input'].value.trim();
  if (!/^https?:\/\//i.test(relayUrl)) {
    dom['key-hint'].textContent = '请填写以 https:// 开头的 FC 触发器地址';
    return;
  }
  saveConfig({relayUrl, passcode});
  dom['settings-modal'].hidden = true;
  const target = pendingMode || state?.mode;
  pendingMode = null;
  if (target) openMode(target);
};

document.querySelectorAll('.diff-btn').forEach(btn => {
  btn.onclick = () => saveConfig({difficulty: btn.dataset.diff});
});
syncSettingsUi();
syncStatsUi();
window.addEventListener('pagehide', () => { stopLive(); });
