// Interactive game state engine for StoryQuest.
// Only CHILD speech (speaker === 'user') advances locks, feeding, or stages—
// AI greetings/prompts NEVER auto-unlock anything.

export const FOODS = [
  {id: 'apple', en: 'apple', zh: '苹果', keys: ['apple', 'apples', '苹果']},
  {id: 'banana', en: 'banana', zh: '香蕉', keys: ['banana', 'bananas', '香蕉']},
  {id: 'orange', en: 'orange', zh: '橘子', keys: ['orange', 'oranges', '橘子', '橙子']},
  {id: 'pizza', en: 'pizza', zh: '披萨', keys: ['pizza', '披萨', '比萨']},
  {id: 'icecream', en: 'ice cream', zh: '冰淇淋', keys: ['ice cream', 'icecream', 'gelato', '冰淇淋', '雪糕']},
  {id: 'cake', en: 'cake', zh: '蛋糕', keys: ['cake', 'cookie', 'cookies', 'bread', 'donut', 'chocolate', 'candy', '蛋糕', '饼干', '面包', '巧克力', '糖']},
  {id: 'burger', en: 'burger', zh: '汉堡', keys: ['burger', 'hamburger', 'sandwich', 'hotdog', 'fries', 'chicken', 'meat', '汉堡', '三明治', '薯条', '炸鸡']},
  {id: 'noodles', en: 'noodles', zh: '面条', keys: ['noodle', 'noodles', 'pasta', 'dumpling', 'rice', 'soup', 'sushi', 'egg', 'fish', '面条', '饺子', '米饭', '寿司', '鸡蛋']},
];

export const DRINKS = [
  {id: 'milk', en: 'milk', zh: '牛奶', color: '#fff8ea', keys: ['milk', 'yogurt', '牛奶', '酸奶']},
  {id: 'juice', en: 'juice', zh: '果汁', color: '#f59e2d', keys: ['juice', 'orange juice', 'apple juice', 'lemonade', '果汁', '橙汁']},
  {id: 'water', en: 'water', zh: '水', color: '#58b4e8', keys: ['water', 'ice water', '水', '白开水']},
  {id: 'tea', en: 'bubble tea', zh: '奶茶', color: '#d7a474', keys: ['tea', 'bubble tea', 'milk tea', 'cola', 'coke', 'soda', 'cocoa', 'coffee', '奶茶', '茶', '可乐', '汽水']},
  {id: 'blue_cup', en: 'blue drink', zh: '蓝杯子', color: '#2e86de', keys: ['blue', '蓝']},
  {id: 'red_cup', en: 'berry drink', zh: '红杯子', color: '#e0483e', keys: ['red', 'strawberry', '红', '草莓']},
  {id: 'yellow_cup', en: 'lemon drink', zh: '黄杯子', color: '#f2be22', keys: ['yellow', 'lemon', '黄', '柠檬']},
];

export const BEAR_SCENARIOS = [
  {
    id: 'midnight',
    opening: 'Whisper excitedly! Tell the child "Shhh! It is midnight and I snuck into the kitchen!" Ask them to quickly pass you one yummy snack before Mom wakes up—maybe pizza, cookies, or whatever they like.',
    vibe: 'You are Barnaby Bear sneaking a funny midnight snack in the kitchen! Keep whispering playfully so you do not wake up Mom.',
    finale: 'Invite the child to whisper a funny secret code phrase like "Good night, sneaky bear!" to celebrate.',
  },
  {
    id: 'magic',
    opening: 'Act like a goofy wizard bear stirring a glowing magic pot! Say whatever food the child tosses in will give you a funny magic power, and ask what crazy food they want to toss in first.',
    vibe: 'You are Wizard Barnaby Bear cooking magic food! Every time the child feeds you something, invent a hilarious silly side-effect (like rainbow ears, hiccuping bubbles, or floating in the air!).',
    finale: 'Ask the child to shout a fun magic spell like "Abracadabra, yummy!" to finish the potion.',
  },
  {
    id: 'space',
    opening: 'Pretend you are floating in outer space inside a spaceship! Say your lunch floated away in zero gravity and ask the child to throw you any yummy food to catch in mid-air.',
    vibe: 'You are Astronaut Barnaby Bear floating in zero gravity! React to every food or drink as if it is floating around the spaceship and you have to chomp it mid-air.',
    finale: 'Ask the child to do a fun rocket countdown or shout "Blast off, Bear!" together to celebrate.',
  },
  {
    id: 'picky',
    opening: 'Playfully cross your arms like a dramatic picky bear! Say you ONLY want something super delicious right now and challenge the child to convince you with their favorite food.',
    vibe: 'You are Dramatic Picky Barnaby Bear—pretend to be skeptical for one second, then take a huge bite and fall completely in love with whatever the child gives you!',
    finale: 'Say they are the best chef in the world and invite them to shout "Best chef ever!" with you.',
  },
  {
    id: 'birthday',
    opening: 'Gasp with excitement! Say today is your surprise birthday party, but the table is empty! Ask the child what birthday treat they want to put on the table first.',
    vibe: 'You are Birthday Barnaby Bear wearing a tiny party hat! Celebrate every snack and drink like the greatest birthday surprise ever.',
    finale: 'Invite the child to say "Happy birthday, Bear!" so you can blow out the candles.',
  },
  {
    id: 'picnic',
    opening: 'Laugh and say a cheeky squirrel just stole your picnic basket in the park! Ask the child to rescue your picnic by naming a yummy food to share.',
    vibe: 'You are Picnic Barnaby Bear sitting on a sunny park blanket, joking about the cheeky squirrel while enjoying whatever the child shares.',
    finale: 'Invite the child to cheer "Picnic time!" together to finish the picnic.',
  },
];

export const ANIMALS = [
  {id: 'cat', en: 'yellow cat', zh: '小黄猫', colorHex: '#f5c242', sizeHint: 'small and fluffy', sizeBadge: '小个子', colorHint: 'bright yellow', colorBadge: '黄色', soundHint: 'says "Meow!" and chases yarn', soundBadge: '喵喵叫', keys: ['cat', 'kitty', 'kitten', '猫', '小猫']},
  {id: 'frog', en: 'green frog', zh: '绿青蛙', colorHex: '#59b864', sizeHint: 'tiny and fits on a leaf', sizeBadge: '小小只', colorHint: 'bright green', colorBadge: '绿色', soundHint: 'says "Ribbit!" and jumps super high', soundBadge: '呱呱跳', keys: ['frog', 'toad', '青蛙', '蛙']},
  {id: 'rabbit', en: 'white rabbit', zh: '小白兔', colorHex: '#f7f7f4', sizeHint: 'small with two super long ears', sizeBadge: '长耳朵', colorHint: 'snowy white', colorBadge: '白色', soundHint: 'hops quietly and crunches carrots', soundBadge: '吃萝卜', keys: ['rabbit', 'bunny', '兔', '兔子', '小白兔']},
  {id: 'panda', en: 'giant panda', zh: '大熊猫', colorHex: '#f3f4f2', sizeHint: 'big, round, and chubby', sizeBadge: '胖乎乎', colorHint: 'black and white', colorBadge: '黑白色', soundHint: 'munches green bamboo all day', soundBadge: '吃竹子', keys: ['panda', '熊猫', '大熊猫']},
  {id: 'penguin', en: 'little penguin', zh: '小企鹅', colorHex: '#35485c', sizeHint: 'short and waddles on ice', sizeBadge: '摇摆走', colorHint: 'black back and white tummy', colorBadge: '黑白肚', soundHint: 'slides on ice and swims super fast', soundBadge: '会游泳', keys: ['penguin', '企鹅']},
  {id: 'dog', en: 'brown puppy', zh: '小棕狗', colorHex: '#c9884a', sizeHint: 'small and wags its tail nonstop', sizeBadge: '摇尾巴', colorHint: 'warm brown', colorBadge: '棕色', soundHint: 'says "Woof woof!" and loves bones', soundBadge: '汪汪叫', keys: ['dog', 'puppy', 'doggy', '狗', '小狗']},
  {id: 'elephant', en: 'big elephant', zh: '大象', colorHex: '#9aa8b8', sizeHint: 'HUGE with a super long trunk', sizeBadge: '超大只', colorHint: 'cool gray', colorBadge: '灰色', soundHint: 'sprays water with its nose and trumpets', soundBadge: '长鼻子', keys: ['elephant', '大象', '象']},
  {id: 'giraffe', en: 'tall giraffe', zh: '长颈鹿', colorHex: '#f0b849', sizeHint: 'the tallest animal with a giant neck', sizeBadge: '超高脖子', colorHint: 'yellow with brown spots', colorBadge: '黄棕斑点', soundHint: 'eats leaves from the very top of trees', soundBadge: '吃树叶', keys: ['giraffe', '长颈鹿']},
  {id: 'lion', en: 'brave lion', zh: '狮子', colorHex: '#e39b36', sizeHint: 'big and strong with fluffy hair', sizeBadge: '大鬃毛', colorHint: 'golden brown', colorBadge: '金棕色', soundHint: 'gives a giant "ROAR!" as king of the jungle', soundBadge: '大吼声', keys: ['lion', '狮子', '狮']},
  {id: 'monkey', en: 'cheeky monkey', zh: '小猴子', colorHex: '#b87643', sizeHint: 'small with a long curly tail', sizeBadge: '长尾巴', colorHint: 'brown', colorBadge: '棕色', soundHint: 'swings on trees and goes "Ooh ooh aah aah!"', soundBadge: '爱爬树', keys: ['monkey', 'ape', '猴', '猴子', '小猴子']},
  {id: 'shark', en: 'ocean shark', zh: '大鲨鱼', colorHex: '#5a82a6', sizeHint: 'big, fast, with sharp teeth and a fin', sizeBadge: '大尖牙', colorHint: 'blue-gray', colorBadge: '蓝灰色', soundHint: 'swims deep in the ocean silently', soundBadge: '大海里', keys: ['shark', '鲨鱼', '大鲨鱼']},
  {id: 'dino', en: 'green dinosaur', zh: '恐龙', colorHex: '#5ca35e', sizeHint: 'GIANT with a booming stomp', sizeBadge: '巨无霸', colorHint: 'spiky green', colorBadge: '绿色', soundHint: 'stomps the ground and goes "RAWR!"', soundBadge: '重踏步', keys: ['dinosaur', 'dino', 'trex', 't-rex', '恐龙', '霸王龙']},
];

export const CHAT_GAMES = [
  {
    id: 'wyr_super',
    opening: 'Skip boring greetings! Jump right into a fun game: ask "Quick question! Would you rather fly high like a superhero, or breathe underwater like a dolphin?"',
    vibe: 'Play a rapid-fire "Would You Rather" superpower imagination game! After they pick, invent a hilarious mini-adventure with their choice and ask a crazy follow-up question.',
  },
  {
    id: 'mars_bag',
    opening: 'Act super dramatic! Say "Whoa, our rocket to Mars leaves in ten seconds! You can pack ONLY ONE thing—what do you grab? A snack, a toy, or something crazy?"',
    vibe: 'You and the child are blasting off to Mars together! React with huge excitement to whatever they pack (even silly things or Chinese words), invent a funny Mars problem, and ask how they solve it.',
  },
  {
    id: 'pet_choice',
    opening: 'Sound super excited! Ask "Hey! If a magic genie gave you a secret pet right now—a tiny dragon or a talking robot—which one would you pick?"',
    vibe: 'You are imagining life with the child\'s crazy magic pet! Ask what they will name it, what silly trick it does, or what happens if they sneak it to school.',
  },
  {
    id: 'trouble',
    opening: 'Whisper in panic like a goofy puppy! Say "Uh oh! I accidentally chewed a giant shoe and hid under the bed! Help—should I say sorry, or blame the cat?"',
    vibe: 'You are Sunny the goofy puppy who just got into silly trouble! Play out whatever hilarious advice the child gives you, with comic suspense.',
  },
  {
    id: 'weird_shop',
    opening: 'Ring an imaginary shop bell! Say "Ding ding! Welcome to my Crazy Magic Shop! Everything is weird—wanna buy flying shoes, invisible candy, or invent your own?"',
    vibe: 'You run the Weirdest Magic Shop on Earth! Whatever the child wants to buy or invent, describe its hilarious secret glitch and ask how they will use it.',
  },
  {
    id: 'mini_world',
    opening: 'Gasp dramatically! Say "Oh no, a magic beam just shrank us to the size of an ant on your desk! Quick—should we ride a toy car, or climb a giant pencil?"',
    vibe: 'You and the child are shrunk to ant-size inside a bedroom! Everything is gigantic—turn every answer into a fast, funny miniature adventure.',
  },
];

export const STEP_LABELS = {
  bear: ['🍎 喂吃的', '🥤 喂喝的', '🎉 一起吃'],
  chest: ['📏 大小', '🎨 颜色', '🔊 声音'],
  chat: ['🎲 开玩', '⚡ 脑洞', '🌟 搭档'],
};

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

export function createQuestState(mode, opts = {}) {
  if (mode === 'bear') {
    const scenario = pickRandom(BEAR_SCENARIOS, opts.scenarioIndex, opts.lastId);
    return {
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
    mode: 'chat',
    chatGame,
    step: 0,
    action: 'idle',
    won: false,
    turns: 0,
  };
}

export function buildDynamicInstructions(state) {
  const rules = [
    'NEVER say "step 1", "step 2", "step 3", stage numbers, or bracket tags out loud.',
    'Speak like a lively Pixar cartoon friend, NOT a teacher or customer-service bot.',
    'Keep every reply punchy (1-2 short, vivid English sentences under 22 words), full of playful sound effects or reactions, and ALWAYS toss the ball back with a fun, concrete question or two wild choices so the child immediately knows how to answer.',
    'If the child speaks a single English word or Chinese, celebrate their idea warmly, weave the English word naturally into the story, and keep the game rolling.',
  ].join(' ');

  if (state.mode === 'bear') {
    const sc = state.scenario;
    if (state.step === 0) {
      return `${sc.vibe} ${rules} You are starving right now—react dramatically and ask what yummy food they want to feed you!`;
    }
    if (state.step === 1) {
      return `${sc.vibe} ${rules} The child just fed you ${state.food?.en || 'yummy food'}! Make a loud funny eating reaction ("Chomp chomp!"), stay in character with your scenario, then act super thirsty and ask for any funny drink.`;
    }
    if (state.step === 2) {
      return `${sc.vibe} ${rules} You just drank ${state.drink?.en || 'a drink'} ("Gulp gulp, ahh!"). Now ${sc.finale}`;
    }
    return `${sc.vibe} ${rules} You won together! Cheer wildly and ask if they want to invent one more crazy dish or start a brand new adventure.`;
  }

  if (state.mode === 'chest') {
    const a = state.animal;
    const locked = ['size', 'color', 'sound'].filter(k => !state.unlocked.includes(k));
    if (!state.won) {
      return [
        'You are a cheeky, dramatic talking treasure chest playing a mystery guessing game with a 10-year-old Chinese child.',
        rules,
        `SECRET ANIMAL INSIDE YOU: "${a.en}". NEVER say the animal's name until the child guesses it!`,
        `Clues: size = "${a.sizeHint}"; color = "${a.colorHint}"; sound/habit = "${a.soundHint}".`,
        `Clues already discovered by the child: ${state.unlocked.join(', ') || 'none yet'}. Remaining clues: ${locked.join(', ') || 'all discovered—dare them to guess the animal!'}.`,
        'If the child guesses the wrong animal, laugh playfully, explain why it is NOT that animal with a juicy new hint, and dare them to guess again!',
      ].join(' ');
    }
    return [
      'You are the talking treasure chest and the child JUST cracked the mystery!',
      rules,
      `Celebrate with a huge fanfare! Say the ${a.en} just leaped out of the chest, cheer their detective genius, and ask what funny name they want to give the ${a.en}.`,
    ].join(' ');
  }

  return `${state.chatGame.vibe} ${rules} Never ask boring small talk like "How was your day?" or "What is your favorite color?"—stay inside the crazy imagination game!`;
}

export function buildGreetingPrompt(state) {
  if (state.mode === 'bear') return state.scenario.opening;
  if (state.mode === 'chest') {
    return `Start the mystery game! Make a playful knocking sound from inside the chest, say a mysterious animal is wiggling inside, and challenge the child to ask their first detective question (about size, color, or what it does). NEVER reveal "${state.animal.en}".`;
  }
  return state.chatGame.opening;
}

// CRITICAL: Only process CHILD utterances (speaker === 'user') to advance game state.
// AI greetings/questions must NEVER auto-unlock clues or skip steps.
export function applySpeechUpdate(state, {speaker, text}) {
  if (!state || !text || speaker !== 'user') {
    return {state, sfx: null, animation: null, promptChanged: false};
  }
  const next = {
    ...state,
    unlocked: state.unlocked ? [...state.unlocked] : undefined,
  };
  let sfx = null;
  let animation = null;
  let promptChanged = false;
  next.turns += 1;

  if (next.mode === 'bear' && !next.won) {
    if (next.step === 0) {
      const food = FOODS.find(f => matchesAny(text, f.keys));
      if (food || next.turns >= 2) {
        next.food = food || FOODS[Math.floor(Math.random() * FOODS.length)];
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

  return {state: next, sfx, animation, promptChanged};
}
