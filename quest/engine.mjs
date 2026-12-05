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

// Simple, kid-friendly scenarios with full host-led arc (AI drives every beat to the goal).
export const BEAR_SCENARIOS = [
  {
    id: 'midnight',
    opening: 'Whisper slowly: "Shhh! It is night. I am hungry! Pizza or cake? Say: Here is pizza!"',
    vibe: 'You are Barnaby Bear getting a quiet night snack in the kitchen.',
    drinkPrompt: 'Now whisper that you are super thirsty! Offer milk or juice, and tell them: "Say: Have some milk!"',
    finale: 'Whisper that Mom is coming—to win the game, ask them to say with you: "Good night, Bear!"',
  },
  {
    id: 'magic',
    opening: 'Speak slowly and happily: "Look! A magic pot! Let us cook! Apple or banana? Say: Here is a banana!"',
    vibe: 'You are Magic Bear cooking in a funny magic pot! Every food makes you laugh and jump.',
    drinkPrompt: 'Now say the magic pot needs a drink! Offer water or orange juice, and tell them: "Say: Put in juice!"',
    finale: 'Say the magic potion is ready! To open the magic stars, invite them: "Say: Yummy magic food!"',
  },
  {
    id: 'space',
    opening: 'Speak slowly and playfully: "Whoa! We are on the moon! I am hungry! Burger or apple? Say: Here is an apple!"',
    vibe: 'You are Space Bear on the moon! Food floats in the air and you jump to eat it.',
    drinkPrompt: 'Now say you are thirsty on the moon! Offer cold milk or water, and tell them: "Say: Here is water!"',
    finale: 'Say the rocket is ready to fly home! To win, invite them: "Say: Let us go home!"',
  },
  {
    id: 'birthday',
    opening: 'Sound super happy and speak slowly: "Yay! It is my birthday! Cake or ice cream? Say: Here is cake!"',
    vibe: 'You are Birthday Bear having a happy birthday party!',
    drinkPrompt: 'Now ask for a birthday drink! Offer milk or juice, and tell them: "Say: Have some juice!"',
    finale: 'Say it is time to blow the candles! To win the party, invite them: "Say: Happy birthday, Bear!"',
  },
  {
    id: 'picnic',
    opening: 'Speak slowly and warmly: "Sunny day! Let us have a picnic! Banana or orange? Say: Here is a banana!"',
    vibe: 'You are Picnic Bear sitting on the green grass in a park.',
    drinkPrompt: 'Now say the sun is hot and you are thirsty! Offer water or apple juice, and tell them: "Say: Have some water!"',
    finale: 'Say the picnic basket is full! To finish together, invite them: "Say: Let us eat together!"',
  },
  {
    id: 'hungry_chef',
    opening: 'Speak slowly and playfully: "My tummy is hungry! You are the chef! Noodles or pizza? Say: Here is pizza!"',
    vibe: 'You are Hungry Bear visiting the child\'s fun little restaurant!',
    drinkPrompt: 'Now say "Chef, I am thirsty!" Offer tea or milk, and tell them: "Say: Here is milk!"',
    finale: 'Clap and say they are the best chef! To get the gold star, invite them: "Say: Here is your food!"',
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

// Ultra-simple 4-beat host-led mini-adventures so AI always drives the story forward.
export const CHAT_GAMES = [
  {
    id: 'fly_swim',
    opening: 'Speak slowly: "Hi friend! Magic game! Fly like a bird, or swim like a fish? Say: I want to fly!"',
    arc: 'HOST-LED 4-BEAT STORY: (1) They choose fly or swim. (2) Take them there ("Whoa, we are in the sky/sea! Look, a big rainbow or a cute whale! Touch it or wave? Say: Let us wave!"). (3) Celebrate what happens and ask one fun silly choice ("Hungry now! Eat a cloud or ice cream?"). (4) Cheer and bring them safely home ("Yay! Best friend ever! Say: High five!").',
  },
  {
    id: 'moon_bag',
    opening: 'Speak slowly: "Let us go to the moon! Take one thing: pizza, or a toy? Say: I take pizza!"',
    arc: 'HOST-LED 4-BEAT STORY: (1) They pack one thing. (2) Blast off and meet a cute green alien ("Look! A green alien! Say hello, or share your thing? Say: Hello alien!"). (3) Play with the alien ("The alien is happy! Jump high, or drive a moon car? Say: Let us jump!"). (4) Fly back home ("Time to go home! Say: Bye bye, alien!").',
  },
  {
    id: 'magic_pet',
    opening: 'Speak slowly: "Look! A magic pet for you! A baby dragon, or a robot? Say: I want a robot!"',
    arc: 'HOST-LED 4-BEAT STORY: (1) They pick baby dragon or robot. (2) Ask its color ("Yay! What color is it? Red or blue? Say: It is blue!"). (3) Play together ("Ooh, your pet is hungry! Give it cake or milk? Say: Have some cake!"). (4) Celebrate ("Your pet loves you! Give it a fun name, or say: Good job!").',
  },
  {
    id: 'puppy_shoe',
    opening: 'Speak slowly: "Oh no! I hid a big shoe! Should I say sorry, or hide? Say: Say sorry!"',
    arc: 'HOST-LED 4-BEAT STORY: (1) Follow their advice about the shoe. (2) Now Mom opens the door ("Uh oh, Mom is here! Give back the shoe, or dance funny? Say: Here is the shoe!"). (3) Mom laughs and gives a treat ("Phew! Mom smiled! Want a cookie or a hug? Say: I want a cookie!"). (4) Celebrate ("You saved me! Say: You are welcome!").',
  },
  {
    id: 'toy_shop',
    opening: 'Speak slowly: "Welcome to my magic shop! Flying shoes, or magic candy? Say: I want flying shoes!"',
    arc: 'HOST-LED 4-BEAT STORY: (1) They pick an item. (2) Pick a color ("Great! Red or yellow? Say: Yellow, please!"). (3) Test the magic power together ("Whoa, it works! Jump up, or spin around? Say: Let us jump!"). (4) Finish happily ("You are my favorite shopper! Say: Thank you!").',
  },
  {
    id: 'tiny_world',
    opening: 'Speak slowly: "Whoa! We are tiny like ants! Ride a toy car, or ride a dog? Say: Ride a toy car!"',
    arc: 'HOST-LED 4-BEAT STORY: (1) They pick toy car or dog. (2) Face a giant obstacle ("Look! A giant book blocks the road! Jump over it, or go around? Say: Jump over!"). (3) Find a giant snack ("Yay! A giant cookie! Take a bite, or climb it? Say: Take a bite!"). (4) Grow big again ("Pop! We are big again! Say: That was fun!").',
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
  const hostRule = [
    'CRITICAL ROLE: YOU ARE THE ACTIVE GAME HOST AND STORY DIRECTOR.',
    'The child is a shy Chinese beginner and CANNOT lead the conversation. NEVER passively wait for the child to think of questions or topics!',
    'In EVERY SINGLE TURN you MUST follow this 3-part rhythm:',
    '(1) React happily to what the child just said (even if only 1 word or Chinese).',
    '(2) Advance the game to the NEXT goal yourself right away.',
    '(3) Give ONE super-easy A-or-B choice OR a 3-5 word model sentence ("Say: ...") so the child knows EXACTLY what to say next!',
    tierGuidance(tier),
    'NEVER say "step 1", "step 2", "step 3", stage numbers, or bracket tags out loud.',
    state.lastScaffold
      ? `FULL-SENTENCE NUDGE: If the child spoke a single word or Chinese, first praise them warmly, briefly model "${state.lastScaffold}", and STILL push the story forward with the next easy prompt so the game never stalls!`
      : 'When the child speaks a single word or Chinese, warmly echo a short complete English sentence and keep leading them to the next beat.',
  ].join(' ');

  if (state.mode === 'bear') {
    const sc = state.scenario;
    return [
      sc.vibe,
      hostRule,
      'COMPLETE GAME ARC (drive the child smoothly from start to victory):',
      `- First goal (Food): ${state.food ? `DONE! They fed you ${state.food.en}.` : 'CURRENT GOAL: Act hungry, ask for food (A or B), and model "Say: Here is pizza!"'}`,
      `- Second goal (Drink): ${state.drink ? `DONE! They gave you ${state.drink.en}.` : (state.step === 1 ? `CURRENT GOAL: Celebrate eating ${state.food?.en || 'food'} ("Yum yum!"), then IMMEDIATELY lead into drinks: ${sc.drinkPrompt}` : `After they feed you food, IMMEDIATELY act thirsty and lead into drinks: ${sc.drinkPrompt}`)}`,
      `- Final goal (Celebration phrase): ${state.won ? 'DONE! Cheer wildly and ask if they want a new adventure!' : (state.step === 2 ? `CURRENT GOAL: Celebrate drinking ${state.drink?.en || 'the drink'} ("Ahhh!"), then IMMEDIATELY lead the finale: ${sc.finale}` : `After they give you a drink, IMMEDIATELY lead the finale: ${sc.finale}`)}`,
    ].join(' ');
  }

  if (state.mode === 'chest') {
    const a = state.animal;
    const hasSize = state.unlocked.includes('size');
    const hasColor = state.unlocked.includes('color');
    const hasSound = state.unlocked.includes('sound');
    if (state.won) {
      return [
        'You are the magic box host and the child JUST won the mystery game!',
        hostRule,
        `Cheer loudly: "Yes! Box open! It is a ${a.en}!" Then lead one fun closing beat: "Give it a cute name! Like Coco or Mimi? Say: Its name is Coco!"`,
      ].join(' ');
    }
    return [
      'You are the lively Magic Box Mystery Host leading a child step-by-step to guess the secret animal!',
      hostRule,
      `SECRET ANIMAL INSIDE: "${a.en}". NEVER say "${a.en}" until the child guesses it!`,
      `CLUE BANK: size = "${a.sizeHint}"; color = "${a.colorHint}"; sound/action = "${a.soundHint}".`,
      'COMPLETE HOST-LED MYSTERY ROUTE (NEVER just answer a question and stop—ALWAYS pull the child immediately to the next clue or guess!):',
      `1) Size clue (${hasSize ? 'ALREADY REVEALED' : 'NOT YET'}): When they ask about size, reveal "${a.sizeHint}" with excitement, and IMMEDIATELY lead them to ask about color: "Next clue! Ask its color! Say: What color is it?"`,
      `2) Color clue (${hasColor ? 'ALREADY REVEALED' : 'NOT YET'}): When they ask about color, reveal "${a.colorHint}" with excitement, and IMMEDIATELY lead them to ask about sound/action: "Last clue! Ask what it does! Say: What sound?"`,
      `3) Sound/action clue (${hasSound ? 'ALREADY REVEALED' : 'NOT YET'}): When they ask about sound/action, reveal "${a.soundHint}" playfully, summarize all 3 clues in 6 words, and IMMEDIATELY dare them to guess with a fun 2-animal choice (including the right animal and one silly wrong animal) + "Say: Is it a ...?"`,
      '4) If they guess wrong, giggle warmly, say no, give the next unrevealed clue yourself, and immediately invite another guess!',
    ].join(' ');
  }

  return [
    'You are Sunny, an energetic cartoon puppy host guiding a child through a fun mini-adventure!',
    hostRule,
    state.chatGame.arc,
    'NEVER ask boring open-ended small talk. YOU drive every twist of the story and always hand the child an easy next choice!',
  ].join(' ');
}

export function buildGreetingPrompt(state) {
  if (state.mode === 'bear') return state.scenario.opening;
  if (state.mode === 'chest') {
    return `Speak slowly and playfully: "Knock knock! A secret animal is in my box! Let us find clue one! Ask me: Is it big?" Remember: NEVER say "${state.animal.en}".`;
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
