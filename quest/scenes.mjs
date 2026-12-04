// Minimal-copy state machine for StoryQuest: screen-light voice quests + free chat.

export const FRUITS = [
  {id: 'apple', en: 'apple', plural: 'apples', zh: '苹果', icon: '🍎', clip: 'apples'},
  {id: 'banana', en: 'banana', plural: 'bananas', zh: '香蕉', icon: '🍌', clip: 'bananas'},
  {id: 'orange', en: 'orange', plural: 'oranges', zh: '橙子', icon: '🍊', clip: 'oranges'},
];

export const CUPS = [
  {id: 'red', en: 'red', zh: '红杯', icon: '🔴', color: '#e0483e'},
  {id: 'blue', en: 'blue', zh: '蓝杯', icon: '🔵', color: '#2e86de'},
  {id: 'yellow', en: 'yellow', zh: '黄杯', icon: '🟡', color: '#f2be22'},
];

export const CHEST_RIDDLES = [
  {
    id: 'cat',
    animalEn: 'cat',
    fullGuess: 'Is it a yellow cat?',
    zhName: '小黄猫',
    colorHex: '#f0b849',
    clues: {
      size: {q: 'Is it big or small?', shortZh: '小小的、毛茸茸'},
      color: {q: 'What color is it?', shortZh: '暖暖的亮黄色'},
      sound: {q: 'What can it do?', shortZh: '爱吃鱼、会喵喵叫'},
    },
  },
  {
    id: 'frog',
    animalEn: 'frog',
    fullGuess: 'Is it a green frog?',
    zhName: '小绿蛙',
    colorHex: '#4fa85a',
    clues: {
      size: {q: 'Is it big or small?', shortZh: '很小，能蹲叶子上'},
      color: {q: 'What color is it?', shortZh: '亮晶晶的草绿色'},
      sound: {q: 'What can it do?', shortZh: '会跳高、会游泳'},
    },
  },
  {
    id: 'rabbit',
    animalEn: 'rabbit',
    fullGuess: 'Is it a white rabbit?',
    zhName: '小白兔',
    colorHex: '#f5f2eb',
    clues: {
      size: {q: 'Is it big or small?', shortZh: '小小的，长耳朵'},
      color: {q: 'What color is it?', shortZh: '像雪花一样白'},
      sound: {q: 'What can it do?', shortZh: '爱跳，爱吃胡萝卜'},
    },
  },
];

export const CHAT_TOPICS = [
  {
    id: 'today',
    label: '今天',
    clip: 'today',
    promptEn: 'I played with my friends.',
    subZh: '聊聊今天玩了什么',
    replies: [
      {style: 'word', label: '⚽ 踢球', promptEn: 'I played football!', subZh: '试试说整句', clip: 'really'},
      {style: 'zh', label: '🎨 画画', promptEn: 'I drew a picture!', subZh: '听懂啦，英文这样说', clip: 'goodideas'},
      {style: 'full', label: '✨ 说整句', promptEn: 'Well done! What game?', subZh: '说得真棒！', clip: 'welldone'},
    ],
  },
  {
    id: 'food',
    label: '美食',
    clip: 'choose',
    promptEn: 'I like sweet apples.',
    subZh: '说说最爱吃的',
    replies: [
      {style: 'word', label: '🍦 冰淇淋', promptEn: 'I like ice cream!', subZh: '试试连成整句', clip: 'delicious'},
      {style: 'zh', label: '🍓 草莓', promptEn: 'I like strawberries!', subZh: '听懂啦，英文这样说', clip: 'great'},
      {style: 'full', label: '✨ 说整句', promptEn: 'Yum! Great sentence!', subZh: '整句说得真顺！', clip: 'great'},
    ],
  },
  {
    id: 'animal',
    label: '宠物',
    clip: 'howabout',
    promptEn: 'I want a cute puppy.',
    subZh: '想养什么小动物？',
    replies: [
      {style: 'word', label: '🐶 小狗', promptEn: 'I want a cute dog!', subZh: '试试说完整句子', clip: 'really'},
      {style: 'zh', label: '🐱 飞猫', promptEn: 'I want a flying cat!', subZh: '太酷啦，英文这样说', clip: 'goodideas'},
      {style: 'full', label: '✨ 说整句', promptEn: 'You have good ideas!', subZh: '主意真棒！', clip: 'goodideas'},
    ],
  },
  {
    id: 'weekend',
    label: '周末',
    clip: 'letsplay',
    promptEn: 'I want to go to the park.',
    subZh: '周末想去哪玩？',
    replies: [
      {style: 'word', label: '🌳 公园', promptEn: 'I want to go to the park!', subZh: '试试连成整句', clip: 'great'},
      {style: 'zh', label: '🐼 熊猫', promptEn: 'I want to see pandas!', subZh: '听懂啦，英文这样说', clip: 'welldone'},
      {style: 'full', label: '✨ 说整句', promptEn: 'Awesome weekend plan!', subZh: '超棒的计划！', clip: 'welldone'},
    ],
  },
];

export function createSession(mode, opts = {}) {
  if (mode === 'bear') {
    return {
      mode: 'bear',
      step: 0,
      fruit: null,
      cup: null,
      softPrompt: false,
      mood: 'hungry',
      turns: 0,
      clip: 'hungry',
      promptEn: 'Here is an apple.',
      subZh: '小熊饿了，挑一样水果',
    };
  }
  if (mode === 'chest') {
    const idx = typeof opts.riddleIndex === 'number'
      ? ((opts.riddleIndex % CHEST_RIDDLES.length) + CHEST_RIDDLES.length) % CHEST_RIDDLES.length
      : 0;
    const riddle = CHEST_RIDDLES[idx];
    return {
      mode: 'chest',
      step: 0,
      riddleIndex: idx,
      riddle,
      unlocked: [],
      won: false,
      softPrompt: false,
      mood: 'mystery',
      turns: 0,
      clip: 'letsplay',
      promptEn: 'Is it big or small?',
      subZh: '问 3 个线索解开锁',
    };
  }
  const topicIndex = typeof opts.topicIndex === 'number' ? opts.topicIndex % CHAT_TOPICS.length : 0;
  const topic = CHAT_TOPICS[topicIndex];
  return {
    mode: 'chat',
    step: 0,
    topicIndex,
    topic,
    mood: 'happy',
    turns: 0,
    clip: topic.clip,
    promptEn: topic.promptEn,
    subZh: topic.subZh,
  };
}

export function getChoices(state) {
  if (state.mode === 'bear') {
    if (state.step === 0) {
      return FRUITS.map((f, i) => ({
        id: `fruit-${f.id}`,
        style: i === 0 ? 'word' : i === 1 ? 'zh' : 'full',
        label: `${f.icon} ${f.zh}`,
        payload: {fruit: f.id},
      }));
    }
    if (state.step === 1) {
      return CUPS.map((c, i) => ({
        id: `cup-${c.id}`,
        style: i === 0 ? 'word' : i === 1 ? 'zh' : 'full',
        label: `${c.icon} ${c.zh}`,
        payload: {cup: c.id},
      }));
    }
    if (state.step === 2) {
      return [
        {id: 'magic-word', style: 'word', label: '只说词', payload: {magic: 'word'}},
        {id: 'magic-zh', style: 'zh', label: '中文帮我', payload: {magic: 'zh'}},
        {id: 'magic-full', style: 'full', label: '✨ 说整句', payload: {magic: 'full'}},
      ];
    }
    return [];
  }

  if (state.mode === 'chest') {
    if (state.won) return [];
    const remaining = ['size', 'color', 'sound'].filter(k => !state.unlocked.includes(k));
    if (remaining.length > 0) {
      const map = {
        size: {id: 'clue-size', style: 'full', label: '📏 大小', payload: {clue: 'size'}},
        color: {id: 'clue-color', style: 'full', label: '🎨 颜色', payload: {clue: 'color'}},
        sound: {id: 'clue-sound', style: 'zh', label: '🎵 本领', payload: {clue: 'sound'}},
      };
      return remaining.map(k => map[k]);
    }
    return [
      {id: 'guess-word', style: 'word', label: '只说词', payload: {guess: 'word'}},
      {id: 'guess-zh', style: 'zh', label: `是${state.riddle.zhName}?`, payload: {guess: 'zh'}},
      {id: 'guess-full', style: 'full', label: '✨ 整句开箱', payload: {guess: 'full'}},
    ];
  }

  return state.topic.replies.map((r, i) => ({
    id: `chat-${state.topic.id}-${i}`,
    style: r.style,
    label: r.label,
    payload: {reply: r},
  }));
}

export function applyTurn(state, choice) {
  const next = {...state, turns: state.turns + 1};

  if (state.mode === 'bear') {
    if (state.step === 0) {
      const fruit = FRUITS.find(f => f.id === choice.payload.fruit) || FRUITS[0];
      return {
        ...next,
        step: 1,
        fruit,
        mood: 'excited',
        clip: fruit.clip,
        promptEn: 'Here is a blue cup.',
        subZh: `拿到${fruit.zh}啦！挑个杯子`,
        sfx: 'unlock',
      };
    }
    if (state.step === 1) {
      const cup = CUPS.find(c => c.id === choice.payload.cup) || CUPS[0];
      const f = state.fruit || FRUITS[0];
      const article = f.en === 'banana' ? 'a' : 'an';
      return {
        ...next,
        step: 2,
        cup,
        mood: 'sparkle',
        clip: 'great',
        promptEn: `A ${cup.en} cup and ${article} ${f.en}, please!`,
        subZh: '念出整句开零食盒',
        sfx: 'unlock',
      };
    }
    if (state.step === 2) {
      const f = state.fruit || FRUITS[0];
      const c = state.cup || CUPS[0];
      const article = f.en === 'banana' ? 'a' : 'an';
      const magic = `A ${c.en} cup and ${article} ${f.en}, please!`;
      if (choice.style !== 'full' && !state.softPrompt) {
        return {
          ...next,
          softPrompt: true,
          mood: 'listen',
          clip: 'tryagain',
          promptEn: magic,
          subZh: choice.style === 'zh' ? '没关系，跟着念这句英文' : '再把整句连起来念一遍',
          sfx: 'ping',
        };
      }
      return {
        ...next,
        step: 3,
        mood: 'win',
        clip: 'welldone',
        promptEn: 'Well done! Thank you!',
        subZh: `通关啦！小熊吃上${f.zh}啦`,
        sfx: 'win',
      };
    }
  }

  if (state.mode === 'chest') {
    if (choice.payload.clue) {
      const key = choice.payload.clue;
      const unlocked = state.unlocked.includes(key) ? state.unlocked : [...state.unlocked, key];
      const clue = state.riddle.clues[key];
      const allOpen = unlocked.length >= 3;
      const nextKey = ['size', 'color', 'sound'].find(k => !unlocked.includes(k));
      return {
        ...next,
        step: unlocked.length,
        unlocked,
        mood: allOpen ? 'ready-guess' : 'clue',
        clip: allOpen ? 'goodideas' : 'really',
        promptEn: allOpen ? state.riddle.fullGuess : state.riddle.clues[nextKey].q,
        subZh: allOpen ? `${clue.shortZh} · 猜猜是谁？` : `线索：${clue.shortZh}`,
        sfx: 'unlock',
      };
    }
    if (choice.payload.guess) {
      const r = state.riddle;
      if (choice.style !== 'full' && !state.softPrompt) {
        return {
          ...next,
          softPrompt: true,
          mood: 'listen',
          clip: 'goodideas',
          promptEn: r.fullGuess,
          subZh: '猜对了！念出整句弹开箱子',
          sfx: 'ping',
        };
      }
      return {
        ...next,
        step: 3,
        won: true,
        mood: 'win',
        clip: 'welldone',
        promptEn: `Yes!! It's ${r.fullGuess.slice(6, -1)}!`,
        subZh: `答对啦！是${r.zhName}`,
        sfx: 'win',
      };
    }
  }

  const r = choice.payload.reply;
  const nextTopicIdx = (state.topicIndex + 1) % CHAT_TOPICS.length;
  const nextTopic = CHAT_TOPICS[nextTopicIdx];
  return {
    ...next,
    step: Math.min(3, state.turns + 1),
    topicIndex: nextTopicIdx,
    topic: nextTopic,
    mood: 'happy',
    clip: r.clip || 'great',
    promptEn: r.promptEn,
    subZh: r.subZh,
    sfx: choice.style === 'full' ? 'unlock' : 'ping',
  };
}
