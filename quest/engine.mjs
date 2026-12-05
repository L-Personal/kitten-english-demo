// Interactive game state engine for StoryQuest (no spoken tags, pure real-time
// speech/transcript-driven animations, progress steps, and dynamic AI prompts).

export const FOODS = [
  {id: 'apple', en: 'apple', zh: '苹果', keys: ['apple', 'apples', '苹果']},
  {id: 'banana', en: 'banana', zh: '香蕉', keys: ['banana', 'bananas', '香蕉']},
  {id: 'orange', en: 'orange', zh: '橘子', keys: ['orange', 'oranges', '橘子', '橙子']},
  {id: 'pizza', en: 'pizza', zh: '披萨', keys: ['pizza', '披萨', '比萨']},
  {id: 'icecream', en: 'ice cream', zh: '冰淇淋', keys: ['ice cream', 'icecream', '冰淇淋', '雪糕']},
  {id: 'cake', en: 'cake', zh: '蛋糕', keys: ['cake', 'cookie', 'cookies', 'bread', '蛋糕', '饼干', '面包']},
  {id: 'burger', en: 'burger', zh: '汉堡', keys: ['burger', 'hamburger', 'sandwich', '汉堡', '三明治']},
  {id: 'noodles', en: 'noodles', zh: '面条', keys: ['noodle', 'noodles', 'pasta', 'dumpling', 'rice', '面条', '饺子', '米饭']},
];

export const DRINKS = [
  {id: 'milk', en: 'milk', zh: '牛奶', color: '#fff8ea', keys: ['milk', '牛奶']},
  {id: 'juice', en: 'orange juice', zh: '果汁', color: '#f59e2d', keys: ['juice', 'orange juice', 'apple juice', '果汁', '橙汁']},
  {id: 'water', en: 'water', zh: '水', color: '#58b4e8', keys: ['water', 'ice water', '水', '白开水']},
  {id: 'tea', en: 'bubble tea', zh: '奶茶', color: '#d7a474', keys: ['tea', 'bubble tea', 'milk tea', 'cola', 'coke', '奶茶', '茶', '可乐']},
  {id: 'blue_cup', en: 'blue cup', zh: '蓝杯子', color: '#2e86de', keys: ['blue', '蓝']},
  {id: 'red_cup', en: 'red cup', zh: '红杯子', color: '#e0483e', keys: ['red', 'strawberry', '红', '草莓']},
  {id: 'yellow_cup', en: 'yellow cup', zh: '黄杯子', color: '#f2be22', keys: ['yellow', 'lemon', '黄', '柠檬']},
];

export const ANIMALS = [
  {
    id: 'cat', en: 'yellow cat', zh: '小黄猫', colorHex: '#f5c242',
    sizeHint: 'small and soft', sizeBadge: '小个子',
    colorHint: 'bright yellow like sunshine', colorBadge: '黄色',
    soundHint: 'says "Meow!" and loves fish', soundBadge: '喵喵叫',
    keys: ['cat', 'kitty', 'kitten', '猫', '小猫'],
  },
  {
    id: 'frog', en: 'green frog', zh: '绿青蛙', colorHex: '#59b864',
    sizeHint: 'tiny and fits on a lily pad', sizeBadge: '小小只',
    colorHint: 'bright green like grass', colorBadge: '绿色',
    soundHint: 'says "Ribbit!" and jumps high', soundBadge: '呱呱跳',
    keys: ['frog', 'toad', '青蛙', '蛙'],
  },
  {
    id: 'rabbit', en: 'white rabbit', zh: '小白兔', colorHex: '#f7f7f4',
    sizeHint: 'small with two super long ears', sizeBadge: '长耳朵',
    colorHint: 'snowy white', colorBadge: '白色',
    soundHint: 'hops silently and crunches carrots', soundBadge: '爱吃萝卜',
    keys: ['rabbit', 'bunny', '兔', '兔子', '小白兔'],
  },
  {
    id: 'panda', en: 'giant panda', zh: '大熊猫', colorHex: '#f3f4f2',
    sizeHint: 'big and chubby', sizeBadge: '胖乎乎',
    colorHint: 'black and white', colorBadge: '黑白色',
    soundHint: 'loves munching green bamboo', soundBadge: '吃竹子',
    keys: ['panda', '熊猫', '大熊猫'],
  },
  {
    id: 'penguin', en: 'little penguin', zh: '小企鹅', colorHex: '#35485c',
    sizeHint: 'short and waddles on ice', sizeBadge: '摇摆走',
    colorHint: 'black back and white belly', colorBadge: '黑白肚',
    soundHint: 'cannot fly but swims super fast', soundBadge: '会游泳',
    keys: ['penguin', '企鹅'],
  },
  {
    id: 'dog', en: 'brown puppy', zh: '小棕狗', colorHex: '#c9884a',
    sizeHint: 'small and wags its tail', sizeBadge: '摇尾巴',
    colorHint: 'warm brown like chocolate', colorBadge: '棕色',
    soundHint: 'says "Woof woof!" and loves bones', soundBadge: '汪汪叫',
    keys: ['dog', 'puppy', 'doggy', '狗', '小狗'],
  },
];

export const STEP_LABELS = {
  bear: ['🍎 喂吃的', '🥤 喂喝的', '🎉 一起吃'],
  chest: ['📏 大小', '🎨 颜色', '🔊 声音'],
  chat: ['👋 打招呼', '💬 聊趣事', '💛 好朋友'],
};

function matchesAny(text, keys) {
  const lower = String(text || '').toLowerCase();
  return keys.some(k => {
    if (/^[a-z ]+$/.test(k)) {
      return new RegExp(`\\b${k.replace(/\s+/g, '\\s+')}\\b`, 'i').test(lower);
    }
    return lower.includes(k);
  });
}

export function createQuestState(mode, opts = {}) {
  if (mode === 'bear') {
    return {
      mode: 'bear',
      step: 0, // 0: need food, 1: need drink, 2: cheer / full sentence, 3: won
      food: null,
      drink: null,
      action: 'idle', // idle | eat | drink | win
      won: false,
      turns: 0,
    };
  }
  if (mode === 'chest') {
    const idx = opts.animalIndex ?? Math.floor(Math.random() * ANIMALS.length);
    return {
      mode: 'chest',
      animal: ANIMALS[idx % ANIMALS.length],
      unlocked: [], // 'size' | 'color' | 'sound'
      step: 0,
      action: 'idle', // idle | shake | unlock | win
      won: false,
      turns: 0,
    };
  }
  return {
    mode: 'chat',
    step: 0,
    action: 'idle', // idle | happy
    won: false,
    turns: 0,
  };
}

export function buildDynamicInstructions(state) {
  const noStepRule = 'NEVER say "step 1", "step 2", "step 3", stage numbers, or bracket tags out loud.';
  const styleRule = 'Keep EVERY reply to 1 or 2 super short, playful sentences (under 18 words total), with fun sound effects and enthusiasm, and ALWAYS end with a lively, easy question or a fun two-choice prompt so the child immediately knows what to say next. Never end a turn with a dead statement. If the child says a single word or Chinese, celebrate it warmly, weave the English word into your reaction, and playfully invite them forward.';

  if (state.mode === 'bear') {
    if (state.step === 0) {
      return [
        'You are Barnaby Bear, a goofy, super hungry cartoon bear playing a snack game with a 6-year-old Chinese child.',
        styleRule, noStepRule,
        'Right now your tummy is rumbling! Act dramatically hungry and ask the child to feed you ANY yummy food (suggest two fun ideas like pizza or banana, or anything they invent).',
      ].join(' ');
    }
    if (state.step === 1) {
      return [
        'You are Barnaby Bear, playing a snack game with a 6-year-old Chinese child.',
        styleRule, noStepRule,
        `The child just fed you ${state.food?.en || 'yummy food'}! Make a happy munching sound ("Nom nom nom!"), praise how delicious the ${state.food?.en || 'food'} is, then act thirsty and ask for a drink (like cold milk, sweet orange juice, or water).`,
      ].join(' ');
    }
    if (state.step === 2) {
      return [
        'You are Barnaby Bear, playing a snack game with a 6-year-old Chinese child.',
        styleRule, noStepRule,
        `You just ate ${state.food?.en || 'food'} and drank ${state.drink?.en || 'a drink'}! Make a happy "Gulp gulp, ahh!" sound. Now invite the child to say ONE fun victory phrase with you to open the party confetti—give them an easy choice to say, like "Yummy snack, Bear!" or "Let\'s play!"`,
      ].join(' ');
    }
    return [
      'You are Barnaby Bear celebrating with a 6-year-old Chinese child!',
      styleRule, noStepRule,
      'You are full and super happy! Cheer loudly ("Hooray! Best chef ever!"), thank them warmly, and ask if they want to feed you a silly crazy food next.',
    ].join(' ');
  }

  if (state.mode === 'chest') {
    const a = state.animal;
    const locked = ['size', 'color', 'sound'].filter(k => !state.unlocked.includes(k));
    if (!state.won) {
      return [
        'You are a mischievous, playful talking treasure chest playing a guessing mystery game with a 10-year-old Chinese child.',
        styleRule, noStepRule,
        `THE SECRET ANIMAL INSIDE YOU IS: ${a.en}. NEVER say "${a.en}" until the child guesses it!`,
        `Clues you know: size = "${a.sizeHint}"; color = "${a.colorHint}"; sound/habit = "${a.soundHint}".`,
        `Already unlocked clues: ${state.unlocked.join(', ') || 'none yet'}. Remaining locked clues: ${locked.join(', ') || 'all unlocked—invite them to make their big guess!'}.`,
        'Whenever the child asks a question or says a word, answer playfully with mystery and drama, then IMMEDIATELY nudge them to the next clue or guess (e.g., "Ooh, want to ask what color it is, or what sound it makes?"). Never give a flat one-word answer.',
      ].join(' ');
    }
    return [
      'You are the talking treasure chest and the child JUST guessed the secret animal!',
      styleRule, noStepRule,
      `Celebrate with huge excitement! Reveal that the ${a.en} just jumped out of the chest, praise their detective skills, and ask what name they want to give the ${a.en}.`,
    ].join(' ');
  }

  return [
    'You are Sunny, a playful, curious English puppy pal chatting with a 6-to-10-year-old Chinese child.',
    styleRule, noStepRule,
    'Act like a funny best friend—react with genuine curiosity, share tiny silly puppy stories (like chasing socks or loving snacks), and ALWAYS bounce back a fun concrete question with two easy choices so the conversation never stalls.',
  ].join(' ');
}

export function buildGreetingPrompt(state) {
  if (state.mode === 'bear') {
    return 'Start the game! Rub your tummy with a funny rumble sound, say you are super hungry, and ask if the child wants to feed you a banana, pizza, or something else.';
  }
  if (state.mode === 'chest') {
    return `Start the mystery game! Knock from inside the locked chest, say a secret animal is hiding inside, and ask if they want to ask about its size or its color first. Remember: do NOT reveal "${state.animal.en}".`;
  }
  return 'Start chatting! Say hi cheerfully as Sunny the puppy, wag your tail, and ask one super easy fun two-choice question (like "Did you have a fun day, or a sleepy day?").';
}

// Process a child utterance or AI transcript and return visual/audio effects + whether AI instructions should refresh.
export function applySpeechUpdate(state, {speaker, text}) {
  if (!state || !text) return {state, sfx: null, animation: null, promptChanged: false};
  const next = {
    ...state,
    unlocked: state.unlocked ? [...state.unlocked] : undefined,
  };
  let sfx = null;
  let animation = null;
  let promptChanged = false;

  if (speaker === 'user') next.turns += 1;

  if (next.mode === 'bear' && !next.won) {
    if (next.step === 0) {
      const food = FOODS.find(f => matchesAny(text, f.keys));
      if (food || (speaker === 'user' && next.turns >= 2)) {
        next.food = food || FOODS[0];
        next.step = 1;
        next.action = 'eat';
        sfx = 'chomp';
        animation = 'eat';
        promptChanged = true;
      }
    } else if (next.step === 1) {
      const drink = DRINKS.find(d => matchesAny(text, d.keys));
      if (drink || (speaker === 'user' && next.turns >= 3)) {
        next.drink = drink || DRINKS[0];
        next.step = 2;
        next.action = 'drink';
        sfx = 'slurp';
        animation = 'drink';
        promptChanged = true;
      }
    } else if (next.step === 2 && speaker === 'user') {
      next.step = 3;
      next.won = true;
      next.action = 'win';
      sfx = 'win';
      animation = 'win';
      promptChanged = true;
    }
  } else if (next.mode === 'chest' && !next.won) {
    const a = next.animal;
    if (speaker === 'user' && matchesAny(text, a.keys)) {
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
          sfx = 'unlock';
          animation = `unlock-${key}`;
          promptChanged = true;
          return true;
        }
        return false;
      };
      unlockKey('size', ['big', 'small', 'tiny', 'size', 'tall', 'short', 'long', 'ear', 'chubby', 'waddle', '大', '小', '高', '矮', '胖', '长']);
      unlockKey('color', ['color', 'colour', 'yellow', 'green', 'white', 'black', 'brown', '颜色', '黄', '绿', '白', '黑', '棕']);
      unlockKey('sound', ['sound', 'say', 'noise', 'meow', 'ribbit', 'woof', 'jump', 'hop', 'swim', 'fly', 'eat', 'fish', 'carrot', 'bamboo', 'bone', '声音', '叫', '吃', '跳', '游']);
    }
  } else if (next.mode === 'chat' && speaker === 'user') {
    if (next.step < 3) {
      next.step = Math.min(3, next.step + 1);
      sfx = next.step === 3 ? 'win' : 'unlock';
    } else {
      sfx = 'ping';
    }
    next.action = 'happy';
    animation = 'happy';
  }

  return {state: next, sfx, animation, promptChanged};
}
