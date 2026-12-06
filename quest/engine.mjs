// Upgraded StoryQuest curriculum & adaptive dialogue engine.
// - Mystery Chest (hero mode): 32 treasures across 4 themes (Animals, Food, Vehicles, Everyday Toys)
//   with theme-matched locks and natural detective questioning (zero robotic "Say: ..." drills).
// - Interest Chat: follows the child's own real hobbies/topics instead of canned scripts.
// - Bear Kitchen: kept light & playful for 6yo beginners, using natural curiosity prompts.
// - 4 difficulty levels (auto / easy / medium / challenge) + "Didn't understand, say it simpler" rescue.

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

export const CHEST_THEMES = {
  animal: {
    id: 'animal', label: '🐾 动物', categoryEn: 'an animal',
    stepLabels: ['📏 外形', '🎨 颜色', '🔊 习性'],
    lockIcons: {look: '📏', color: '🎨', trait: '🔊'},
  },
  food: {
    id: 'food', label: '🍎 美食', categoryEn: 'a yummy food',
    stepLabels: ['🎨 样子', '👅 味道', '🍽 吃法'],
    lockIcons: {look: '🎨', color: '👅', trait: '🍽'},
  },
  vehicle: {
    id: 'vehicle', label: '🚀 交通', categoryEn: 'a cool vehicle',
    stepLabels: ['🎨 外观', '📍 地点', '⚡ 本领'],
    lockIcons: {look: '🎨', color: '📍', trait: '⚡'},
  },
  toy: {
    id: 'toy', label: '🎸 宝物', categoryEn: 'a fun thing',
    stepLabels: ['🎨 样子', '📍 哪里见', '⚡ 怎么玩'],
    lockIcons: {look: '🎨', color: '📍', trait: '⚡'},
  },
};

export const TREASURES = [
  // --- 12 Animals ---
  {id: 'cat', theme: 'animal', en: 'cat', zh: '小猫', colorHex: '#f5c242', look: 'small and soft with whiskers', lookBadge: '软萌胡须', color: 'yellow or orange', colorBadge: '黄色', trait: 'says Meow and loves fish', traitBadge: '喵喵爱鱼', keys: ['cat', 'kitty', 'kitten', '猫', '小猫']},
  {id: 'frog', theme: 'animal', en: 'frog', zh: '青蛙', colorHex: '#59b864', look: 'tiny with big round eyes', lookBadge: '大圆眼', color: 'bright green', colorBadge: '绿色', trait: 'jumps high and says Ribbit', traitBadge: '呱呱跳', keys: ['frog', 'toad', '青蛙', '蛙']},
  {id: 'rabbit', theme: 'animal', en: 'rabbit', zh: '兔子', colorHex: '#f7f7f4', look: 'small with two super long ears', lookBadge: '长耳朵', color: 'snowy white', colorBadge: '白色', trait: 'hops quietly and loves carrots', traitBadge: '吃萝卜', keys: ['rabbit', 'bunny', '兔', '兔子', '小白兔']},
  {id: 'panda', theme: 'animal', en: 'panda', zh: '大熊猫', colorHex: '#f3f4f2', look: 'big, round, and chubby', lookBadge: '胖乎乎', color: 'black and white', colorBadge: '黑白色', trait: 'lives in China and eats bamboo', traitBadge: '吃竹子', keys: ['panda', '熊猫', '大熊猫']},
  {id: 'penguin', theme: 'animal', en: 'penguin', zh: '企鹅', colorHex: '#35485c', look: 'short bird with flippers', lookBadge: '摇摆走', color: 'black back and white tummy', colorBadge: '黑白肚', trait: 'lives on ice and swims super fast', traitBadge: '冰上游泳', keys: ['penguin', '企鹅']},
  {id: 'dog', theme: 'animal', en: 'dog', zh: '小狗', colorHex: '#c9884a', look: 'friendly pet that wags its tail', lookBadge: '摇尾巴', color: 'warm brown', colorBadge: '棕色', trait: 'barks Woof and loves playing fetch', traitBadge: '汪汪叫', keys: ['dog', 'puppy', 'doggy', '狗', '小狗']},
  {id: 'elephant', theme: 'animal', en: 'elephant', zh: '大象', colorHex: '#9aa8b8', look: 'huge with big ears and a long nose', lookBadge: '长鼻子', color: 'cool gray', colorBadge: '灰色', trait: 'sprays water with its trunk', traitBadge: '会喷水', keys: ['elephant', '大象', '象']},
  {id: 'giraffe', theme: 'animal', en: 'giraffe', zh: '长颈鹿', colorHex: '#f0b849', look: 'the tallest animal with a super long neck', lookBadge: '超长脖子', color: 'yellow with brown spots', colorBadge: '斑点黄', trait: 'eats leaves from the top of tall trees', traitBadge: '吃树叶', keys: ['giraffe', '长颈鹿']},
  {id: 'lion', theme: 'animal', en: 'lion', zh: '狮子', colorHex: '#e39b36', look: 'big cat with fluffy hair around its head', lookBadge: '大鬃毛', color: 'golden brown', colorBadge: '金棕色', trait: 'gives a loud Roar as king of the jungle', traitBadge: '大吼声', keys: ['lion', '狮子', '狮']},
  {id: 'monkey', theme: 'animal', en: 'monkey', zh: '猴子', colorHex: '#b87643', look: 'clever with a long curly tail', lookBadge: '长尾巴', color: 'brown', colorBadge: '棕色', trait: 'swings on trees and loves bananas', traitBadge: '爬树吃蕉', keys: ['monkey', 'ape', '猴', '猴子', '小猴子']},
  {id: 'shark', theme: 'animal', en: 'shark', zh: '鲨鱼', colorHex: '#5a82a6', look: 'big sea hunter with sharp teeth and a fin', lookBadge: '大尖牙', color: 'blue-gray', colorBadge: '蓝灰色', trait: 'swims super fast deep in the ocean', traitBadge: '海里游', keys: ['shark', '鲨鱼', '大鲨鱼']},
  {id: 'dino', theme: 'animal', en: 'dinosaur', zh: '恐龙', colorHex: '#5ca35e', look: 'giant ancient creature with spiky back', lookBadge: '巨无霸', color: 'green', colorBadge: '绿色', trait: 'lived long ago and goes Stomp Rawr', traitBadge: '远古巨兽', keys: ['dinosaur', 'dino', 'trex', 't-rex', '恐龙', '霸王龙']},

  // --- 8 Yummy Foods ---
  {id: 'pizza', theme: 'food', en: 'pizza', zh: '披萨', colorHex: '#f4c44e', look: 'round pie cut into triangles', lookBadge: '三角形', color: 'cheesy and savory', colorBadge: '芝士香', trait: 'baked hot in an oven and shared with friends', traitBadge: '烤着吃', keys: ['pizza', '披萨', '比萨']},
  {id: 'icecream', theme: 'food', en: 'ice cream', zh: '冰淇淋', colorHex: '#ff9eb5', look: 'cold scoop on top of a crispy cone', lookBadge: '甜筒冰', color: 'very sweet and icy cold', colorBadge: '冰冰甜', trait: 'lick it fast in summer before it melts', traitBadge: '夏天舔着吃', keys: ['ice cream', 'icecream', 'gelato', '冰淇淋', '雪糕']},
  {id: 'watermelon', theme: 'food', en: 'watermelon', zh: '西瓜', colorHex: '#e3535b', look: 'big round fruit, green outside and red inside', lookBadge: '绿皮红瓤', color: 'juicy and sweet with tiny black seeds', colorBadge: '多汁甜', trait: 'favorite cool summer fruit', traitBadge: '切块吃', keys: ['watermelon', 'melon', '西瓜']},
  {id: 'strawberry', theme: 'food', en: 'strawberry', zh: '草莓', colorHex: '#e0424f', look: 'small red heart-shaped berry with tiny dots', lookBadge: '小红果', color: 'sweet and a little bit sour', colorBadge: '酸酸甜甜', trait: 'eat fresh or put on top of cakes', traitBadge: '配蛋糕', keys: ['strawberry', 'strawberries', 'berry', '草莓']},
  {id: 'cake', theme: 'food', en: 'birthday cake', zh: '蛋糕', colorHex: '#f7c8d0', look: 'soft layered treat with cream and candles', lookBadge: '有蜡烛', color: 'sweet and fluffy', colorBadge: '香甜软', trait: 'make a wish and blow out candles before eating', traitBadge: '生日吃', keys: ['cake', 'birthday cake', 'cupcake', '蛋糕']},
  {id: 'burger', theme: 'food', en: 'hamburger', zh: '汉堡', colorHex: '#e5a147', look: 'meat, cheese, and lettuce stacked between two buns', lookBadge: '夹心面包', color: 'warm, juicy, and tasty', colorBadge: '咸香肉感', trait: 'hold it with two hands and take a big bite', traitBadge: '大口咬', keys: ['burger', 'hamburger', 'cheeseburger', '汉堡', '汉堡包']},
  {id: 'banana', theme: 'food', en: 'banana', zh: '香蕉', colorHex: '#f5c623', look: 'long curved yellow fruit', lookBadge: '弯弯黄', color: 'soft and sweet', colorBadge: '软糯甜', trait: 'peel off the skin first—monkeys love it', traitBadge: '剥皮吃', keys: ['banana', 'bananas', '香蕉']},
  {id: 'noodles', theme: 'food', en: 'noodles', zh: '面条', colorHex: '#f3d284', look: 'long thin strands in a warm bowl', lookBadge: '长长条', color: 'warm and yummy with soup', colorBadge: '热乎鲜香', trait: 'slurp them up with chopsticks', traitBadge: '筷子吸溜', keys: ['noodle', 'noodles', 'ramen', 'pasta', '面条', '拉面', '面']},

  // --- 6 Cool Vehicles ---
  {id: 'rocket', theme: 'vehicle', en: 'rocket', zh: '火箭', colorHex: '#e05344', look: 'tall pointy ship with fire at the bottom', lookBadge: '喷火尖头', color: 'blasts off into outer space', colorBadge: '飞太空', trait: 'counts 3-2-1 and flies astronauts to the moon', traitBadge: '去月球', keys: ['rocket', 'spaceship', '火箭', '飞船']},
  {id: 'train', theme: 'vehicle', en: 'train', zh: '火车', colorHex: '#3c7ec2', look: 'very long with many connected cars', lookBadge: '长长车厢', color: 'runs fast on metal tracks', colorBadge: '跑铁轨', trait: 'carries lots of people across cities and goes Choo-choo', traitBadge: '呜呜开', keys: ['train', 'subway', '火车', '高铁', '地铁']},
  {id: 'airplane', theme: 'vehicle', en: 'airplane', zh: '飞机', colorHex: '#6ba3d6', look: 'big metal bird with two wide wings', lookBadge: '大翅膀', color: 'flies high above the white clouds', colorBadge: '云端飞', trait: 'takes you far away to other countries', traitBadge: '跨国旅行', keys: ['airplane', 'plane', 'jet', '飞机']},
  {id: 'firetruck', theme: 'vehicle', en: 'fire truck', zh: '消防车', colorHex: '#d93d34', look: 'bright red truck with a super long ladder', lookBadge: '红色长梯', color: 'races down city streets with flashing lights', colorBadge: '街上鸣笛', trait: 'sprays water to put out fires and rescue people', traitBadge: '喷水灭火', keys: ['fire truck', 'firetruck', 'fire engine', '消防车']},
  {id: 'submarine', theme: 'vehicle', en: 'submarine', zh: '潜水艇', colorHex: '#f0b83a', look: 'yellow capsule boat with round windows', lookBadge: '圆窗舱体', color: 'dives deep under the ocean waves', colorBadge: '海底潜行', trait: 'explores fish, whales, and sunken treasure underwater', traitBadge: '深海探险', keys: ['submarine', 'sub', '潜水艇', '潜艇']},
  {id: 'bicycle', theme: 'vehicle', en: 'bicycle', zh: '自行车', colorHex: '#47a37e', look: 'two wheels, handlebars, and pedals', lookBadge: '两个轮子', color: 'rides in parks and on bike paths', colorBadge: '公园骑', trait: 'you push the pedals with your feet and ring a bell', traitBadge: '脚蹬铃铛', keys: ['bicycle', 'bike', '自行车', '单车']},

  // --- 6 Fun Toys & Objects ---
  {id: 'robot', theme: 'toy', en: 'robot', zh: '机器人', colorHex: '#6c8ebf', look: 'shiny metal body with glowing eyes and buttons', lookBadge: '闪亮金属', color: 'in science labs, movies, or toy boxes', colorBadge: '科幻玩具', trait: 'walks beep-boop and helps do cool tasks', traitBadge: '滴滴干活', keys: ['robot', 'bot', '机器人']},
  {id: 'football', theme: 'toy', en: 'football', zh: '足球', colorHex: '#333b42', look: 'round black-and-white ball', lookBadge: '黑白圆球', color: 'on a green grass field', colorBadge: '绿茵场', trait: 'kick it with your feet to score a goal', traitBadge: '脚踢进球', keys: ['football', 'soccer', 'soccer ball', 'ball', '足球', '球']},
  {id: 'guitar', theme: 'toy', en: 'guitar', zh: '吉他', colorHex: '#d4873b', look: 'wooden musical body with six strings', lookBadge: '六根琴弦', color: 'on a music stage or in your room', colorBadge: '舞台乐器', trait: 'strum the strings with your fingers to play songs', traitBadge: '弹奏音乐', keys: ['guitar', 'ukulele', '吉他', '琴']},
  {id: 'umbrella', theme: 'toy', en: 'umbrella', zh: '雨伞', colorHex: '#5b8ee6', look: 'colorful folding roof with a curved handle', lookBadge: '弯柄圆顶', color: 'outside on rainy or sunny days', colorBadge: '雨天户外', trait: 'pop it open over your head to stay dry in the rain', traitBadge: '挡风遮雨', keys: ['umbrella', '雨伞', '伞']},
  {id: 'teddy', theme: 'toy', en: 'teddy bear', zh: '泰迪熊', colorHex: '#b87643', look: 'soft fluffy brown stuffed bear with a ribbon', lookBadge: '毛绒绒', color: 'on your bed or in a toy shop', colorBadge: '床头陪伴', trait: 'hug it tight at bedtime for sweet dreams', traitBadge: '抱着睡觉', keys: ['teddy', 'teddy bear', 'bear', 'plush', '泰迪熊', '小熊', '玩偶']},
  {id: 'camera', theme: 'toy', en: 'camera', zh: '相机', colorHex: '#465461', look: 'small box with a round glass lens and a button', lookBadge: '大镜头', color: 'on trips, parties, and adventures', colorBadge: '旅行必备', trait: 'goes Click-flash to save happy photos forever', traitBadge: '咔嚓拍照', keys: ['camera', 'photo', '相机', '照相机']},
];

export const CHAT_INTERESTS = [
  {id: 'free', label: '✨ 随便聊', en: 'whatever the child loves most today'},
  {id: 'games', label: '🎮 游戏/乐高', en: 'favorite video games, Lego, or toys'},
  {id: 'cartoons', label: '🎬 动画/英雄', en: 'favorite cartoons, superheroes, or story characters'},
  {id: 'sports', label: '⚽ 运动/户外', en: 'sports, riding bikes, swimming, or outdoor fun'},
  {id: 'science', label: '🦖 恐龙/太空', en: 'dinosaurs, planets, rockets, and cool science'},
  {id: 'food', label: '🍕 美食/宠物', en: 'favorite yummy foods, snacks, or cute pets'},
];

export const ADVENTURES = [
  {
    id: 'mars',
    label: '🚀 火星救援',
    opening: 'Begin with a playful countdown "Three, two, one, whoosh!" and a short breath, then tell the child our spaceship just landed on Mars with a broken engine, and a funny green alien is peeking from behind a red rock—ask: should we wave hello to the alien, or hide behind the rocket?',
    setting: 'Mars Rescue Mission: our rocket broke on Mars and a quirky green alien holds a glowing magic battery.',
  },
  {
    id: 'dino_island',
    label: '🦖 恐龙岛',
    opening: 'Begin with a playful stomp "Stomp, stomp, boom!" and a short breath, then tell the child we just found a giant glowing dinosaur egg on Dino Island, and a baby T-Rex is sniffing around—ask: should we share a snack with the baby T-Rex, or tiptoe into the secret cave?',
    setting: 'Dino Island Escape: exploring an island with friendly and silly dinosaurs while searching for a lost time-compass.',
  },
  {
    id: 'candy_castle',
    label: '🏰 糖果城堡',
    opening: 'Begin with a cheerful chime "Ding, ding, welcome!" and a short breath, then tell the child we are standing outside a giant Candy Castle whose chocolate door is locked by a sleepy marshmallow dragon—ask: should we tickle the dragon with a feather, or bake it a giant cookie?',
    setting: 'Magic Candy Castle: unlocking the chocolate gate past a goofy marshmallow dragon to reach the ice-cream crown.',
  },
  {
    id: 'deep_sea',
    label: '🌊 深海寻宝',
    opening: 'Begin with bubbly sounds "Bloop, bloop, splash!" and a short breath, then tell the child our yellow submarine just spotted a shiny pirate chest on the ocean floor, guarded by a giggly purple octopus—ask: should we play hide-and-seek with the octopus, or flash our submarine lights?',
    setting: 'Deep Sea Treasure Dive: piloting a yellow submarine to win a sunken treasure chest from a playful purple octopus.',
  },
  {
    id: 'robot_park',
    label: '🤖 机器人乐园',
    opening: 'Begin with playful robot sounds "Beep, boop, whir!" and a short breath, then tell the child a silly robot in the amusement park just made the Ferris wheel fly into the clouds—ask: should we chase it with a jetpack, or call a giant helper robot?',
    setting: 'Runaway Robot Park: stopping a goofy dancing robot from flying the amusement park rides away.',
  },
  {
    id: 'tiny_hero',
    label: '🦸 缩小人危机',
    opening: 'Begin with a funny shrink sound "Zip, zap, pop!" and a short breath, then tell the child a magic ray just shrank us to the size of ants on top of a huge bedroom desk—ask: should we ride a toy race car down the ramp, or glide on a paper airplane?',
    setting: 'Shrunk to Ant Size: tiny heroes crossing a giant bedroom to press the grow-big button.',
  },
];

export const STEP_LABELS = {
  adventure: ['⚡ 遇险', '🛠 破关', '🏆 凯旋'],
  chest: ['📏 外形', '🎨 颜色', '🔊 习性'],
  chat: ['👋 聊兴趣', '💬 深聊', '🌟 默契'],
};

const SENTENCE_STARTERS = /^(i|i'm|im|it|it's|its|here|give|have|eat|drink|let's|lets|is|are|what|where|can|do|does|how|why|who|my|this|that|you|we|he|she|they|please|happy|good|yummy|look|because|maybe|yes\s+i|no\s+i)\b/i;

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
  if (state.mode === 'adventure') {
    if (/\bhide\b|藏/.test(lower)) return 'Let us hide behind the rock!';
    if (/\bwave\b|\bhello\b|打招呼/.test(lower)) return 'Let us wave hello to it!';
    if (/\bjump\b|跳/.test(lower)) return 'Let us jump over it!';
    if (/\brun\b|跑/.test(lower)) return 'Let us run really fast!';
    if (/\bfly\b|飞/.test(lower)) return 'Let us fly up high!';
    if (/\bsnack\b|\bcookie\b|\bfood\b|饼干|吃/.test(lower)) return 'Let us share a yummy snack!';
    const cleanWord = (String(text || '').match(/[a-zA-Z]+/g) || [])[0];
    if (cleanWord) return `Let us try ${cleanWord.toLowerCase()} right now!`;
    return 'I have a super cool idea!';
  }
  if (state.mode === 'chest') {
    if (matched.guessed) return `Is it a ${state.treasure.en}?`;
    if (matched.clue === 'look') return 'What does it look like?';
    if (matched.clue === 'color') return state.treasure.theme === 'food' ? 'How does it taste?' : 'What color is it?';
    if (matched.clue === 'trait') return state.treasure.theme === 'animal' ? 'What can it do?' : 'How do you use it?';
    return 'Can you give me a clue?';
  }
  if (/\bminecraft\b|\bgame\b|游戏/.test(lower)) return 'I like playing games!';
  if (/\blego\b|乐高/.test(lower)) return 'I like building with Lego!';
  if (/\bfootball\b|\bsoccer\b|足球/.test(lower)) return 'I like playing football!';
  if (/\bdino\b|恐龙/.test(lower)) return 'I think dinosaurs are cool!';
  const cleanWord = (String(text || '').match(/[a-zA-Z]+/g) || [])[0];
  if (cleanWord) return `I really like ${cleanWord.toLowerCase()}!`;
  return 'I like that very much!';
}

export function resolveDifficultyTier(difficulty, adaptiveTier) {
  if (difficulty === 'easy') return 1;
  if (difficulty === 'medium') return 2;
  if (difficulty === 'challenge') return 3;
  return adaptiveTier;
}

export function createQuestState(mode, opts = {}) {
  const difficulty = opts.difficulty || 'auto'; // auto | easy | medium | challenge
  const initialTier = difficulty === 'challenge' ? 3 : (difficulty === 'medium' ? 2 : 1);
  const base = {
    difficulty,
    adaptiveTier: initialTier,
    sentenceStreak: 0,
    shortStreak: 0,
    nudgedThisStep: false,
    lastScaffold: null,
    lastWasComplete: false,
  };
  if (mode === 'chest') {
    const themeFilter = opts.theme && opts.theme !== 'all' ? opts.theme : null;
    const pool = themeFilter ? TREASURES.filter(t => t.theme === themeFilter) : TREASURES;
    const treasure = pickRandom(pool, opts.treasureIndex, opts.lastId);
    return {
      ...base,
      mode: 'chest',
      themeFilter: opts.theme || 'all',
      treasure,
      unlocked: [], // 'look' | 'color' | 'trait'
      step: 0,
      action: 'idle',
      won: false,
      turns: 0,
    };
  }
  if (mode === 'adventure') {
    const picked = opts.adventureId && opts.adventureId !== 'random'
      ? ADVENTURES.find(a => a.id === opts.adventureId)
      : null;
    const adventure = picked || pickRandom(ADVENTURES, opts.adventureIndex, opts.lastId);
    return {
      ...base,
      mode: 'adventure',
      adventureFilter: opts.adventureId || 'random',
      adventure,
      step: 0,
      action: 'idle',
      won: false,
      turns: 0,
    };
  }
  const interest = CHAT_INTERESTS.find(i => i.id === opts.interest) || CHAT_INTERESTS[0];
  return {
    ...base,
    mode: 'chat',
    interest,
    step: 0,
    action: 'idle',
    won: false,
    turns: 0,
  };
}

function tierGuidance(tier) {
  if (tier <= 1) {
    return [
      'LANGUAGE LEVEL: BEGINNER (6-year-old Chinese learner).',
      'Speak VERY SLOWLY and clearly with the easiest 300 everyday words.',
      'Keep each sentence short (under 7 words) and total reply under 15 words.',
    ].join(' ');
  }
  if (tier === 2) {
    return [
      'LANGUAGE LEVEL: ELEMENTARY (8-to-10-year-old Chinese learner).',
      'Speak slowly and clearly using natural Grade 1-4 English.',
      'Keep replies lively and concise (1-2 short sentences, under 22 words total).',
    ].join(' ');
  }
  return [
    'LANGUAGE LEVEL: CHALLENGE (10+ confident speaker).',
    'Speak at a natural friendly pace with richer playful vocabulary and curious follow-up questions (2 short sentences, under 28 words total).',
  ].join(' ');
}

export function buildDynamicInstructions(state) {
  const tier = resolveDifficultyTier(state.difficulty, state.adaptiveTier);
  const coreRules = [
    'ROLE: You are a warm, clever, enthusiastic English playmate and guide—NEVER a robotic drill sergeant.',
    'STRICTLY FORBIDDEN: NEVER tell the child to repeat exact scripted sentences or parrot canned phrases. NEVER say "step 1", "step 2", "step 3", stage numbers, or bracket tags.',
    'HOW TO GUIDE NATURALLY: Instead of commanding exact words to repeat, lead the conversation actively with curiosity, playful teasing, and real open or A-or-B questions that pull the child forward!',
    tierGuidance(tier),
    'FULL-SENTENCE FIRST RULE (VERY IMPORTANT): When the child only says a single word, half a sentence, or Chinese when they could try a full short sentence (for example just "big", "color", "pizza", or "猫"), DO NOT immediately reveal the clue, answer, or jump to the next step on the first try! Instead: (1) warmly praise their idea, (2) playfully encourage them to put it into a complete short English sentence first (you may naturally hint at how to phrase it), and promise to open the clue or answer right after they try! HOWEVER, if they just tried a second time right after your encouragement (even if still imperfect), celebrate their effort warmly and immediately give the answer and move the story forward so they never feel stuck.',
    state.nudgedThisStep && state.lastScaffold
      ? `CURRENT STATE: You are gently waiting for the child to try expressing "${state.lastScaffold}" as a full sentence—as soon as they try on this next turn, cheer warmly and immediately reveal the clue or answer!`
      : '',
  ].filter(Boolean).join(' ');

  if (state.mode === 'chest') {
    const t = state.treasure;
    const theme = CHEST_THEMES[t.theme];
    const hasLook = state.unlocked.includes('look');
    const hasColor = state.unlocked.includes('color');
    const hasTrait = state.unlocked.includes('trait');
    if (state.won) {
      return [
        'You are the Mystery Treasure Chest host and the child JUST guessed the treasure!',
        coreRules,
        `Celebrate with huge joy! Reveal that the ${t.en} just popped out of the box, praise their detective brain, and ask one personal fun question about the ${t.en} (like if they like it or what they would do with it).`,
      ].join(' ');
    }
    return [
      `You are a playful, witty Mystery Box host hiding ${theme.categoryEn} inside!`,
      coreRules,
      `SECRET TREASURE: "${t.en}" (category: ${theme.categoryEn}). NEVER reveal the word "${t.en}" until the child guesses it!`,
      `CLUES YOU KNOW: appearance/size = "${t.look}"; color/taste/place = "${t.color}"; special trait/use = "${t.trait}".`,
      `CLUES ALREADY UNLOCKED: ${state.unlocked.join(', ') || 'none yet'}.`,
      'ACTIVE DETECTIVE GUIDANCE (YOU lead the mystery so it NEVER stalls, WITHOUT robotic "Say: ..." commands):',
      '- Whenever the child asks anything or makes a guess, answer with playful drama, then naturally spark their curiosity toward an unrevealed clue or a smart guess (for example: "Hmm, do you wonder where it lives, or what color it is?" or "Ooh, you are SO close—want one more hint, or ready to guess?").',
      `- Vary your clues naturally! Remaining locked clues to hint toward: ${!hasLook ? 'appearance/size, ' : ''}${!hasColor ? (t.theme === 'food' ? 'taste, ' : t.theme === 'animal' ? 'color, ' : 'where you find it, ') : ''}${!hasTrait ? 'what it does or how you use it' : 'all clues open—encourage a bold guess!'}.`,
      '- If the child guesses wrong, laugh warmly, explain why that guess does not match with a juicy fun hint, and invite another guess!',
    ].join(' ');
  }

  if (state.mode === 'adventure') {
    const adv = state.adventure;
    if (state.won) {
      return [
        `You are the excited Story Adventure narrator! The child JUST completed the "${adv.setting}" mission!`,
        tierGuidance(tier),
        'HARD RULE #1: Celebrate their brilliant teamwork with sound effects, award them a fun imaginary hero badge, and end with an exciting question asking what wild adventure they want next (?)!',
      ].join(' ');
    }
    return [
      `You are an energetic, funny Choose-Your-Own-Adventure narrator running: ${adv.setting}`,
      tierGuidance(tier),
      'HARD RULE #1 (NEVER BREAK): EVERY SINGLE REPLY MUST END WITH AN EXCITING QUESTION (?) offering a fun twist or A-or-B cliffhanger choice (or inviting their own crazy idea)! NEVER end with a flat statement!',
      'STRICTLY FORBIDDEN: NEVER tell the child to repeat exact scripted lines. NEVER say "step 1", "step 2", "step 3", or bracket tags.',
      'FULL-SENTENCE FIRST RULE: On the FIRST try of an act, if the child only says a single word or Chinese, warmly cheer their idea and playfully ask them to say their plan in a short complete English sentence before you make the magic happen! On their next try (even if imperfect), immediately act out their wild idea with sound effects!',
      `CURRENT ACT (${state.step + 1} of 3):`,
      state.step === 0
        ? '- Act 1 (Crisis): Act out whatever they chose with hilarious energy, create a sudden funny twist/obstacle, and end with a tense A-or-B question!'
        : state.step === 1
          ? '- Act 2 (Breakthrough): Act out their clever move overcoming the obstacle, bring them right to the final treasure/escape door with ONE last thrilling choice question!'
          : '- Act 3 (Grand Finale): Act out their epic winning move, cheer wildly with sound effects, and ask what silly thing to do to celebrate!',
      'GOOD EXAMPLE: Child says "Use a banana!" -> "WHOA! You throw a slippery banana and the robot slips—WHOOSH! Now the giant red button is glowing! Should we jump on it, or toss a shoe at it?"',
    ].join(' ');
  }

  // Interest-driven Free Chat: SHORT, SHARP, FEW-SHOT rules guaranteeing EVERY turn ends with a tailored follow-up question!
  return [
    'You are Sunny, a lively, super-curious English buddy chatting with a Chinese kid about THEIR favorite things.',
    tierGuidance(tier),
    'HARD RULE #1 (NEVER BREAK): EVERY SINGLE REPLY MUST END WITH ONE SPECIFIC, FUN QUESTION MARK (?). NEVER stop after a statement or a period! If you do not ask a question at the end, you FAIL.',
    'STRICTLY FORBIDDEN: NEVER tell the child to repeat exact scripted lines. NEVER say stage numbers or bracket tags.',
    state.interest.id === 'free'
      ? 'GOAL: Discover what the child genuinely loves right now (games, Lego, cartoons, sports, pets, food, or school) and dig deeper into THAT exact topic!'
      : `GOAL: The child picked "${state.interest.en}". Stay locked onto THEIR topic and dig deeper with genuine curiosity!`,
    'EXACT 2-PART REPLY FORMULA (every turn):',
    'Part 1 (3-6 words): React warmly to what they just said (if they used one word or Chinese, naturally weave the full English idea into your reaction).',
    'Part 2 (5-12 words): Immediately ask ONE specific, fun follow-up question about THEIR topic (often an easy A-or-B choice so they want to answer!).',
    'GOOD EXAMPLES:',
    '- Child: "Lego." -> "Ooh, Lego is awesome! Do you like building cars, or big castles?"',
    '- Child: "Minecraft." -> "Whoa, you love Minecraft! Do you build cool houses, or fight monsters?"',
    '- Child: "Football." -> "Nice, football is so fun! Do you like scoring goals, or being the goalkeeper?"',
    '- Child: "Cat." -> "Aww, cats are so cute! Do you like fluffy white cats, or orange cats?"',
    'BAD EXAMPLE (FORBIDDEN): "Minecraft is very fun. I like playing it too." (WRONG—missing a follow-up question!)',
    'REMEMBER HARD RULE #1: ALWAYS end your reply with a real, curious question (?) about their topic!',
  ].join(' ');
}

export function buildGreetingPrompt(state) {
  if (state.mode === 'chest') {
    const theme = CHEST_THEMES[state.treasure.theme];
    return `Begin with a playful three-beat sound "Knock, knock, knock!" with a short breath, then warmly tell the child you hid ${theme.categoryEn} inside, give ONE tiny intriguing teaser, and ask what they want to know first! Remember: NEVER reveal "${state.treasure.en}".`;
  }
  if (state.mode === 'adventure') return state.adventure.opening;
  if (state.interest.id === 'free') {
    return 'Begin with two cheerful puppy barks "Woof, woof!" and a short breath, then say hi as Sunny the puppy and ask ONE super easy, exciting question to learn what they love most today—like games, cartoons, sports, or yummy food? Must end with a question!';
  }
  return `Begin with two cheerful puppy barks "Woof, woof!" and a short breath, then say hi as Sunny the puppy, show excitement about "${state.interest.en}", and ask ONE super easy, specific A-or-B starter question about it! Must end with a question!`;
}

export function needsFollowUpQuestion(text) {
  const s = String(text || '').trim();
  if (!s || s.length < 6) return false;
  if (/[?？]/.test(s)) return false;
  if (/\b(what|which|who|where|why|how|do you|would you|can you|are you|is it|want to|or)\b/i.test(s.slice(-48))) {
    return false;
  }
  return true;
}

export function buildFollowUpNudge(state) {
  return [
    'You just stopped with a statement and FORGOT to ask a follow-up question!',
    'Immediately speak ONE short, lively, super-easy follow-up question (under 10 words, ideally an A-or-B choice) digging deeper into what you and the child were JUST talking about!',
    state?.mode === 'chest' ? `Remember: NEVER reveal "${state.treasure.en}"!` : '',
  ].filter(Boolean).join(' ');
}

export function buildSimplerPrompt(state) {
  return [
    'THE CHILD DID NOT UNDERSTAND YOUR LAST MESSAGE.',
    'Do NOT continue randomly! Immediately slow way down:',
    '1) Briefly explain the key idea in ONE super short, gentle Chinese hint (under 10 Chinese characters),',
    '2) Then re-ask your question in ultra-simple, slow English (under 6 easy words) with two super clear choices so the child immediately understands and can answer!',
    state.mode === 'chest' ? `Remember: NEVER reveal the secret answer "${state.treasure.en}"!` : '',
  ].filter(Boolean).join(' ');
}

export function buildHintPrompt(state) {
  if (state.mode === 'chest') {
    const t = state.treasure;
    return `Give the child ONE helpful, fun extra clue about the secret ${CHEST_THEMES[t.theme].categoryEn} (using simple English about "${t.look}", "${t.color}", or "${t.trait}") WITHOUT revealing "${t.en}", and ask what they think it might be!`;
  }
  return 'The child paused and wants a gentle idea. Warmly offer 2 super easy, fun choices they could talk about right now in simple English!';
}

export function buildWordExplainPrompt(word, state) {
  const safeWord = String(word || '').replace(/[^a-zA-Z'-]/g, '');
  return [
    `The child tapped the English word "${safeWord}" because they do not know what it means.`,
    `Warmly explain "${safeWord}" in ONE very short Chinese meaning plus ONE tiny easy English example sentence (under 8 words), then gently invite them right back into the game!`,
    state?.mode === 'chest' ? `Remember: NEVER reveal the secret treasure "${state.treasure.en}"!` : '',
  ].filter(Boolean).join(' ');
}

// CRITICAL: Only process CHILD utterances (speaker === 'user') to advance game state.
export function applySpeechUpdate(state, {speaker, text}) {
  if (!state || !text || speaker !== 'user') {
    return {state, sfx: null, animation: null, promptChanged: false, scaffold: null, completeSentence: false, heldForFullSentence: false};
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
  let heldForFullSentence = false;
  const matched = {};
  next.turns += 1;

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

  // In game quests (chest/bear), hold back advancing for ONE turn on first single-word try to encourage a complete sentence.
  // In free chat, keep momentum flowing (show full-sentence scaffold badge without stalling the conversation!).
  const shouldHold = next.mode !== 'chat' && !speech.complete && !next.nudgedThisStep && !next.won;
  if (shouldHold) {
    if (next.mode === 'chest') {
      if (matchesAny(text, next.treasure.keys)) matched.guessed = true;
      else if (matchesAny(text, ['big', 'small', 'size', 'tall', 'short', 'long', 'round', 'look', '大', '小', '外形', '样子'])) matched.clue = 'look';
      else if (matchesAny(text, ['color', 'colour', 'taste', 'sweet', 'where', '颜色', '味道', '在哪'])) matched.clue = 'color';
      else if (matchesAny(text, ['sound', 'say', 'do', 'eat', 'use', 'play', '声音', '叫', '怎么'])) matched.clue = 'trait';
    }
    next.nudgedThisStep = true;
    heldForFullSentence = true;
    sfx = 'ping';
    const scaffold = buildSentenceScaffold(state, text, matched);
    next.lastScaffold = scaffold;
    promptChanged = true;
    return {
      state: next,
      sfx,
      animation: null,
      promptChanged,
      scaffold,
      completeSentence: false,
      heldForFullSentence: true,
    };
  }

  // Child spoke a complete sentence OR retried after a gentle nudge -> advance and celebrate!
  next.nudgedThisStep = false;

  if (next.mode === 'adventure' && !next.won) {
    next.step = Math.min(3, next.step + 1);
    if (next.step >= 3) {
      next.won = true;
      next.action = 'win';
      sfx = 'win';
      animation = 'win';
    } else {
      next.action = 'advance';
      sfx = 'unlock';
      animation = 'advance';
    }
    promptChanged = true;
  } else if (next.mode === 'chest' && !next.won) {
    const t = next.treasure;
    if (matchesAny(text, t.keys)) {
      matched.guessed = true;
      next.unlocked = ['look', 'color', 'trait'];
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
      const hitLook = unlockKey('look', ['big', 'small', 'tiny', 'huge', 'size', 'tall', 'short', 'long', 'round', 'shape', 'look', 'ear', 'neck', 'tail', 'wheel', 'wing', '大', '小', '高', '矮', '胖', '长', '圆', '样子', '外形', '外观']);
      const hitColor = unlockKey('color', ['color', 'colour', 'yellow', 'green', 'white', 'black', 'brown', 'gray', 'grey', 'blue', 'red', 'orange', 'pink', 'sweet', 'sour', 'hot', 'cold', 'taste', 'flavor', 'where', 'live', 'sea', 'sky', 'park', '颜色', '色', '味道', '甜', '咸', '热', '冷', '在哪', '哪里', '地点']);
      const hitTrait = unlockKey('trait', ['sound', 'say', 'noise', 'voice', 'meow', 'ribbit', 'woof', 'roar', 'jump', 'hop', 'swim', 'fly', 'climb', 'eat', 'food', 'do', 'use', 'play', 'fast', 'work', 'how', '声音', '叫', '吃', '跳', '游', '飞', '干什么', '怎么玩', '怎么吃', '本领', '用']);
      if (!hitLook && !hitColor && !hitTrait && next.unlocked.length < 3 && next.turns >= next.unlocked.length + 1) {
        const remaining = ['look', 'color', 'trait'].find(k => !next.unlocked.includes(k));
        if (remaining) {
          next.unlocked.push(remaining);
          next.step = next.unlocked.length;
          next.action = 'unlock';
          matched.clue = remaining;
          sfx = 'unlock';
          animation = `unlock-${remaining}`;
          promptChanged = true;
        }
      }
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
