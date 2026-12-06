// Animated SVG visuals for StoryQuest:
// - Mystery Chest (32 treasures across 4 themes)
// - Story Adventure (6 interactive sci-fi / fantasy quests with 3-act visual scenes)
// - Interest Chat (expressive Sunny puppy)

export function renderAdventureSvg(s, phase = 'listening') {
  const id = s.adventure?.id || 'mars';
  const win = s.won || s.step >= 3;
  const actionCls = win ? 'anim-bounce' : (s.action === 'advance' ? 'anim-happy' : (phase === 'speaking' ? 'anim-happy' : 'anim-float'));

  const trophy = win
    ? `<g class="anim-pop">
        <path d="M22 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#e09a1e"/>
        <path d="M134 26l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#1a5c4b"/>
        <circle cx="122" cy="118" r="18" fill="#f5c623" stroke="#8f5a08" stroke-width="2.4"/>
        <path d="M115 118l5 5 10-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`
    : '';

  let scene = '';
  if (id === 'mars') {
    scene = `
      <circle cx="118" cy="40" r="16" fill="#e87a5d" stroke="#8a3a22" stroke-width="2"/>
      <circle cx="113" cy="36" r="3" fill="#cf5c40"/><circle cx="123" cy="44" r="2.5" fill="#cf5c40"/>
      <ellipse cx="78" cy="128" rx="48" ry="12" fill="#e6a47e"/>
      <g class="${s.step >= 1 ? 'anim-bounce' : ''}">
        <path d="M78 34c16 16 18 38 15 56H63c-3-18-1-40 15-56z" fill="#f7f9fb" stroke="#2c4459" stroke-width="2.5"/>
        <path d="M78 34c7 7 10 14 12 20H66c2-6 5-13 12-20z" fill="#e05344"/>
        <circle cx="78" cy="64" r="8" fill="#64c1f0" stroke="#2c4459" stroke-width="2"/>
        <polygon points="63,76 49,92 63,90" fill="#e05344"/>
        <polygon points="93,76 107,92 93,90" fill="#e05344"/>
        <polygon points="70,90 86,90 78,108" fill="#f5a623"/>
      </g>
      ${s.step >= 1 ? '<g class="anim-pop"><circle cx="38" cy="108" r="12" fill="#59b864" stroke="#235c2c" stroke-width="2"/><circle cx="34" cy="106" r="2.2" fill="#111"/><circle cx="42" cy="106" r="2.2" fill="#111"/><line x1="38" y1="96" x2="38" y2="89" stroke="#235c2c" stroke-width="2"/><circle cx="38" cy="88" r="2.5" fill="#f5c623"/></g>' : ''}`;
  } else if (id === 'dino_island') {
    scene = `
      <ellipse cx="78" cy="128" rx="52" ry="13" fill="#77b86e"/>
      <polygon points="104,122 124,62 142,122" fill="#8f6c53" stroke="#4f3726" stroke-width="2"/>
      <path d="M119 68l5-10 5 10z" fill="#e05344"/>
      <g>
        <polygon points="56,50 62,60 51,60" fill="#e5a01d"/>
        <polygon points="70,42 76,53 65,53" fill="#e5a01d"/>
        <polygon points="84,48 89,58 79,57" fill="#e5a01d"/>
        <ellipse cx="70" cy="96" rx="26" ry="22" fill="#5ca35e" stroke="#2a5c2c" stroke-width="2.5"/>
        <circle cx="76" cy="68" r="21" fill="#5ca35e" stroke="#2a5c2c" stroke-width="2.5"/>
        <circle cx="83" cy="63" r="3.5" fill="#111"/><circle cx="84" cy="62" r="1.2" fill="#fff"/>
        <path d="M74 75q10 5 19 0" fill="none" stroke="#1f352d" stroke-width="2.4" stroke-linecap="round"/>
      </g>`;
  } else if (id === 'candy_castle') {
    scene = `
      <rect x="44" y="64" width="68" height="62" rx="6" fill="#f7c8d0" stroke="#8a3d52" stroke-width="2.5"/>
      <rect x="34" y="48" width="22" height="78" rx="4" fill="#ffe0a3" stroke="#8a5a14" stroke-width="2.2"/>
      <rect x="100" y="48" width="22" height="78" rx="4" fill="#ffe0a3" stroke="#8a5a14" stroke-width="2.2"/>
      <polygon points="32,48 45,26 58,48" fill="#e05368" stroke="#7d2230" stroke-width="2"/>
      <polygon points="98,48 111,26 124,48" fill="#e05368" stroke="#7d2230" stroke-width="2"/>
      <polygon points="62,64 78,34 94,64" fill="#6ab5e8" stroke="#28587a" stroke-width="2"/>
      <path d="M66 126V96a12 12 0 0 1 24 0v30z" fill="#7d4a26" stroke="#45240e" stroke-width="2.2"/>
      <circle cx="78" cy="78" r="7" fill="#fff" stroke="#e05368" stroke-width="2.2"/>`;
  } else if (id === 'deep_sea') {
    scene = `
      <circle cx="38" cy="40" r="6" fill="#cdeeff" stroke="#58b4e8" stroke-width="2"/>
      <circle cx="52" cy="28" r="4" fill="#cdeeff" stroke="#58b4e8" stroke-width="1.8"/>
      <rect x="68" y="46" width="18" height="16" rx="4" fill="#f0b83a" stroke="#7a5310" stroke-width="2"/>
      <ellipse cx="78" cy="76" rx="34" ry="18" fill="#f0b83a" stroke="#7a5310" stroke-width="2.5"/>
      <circle cx="64" cy="76" r="6" fill="#8cd3f5" stroke="#2d5575" stroke-width="2"/>
      <circle cx="80" cy="76" r="6" fill="#8cd3f5" stroke="#2d5575" stroke-width="2"/>
      <circle cx="96" cy="76" r="6" fill="#8cd3f5" stroke="#2d5575" stroke-width="2"/>
      <circle cx="114" cy="112" r="14" fill="#c76bc7" stroke="#662766" stroke-width="2"/>
      <circle cx="110" cy="110" r="2.2" fill="#111"/><circle cx="118" cy="110" r="2.2" fill="#111"/>`;
  } else if (id === 'robot_park') {
    scene = `
      <circle cx="78" cy="64" r="34" fill="none" stroke="#e09a1e" stroke-width="3.5" stroke-dasharray="6 4"/>
      <line x1="78" y1="32" x2="78" y2="46" stroke="#35485c" stroke-width="3"/>
      <circle cx="78" cy="30" r="4.5" fill="#e05344"/>
      <rect x="52" y="46" width="52" height="44" rx="10" fill="#7aa8d6" stroke="#2c4459" stroke-width="2.5"/>
      <circle cx="67" cy="64" r="5.5" fill="#fff176"/><circle cx="89" cy="64" r="5.5" fill="#fff176"/>
      <rect x="65" y="76" width="26" height="5" rx="2.5" fill="#2c4459"/>
      <rect x="60" y="92" width="36" height="28" rx="6" fill="#9bc0e3" stroke="#2c4459" stroke-width="2.2"/>`;
  } else {
    // tiny_hero
    scene = `
      <rect x="30" y="96" width="96" height="30" rx="6" fill="#e8c38e" stroke="#7d521e" stroke-width="2.5"/>
      <rect x="92" y="54" width="34" height="42" rx="4" fill="#5b8ee6" stroke="#24437a" stroke-width="2.2"/>
      <circle cx="58" cy="72" r="15" fill="#ffe0b5" stroke="#5c3614" stroke-width="2.2"/>
      <path d="M44 86l14-6 14 6 6 18H38z" fill="#e05344" stroke="#7d1922" stroke-width="2"/>
      <circle cx="53" cy="70" r="2.4" fill="#111"/><circle cx="63" cy="70" r="2.4" fill="#111"/>
      <path d="M54 77q4 4 8 0" fill="none" stroke="#3a2314" stroke-width="2" stroke-linecap="round"/>`;
  }

  return `<svg viewBox="0 0 156 156" class="${actionCls}">${scene}${trophy}</svg>`;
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
    const x = 44 + idx * 34;
    const open = s.unlocked.includes(key);
    return open
      ? `<g class="anim-pop"><circle cx="${x}" cy="112" r="11" fill="#1a5c4b"/><path d="M${x - 4} 112l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`
      : `<g><rect x="${x - 8}" y="106" width="16" height="13" rx="3" fill="#e8b84b" stroke="#5c3614" stroke-width="2"/><path d="M${x - 4} 106v-4a4 4 0 0 1 8 0v4" fill="none" stroke="#5c3614" stroke-width="2"/></g>`;
  }).join('');

  if (s.won) {
    return `<svg viewBox="0 0 156 156">
      <path d="M22 24l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#e09a1e" class="anim-pop"/>
      <path d="M132 26l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#1a5c4b" class="anim-pop"/>
      <path d="M28 88l-10-28 96-14 14 42z" fill="#7d4a1e" stroke="#5c3614" stroke-width="2.5"/>
      ${renderTreasureReveal(s.treasure)}
      <rect x="28" y="88" width="100" height="46" rx="10" fill="#9c622d" stroke="#5c3614" stroke-width="3"/>
      <rect x="28" y="96" width="100" height="8" fill="#e4b24c"/>
    </svg>`;
  }

  const cls = s.action === 'unlock' ? 'anim-wiggle' : (phase === 'speaking' ? 'anim-happy' : 'anim-float');
  return `<svg viewBox="0 0 156 156" class="${cls}">
    <path d="M32 66c0-20 18-30 46-30s46 10 46 30" fill="#b87638" stroke="#5c3614" stroke-width="3"/>
    <rect x="28" y="64" width="100" height="66" rx="10" fill="#9c622d" stroke="#5c3614" stroke-width="3"/>
    <rect x="28" y="76" width="100" height="9" fill="#e4b24c"/>
    <text x="78" y="57" text-anchor="middle" font-size="22" font-weight="800" fill="#fff8e0">?</text>
    ${locks}
  </svg>`;
}

export function renderChatSvg(s, phase = 'listening') {
  const happy = s.action === 'happy';
  const speaking = phase === 'speaking';
  const listening = phase === 'recording';
  const cls = happy ? 'anim-happy' : (listening ? 'anim-tilt' : 'anim-float');
  const mouth = speaking
    ? '<ellipse cx="78" cy="102" rx="8" ry="6" fill="#d9483b" stroke="#3a2314" stroke-width="2.4" class="anim-talk"/>'
    : '<path d="M68 100q10 8 20 0" fill="none" stroke="#3a2314" stroke-width="3" stroke-linecap="round"/>';
  const hearts = happy
    ? '<g class="anim-rise"><path d="M116 32c0-4 5-6 8-2 3-4 8-2 8 2 0 5-8 10-8 10s-8-5-8-10z" fill="#e86a60"/></g>'
    : '';
  return `<svg viewBox="0 0 156 156" class="${cls}">
    ${hearts}
    <ellipse cx="42" cy="84" rx="16" ry="30" fill="#c98d4b" stroke="#5c3614" stroke-width="2.5" transform="rotate(14 42 84)"/>
    <ellipse cx="114" cy="84" rx="16" ry="30" fill="#c98d4b" stroke="#5c3614" stroke-width="2.5" transform="rotate(-14 114 84)"/>
    <circle cx="78" cy="80" r="44" fill="#f2c98a" stroke="#5c3614" stroke-width="2.5"/>
    <ellipse cx="78" cy="96" rx="20" ry="15" fill="#fff3de"/>
    <circle cx="62" cy="74" r="5" fill="#231811"/><circle cx="94" cy="74" r="5" fill="#231811"/>
    <circle cx="60.5" cy="72.5" r="1.7" fill="#fff"/><circle cx="92.5" cy="72.5" r="1.7" fill="#fff"/>
    <circle cx="50" cy="88" r="6" fill="#e8928288"/><circle cx="106" cy="88" r="6" fill="#e8928288"/>
    <ellipse cx="78" cy="89" rx="6.5" ry="4.5" fill="#3a2314"/>
    ${mouth}
  </svg>`;
}
