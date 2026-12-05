// Interactive adaptive-difficulty game engine for StoryQuest.
// - Adapts English vocabulary/speed to the child in real time (auto / easy / medium).
// - Detects single words or Chinese utterances and gently scaffolds a complete English sentence.
// - Only CHILD speech (speaker === 'user') advances locks, feeding, or stages.

export const FOODS = [
  {id: 'apple', en: 'apple', article: 'an apple', zh: '苹果', keys: ['apple', 'apples', '苹果']},
  {id: 'banana', en: 'banana', article: 'a banana', zh: '香蕉', keys: ['banana', 'bananas', '香蕉']},
  {id: 'orange', en: 'orange', article: 'an orange', zh: '橘子', keys: ['orange', 'oranges', '橘子', '橙子']},
  {id: 'pizza', en: 'pizza', article: 'some pizza', zh: '披萨', keys: ['pizza', '披萨', '比萨']},
  {id: 'icecream', en: 'ice cream', article: 'ice cream', zh: '冰淇淋', keys: ['ice cream', 'icecream', 'gelato', '冰淇淋', '雪糕']},
  {id: 'cake', en: 'cake', article: 'some cake', zh: '蛋糕', keys: ['cake', 'cookie', 'cookies', 'bread', 'donut', 'chocolate', 'candy', '蛋糕', '饼干', '面包', '巧克力', '糖']},
  {id: 'burger', en: 'burger', article: 'a burger', zh: '汉堡', keys: ['burger', 'hamburger', 'sandwich', 'hotdog', 'fries', 'chicken', 'meat', '汉堡', '三明治', '薯条', '炸鸡']},
  {id: 'noodles', en: 'noodles', article: 'some noodles', zh: '面条', keys: ['noodle', 'noodles', 'pasta', 'dumpling', 'rice', 'soup', 'sushi', 'egg', 'fish', '面条', '饺子', '米饭', '寿司', '鸡蛋']},
];

export const DRINKS = [
  {id: 'milk', en: 'milk', zh: '牛奶', color: '#fff8ea', keys: ['milk', 'yogurt', '牛奶', '酸奶']},
  {id: 'juice', en: 'juice', zh: '果汁', color: '#f59e2d', keys: ['juice', 'orange juice', 'apple juice', 'lemonade', '果汁', '橙汁']},
  {id: 'water', en: 'water', zh: '水', color: '#58b4e8', keys: ['water', 'ice water', '水', '白开水']},
  {id: 'tea', en: 'tea', zh: '奶茶', color: '#d7a474', keys: ['tea', 'bubble tea', 'milk tea', 'cola', 'coke', 'soda', 'cocoa', 'coffee', '奶茶', '茶', '可乐', '汽水']},
  {id: 'blue_cup', en: 'blue cup', zh: '蓝杯子', color: '#2e86de', keys: ['blue', '蓝']},
  {id: 'red_cup', en: 'red cup', zh: '红杯子', color: '#e0483e', keys: ['red', 'strawberry', '红', '草莓']},
  {id: 'yellow_cup', en: 'yellow cup', zh: '黄杯子', color: '#f2be22', keys: ['yellow', 'lemon', '黄', '柠檬']},
];

// Simple, kid-friendly scenarios using basic everyday English words only.
export const BEAR_SCENARIOS = [
  {
    id: 'midnight',
    opening: 'Whisper slowly and clearly: "Shhh! It is night. I am hungry! Pizza or cake?"',
    vibe: 'You are Barnaby Bear getting a quiet night snack in the kitchen. Whisper playfully.',
    finale: 'Smile big and invite the child to say: "Good night, Bear!"',
  },
  {
    id: 'magic',
    opening: 'Sound excited and speak slowly: "Look! A magic pot! Let us cook! Apple or banana?"',
    vibe: 'You are Magic Bear cooking in a funny magic pot! Every food makes you do a silly laugh or jump.',
    finale: 'Cheer and invite the child to say: "Yummy magic food!"',
  },
  {
    id: 'space',
    opening: 'Speak slowly and playfully: "Whoa! We are on the moon! I am hungry! Burger or apple?"',
    vibe: 'You are Space Bear on the moon! Food floats in the air and you jump to eat it.',
    finale: 'Cheer and invite the child to say: "Let us go home, Bear!"',
  },
  {
    id: 'birthday',
    opening: 'Sound super happy and speak slowly: "Yay! It is my birthday! Cake or ice cream?"',
    vibe: 'You are Birthday Bear having a happy birthday party!',
    finale: 'Smile big and invite the child to say: "Happy birthday, Bear!"',
  },
  {
    id: 'picnic',
    opening: 'Speak slowly and warmly: "Sunny day! Let us have a picnic! Banana or orange?"',
    vibe: 'You are Picnic Bear sitting on the green grass in a park.',
    finale: 'Cheer and invite the child to say: "Let us eat together!"',
  },
  {
    id: 'hungry_chef',
    opening: 'Rub your tummy and speak slowly: "My tummy is hungry! You are the chef! Noodles or pizza?"',
    vibe: 'You are Hungry Bear visiting the child\'s fun little restaurant!',
    finale: 'Clap and invite the child to say: "Here is your food, Bear!"',
  },
];

export const ANIMALS = [
  {id: 'cat', en: 'yellow cat', zh: '小黄猫', colorHex: '#f5c242', sizeHint: 'small and soft', sizeBadge: '小个子', colorHint: 'yellow', colorBadge: '黄色', soundHint: 'says "Meow!" and likes fish', soundBadge: '喵喵叫', keys: ['cat', 'kitty', 'kitten', '猫', '小猫']},
  {id: 'frog', en: 'green frog', zh: '绿青蛙', colorHex: '#59b864', sizeHint: 'very small', sizeBadge: '小小只', colorHint: 'green', colorBadge: '绿色', soundHint: 'says "Ribbit!" and can jump', soundBadge: '呱呱跳', keys: ['frog', 'toad', '青蛙', '蛙']},
  {id: 'rabbit', en: 'white rabbit', zh: '小白兔', colorHex: '#f7f7f4', sizeHint: 'small with long ears', sizeBadge: '长耳朵', colorHint: 'white', colorBadge: '白色', soundHint: 'can jump and eats carrots', soundBadge: '吃萝卜', keys: ['rabbit', 'bunny', '兔', '兔子', '小白兔']},
  {id: 'panda', en: 'panda', zh: '大熊猫', colorHex: '#f3f4f2', sizeHint: 'big and fat', sizeBadge: '胖乎乎', colorHint: 'black and white', colorBadge: '黑白色', soundHint: 'eats green bamboo', soundBadge: '吃竹子', keys: ['panda', '熊猫', '大熊猫']},
  {id: 'penguin', en: 'penguin', zh: '小企鹅', colorHex: '#35485c', sizeHint: 'short and cute', sizeBadge: '摇摆走', colorHint: 'black and white', colorBadge: '黑白肚', soundHint: 'lives on ice and can swim', soundBadge: '会游泳', keys: ['penguin', '企鹅']},
  {id: 'dog', en: 'brown dog', zh: '小棕狗', colorHex: '#c9884a', sizeHint: 'small and friendly', sizeBadge: '摇尾巴', colorHint: 'brown', colorBadge: '棕色', soundHint: 'says "Woof woof!" and runs fast', soundBadge: '汪汪叫', keys: ['dog', 'puppy', 'doggy', '狗', '小狗']},
  {id: 'elephant', en: 'elephant', zh: '大象', colorHex: '#9aa8b8', sizeHint: 'very big with a long nose', sizeBadge: '超大只', colorHint: 'gray', colorBadge: '灰色', soundHint: 'plays with water using its long nose', soundBadge: '长鼻子', keys: ['elephant', '大象', '象']},
  {id: 'giraffe', en: 'giraffe', zh: '长颈鹿', colorHex: '#f0b849', sizeHint: 'very tall with a long neck', sizeBadge: '超高脖子', colorHint: 'yellow and brown', colorBadge: '黄棕色', soundHint: 'eats leaves on tall trees', soundBadge: '吃树叶', keys: ['giraffe', '长颈鹿']},
  {id: 'lion', en: 'lion', zh: '狮子', colorHex: '#e39b36', sizeHint: 'big and strong', sizeBadge: '大鬃毛', colorHint: 'yellow and brown', colorBadge: '金棕色', soundHint: 'says a big "ROAR!"', soundBadge: '大吼声', keys: ['lion', '狮子', '狮']},
  {id: 'monkey', en: 'monkey', zh: '小猴子', colorHex: '#b87643', sizeHint: 'small with a long tail', sizeBadge: '长尾巴', colorHint: 'brown', colorBadge: '棕色', soundHint: 'likes bananas and climbs trees', soundBadge: '爱爬树', keys: ['monkey', 'ape', '猴', '猴子', '小猴子']},
  {id: 'shark', en: 'shark', zh: '大鲨鱼', colorHex: '#5a82a6', sizeHint: 'big with sharp teeth', sizeBadge: '大尖牙', colorHint: 'blue and gray', colorBadge: '蓝灰色', soundHint: 'swims fast in the big sea', soundBadge: '大海里', keys: ['shark', '鲨鱼', '大鲨鱼']},
  {id: 'dino', en: 'dinosaur', zh: '恐龙', colorHex: '#5ca35e', sizeHint: 'very big and tall', sizeBadge: '巨无霸', colorHint: 'green', colorBadge: '绿色', soundHint: 'walks stomp stomp and says "RAWR!"', soundBadge: '重踏步', keys: ['dinosaur', 'dino', 'trex', 't-rex', '恐龙', '霸王龙']},
];

// Ultra-simple, concrete, fun imagination games using basic kid vocabulary.
export const CHAT_GAMES = [
  {
    id: 'fly_swim',
    opening: 'Speak slowly and warmly: "Hi friend! Would you like to fly like a bird, or swim like a fish?"',
    vibe: 'Play a super simple magic game! Ask what they see in the sky or in the sea, using easy words.',
  },
  {
    id: 'moon_bag',
    opening: 'Speak slowly and excitedly: "Let us go to the moon! Bring one thing: food, or a toy?"',
    vibe: 'You and the child are taking a fun rocket trip to the moon! Use very simple words about snacks, toys, and stars.',
  },
  {
    id: 'magic_pet',
    opening: 'Speak slowly and cheerfully: "Look! A magic pet for you! A baby dragon, or a robot?"',
    vibe: 'Talk about the child\'s fun magic pet using easy everyday words: name, color, food, and playing together.',
  },
  {
    id: 'puppy_shoe',
    opening: 'Sound cute and speak slowly: "Oh no! I hid a big shoe! Should I say sorry, or hide?"',
    vibe: 'You are Sunny, a cute funny puppy asking your friend for help with simple funny choices.',
  },
  {
    id: 'toy_shop',
    opening: 'Speak slowly and happily: "Welcome to my magic shop! Want flying shoes, or magic candy?"',
    vibe: 'You run a simple happy magic shop! Let the child pick fun toys or colors using easy English.',
  },
  {
    id: 'tiny_world',
    opening: 'Speak slowly and playfully: "Whoa! We are tiny like ants! Ride a toy car, or ride a dog?"',
    vibe: 'You and the child are super tiny in a bedroom! Keep every sentence tiny, clear, and playful.',
  },
];

export const STEP_LABELS = {
  bear: ['🍎 喂吃的', '🥤 喂喝的', '🎉 一起吃'],
  chest: ['📏 大小', '🎨 颜色', '🔊 声音'],
  chat: ['🎲 开玩', '⚡ 脑洞', '🌟 搭档'],
};

const SENTENCE_STARTERS = /^(i|i'm|im|it|it's|its|here|give|have|eat|drink|let's|lets|is|are|what|where|can|do|does|how|my|this|that|you|we|he|she|they|please|happy|good|yummy|look|yes\s+i|no\s+i)\b/i;

function matchesAny(text, keys) {
  const lower = String(text || '').toLowerCase();
  return keys.some(k => {
    if (/^[a-z -]+$/.test(k)) {
      return new RegExp(`\\b${k.replace(/\s+/g, '\\s+')}\\b`, 'i').test(lower);
    }
    return lower.includes(k);
  });
}

function pickRandom(list, index, lastId) {
  if (typeof index === 'number') return list[index % list.length];
  const pool = lastId && list.length > 1 ? list.filter(x => x.id !== lastId) : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function analyzeChildSpeech(text) {
  const raw = String(text || '').trim();
  const hasChinese = /[\u4e00-\u9fff]/.test(raw);
  const engWords = raw.match(/[a-zA-Z']+/g) || [];
  const wordCount = engWords.length;
  const complete = !hasChinese && (wordCount >= 4 || (wordCount >= 3 && SENTENCE_STARTERS.test(raw)));
  const kind = complete ? 'sentence' : (hasChinese && wordCount === 0 ? 'chinese' : (wordCount <= 1 ? 'word' : 'fragment'));
  return {kind, complete, wordCount, hasChinese, raw};
}

export function buildSentenceScaffold(state, text, matched = {}) {
  const lower = String(text || '').toLowerCase();
  if (state.mode === 'bear') {
    if (matched.food) return `Here is ${matched.food.article}!`;
    if (matched.drink) return `Have some ${matched.drink.en}!`;
    if (state.step === 0) return 'Here is a banana!';
    if (state.step === 1) return 'Have some milk!';
    return 'Yummy snack, Bear!';
  }
  if (state.mode === 'chest') {
    if (matched.guessed) return `Is it a ${state.animal.en}?`;
    if (matched.clue === 'size') return 'Is it big or small?';
    if (matched.clue === 'color') return 'What color is it?';
    if (matched.clue === 'sound') return 'What sound does it make?';
    return 'Is it big or small?';
  }
  if (/\bfly\b|飞/.test(lower)) return 'I want to fly!';
  if (/\bswim\b|\bfish\b|游|鱼/.test(lower)) return 'I want to swim!';
  if (/\bdragon\b|龙/.test(lower)) return 'I like a baby dragon!';
  if (/\brobot\b|机器人/.test(lower)) return 'I like a robot!';
  if (/\bfood\b|\bsnack\b|吃/.test(lower)) return 'I bring yummy food!';
  if (/\btoy\b|玩具/.test(lower)) return 'I bring my favorite toy!';
  if (/\bsorry\b|道歉/.test(lower)) return 'You should say sorry!';
  if (/\bshoe\b|鞋/.test(lower)) return 'I want flying shoes!';
  if (/\bcandy\b|糖/.test(lower)) return 'I want magic candy!';
  if (/\bcar\b|车/.test(lower)) return 'Let us ride a toy car!';
  if (/\bdog\b|狗/.test(lower)) return 'I like a cute dog!';
  const cleanWord = (String(text || '').match(/[a-zA-Z]+/g) || [])[0];
  if (cleanWord) return `I like ${cleanWord.toLowerCase()}!`;
  return 'I like that one!';
}

export function resolveDifficultyTier(difficulty, adaptiveTier) {
  if (difficulty === 'easy') return 1;
  if (difficulty === 'medium') return 2;
  return adaptiveTier;
}

export function createQuestState(mode, opts = {}) {
  const difficulty = opts.difficulty || 'auto'; // auto | easy | medium
  const initialTier = difficulty === 'medium' ? 2 : 1; // auto starts gentle (Tier 1) so 6yo understands right away!
  const base = {
    difficulty,
    adaptiveTier: initialTier, // 1 = beginner (6yo), 2 = intermediate (8-10yo), 3 = fluent
    sentenceStreak: 0,
    shortStreak: 0,
    lastScaffold: null,
    lastWasComplete: false,
  };
  if (mode === 'bear') {
    const scenario = pickRandom(BEAR_SCENARIOS, opts.scenarioIndex, opts.lastId);
    return {
      ...base,
      mode: 'bear',
      scenario,
      step: 0,
      food: null,
      drink: null,
      action: 'idle',
      won: false,
      turns: 0,
    };
  }
  if (mode === 'chest') {
    const animal = pickRandom(ANIMALS, opts.animalIndex, opts.lastId);
    return {
      ...base,
      mode: 'chest',
      animal,
      unlocked: [],
      step: 0,
      action: 'idle',
      won: false,
      turns: 0,
    };
  }
  const chatGame = pickRandom(CHAT_GAMES, opts.gameIndex, opts.lastId);
  return {
    ...base,
    mode: 'chat',
    chatGame,
    step: 0,
    action: 'idle',
    won: false,
    turns: 0,
  };
}

function tierGuidance(tier) {
  if (tier <= 1) {
    return [
      'LANGUAGE LEVEL: BEGINNER (6-year-old Chinese kid).',
      'Speak VERY SLOWLY, clearly, and gently.',
      'Use ONLY the easiest 300 preschool English words (like big, small, red, yummy, eat, drink, fly, swim, cat, dog).',
      'Keep EVERY sentence under 6 words! Maximum 2 tiny sentences per turn (under 12 words total).',
      'NO hard words, NO idioms, NO fast speech.',
    ].join(' ');
  }
  if (tier === 2) {
    return [
      'LANGUAGE LEVEL: ELEMENTARY (8-to-10-year-old Chinese kid).',
      'Speak slowly and clearly with simple everyday Grade 1-3 words.',
      'Keep replies to 1-2 short, lively sentences (under 16 words total).',
    ].join(' ');
  }
  return [
    'LANGUAGE LEVEL: CONFIDENT KID.',
    'Speak clearly at a friendly natural pace in 1-2 playful sentences (under 20 words total).',
  ].join(' ');
}

export function buildDynamicInstructions(state) {
  const tier = resolveDifficultyTier(state.difficulty, state.adaptiveTier);
  const rules = [
    tierGuidance(tier),
    'NEVER say "step 1", "step 2", "step 3", stage numbers, or bracket tags out loud.',
    'ALWAYS end with a very easy concrete question or simple A-or-B choice so the child knows what to say next.',
    state.lastScaffold
      ? `ENCOURAGE FULL SENTENCE: The child just spoke a short word or Chinese. First celebrate their idea warmly, then slowly model "${state.lastScaffold}" and cheerfully invite them to try saying that full sentence (or keep playing if they move on)!`
      : 'If the child only says one word or Chinese, happily accept it, model one tiny complete English sentence (3-5 words), and playfully invite them to say it!',
  ].join(' ');

  if (state.mode === 'bear') {
    const sc = state.scenario;
    if (state.step === 0) {
      return `${sc.vibe} ${rules} Act very hungry and ask what food they want to give you!`;
    }
    if (state.step === 1) {
      return `${sc.vibe} ${rules} The child just gave you ${state.food?.en || 'food'}! Say "Yum yum!" happily, then say you are thirsty and ask for a drink (like milk, juice, or water).`;
    }
    if (state.step === 2) {
      return `${sc.vibe} ${rules} You just drank ${state.drink?.en || 'a drink'}! Say "Ahhh, yummy!" Now ${sc.finale}`;
    }
    return `${sc.vibe} ${rules} You won together! Say "Yay! Thank you!" and ask if they want to play again.`;
  }

  if (state.mode === 'chest') {
    const a = state.animal;
    const locked = ['size', 'color', 'sound'].filter(k => !state.unlocked.includes(k));
    if (!state.won) {
      return [
        'You are a friendly talking magic box playing a simple animal guessing game.',
        rules,
        `SECRET ANIMAL INSIDE: "${a.en}". NEVER say "${a.en}" until the child guesses it!`,
        `Simple clues: size = "${a.sizeHint}"; color = "${a.colorHint}"; sound/action = "${a.soundHint}".`,
        `Clues found: ${state.unlocked.join(', ') || 'none'}. Next clues left: ${locked.join(', ') || 'all found—ask them to guess the animal!'}.`,
        'If they guess wrong, giggle gently, say no, give one easy clue, and let them try again!',
      ].join(' ');
    }
    return [
      'You are the magic box and the child JUST guessed the animal!',
      rules,
      `Cheer happily! Say "Yes! It is a ${a.en}!" and ask what cute name they want to give it.`,
    ].join(' ');
  }

  return `${state.chatGame.vibe} ${rules}`;
}

export function buildGreetingPrompt(state) {
  if (state.mode === 'bear') return state.scenario.opening;
  if (state.mode === 'chest') {
    return `Speak slowly and playfully: "Knock knock! A secret animal is in this box! Ask me: big or small? Or what color?" Remember: NEVER say "${state.animal.en}".`;
  }
  return state.chatGame.opening;
}

// CRITICAL: Only process CHILD utterances (speaker === 'user') to advance game state.
export function applySpeechUpdate(state, {speaker, text}) {
  if (!state || !text || speaker !== 'user') {
    return {state, sfx: null, animation: null, promptChanged: false, scaffold: null, completeSentence: false};
  }
  const speech = analyzeChildSpeech(text);
  const next = {
    ...state,
    unlocked: state.unlocked ? [...state.unlocked] : undefined,
    lastWasComplete: speech.complete,
  };
  let sfx = null;
  let animation = null;
  let promptChanged = false;
  const matched = {};
  next.turns += 1;

  // Adaptive difficulty adjustment (when difficulty === 'auto')
  const prevTier = next.adaptiveTier;
  if (speech.complete) {
    next.sentenceStreak += 1;
    next.shortStreak = 0;
    if (next.difficulty === 'auto' && next.sentenceStreak >= 2 && next.adaptiveTier < 3) {
      next.adaptiveTier += 1;
      next.sentenceStreak = 0;
    }
  } else {
    next.shortStreak += 1;
    next.sentenceStreak = 0;
    if (next.difficulty === 'auto' && next.shortStreak >= 1 && next.adaptiveTier > 1) {
      next.adaptiveTier -= 1;
    }
  }
  if (next.adaptiveTier !== prevTier) promptChanged = true;

  if (next.mode === 'bear' && !next.won) {
    if (next.step === 0) {
      const food = FOODS.find(f => matchesAny(text, f.keys));
      if (food || next.turns >= 2) {
        next.food = food || FOODS[Math.floor(Math.random() * FOODS.length)];
        matched.food = next.food;
        next.step = 1;
        next.action = 'eat';
        sfx = 'chomp';
        animation = 'eat';
        promptChanged = true;
      }
    } else if (next.step === 1) {
      const drink = DRINKS.find(d => matchesAny(text, d.keys));
      if (drink || next.turns >= 3) {
        next.drink = drink || DRINKS[Math.floor(Math.random() * DRINKS.length)];
        matched.drink = next.drink;
        next.step = 2;
        next.action = 'drink';
        sfx = 'slurp';
        animation = 'drink';
        promptChanged = true;
      }
    } else if (next.step === 2) {
      next.step = 3;
      next.won = true;
      next.action = 'win';
      sfx = 'win';
      animation = 'win';
      promptChanged = true;
    }
  } else if (next.mode === 'chest' && !next.won) {
    const a = next.animal;
    if (matchesAny(text, a.keys)) {
      matched.guessed = true;
      next.unlocked = ['size', 'color', 'sound'];
      next.step = 3;
      next.won = true;
      next.action = 'win';
      sfx = 'win';
      animation = 'win';
      promptChanged = true;
    } else {
      const unlockKey = (key, keys) => {
        if (!next.unlocked.includes(key) && matchesAny(text, keys)) {
          next.unlocked.push(key);
          next.step = next.unlocked.length;
          next.action = 'unlock';
          matched.clue = key;
          sfx = 'unlock';
          animation = `unlock-${key}`;
          promptChanged = true;
          return true;
        }
        return false;
      };
      unlockKey('size', ['big', 'small', 'tiny', 'huge', 'size', 'tall', 'short', 'long', 'ear', 'neck', 'tail', '大', '小', '高', '矮', '胖', '长', '多重', '多高']);
      unlockKey('color', ['color', 'colour', 'yellow', 'green', 'white', 'black', 'brown', 'gray', 'grey', 'blue', 'red', 'orange', '颜色', '色', '黄', '绿', '白', '黑', '棕', '灰']);
      unlockKey('sound', ['sound', 'say', 'noise', 'voice', 'meow', 'ribbit', 'woof', 'roar', 'jump', 'hop', 'swim', 'fly', 'climb', 'eat', 'food', 'live', 'where', 'do', '声音', '叫', '吃', '住', '跳', '游', '飞', '干什么', '喜欢']);
    }
  } else if (next.mode === 'chat') {
    if (next.step < 3) {
      next.step = Math.min(3, next.step + 1);
      sfx = next.step === 3 ? 'win' : 'unlock';
    } else {
      sfx = 'ping';
    }
    next.action = 'happy';
    animation = 'happy';
  }

  // Scaffold a complete English sentence whenever the child gave a single word / Chinese / fragment
  const scaffold = speech.complete ? null : buildSentenceScaffold(state, text, matched);
  if (scaffold !== next.lastScaffold) {
    next.lastScaffold = scaffold;
    promptChanged = true;
  }
  if (speech.complete && !sfx) sfx = 'unlock';

  return {
    state: next,
    sfx,
    animation,
    promptChanged,
    scaffold,
    completeSentence: speech.complete,
  };
}
