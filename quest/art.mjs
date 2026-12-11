// Child-friendly, real-time reactive SVG illustrations for StoryQuest:
// 1) Mystery Chest: peeking eyes when talking, magnifying glass / color aura / floating music notes as each lock opens, 32 treasure reveals.
// 2) Escape Room: real step-by-step prop changes inside all 6 rooms (glowing key -> flashlight beam -> open golden door; tape -> orange button -> rocket flame; etc.).
// 3) Interest Chat: expressive Sunny puppy with live topic bubbles (games, space, sports, food, pets) + listening ears + thinking dots.

function renderLiveStatusBadge(phase) {
  if (phase === 'recording') {
    return `<g class="anim-pulse-glow">
      <circle cx="136" cy="22" r="12" fill="#fdecea" stroke="#e05344" stroke-width="2"/>
      <path d="M131 22a5 5 0 0 1 10 0" fill="none" stroke="#e05344" stroke-width="2" stroke-linecap="round"/>
      <path d="M128.5 22a7.5 7.5 0 0 1 15 0" fill="none" stroke="#e05344" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
      <circle cx="136" cy="24" r="2.2" fill="#e05344"/>
    </g>`;
  }
  if (phase === 'connecting') {
    return `<g class="anim-float">
      <rect x="108" y="18" width="32" height="18" rx="9" fill="#fff" stroke="#9fd4be" stroke-width="1.8"/>
      <circle cx="117" cy="27" r="2.2" fill="#1a5c4b"/>
      <circle cx="124" cy="27" r="2.2" fill="#1a5c4b" opacity=".65"/>
      <circle cx="131" cy="27" r="2.2" fill="#1a5c4b" opacity=".35"/>
    </g>`;
  }
  return '';
}

export function renderEscapeSvg(s, phase = 'listening') {
  const id = s.mission?.id || 'attic';
  const step = s.solved?.length || s.step || 0;
  const win = s.won || step >= 3;
  const actionCls = win ? 'anim-bounce' : (s.action === 'unlock' ? 'anim-wiggle' : (phase === 'speaking' ? 'anim-happy' : (phase === 'recording' ? 'anim-tilt' : 'anim-float')));

  const dots = [0, 1, 2].map(i => {
    const x = 52 + i * 26;
    const ok = win || i < step;
    return ok
      ? `<g class="anim-pop"><circle cx="${x}" cy="138" r="8.5" fill="#1a5c4b"/><path d="M${x - 3} 138l2.5 2.5 4.8-4.8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`
      : `<circle cx="${x}" cy="138" r="7" fill="#efe9da" stroke="#a69e8c" stroke-width="1.8"/>`;
  }).join('');

  const sparkles = (win || s.action === 'unlock')
    ? `<g class="anim-spark">
        <path d="M22 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#f5c623"/>
        <path d="M134 26l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#1a5c4b"/>
      </g>`
    : '';

  let scene = '';
  if (id === 'rocket') {
    const liftY = win ? -14 : (step >= 2 ? -4 : 0);
    scene = `
      <circle cx="122" cy="34" r="14" fill="#e87a5d" stroke="#8a3a22" stroke-width="2"/>
      <circle cx="117" cy="31" r="2.8" fill="#cf5c40"/><circle cx="127" cy="38" r="2" fill="#cf5c40"/>
      <ellipse cx="78" cy="118" rx="46" ry="10" fill="#e6a47e"/>
      <g transform="translate(0 ${liftY})">
        <path d="M78 24c15 15 17 36 14 54H64c-3-18-1-39 14-54z" fill="#f7f9fb" stroke="#2c4459" stroke-width="2.4"/>
        <path d="M78 24c6 6 9 13 11 19H67c2-6 5-13 11-19z" fill="#e05344"/>
        <circle cx="78" cy="54" r="8" fill="#64c1f0" stroke="#2c4459" stroke-width="2"/>
        <polygon points="64,66 51,81 64,79" fill="#e05344"/><polygon points="92,66 105,81 92,79" fill="#e05344"/>
        ${step >= 1 ? '<rect x="69" y="67" width="18" height="6" rx="2" fill="#f5c623" stroke="#8f5a08" stroke-width="1.5" class="anim-pop"/>' : '<path d="M68 70l6-4 5 5 6-3" fill="none" stroke="#d9483b" stroke-width="2.2" stroke-linecap="round"/>'}
        ${step >= 2 ? '<circle cx="78" cy="69" r="5" fill="#f0821c" stroke="#fff" stroke-width="1.8" class="anim-pulse-glow"/>' : ''}
        ${step >= 2 ? `<polygon points="${win ? '66,78 90,78 78,116' : '71,78 85,78 78,100'}" fill="#f5a623" class="anim-flame"/>` : ''}
        ${win ? '<polygon points="72,78 84,78 78,104" fill="#fff176" class="anim-flame"/>' : ''}
      </g>`;
  } else if (id === 'dino_museum') {
    scene = `
      <ellipse cx="78" cy="118" rx="48" ry="11" fill="#d8cfb8"/>
      <polygon points="58,40 64,50 53,50" fill="#e5a01d"/><polygon points="72,34 78,44 67,44" fill="#e5a01d"/>
      <ellipse cx="72" cy="88" rx="24" ry="20" fill="#5ca35e" stroke="#2a5c2c" stroke-width="2.4"/>
      <circle cx="78" cy="60" r="19" fill="#5ca35e" stroke="#2a5c2c" stroke-width="2.4"/>
      ${step >= 1
        ? '<path d="M80 57q4-5 8 0" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="102" cy="70" rx="10" ry="6" fill="#469653" stroke="#1f5c2a" stroke-width="1.8" transform="rotate(-18 102 70)" class="anim-pop"/>'
        : '<circle cx="84" cy="56" r="3.2" fill="#111"/><circle cx="85" cy="55" r="1.1" fill="#fff"/>'}
      <path d="M76 68q9 6 17 0" fill="none" stroke="#1f352d" stroke-width="2.2" stroke-linecap="round"/>
      ${step >= 2 ? '<g class="anim-pop"><rect x="28" y="88" width="22" height="7" rx="3.5" fill="#fff" stroke="#666" stroke-width="1.8"/><circle cx="28" cy="89" r="3.5" fill="#fff" stroke="#666" stroke-width="1.5"/><circle cx="50" cy="94" r="3.5" fill="#fff" stroke="#666" stroke-width="1.5"/></g>' : ''}`;
  } else if (id === 'candy_factory') {
    scene = `
      <rect x="44" y="54" width="68" height="58" rx="8" fill="#7d4a26" stroke="#45240e" stroke-width="2.4"/>
      <path d="M44 68q17 8 34 0t34 0" fill="none" stroke="${step >= 1 ? '#fff8ea' : '#f5c623'}" stroke-width="5.5"/>
      ${step >= 1 ? '<circle cx="58" cy="48" r="5" fill="#fff8ea" stroke="#d9cfc0" stroke-width="1.5" class="anim-rise"/><circle cx="96" cy="44" r="4" fill="#fff8ea" stroke="#d9cfc0" stroke-width="1.5" class="anim-rise"/>' : ''}
      ${step >= 2 ? '<path d="M60 120q8-16 18-6q10-12 18 6z" fill="#f0821c" class="anim-flame"/><path d="M68 120q5-10 10-4q5-8 10 4z" fill="#fff176" class="anim-flame"/>' : '<rect x="52" y="80" width="16" height="12" rx="2" fill="#5c3214"/><rect x="72" y="80" width="16" height="12" rx="2" fill="#5c3214"/><rect x="92" y="80" width="12" height="12" rx="2" fill="#5c3214"/>'}
      ${win ? '<polygon points="78,24 102,60 54,60" fill="#f5c623" stroke="#8f5a08" stroke-width="2.4" class="anim-bounce"/>' : '<polygon points="62,54 78,28 94,54" fill="#f7c8d0" stroke="#8a3d52" stroke-width="2"/>'}`;
  } else if (id === 'pirate') {
    scene = `
      <path d="M36 92h84l-12 24H48z" fill="#8f5828" stroke="#4f2c0e" stroke-width="2.4"/>
      <line x1="78" y1="28" x2="78" y2="92" stroke="#5c3614" stroke-width="4"/>
      <path d="M78 32l34 22-34 20z" fill="#fff6e0" stroke="#5c3614" stroke-width="2"/>
      ${step >= 1 ? '<g class="anim-pop"><circle cx="46" cy="54" r="12" fill="#fff" stroke="#5c3614" stroke-width="2"/><path d="M46 54V47M46 54l5 3" stroke="#e05344" stroke-width="2.2" stroke-linecap="round"/></g>' : ''}
      ${step >= 2 ? '<polygon points="116,44 126,56 116,68 106,56" fill="#3a9df0" stroke="#184d7d" stroke-width="2" class="anim-pulse-glow"/>' : ''}
      ${win ? '<g class="anim-pop"><circle cx="56" cy="86" r="5" fill="#f5c623"/><circle cx="68" cy="84" r="5.5" fill="#f5c623"/><circle cx="88" cy="85" r="5.5" fill="#f5c623"/><circle cx="100" cy="87" r="5" fill="#f5c623"/></g>' : ''}`;
  } else if (id === 'robot_lab') {
    scene = `
      <line x1="78" y1="24" x2="78" y2="38" stroke="#35485c" stroke-width="3"/>
      <circle cx="78" cy="22" r="5" fill="${step >= 1 ? '#e05344' : '#9aa8b8'}" class="${step >= 1 ? 'anim-pulse-glow' : ''}"/>
      <rect x="52" y="38" width="52" height="42" rx="10" fill="#7aa8d6" stroke="#2c4459" stroke-width="2.4"/>
      <circle cx="67" cy="56" r="5.5" fill="${step >= 1 ? '#fff176' : '#526575'}"/>
      <circle cx="89" cy="56" r="5.5" fill="${step >= 1 ? '#fff176' : '#526575'}"/>
      ${step >= 2 ? '<path d="M66 68q12 8 24 0" fill="none" stroke="#2c4459" stroke-width="3" stroke-linecap="round"/>' : '<rect x="65" y="68" width="26" height="5" rx="2.5" fill="#2c4459"/>'}
      <rect x="60" y="82" width="36" height="30" rx="6" fill="#9bc0e3" stroke="#2c4459" stroke-width="2.2"/>
      ${step >= 1 ? '<rect x="68" y="90" width="20" height="12" rx="3" fill="#29a366" stroke="#145c39" stroke-width="1.8" class="anim-pop"/>' : '<rect x="68" y="90" width="20" height="12" rx="3" fill="#d9483b" opacity=".5"/>'}
      ${win ? '<path d="M114 34c0-4 5-6 8-2 3-4 8-2 8 2 0 5-8 10-8 10s-8-5-8-10z" fill="#e86a60" class="anim-rise"/>' : ''}`;
  } else {
    // Magic Attic: glowing key on step 1, bright flashlight beam on step 2, sunlit open door on win!
    scene = `
      <rect x="46" y="32" width="64" height="84" rx="10" fill="${win ? '#e8f5ee' : '#8f5828'}" stroke="#4f2c0e" stroke-width="2.8"/>
      ${win
        ? '<path d="M52 36h52v76H52z" fill="#fff8d6"/><path d="M78 52l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#f5b823" class="anim-spark"/>'
        : `<rect x="55" y="42" width="46" height="26" rx="4" fill="#a86d38" stroke="#5c3614" stroke-width="1.8"/>
           <rect x="55" y="76" width="46" height="28" rx="4" fill="#a86d38" stroke="#5c3614" stroke-width="1.8"/>
           <circle cx="96" cy="74" r="5" fill="#f5c623" stroke="#5c3614" stroke-width="1.8"/>`}
      ${step >= 1 && !win ? '<g class="anim-pop"><circle cx="30" cy="64" r="8" fill="#f5c623" stroke="#7d4a10" stroke-width="2"/><path d="M36 69l12 12M43 76l4-4" stroke="#7d4a10" stroke-width="3" stroke-linecap="round"/></g>' : ''}
      ${step >= 2 && !win ? '<polygon points="122,94 64,54 88,42" fill="#fff59d" opacity=".55" class="anim-pulse-glow"/><rect x="112" y="88" width="18" height="10" rx="3" fill="#465461" stroke="#1e2730" stroke-width="1.8" transform="rotate(-28 121 93)" class="anim-pop"/>' : ''}`;
  }

  return `<svg viewBox="0 0 156 156" class="${actionCls}">${scene}${sparkles}${dots}${renderLiveStatusBadge(phase)}</svg>`;
}

function renderTreasureReveal(t) {
  const c = t.colorHex;
  switch (t.id) {
    case 'cat':
      return `<g class="anim-bounce"><polygon points="58,38 68,54 53,58" fill="${c}" stroke="#7a5315" stroke-width="2"/><polygon points="98,38 88,54 103,58" fill="${c}" stroke="#7a5315" stroke-width="2"/><circle cx="78" cy="68" r="22" fill="${c}" stroke="#7a5315" stroke-width="2"/><circle cx="70" cy="65" r="3" fill="#231811"/><circle cx="86" cy="65" r="3" fill="#231811"/><ellipse cx="78" cy="70" rx="2.4" ry="1.8" fill="#d9756c"/><path d="M73 74q2.5 3 5 0q2.5 3 5 0" fill="none" stroke="#231811" stroke-width="1.8" stroke-linecap="round"/></g>`;
    case 'frog':
      return `<g class="anim-bounce"><circle cx="64" cy="52" r="9" fill="${c}" stroke="#235c2c" stroke-width="2"/><circle cx="92" cy="52" r="9" fill="${c}" stroke="#235c2c" stroke-width="2"/><circle cx="64" cy="52" r="3.5" fill="#111"/><circle cx="92" cy="52" r="3.5" fill="#111"/><ellipse cx="78" cy="70" rx="24" ry="18" fill="${c}" stroke="#235c2c" stroke-width="2"/><path d="M68 74q10 7 20 0" fill="none" stroke="#1f352d" stroke-width="2.4" stroke-linecap="round"/></g>`;
    case 'rabbit':
      return `<g class="anim-bounce"><ellipse cx="66" cy="36" rx="6" ry="19" fill="#fff" stroke="#9aa39c" stroke-width="2"/><ellipse cx="90" cy="36" rx="6" ry="19" fill="#fff" stroke="#9aa39c" stroke-width="2"/><ellipse cx="66" cy="37" rx="2.8" ry="11" fill="#f2b8bc"/><ellipse cx="90" cy="37" rx="2.8" ry="11" fill="#f2b8bc"/><circle cx="78" cy="68" r="21" fill="#fff" stroke="#9aa39c" stroke-width="2"/><circle cx="70" cy="65" r="3" fill="#231811"/><circle cx="86" cy="65" r="3" fill="#231811"/><circle cx="78" cy="71" r="2.6" fill="#e5888e"/></g>`;
    case 'panda':
      return `<g class="anim-bounce"><circle cx="60" cy="50" r="8" fill="#222"/><circle cx="96" cy="50" r="8" fill="#222"/><circle cx="78" cy="68" r="22" fill="#fff" stroke="#333" stroke-width="2"/><ellipse cx="69" cy="66" rx="6" ry="5" fill="#222" transform="rotate(-15 69 66)"/><ellipse cx="87" cy="66" rx="6" ry="5" fill="#222" transform="rotate(15 87 66)"/><circle cx="69" cy="65" r="2" fill="#fff"/><circle cx="87" cy="65" r="2" fill="#fff"/><ellipse cx="78" cy="73" rx="3.5" ry="2.5" fill="#222"/></g>`;
    case 'penguin':
      return `<g class="anim-bounce"><ellipse cx="78" cy="68" rx="21" ry="23" fill="#35485c" stroke="#1e2a36" stroke-width="2"/><ellipse cx="78" cy="73" rx="14" ry="16" fill="#fff"/><circle cx="70" cy="62" r="3" fill="#111"/><circle cx="86" cy="62" r="3" fill="#111"/><polygon points="73,67 83,67 78,74" fill="#f0821c"/></g>`;
    case 'elephant':
      return `<g class="anim-bounce"><ellipse cx="50" cy="66" rx="14" ry="18" fill="${c}" stroke="#596878" stroke-width="2"/><ellipse cx="106" cy="66" rx="14" ry="18" fill="${c}" stroke="#596878" stroke-width="2"/><circle cx="78" cy="68" r="22" fill="${c}" stroke="#596878" stroke-width="2"/><circle cx="70" cy="64" r="3" fill="#111"/><circle cx="86" cy="64" r="3" fill="#111"/><path d="M75 72q3 15 11 12" fill="none" stroke="#6f7f90" stroke-width="6" stroke-linecap="round"/></g>`;
    case 'giraffe':
      return `<g class="anim-bounce"><line x1="69" y1="36" x2="67" y2="48" stroke="#8f5828" stroke-width="3"/><circle cx="69" cy="35" r="3.5" fill="#8f5828"/><line x1="87" y1="36" x2="89" y2="48" stroke="#8f5828" stroke-width="3"/><circle cx="87" cy="35" r="3.5" fill="#8f5828"/><ellipse cx="78" cy="66" rx="19" ry="22" fill="${c}" stroke="#8f5828" stroke-width="2"/><circle cx="67" cy="73" r="4" fill="#b8732a"/><circle cx="88" cy="56" r="3.5" fill="#b8732a"/><circle cx="70" cy="62" r="3" fill="#111"/><circle cx="86" cy="62" r="3" fill="#111"/></g>`;
    case 'lion':
      return `<g class="anim-bounce"><circle cx="78" cy="66" r="27" fill="#c76e1f" stroke="#6e3609" stroke-width="2"/><circle cx="78" cy="68" r="19" fill="${c}" stroke="#7a4410" stroke-width="1.8"/><circle cx="70" cy="65" r="3" fill="#231811"/><circle cx="86" cy="65" r="3" fill="#231811"/><polygon points="74,70 82,70 78,75" fill="#5c2d0c"/></g>`;
    case 'monkey':
      return `<g class="anim-bounce"><circle cx="54" cy="68" r="9" fill="${c}" stroke="#5c3614" stroke-width="2"/><circle cx="102" cy="68" r="9" fill="${c}" stroke="#5c3614" stroke-width="2"/><circle cx="78" cy="68" r="21" fill="${c}" stroke="#5c3614" stroke-width="2"/><ellipse cx="78" cy="74" rx="15" ry="12" fill="#f2d2ad"/><circle cx="71" cy="64" r="3" fill="#231811"/><circle cx="85" cy="64" r="3" fill="#231811"/><path d="M71 76q7 6 14 0" fill="none" stroke="#3a2314" stroke-width="2.4" stroke-linecap="round"/></g>`;
    case 'shark':
      return `<g class="anim-bounce"><polygon points="78,34 88,54 68,54" fill="${c}" stroke="#2f4b66" stroke-width="2"/><ellipse cx="78" cy="68" rx="24" ry="19" fill="${c}" stroke="#2f4b66" stroke-width="2"/><ellipse cx="78" cy="76" rx="16" ry="9" fill="#eef4fa"/><circle cx="69" cy="63" r="3" fill="#111"/><circle cx="87" cy="63" r="3" fill="#111"/><path d="M68 74l5 4 5-4 5 4 5-4" fill="none" stroke="#2f4b66" stroke-width="2"/></g>`;
    case 'dino':
      return `<g class="anim-bounce"><polygon points="62,46 68,55 58,56" fill="#e5a01d"/><polygon points="74,40 80,50 70,51" fill="#e5a01d"/><polygon points="88,44 92,54 82,53" fill="#e5a01d"/><circle cx="78" cy="68" r="22" fill="${c}" stroke="#2a5c2c" stroke-width="2"/><circle cx="70" cy="64" r="3.2" fill="#111"/><circle cx="86" cy="64" r="3.2" fill="#111"/><path d="M69 75q9 6 18 0" fill="none" stroke="#1f352d" stroke-width="2.4" stroke-linecap="round"/></g>`;
    case 'dog':
      return `<g class="anim-bounce"><ellipse cx="56" cy="68" rx="8" ry="16" fill="#8f5828" transform="rotate(15 56 68)"/><ellipse cx="100" cy="68" rx="8" ry="16" fill="#8f5828" transform="rotate(-15 100 68)"/><circle cx="78" cy="68" r="21" fill="${c}" stroke="#5c3614" stroke-width="2"/><circle cx="70" cy="65" r="3" fill="#231811"/><circle cx="86" cy="65" r="3" fill="#231811"/><ellipse cx="78" cy="72" rx="4" ry="3" fill="#3a2314"/></g>`;
    case 'pizza':
      return `<g class="anim-bounce"><polygon points="52,82 104,78 78,34" fill="#f4c44e" stroke="#8f5414" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 82l52-4" stroke="#cf7c2b" stroke-width="7" stroke-linecap="round"/><circle cx="73" cy="64" r="5" fill="#d9483b"/><circle cx="86" cy="70" r="4.5" fill="#d9483b"/><circle cx="78" cy="51" r="4" fill="#d9483b"/></g>`;
    case 'icecream':
      return `<g class="anim-bounce"><polygon points="62,64 94,64 78,94" fill="#e2a656" stroke="#7d4a1b" stroke-width="2"/><circle cx="78" cy="53" r="18" fill="#ff9eb5" stroke="#99425a" stroke-width="2"/><circle cx="78" cy="37" r="5" fill="#d9483b"/></g>`;
    case 'watermelon':
      return `<g class="anim-bounce"><path d="M46 66a32 32 0 0 0 64 0z" fill="#3d9950" stroke="#1e5c2c" stroke-width="2.5"/><path d="M51 66a27 27 0 0 0 54 0z" fill="#e3535b"/><circle cx="67" cy="74" r="2.2" fill="#222"/><circle cx="78" cy="78" r="2.2" fill="#222"/><circle cx="89" cy="74" r="2.2" fill="#222"/></g>`;
    case 'strawberry':
      return `<g class="anim-bounce"><path d="M78 88c-16-8-22-24-18-36 4-10 18-6 18-6s14-4 18 6c4 12-2 28-18 36z" fill="#e0424f" stroke="#7d1922" stroke-width="2"/><path d="M66 46l12 6 12-6-6-8-6 4-6-4z" fill="#469653"/><circle cx="71" cy="60" r="1.8" fill="#ffe18c"/><circle cx="84" cy="61" r="1.8" fill="#ffe18c"/><circle cx="78" cy="72" r="1.8" fill="#ffe18c"/></g>`;
    case 'cake':
      return `<g class="anim-bounce"><rect x="52" y="56" width="52" height="30" rx="6" fill="#f7c8d0" stroke="#7d3a4b" stroke-width="2"/><path d="M52 65q13 6 26 0t26 0" fill="none" stroke="#fff" stroke-width="5"/><rect x="75" y="40" width="6" height="16" fill="#f5c623"/><circle cx="78" cy="36" r="5" fill="#f0821c"/></g>`;
    case 'burger':
      return `<g class="anim-bounce"><path d="M50 64a28 18 0 0 1 56 0z" fill="#e5a147" stroke="#7d4a1b" stroke-width="2"/><rect x="48" y="64" width="60" height="6" rx="3" fill="#4aa353"/><rect x="50" y="70" width="56" height="9" rx="3" fill="#7d3c1c"/><rect x="50" y="79" width="56" height="8" rx="4" fill="#e5a147" stroke="#7d4a1b" stroke-width="2"/></g>`;
    case 'banana':
      return `<g class="anim-bounce"><path d="M48 78c16 20 50 12 58-24-16 14-34 16-48 8-4-2-9 5-10 16z" fill="#f5c623" stroke="#8f6308" stroke-width="2.5" stroke-linejoin="round"/><path d="M104 54l6-7" stroke="#6b4413" stroke-width="4" stroke-linecap="round"/></g>`;
    case 'noodles':
      return `<g class="anim-bounce"><path d="M48 64h60a28 24 0 0 1-60 0z" fill="#d9483b" stroke="#6c1c14" stroke-width="2.5"/><path d="M56 62q10-12 22 0t22 0" fill="none" stroke="#f7e2a0" stroke-width="4.5" stroke-linecap="round"/><path d="M84 44l20-10M88 49l18-8" stroke="#6b4413" stroke-width="3" stroke-linecap="round"/></g>`;
    case 'rocket':
      return `<g class="anim-bounce"><path d="M78 30c14 14 16 32 14 48H64c-2-16 0-34 14-48z" fill="#f5f5f5" stroke="#35485c" stroke-width="2.5"/><path d="M78 30c6 6 9 12 11 18H67c2-6 5-12 11-18z" fill="#e05344"/><circle cx="78" cy="58" r="7" fill="#58b4e8" stroke="#35485c" stroke-width="2"/><polygon points="64,66 53,80 64,78" fill="#e05344"/><polygon points="92,66 103,80 92,78" fill="#e05344"/><polygon points="71,78 85,78 78,92" fill="#f5a623"/></g>`;
    case 'train':
      return `<g class="anim-bounce"><rect x="48" y="48" width="60" height="32" rx="6" fill="#3c7ec2" stroke="#1e3c5e" stroke-width="2.5"/><rect x="55" y="54" width="16" height="12" rx="2" fill="#e6f3ff"/><rect x="76" y="54" width="24" height="12" rx="2" fill="#e6f3ff"/><rect x="56" y="38" width="10" height="10" fill="#e05344"/><circle cx="60" cy="83" r="6" fill="#333"/><circle cx="96" cy="83" r="6" fill="#333"/></g>`;
    case 'airplane':
      return `<g class="anim-bounce"><ellipse cx="78" cy="64" rx="30" ry="11" fill="#e8f1fa" stroke="#35587a" stroke-width="2.5"/><polygon points="68,54 88,54 78,34" fill="#6ba3d6" stroke="#35587a" stroke-width="2"/><polygon points="68,74 88,74 78,88" fill="#6ba3d6" stroke="#35587a" stroke-width="2"/><circle cx="66" cy="64" r="3" fill="#35587a"/><circle cx="78" cy="64" r="3" fill="#35587a"/><circle cx="90" cy="64" r="3" fill="#35587a"/></g>`;
    case 'firetruck':
      return `<g class="anim-bounce"><rect x="46" y="52" width="64" height="28" rx="5" fill="#d93d34" stroke="#6e1712" stroke-width="2.5"/><rect x="88" y="56" width="16" height="12" rx="2" fill="#d6eefc"/><line x1="50" y1="46" x2="96" y2="46" stroke="#e5c14d" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="82" r="6.5" fill="#222"/><circle cx="96" cy="82" r="6.5" fill="#222"/></g>`;
    case 'submarine':
      return `<g class="anim-bounce"><rect x="70" y="38" width="16" height="16" rx="4" fill="#f0b83a" stroke="#7a5310" stroke-width="2"/><ellipse cx="78" cy="66" rx="30" ry="16" fill="#f0b83a" stroke="#7a5310" stroke-width="2.5"/><circle cx="66" cy="66" r="5.5" fill="#8cd3f5" stroke="#35587a" stroke-width="2"/><circle cx="80" cy="66" r="5.5" fill="#8cd3f5" stroke="#35587a" stroke-width="2"/><circle cx="94" cy="66" r="5.5" fill="#8cd3f5" stroke="#35587a" stroke-width="2"/></g>`;
    case 'bicycle':
      return `<g class="anim-bounce"><circle cx="56" cy="74" r="13" fill="none" stroke="#24352d" stroke-width="3.5"/><circle cx="100" cy="74" r="13" fill="none" stroke="#24352d" stroke-width="3.5"/><path d="M56 74l18-18h18l8 18M74 56l4 18h-22M88 48h10" fill="none" stroke="#47a37e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    case 'robot':
      return `<g class="anim-bounce"><line x1="78" y1="32" x2="78" y2="44" stroke="#35485c" stroke-width="3"/><circle cx="78" cy="30" r="4" fill="#e05344"/><rect x="54" y="44" width="48" height="40" rx="9" fill="#89aed6" stroke="#2d4663" stroke-width="2.5"/><circle cx="68" cy="60" r="5" fill="#fff176"/><circle cx="88" cy="60" r="5" fill="#fff176"/><rect x="66" y="72" width="24" height="5" rx="2.5" fill="#2d4663"/></g>`;
    case 'football':
      return `<g class="anim-bounce"><circle cx="78" cy="64" r="24" fill="#fff" stroke="#222" stroke-width="2.5"/><polygon points="78,52 87,59 84,70 72,70 69,59" fill="#222"/><path d="M78 52V40M87 59l11-4M84 70l7 10M72 70l-7 10M69 59l-11-4" stroke="#222" stroke-width="2"/></g>`;
    case 'guitar':
      return `<g class="anim-bounce"><rect x="74" y="30" width="8" height="28" rx="2" fill="#6b3e1a"/><circle cx="78" cy="68" r="18" fill="#d4873b" stroke="#6b3e1a" stroke-width="2.5"/><circle cx="78" cy="66" r="6" fill="#4a2810"/><line x1="76" y1="34" x2="76" y2="76" stroke="#fff3d6" stroke-width="1.2"/><line x1="80" y1="34" x2="80" y2="76" stroke="#fff3d6" stroke-width="1.2"/></g>`;
    case 'umbrella':
      return `<g class="anim-bounce"><path d="M46 66a32 28 0 0 1 64 0z" fill="#5b8ee6" stroke="#24437a" stroke-width="2.5"/><path d="M78 66v19a5 5 0 0 1-10 0" fill="none" stroke="#5c3614" stroke-width="3.5" stroke-linecap="round"/></g>`;
    case 'teddy':
      return `<g class="anim-bounce"><circle cx="60" cy="48" r="9" fill="#b87643" stroke="#5c3614" stroke-width="2"/><circle cx="96" cy="48" r="9" fill="#b87643" stroke="#5c3614" stroke-width="2"/><circle cx="78" cy="66" r="21" fill="#b87643" stroke="#5c3614" stroke-width="2"/><ellipse cx="78" cy="72" rx="10" ry="7" fill="#f3d6b6"/><circle cx="70" cy="62" r="3" fill="#231811"/><circle cx="86" cy="62" r="3" fill="#231811"/><polygon points="71,86 78,82 85,86 78,90" fill="#e0483e"/></g>`;
    case 'camera':
    default:
      return `<g class="anim-bounce"><rect x="50" y="48" width="56" height="36" rx="8" fill="#465461" stroke="#1e2730" stroke-width="2.5"/><rect x="64" y="41" width="18" height="8" rx="3" fill="#465461"/><circle cx="78" cy="66" r="12" fill="#8cd3f5" stroke="#fff" stroke-width="3"/><circle cx="96" cy="56" r="3" fill="#f5c623"/></g>`;
  }
}

export function renderChestSvg(s, phase = 'listening') {
  const locks = ['look', 'color', 'trait'].map((key, idx) => {
    const x = 50 + idx * 28; // Strictly symmetric around chest center x=78
    const open = s.unlocked.includes(key);
    return open
      ? `<g class="anim-pop">
          <path d="M${x - 4} 102v-5a4.5 4.5 0 0 1 9 0" fill="none" stroke="#1a5c4b" stroke-width="2.2" stroke-linecap="round" transform="rotate(-24 ${x - 4} 102)"/>
          <rect x="${x - 8}" y="102" width="16" height="14" rx="4" fill="#1a5c4b" stroke="#0f3d31" stroke-width="1.6"/>
          <path d="M${x - 3.5} 109l2.5 2.5 5-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`
      : `<g>
          <path d="M${x - 4} 104v-4a4 4 0 0 1 8 0v4" fill="none" stroke="#5c3614" stroke-width="2"/>
          <rect x="${x - 8}" y="104" width="16" height="13" rx="3" fill="#e8b84b" stroke="#5c3614" stroke-width="1.8"/>
          <circle cx="${x}" cy="110.5" r="1.8" fill="#5c3614"/>
        </g>`;
  }).join('');

  if (s.won) {
    return `<svg viewBox="0 0 156 156">
      <defs><radialGradient id="winGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${s.treasure.colorHex}" stop-opacity=".42"/><stop offset="100%" stop-color="${s.treasure.colorHex}" stop-opacity="0"/></radialGradient></defs>
      <circle cx="78" cy="76" r="66" fill="url(#winGlow)" class="anim-pulse-glow"/>
      <path d="M22 24l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#e09a1e" class="anim-spark"/>
      <path d="M132 26l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#1a5c4b" class="anim-spark"/>
      <path d="M28 88l-10-28 96-14 14 42z" fill="#7d4a1e" stroke="#5c3614" stroke-width="2.5"/>
      ${renderTreasureReveal(s.treasure)}
      <rect x="28" y="88" width="100" height="46" rx="10" fill="#9c622d" stroke="#5c3614" stroke-width="3"/>
      <rect x="28" y="96" width="100" height="8" fill="#e4b24c"/>
    </svg>`;
  }

  // Soft radial color glow behind chest when color clue is unlocked
  const colorAura = s.unlocked.includes('color')
    ? `<defs><radialGradient id="clueGlow" cx="50%" cy="50%" r="50%"><stop offset="30%" stop-color="${s.treasure.colorHex}" stop-opacity=".55"/><stop offset="100%" stop-color="${s.treasure.colorHex}" stop-opacity="0"/></radialGradient></defs>
       <circle cx="78" cy="84" r="70" fill="url(#clueGlow)" class="anim-pulse-glow"/>`
    : '';
  // Clean floating magnifying glass in upper-left margin (zero overlap with chest)
  const lookProp = s.unlocked.includes('look')
    ? '<g class="anim-pop"><circle cx="20" cy="25" r="8.5" fill="#e6f5ff" stroke="#2c5878" stroke-width="2.2"/><line x1="26" y1="31" x2="32" y2="37" stroke="#2c5878" stroke-width="3" stroke-linecap="round"/></g>'
    : '';
  // Always-visible cheerful music notes floating on right side (below status badge)
  const soundProp = s.unlocked.includes('trait')
    ? '<g class="anim-float"><text x="131" y="76" font-size="19" font-weight="800" fill="#e07a22">♪</text><text x="137" y="60" font-size="14" font-weight="800" fill="#1a5c4b">♫</text></g>'
    : '';
  // Big expressive cartoon eyes peeking clearly out from a wide cracked lid!
  const peeking = phase === 'speaking' || phase === 'recording';
  const lidY = peeking ? 55 : 68;
  const eyesGap = peeking
    ? `<rect x="33" y="54" width="90" height="21" rx="5" fill="#2b180a"/>
       <circle cx="64" cy="64" r="6.2" fill="#fff"/><circle cx="92" cy="64" r="6.2" fill="#fff"/>
       <circle cx="65.5" cy="64" r="3.1" fill="#18120c"/><circle cx="93.5" cy="64" r="3.1" fill="#18120c"/>
       <circle cx="63.5" cy="62" r="1.4" fill="#fff"/><circle cx="91.5" cy="62" r="1.4" fill="#fff"/>`
    : '';

  const cls = s.action === 'unlock' ? 'anim-wiggle' : (phase === 'speaking' ? 'anim-happy' : (phase === 'recording' ? 'anim-tilt' : 'anim-float'));
  return `<svg viewBox="0 0 156 156" class="${cls}">
    ${colorAura}${lookProp}${soundProp}
    ${eyesGap}
    <path d="M32 ${lidY}c0-18 18-27 46-27s46 9 46 27z" fill="#b87638" stroke="#5c3614" stroke-width="3" stroke-linejoin="round"/>
    <text x="78" y="${lidY - 7}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff8e0">?</text>
    <rect x="28" y="74" width="100" height="54" rx="10" fill="#9c622d" stroke="#5c3614" stroke-width="3"/>
    <rect x="28" y="82" width="100" height="8" fill="#e4b24c"/>
    ${locks}
    ${renderLiveStatusBadge(phase)}
  </svg>`;
}

export function detectChatProp(text) {
  const s = String(text || '').toLowerCase();
  if (/\b(space|moon|rockets?|stars?|planets?|mars|aliens?|astronauts?)\b|太空|火箭|星球|外星/.test(s)) return 'space';
  if (/\b(dinos?|dinosaurs?|t-rex|dragons?)\b|恐龙|龙/.test(s)) return 'dino';
  if (/\b(football|soccer|basketball|balls?|swim\w*|bikes?|run\w*|sports?|goals?)\b|足球|篮球|运动|游泳/.test(s)) return 'sport';
  if (/\b(games?|minecraft|lego|robots?|toys?|play\w*|build\w*|castles?|blocks?)\b|游戏|乐高|机器人|玩具/.test(s)) return 'game';
  if (/\b(pizza|cakes?|ice cream|cookies?|foods?|apples?|bananas?|eat\w*|snacks?|candy|chocolate)\b|吃|披萨|蛋糕|冰淇淋|美食/.test(s)) return 'food';
  if (/\b(cats?|dogs?|pets?|pupp\w*|kittens?|pandas?|rabbits?|animals?)\b|猫|狗|宠物|动物/.test(s)) return 'pet';
  return null;
}

function renderChatTopicBubble(prop) {
  if (!prop) return '';
  let icon = '';
  if (prop === 'space') {
    icon = '<path d="M28 18c5 5 6 12 5 18H23c-1-6 0-13 5-18z" fill="#e05344"/><circle cx="28" cy="28" r="2.6" fill="#fff"/>';
  } else if (prop === 'dino') {
    icon = '<circle cx="28" cy="28" r="9" fill="#5ca35e"/><circle cx="31" cy="25" r="1.8" fill="#111"/><polygon points="22,19 26,22 21,24" fill="#e5a01d"/>';
  } else if (prop === 'sport') {
    icon = '<circle cx="28" cy="28" r="9" fill="#fff" stroke="#222" stroke-width="1.8"/><polygon points="28,23 32,26 30,31 26,31 24,26" fill="#222"/>';
  } else if (prop === 'game') {
    icon = '<rect x="19" y="23" width="18" height="11" rx="3" fill="#e05344"/><circle cx="23" cy="21" r="2.2" fill="#e05344"/><circle cx="28" cy="21" r="2.2" fill="#e05344"/><circle cx="33" cy="21" r="2.2" fill="#e05344"/>';
  } else if (prop === 'food') {
    icon = '<polygon points="22,29 34,29 28,39" fill="#e2a656"/><circle cx="28" cy="24" r="6.5" fill="#ff9eb5"/><circle cx="28" cy="18" r="2" fill="#d9483b"/>';
  } else {
    icon = '<circle cx="28" cy="30" r="5" fill="#c9884a"/><circle cx="22" cy="24" r="2.5" fill="#c9884a"/><circle cx="28" cy="21" r="2.5" fill="#c9884a"/><circle cx="34" cy="24" r="2.5" fill="#c9884a"/>';
  }
  return `<g class="anim-pop">
    <circle cx="28" cy="28" r="17" fill="#fffef6" stroke="#e2c886" stroke-width="2"/>
    ${icon}
  </g>`;
}

export function renderChatSvg(s, phase = 'listening', liveProp = null) {
  const happy = s.action === 'happy';
  const speaking = phase === 'speaking';
  const listening = phase === 'recording';
  const cls = happy ? 'anim-happy' : (listening ? 'anim-tilt' : 'anim-float');
  const eyes = happy
    ? '<path d="M56 74q6-7 12 0M88 74q6-7 12 0" fill="none" stroke="#231811" stroke-width="3.2" stroke-linecap="round"/>'
    : '<circle cx="62" cy="74" r="5" fill="#231811"/><circle cx="94" cy="74" r="5" fill="#231811"/><circle cx="60.5" cy="72.5" r="1.7" fill="#fff"/><circle cx="92.5" cy="72.5" r="1.7" fill="#fff"/>';
  const mouth = speaking
    ? '<ellipse cx="78" cy="102" rx="8" ry="6" fill="#d9483b" stroke="#3a2314" stroke-width="2.4" class="anim-talk"/>'
    : '<path d="M68 100q10 8 20 0" fill="none" stroke="#3a2314" stroke-width="3" stroke-linecap="round"/>';
  const hearts = happy
    ? '<g class="anim-rise"><path d="M116 32c0-4 5-6 8-2 3-4 8-2 8 2 0 5-8 10-8 10s-8-5-8-10z" fill="#e86a60"/></g>'
    : '';
  return `<svg viewBox="0 0 156 156" class="${cls}">
    ${renderChatTopicBubble(liveProp)}
    ${hearts}
    <ellipse cx="42" cy="${listening ? 74 : 84}" rx="16" ry="30" fill="#c98d4b" stroke="#5c3614" stroke-width="2.5" transform="rotate(${listening ? 28 : 14} 42 84)"/>
    <ellipse cx="114" cy="${listening ? 74 : 84}" rx="16" ry="30" fill="#c98d4b" stroke="#5c3614" stroke-width="2.5" transform="rotate(${listening ? -28 : -14} 114 84)"/>
    <circle cx="78" cy="80" r="44" fill="#f2c98a" stroke="#5c3614" stroke-width="2.5"/>
    <ellipse cx="78" cy="96" rx="20" ry="15" fill="#fff3de"/>
    ${eyes}
    <circle cx="50" cy="88" r="6" fill="#e8928288"/><circle cx="106" cy="88" r="6" fill="#e8928288"/>
    <ellipse cx="78" cy="89" rx="6.5" ry="4.5" fill="#3a2314"/>
    ${mouth}
    ${renderLiveStatusBadge(phase)}
  </svg>`;
}
