// Pure state machine and dynamic content for StoryQuest (no-key interactive demo).
// Every quest supports 3 child-response styles:
// - 'word': single English word -> warm praise + gentle full-sentence model
// - 'zh':   Chinese fallback -> AI understands Chinese first, models simple English
// - 'full': full English sentence -> immediate progress + star unlock

export const FRUITS = [
  {id: 'apple', en: 'apple', plural: 'apples', zh: '苹果', color: '#d9483b', clip: 'apples'},
  {id: 'banana', en: 'banana', plural: 'bananas', zh: '香蕉', color: '#e6b830', clip: 'bananas'},
  {id: 'orange', en: 'orange', plural: 'oranges', zh: '橙子', color: '#e87e24', clip: 'oranges'},
];

export const CUPS = [
  {id: 'red', en: 'red', zh: '红色', color: '#d9483b'},
  {id: 'blue', en: 'blue', zh: '蓝色', color: '#3b7dc4'},
  {id: 'yellow', en: 'yellow', zh: '黄色', color: '#e2ae24'},
];

export const CHEST_RIDDLES = [
  {
    id: 'cat',
    animalEn: 'cat',
    article: 'a',
    fullGuess: 'Is it a yellow cat?',
    zhName: '小黄猫',
    colorHex: '#f0b849',
    clues: {
      size: {q: 'Is it big or small?', en: "It is small and soft! It fits in your arms.", zh: '线索 1：它小小的、毛茸茸的，可以抱在怀里。'},
      color: {q: 'What color is it?', en: "It is sunny yellow, like a warm banana!", zh: '线索 2：它是暖暖的亮黄色！'},
      sound: {q: 'What can it do?', en: "It loves fish and says 'Meow!'", zh: '线索 3：它爱吃小鱼，会轻轻叫“喵——”！'},
    },
  },
  {
    id: 'frog',
    animalEn: 'frog',
    article: 'a',
    fullGuess: 'Is it a green frog?',
    zhName: '小绿蛙',
    colorHex: '#4fa85a',
    clues: {
      size: {q: 'Is it big or small?', en: "It is tiny! It can sit on a big green leaf.", zh: '线索 1：它很小，可以蹲在一片大叶子上。'},
      color: {q: 'What color is it?', en: "It is bright green, just like spring grass!", zh: '线索 2：它是亮晶晶的草绿色！'},
      sound: {q: 'What can it do?', en: "It can jump high and swim in the pond!", zh: '线索 3：它会跳得很高，还会在池塘里游泳！'},
    },
  },
  {
    id: 'rabbit',
    animalEn: 'rabbit',
    article: 'a',
    fullGuess: 'Is it a white rabbit?',
    zhName: '小白兔',
    colorHex: '#f5f2eb',
    clues: {
      size: {q: 'Is it big or small?', en: "It is small with two very long ears!", zh: '线索 1：它小小的，有一对长长的耳朵！'},
      color: {q: 'What color is it?', en: "It is snowy white, like a soft cloud!", zh: '线索 2：它像雪花和小云朵一样白！'},
      sound: {q: 'What can it do?', en: "It hops fast and loves crunchy carrots!", zh: '线索 3：它跳得飞快，最爱啃脆脆的胡萝卜！'},
    },
  },
];

export const CHAT_TOPICS = [
  {
    id: 'today',
    label: '今天玩了什么',
    clip: 'today',
    aiEn: 'Hi friend! What did you do today?',
    aiZh: '嗨小伙伴！你今天都玩了什么呀？',
    targetFull: 'I played with my friends today.',
    replies: [
      {style: 'word', tag: '只蹦单词', text: 'Football!', aiEn: 'Ooh, football! You can say: "I played football!" Did you score a goal?', aiZh: '哇，踢足球！试着说整句「I played football!」，你进球了吗？', clip: 'really'},
      {style: 'zh', tag: '说中文兜底', text: '我画了画', aiEn: 'Oh, you drew a picture! In English we say: "I drew a picture!" What did you draw?', aiZh: '原来你画画啦！英文可以说「I drew a picture!」，你画了什么呀？', clip: 'goodideas'},
      {style: 'full', tag: '说完整句子', text: 'I played with my friends today.', aiEn: 'Well done! Playing with friends is the best! What game did you play?', aiZh: '说得太棒啦！和朋友一起玩最开心了，你们玩了什么游戏？', clip: 'welldone'},
    ],
  },
  {
    id: 'food',
    label: '最爱吃的美食',
    clip: 'choose',
    aiEn: 'Yum! Do you like apples or oranges, or something else?',
    aiZh: '好香呀！你喜欢苹果、橙子，还是别的美食？',
    targetFull: 'I like strawberries and ice cream.',
    replies: [
      {style: 'word', tag: '只蹦单词', text: 'Ice cream!', aiEn: 'Haha, me too! Try saying: "I like ice cream!" What flavor do you love?', aiZh: '哈哈我也爱吃！试着说「I like ice cream!」，你最爱什么口味？', clip: 'delicious'},
      {style: 'zh', tag: '说中文兜底', text: '我喜欢吃草莓', aiEn: 'Strawberries are so sweet! You can say: "I like strawberries!"', aiZh: '草莓甜甜的！英文可以说「I like strawberries!」，要再来一颗吗？', clip: 'great'},
      {style: 'full', tag: '说完整句子', text: 'I like sweet apples after school.', aiEn: 'Great sentence! Sweet apples give you super energy!', aiZh: '整句说得真顺！甜甜的苹果给你满满能量！', clip: 'great'},
    ],
  },
  {
    id: 'animal',
    label: '想养的小动物',
    clip: 'howabout',
    aiEn: 'If you could have a magic pet, what animal would you pick?',
    aiZh: '如果能养一只魔法宠物，你会选什么小动物？',
    targetFull: 'I want a cute puppy.',
    replies: [
      {style: 'word', tag: '只蹦单词', text: 'Dog!', aiEn: 'A puppy! You can say: "I want a cute dog!" What would you name it?', aiZh: '小狗狗！可以说「I want a cute dog!」，你想给它取什么名字？', clip: 'really'},
      {style: 'zh', tag: '说中文兜底', text: '我想养一只会飞的小猫', aiEn: 'A flying cat! Cool! Say: "I want a flying cat!" Where would you fly?', aiZh: '会飞的小猫太酷了！英文是「I want a flying cat!」，你想飞去哪？', clip: 'goodideas'},
      {style: 'full', tag: '说完整句子', text: 'I want a cute puppy to play with.', aiEn: 'You have good ideas! A puppy would love running with you!', aiZh: '主意真棒！小狗一定最喜欢跟你一起跑！', clip: 'goodideas'},
    ],
  },
  {
    id: 'weekend',
    label: '周末小计划',
    clip: 'letsplay',
    aiEn: "Let's play! What do you want to do this weekend?",
    aiZh: '一起玩吧！这个周末你想去干嘛？',
    targetFull: 'I want to go to the park.',
    replies: [
      {style: 'word', tag: '只蹦单词', text: 'Park!', aiEn: 'The park sounds fun! Try: "I want to go to the park!"', aiZh: '去公园真开心！可以连起来说「I want to go to the park!」', clip: 'great'},
      {style: 'zh', tag: '说中文兜底', text: '我想去动物园看熊猫', aiEn: 'Pandas are adorable! In English: "I want to see pandas at the zoo!"', aiZh: '大熊猫太可爱啦！英文可以说「I want to see pandas at the zoo!」', clip: 'welldone'},
      {style: 'full', tag: '说完整句子', text: 'I want to ride my bike in the park.', aiEn: 'Awesome! Riding a bike in the park is super fun!', aiZh: '太厉害啦！在公园骑车超爽的！', clip: 'welldone'},
    ],
  },
];

export function createSession(mode, opts = {}) {
  if (mode === 'bear') {
    return {
      mode: 'bear',
      level: 'six',
      step: 0, // 0: pick fruit, 1: pick cup, 2: magic full sentence, 3: won
      totalSteps: 3,
      fruit: null,
      cup: null,
      softPrompt: null,
      mood: 'hungry',
      turns: 0,
      clip: 'hungry',
      aiEn: "Hi! I'm Barnaby Bear. I'm hungry! What fruit can I eat?",
      aiZh: '嗨！我是小熊巴纳比，我饿啦！我可以吃什么水果呀？',
      targetFull: 'Here is an apple.',
      hintSub: '先选一样水果：可以说单词、说中文，或直接说整句',
    };
  }
  if (mode === 'chest') {
    const idx = typeof opts.riddleIndex === 'number'
      ? ((opts.riddleIndex % CHEST_RIDDLES.length) + CHEST_RIDDLES.length) % CHEST_RIDDLES.length
      : 0;
    const riddle = CHEST_RIDDLES[idx];
    return {
      mode: 'chest',
      level: 'ten',
      step: 0, // counts unlocked clues (0..3), then guess unlocks won (step = 4)
      totalSteps: 3,
      riddleIndex: idx,
      riddle,
      unlocked: [], // ['size', 'color', 'sound']
      won: false,
      mood: 'mystery',
      turns: 0,
      clip: 'letsplay',
      aiEn: "Let's play! A secret animal is hiding in this locked chest. Ask me a clue in English!",
      aiZh: '宝箱里藏着一只神秘小动物！用英语问我线索，解开 3 把锁就能猜谜底。',
      targetFull: 'Is it big or small?',
      hintSub: '任选一个线索提问（大小 / 颜色 / 本领），说中文也能帮你转成英文',
    };
  }
  const topicIndex = typeof opts.topicIndex === 'number' ? opts.topicIndex % CHAT_TOPICS.length : 0;
  const topic = CHAT_TOPICS[topicIndex];
  return {
    mode: 'chat',
    level: opts.level || 'six',
    step: 0,
    totalSteps: 3,
    topicIndex,
    topic,
    mood: 'happy',
    turns: 0,
    clip: topic.clip,
    aiEn: topic.aiEn,
    aiZh: topic.aiZh,
    targetFull: topic.targetFull,
    hintSub: '自由聊天没有标准答案，说单词、中文或完整句子都能接上',
  };
}

export function getChoices(state) {
  if (state.mode === 'bear') {
    if (state.step === 0) {
      return [
        {id: 'fruit-apple-word', style: 'word', tag: '只蹦单词', text: 'Apple!', payload: {fruit: 'apple'}},
        {id: 'fruit-banana-zh', style: 'zh', tag: '说中文兜底', text: '给小熊吃香蕉', payload: {fruit: 'banana'}},
        {id: 'fruit-orange-full', style: 'full', tag: '说完整句子', text: 'Here is a sweet orange.', payload: {fruit: 'orange'}},
      ];
    }
    if (state.step === 1) {
      return [
        {id: 'cup-red-word', style: 'word', tag: '只蹦单词', text: 'Red!', payload: {cup: 'red'}},
        {id: 'cup-blue-zh', style: 'zh', tag: '说中文兜底', text: '要蓝色的杯子', payload: {cup: 'blue'}},
        {id: 'cup-yellow-full', style: 'full', tag: '说完整句子', text: 'Here is a yellow cup.', payload: {cup: 'yellow'}},
      ];
    }
    if (state.step === 2) {
      const f = state.fruit || FRUITS[0];
      const c = state.cup || CUPS[0];
      const magic = `Here is a ${c.en} cup and ${f.en === 'apple' || f.en === 'orange' ? 'an' : 'a'} ${f.en}, please!`;
      return [
        {id: 'magic-word', style: 'word', tag: '只说一个词', text: 'Please!', payload: {magic: 'word'}},
        {id: 'magic-zh', style: 'zh', tag: '中文求助', text: '我不会说整句，帮我示范', payload: {magic: 'zh'}},
        {id: 'magic-full', style: 'full', tag: '说出魔法整句', text: magic, payload: {magic: 'full'}},
      ];
    }
    return [];
  }

  if (state.mode === 'chest') {
    if (state.won) return [];
    const remaining = ['size', 'color', 'sound'].filter(k => !state.unlocked.includes(k));
    if (remaining.length > 0) {
      const choices = [];
      if (remaining.includes('size')) {
        choices.push({id: 'clue-size', style: 'full', tag: '问大小', text: 'Is it big or small?', payload: {clue: 'size'}});
      }
      if (remaining.includes('color')) {
        choices.push({id: 'clue-color', style: 'full', tag: '问颜色', text: 'What color is it?', payload: {clue: 'color'}});
      }
      if (remaining.includes('sound')) {
        choices.push({id: 'clue-sound', style: 'zh', tag: '中文问本领', text: '它会干什么呀？', payload: {clue: 'sound'}});
      }
      return choices;
    }
    // All 3 clues unlocked -> final guess step
    const r = state.riddle;
    return [
      {id: 'guess-word', style: 'word', tag: '只说动物词', text: r.animalEn[0].toUpperCase() + r.animalEn.slice(1) + '!', payload: {guess: 'word'}},
      {id: 'guess-zh', style: 'zh', tag: '说中文猜', text: `是${r.zhName}吗？`, payload: {guess: 'zh'}},
      {id: 'guess-full', style: 'full', tag: '用整句解锁', text: r.fullGuess, payload: {guess: 'full'}},
    ];
  }

  // Free chat mode
  return state.topic.replies.map((r, i) => ({
    id: `chat-${state.topic.id}-${i}`,
    style: r.style,
    tag: r.tag,
    text: r.text,
    payload: {reply: r},
  }));
}

export function applyTurn(state, choice) {
  const next = {...state, turns: state.turns + 1};

  if (state.mode === 'bear') {
    if (state.step === 0) {
      const fruit = FRUITS.find(f => f.id === choice.payload.fruit) || FRUITS[0];
      const article = fruit.en === 'banana' ? 'a' : 'an';
      const prefix = choice.style === 'zh'
        ? `Got it, ${fruit.en}! You can say: "Here is ${article} ${fruit.en}!" `
        : choice.style === 'word'
          ? `Yum, ${fruit.en}! Try the full sentence next time: "Here is ${article} ${fruit.en}!" `
          : `Awesome full sentence! I love ${fruit.plural}! `;
      return {
        ...next,
        step: 1,
        fruit,
        mood: 'excited',
        clip: fruit.clip,
        aiEn: `${prefix}Now I'm thirsty! What color cup can I use?`,
        aiZh: choice.style === 'zh'
          ? `听懂啦，是${fruit.zh}！英文可以说「Here is ${article} ${fruit.en}!」现在小熊口渴了，给它挑个什么颜色的杯子？`
          : `太好了，小熊拿到${fruit.zh}啦！现在它口渴了，给它挑个什么颜色的杯子？`,
        targetFull: 'Here is a blue cup.',
        hintSub: '挑一个颜色杯子（red / blue / yellow），说单词、中文或整句都行',
        sfx: 'unlock',
      };
    }

    if (state.step === 1) {
      const cup = CUPS.find(c => c.id === choice.payload.cup) || CUPS[0];
      const f = state.fruit || FRUITS[0];
      const article = f.en === 'banana' ? 'a' : 'an';
      const magic = `Here is a ${cup.en} cup and ${article} ${f.en}, please!`;
      return {
        ...next,
        step: 2,
        cup,
        mood: 'sparkle',
        clip: 'great',
        aiEn: choice.style === 'zh'
          ? `A ${cup.en} cup! In English: "Here is a ${cup.en} cup!" Last step: say the magic sentence to open the snack box!`
          : `Ooh, a ${cup.en} cup! Last step: say the magic sentence to open the snack box!`,
        aiZh: `太棒了，${cup.zh}杯子和${f.zh}都备齐啦！最后一步：大声说出下面的礼貌魔法整句，就能打开零食盒！`,
        targetFull: magic,
        hintSub: '大声照着上面整句说出来就能通关；卡壳点「中文求助」会先示范',
        sfx: 'unlock',
      };
    }

    if (state.step === 2) {
      const f = state.fruit || FRUITS[0];
      const c = state.cup || CUPS[0];
      const article = f.en === 'banana' ? 'a' : 'an';
      const magic = `Here is a ${c.en} cup and ${article} ${f.en}, please!`;
      if (choice.style !== 'full' && !state.softPrompt) {
        // Gentle scaffold once: model the complete sentence without scoring or harsh rejection
        return {
          ...next,
          softPrompt: true,
          mood: 'listen',
          clip: 'tryagain',
          aiEn: choice.style === 'zh'
            ? `No worries! Say it with me: "${magic}"`
            : `Nice polite word! Now try the whole magic sentence: "${magic}"`,
          aiZh: choice.style === 'zh'
            ? `没关系，跟我一起念这句完整英文：「${magic}」，说完宝箱就打开！`
            : `很有礼貌！再试着把整句连起来说一遍，就能响铃通关啦！`,
          targetFull: magic,
          hintSub: '这次照着大字完整说出来就过关（不打分，说出来就行）',
          sfx: 'ping',
        };
      }
      return {
        ...next,
        step: 3,
        mood: 'win',
        clip: 'welldone',
        aiEn: `Well done! The snack box is open! Delicious ${f.en} and ${c.en} cup—thank you!`,
        aiZh: `通关成功！零食宝箱打开啦，小熊吃上了${f.zh}，喝上了${c.zh}杯子里的果汁！`,
        targetFull: magic,
        hintSub: '这一关完成了！可以再换不同水果和颜色重玩，或直接去自由闲聊',
        sfx: 'win',
      };
    }
  }

  if (state.mode === 'chest') {
    if (choice.payload.clue) {
      const key = choice.payload.clue;
      const unlocked = state.unlocked.includes(key) ? state.unlocked : [...state.unlocked, key];
      const clueInfo = state.riddle.clues[key];
      const allOpen = unlocked.length >= 3;
      const nextRemaining = ['size', 'color', 'sound'].find(k => !unlocked.includes(k));
      const zhPrefix = choice.style === 'zh'
        ? `Good question! In English we ask: "${clueInfo.q}" `
        : '';
      return {
        ...next,
        step: unlocked.length,
        unlocked,
        mood: allOpen ? 'ready-guess' : 'clue',
        clip: allOpen ? 'goodideas' : 'really',
        aiEn: allOpen
          ? `${zhPrefix}${clueInfo.en} All 3 locks are open! Guess the animal in a full sentence!`
          : `${zhPrefix}${clueInfo.en} Ask another clue!`,
        aiZh: allOpen
          ? `${clueInfo.zh} 3 把锁全解开啦！现在用完整英文句子猜猜宝箱里是什么小动物？`
          : `${clueInfo.zh} 已解开 ${unlocked.length}/3 把锁，继续问下一条线索！`,
        targetFull: allOpen ? state.riddle.fullGuess : state.riddle.clues[nextRemaining].q,
        hintSub: allOpen
          ? '用完整句子猜谜底（如 Is it a ...?），猜中宝箱立刻弹开！'
          : '再问一条线索解开下一把锁',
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
          aiEn: choice.style === 'zh'
            ? `You got it! In English, ask me in a full sentence: "${r.fullGuess}"`
            : `So close! Say it as a full question to pop the chest: "${r.fullGuess}"`,
          aiZh: `猜对方向啦！把下面这句完整英文问出来，宝箱盖立刻弹开！`,
          targetFull: r.fullGuess,
          hintSub: '大声读出完整英文问句即可解锁宝箱',
          sfx: 'ping',
        };
      }
      return {
        ...next,
        step: 3,
        won: true,
        mood: 'win',
        clip: 'welldone',
        aiEn: `Yes!! It's ${r.fullGuess.slice(6, -1)}! You solved the mystery chest!`,
        aiZh: `答对啦！宝箱里正是${r.zhName}！你用英语解开了全部 3 把锁！`,
        targetFull: r.fullGuess,
        hintSub: '点「换新谜底再玩」会随机换成另一只神秘小动物！',
        sfx: 'win',
      };
    }
  }

  // Free chat mode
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
    aiEn: r.aiEn,
    aiZh: r.aiZh,
    targetFull: nextTopic.targetFull,
    hintSub: `下一话题已准备好（${nextTopic.label}），随时继续开口或切换话题`,
    sfx: choice.style === 'full' ? 'unlock' : 'ping',
  };
}
