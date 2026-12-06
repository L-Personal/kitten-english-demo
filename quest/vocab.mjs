// Instant offline kid-friendly English-Chinese tap-to-lookup dictionary.
// Covers all 32 Mystery Chest treasures, clues, foods, drinks, and 450+ everyday kid words,
// plus simple inflection stemming (-s, -es, -ies, -ed, -ing) so tapping any word in a sentence works immediately.

export const DICT = {
  // Pronouns, helpers, question words & contractions
  i: '我', me: '我', my: '我的', mine: '我的', you: '你', your: '你的', yours: '你的',
  we: '我们', us: '我们', our: '我们的', they: '他们/它们', them: '他们/它们', their: '他们的',
  he: '他', him: '他', his: '他的', she: '她', her: '她的', it: '它', its: '它的',
  this: '这个', that: '那个', these: '这些', those: '那些', here: '这里', there: '那里',
  what: '什么', where: '在哪里', when: '什么时候', who: '谁', why: '为什么', how: '怎么样', which: '哪一个',
  is: '是', am: '是', are: '是', was: '曾经是', were: '曾经是', be: '是', been: '是',
  do: '做/助动词', does: '做/助动词', did: '做了', done: '完成',
  have: '有/吃喝', has: '有', had: '有过', can: '能/会', could: '可以/能够',
  will: '将会', would: '想要/会', should: '应该', may: '可以', might: '可能', must: '必须',
  not: '不', no: '不是/没有', yes: '是的', yeah: '是的', yay: '耶！太棒了',
  'it\'s': '它是', 'i\'m': '我是', 'you\'re': '你是', 'we\'re': '我们是', 'that\'s': '那是',
  'what\'s': '什么是', 'let\'s': '让我们', 'don\'t': '不要', 'doesn\'t': '不', 'can\'t': '不能',
  'won\'t': '不会', 'isn\'t': '不是', 'aren\'t': '不是', 'i\'ll': '我会', 'i\'ve': '我有',

  // Connectors & prepositions
  and: '和', or: '或者', but: '但是', so: '所以/非常', because: '因为', if: '如果', then: '然后',
  in: '在…里面', on: '在…上面', at: '在', to: '去/向', for: '给/为了', with: '和…一起/带着',
  from: '从', of: '…的', by: '在…旁边/通过', about: '关于', into: '进入', out: '出去',
  up: '向上', down: '向下', over: '越过/在上方', under: '在…下面', inside: '在里面', outside: '在外面',
  around: '在周围', between: '在…之间', through: '穿过', across: '横穿', near: '在附近',
  above: '在…上方', before: '在…之前', after: '在…之后', first: '第一/先', next: '下一个',
  last: '最后', again: '再一次', too: '也/太', very: '非常', really: '真的很', super: '超级',
  just: '只是/刚刚', now: '现在', today: '今天', together: '一起', maybe: '也许', almost: '快要/差不多',
  a: '一个', an: '一个', the: '这/那个', some: '一些', any: '任何', many: '很多', much: '很多',
  more: '更多', most: '最', all: '全部', one: '一', two: '二', three: '三', four: '四', five: '五',
  six: '六', seven: '七', eight: '八', nine: '九', ten: '十',

  // Greetings, feelings & praise
  hi: '嗨/你好', hello: '你好', hey: '嘿/你好', bye: '再见', goodbye: '再见', please: '请',
  thanks: '谢谢', thank: '谢谢', sorry: '对不起', welcome: '欢迎/不客气',
  good: '好的', great: '太棒了', awesome: '超厉害', cool: '酷', nice: '很棒', fun: '好玩',
  funny: '搞笑的', happy: '开心的', glad: '高兴的', excited: '兴奋的', proud: '骄傲的',
  cute: '可爱的', lovely: '可爱的', sweet: '甜的/贴心的', kind: '善良的', friendly: '友好的',
  smart: '聪明的', clever: '机灵的', brave: '勇敢的', shy: '害羞的', silly: '傻乎乎的/逗趣的',
  sad: '伤心的', angry: '生气的', scared: '害怕的', tired: '累的', sleepy: '困的',
  hungry: '饿的', thirsty: '口渴的', full: '饱的', yummy: '好吃的', delicious: '美味的',
  tasty: '可口的', favorite: '最喜欢的', favourite: '最喜欢的', best: '最好的', magic: '神奇的/魔法',
  magical: '神奇的', secret: '秘密的', mystery: '神秘的', surprise: '惊喜', special: '特别的',
  wonderful: '精彩的', amazing: '惊人的', wow: '哇', ooh: '喔', whoa: '哇哦', haha: '哈哈',
  shhh: '嘘', boom: '砰！', hooray: '好耶',

  // Animals & body parts
  animal: '动物', pet: '宠物', cat: '猫', kitty: '小猫咪', kitten: '小猫',
  dog: '狗', puppy: '小狗', frog: '青蛙', toad: '蟾蜍', rabbit: '兔子', bunny: '小兔',
  panda: '大熊猫', penguin: '企鹅', elephant: '大象', giraffe: '长颈鹿', lion: '狮子',
  monkey: '猴子', shark: '鲨鱼', dinosaur: '恐龙', dino: '恐龙', bear: '熊',
  bird: '小鸟', fish: '鱼', whale: '鲸鱼', duck: '鸭子', chicken: '小鸡/鸡肉',
  cow: '奶牛', pig: '小猪', horse: '马', sheep: '绵羊', tiger: '老虎', zebra: '斑马',
  snake: '蛇', turtle: '乌龟', dragon: '龙', fox: '狐狸', wolf: '狼', mouse: '老鼠',
  ant: '蚂蚁', bee: '蜜蜂', butterfly: '蝴蝶', spider: '蜘蛛', creature: '生物', hunter: '猎手',
  head: '头', face: '脸', eye: '眼睛', ear: '耳朵', nose: '鼻子', mouth: '嘴巴',
  tooth: '牙齿', teeth: '牙齿', tongue: '舌头', neck: '脖子', back: '背部', tummy: '小肚子',
  belly: '肚子', hand: '手', finger: '手指', arm: '手臂', leg: '腿', foot: '脚', feet: '双脚',
  tail: '尾巴', wing: '翅膀', fin: '鱼鳍', paw: '爪子', trunk: '象鼻', whisker: '胡须',
  fur: '皮毛', hair: '毛发', feather: '羽毛', flipper: '鳍状肢', horn: '角', claw: '爪子',

  // Colors, sizes, shapes & textures
  color: '颜色', colour: '颜色', red: '红色', orange: '橙色/橘子', yellow: '黄色', green: '绿色',
  blue: '蓝色', purple: '紫色', pink: '粉色', white: '白色', black: '黑色', brown: '棕色',
  gray: '灰色', grey: '灰色', gold: '金色', golden: '金黄色的', silver: '银色', rainbow: '彩虹',
  bright: '明亮的', dark: '深色的', colorful: '五颜六色的', spot: '斑点', stripe: '条纹',
  big: '大的', small: '小的', little: '小小的', tiny: '极小的', huge: '巨大的', giant: '巨型的',
  tall: '高的', short: '矮的/短的', long: '长的', wide: '宽的', thin: '细的/薄的', fat: '胖的',
  chubby: '胖乎乎的', heavy: '重的', light: '轻的/灯光', fast: '快的', slow: '慢的', quick: '快速的',
  high: '高的', low: '低的', deep: '深的', far: '远的', close: '接近的/关闭',
  round: '圆的', square: '方的', triangle: '三角形', curved: '弯弯的', pointy: '尖尖的',
  sharp: '锋利的', flat: '平的', soft: '软软的', fluffy: '毛绒绒的', hard: '硬的',
  smooth: '光滑的', spiky: '带尖刺的', shiny: '闪亮的', crispy: '脆脆的', juicy: '多汁的',
  hot: '热的', warm: '温暖的', cold: '冷的', icy: '冰凉的', wet: '湿的', dry: '干的',
  sour: '酸的', salty: '咸的', cheesy: '芝士味的', savory: '咸香的', fresh: '新鲜的',
  new: '新的', old: '旧的/老的', young: '年幼的', ancient: '远古的', real: '真正的',

  // Food & drinks
  food: '食物', snack: '零食/加餐', meal: '一餐', lunch: '午餐', dinner: '晚餐', breakfast: '早餐',
  fruit: '水果', apple: '苹果', banana: '香蕉', watermelon: '西瓜', strawberry: '草莓',
  berry: '浆果', grape: '葡萄', pear: '梨', peach: '桃子', lemon: '柠檬', mango: '芒果',
  carrot: '胡萝卜', bamboo: '竹子', leaf: '树叶', leaves: '树叶', lettuce: '生菜',
  pizza: '披萨', cake: '蛋糕', cupcake: '纸杯蛋糕', cookie: '饼干', bread: '面包',
  bun: '汉堡面包', burger: '汉堡', hamburger: '汉堡包', sandwich: '三明治', noodles: '面条',
  noodle: '面条', pasta: '意面', rice: '米饭', soup: '汤', meat: '肉', cheese: '奶酪/芝士',
  egg: '鸡蛋', candy: '糖果', chocolate: '巧克力', ice: '冰', cream: '奶油', 'ice cream': '冰淇淋',
  cone: '甜筒', scoop: '一球冰淇淋', pie: '派/馅饼', treat: '美味点心', seed: '籽/种子',
  skin: '果皮', peel: '剥皮', bowl: '碗', cup: '杯子', plate: '盘子', chopstick: '筷子',
  drink: '饮料/喝', water: '水', milk: '牛奶', juice: '果汁', tea: '茶', soda: '汽水',
  oven: '烤箱', kitchen: '厨房', candle: '蜡烛', birthday: '生日', party: '派对', picnic: '野餐',

  // Vehicles, space, places & nature
  vehicle: '交通工具', car: '小汽车', truck: '卡车', bus: '公交车', train: '火车', subway: '地铁',
  airplane: '飞机', plane: '飞机', jet: '喷气飞机', rocket: '火箭', spaceship: '宇宙飞船',
  boat: '小船', ship: '大船', submarine: '潜水艇', bicycle: '自行车', bike: '自行车',
  wheel: '轮子', track: '铁轨', ladder: '梯子', bell: '铃铛', pedal: '脚踏板',
  handlebar: '车把', engine: '引擎', fire: '火', rescue: '救援', astronaut: '宇航员',
  space: '太空', moon: '月球', sun: '太阳', star: '星星', planet: '行星', sky: '天空',
  cloud: '云朵', rain: '雨', rainy: '下雨的', snow: '雪', snowy: '雪白的', wind: '风',
  sunny: '晴朗的', summer: '夏天', winter: '冬天', day: '白天/天', night: '夜晚',
  sea: '大海', ocean: '海洋', wave: '海浪', water: '水', river: '河流', lake: '湖泊',
  tree: '树', grass: '草地', flower: '花', forest: '森林', jungle: '丛林', park: '公园',
  city: '城市', street: '街道', road: '马路', country: '国家', china: '中国', world: '世界',
  home: '家', house: '房子', room: '房间', bedroom: '卧室', bed: '床', door: '门', window: '窗户',
  school: '学校', shop: '商店', stage: '舞台', field: '球场/田野', lab: '实验室',

  // Toys, hobbies & everyday objects
  thing: '东西', toy: '玩具', box: '盒子/宝箱', chest: '宝箱', treasure: '宝藏', lock: '锁',
  clue: '线索', hint: '提示', riddle: '谜语', guess: '猜', answer: '答案', question: '问题',
  word: '单词', sentence: '句子', story: '故事', game: '游戏', sport: '运动', movie: '电影',
  cartoon: '动画片', comic: '漫画', superhero: '超级英雄', character: '角色', book: '书',
  robot: '机器人', lego: '乐高', football: '足球', soccer: '足球', basketball: '篮球',
  ball: '球', goal: '进球/目标', goalkeeper: '守门员', guitar: '吉他', string: '琴弦',
  music: '音乐', song: '歌曲', umbrella: '雨伞', handle: '手柄', roof: '顶棚',
  teddy: '泰迪熊', plush: '毛绒玩偶', ribbon: '丝带', camera: '相机', lens: '镜头',
  photo: '照片', picture: '图片', button: '按钮', metal: '金属', wooden: '木头的',
  glass: '玻璃', shoe: '鞋子', hat: '帽子', bag: '包', pot: '锅', basket: '篮子',
  friend: '朋友', mom: '妈妈', dad: '爸爸', kid: '小朋友', child: '孩子', people: '人们',
  king: '国王', chef: '大厨', detective: '小侦探', brain: '大脑', name: '名字',
  idea: '主意/想法', choice: '选择', taste: '味道/品尝', flavor: '口味', sound: '声音',
  noise: '声响', voice: '声音', dream: '梦', wish: '愿望', time: '时间', trip: '旅行',
  adventure: '探险', power: '超能力/力量', size: '大小', shape: '形状', look: '看/样子',

  // Common verbs
  ask: '问', tell: '告诉', say: '说', speak: '说话', talk: '聊天', whisper: '悄悄说',
  shout: '大喊', cheer: '欢呼', laugh: '大笑', giggle: '咯咯笑', smile: '微笑', cry: '哭',
  sing: '唱歌', roar: '吼叫', bark: '汪汪叫', meow: '喵喵叫', ribbit: '呱呱叫', woof: '汪汪',
  eat: '吃', bite: '咬', chew: '嚼', lick: '舔', slurp: '吸溜吃', feed: '喂', cook: '做饭',
  bake: '烘烤', share: '分享', melt: '融化', blow: '吹', taste: '品尝',
  play: '玩', build: '搭建', make: '制作', draw: '画画', paint: '涂色', read: '阅读',
  watch: '观看', listen: '听', hear: '听见', see: '看见', find: '找到', look: '看',
  hide: '藏起来', hid: '藏了', open: '打开', pop: '蹦出来', unlock: '解锁', reveal: '揭晓',
  jump: '跳', hop: '蹦跳', run: '跑', walk: '走', climb: '爬', swing: '荡秋千/摇摆',
  swim: '游泳', dive: '潜水', fly: '飞', blast: '发射', drive: '驾驶', ride: '骑',
  race: '飞驰/比赛', kick: '踢', throw: '扔', catch: '接住', push: '推/踩', pull: '拉',
  hold: '拿着', carry: '携带', bring: '带来', take: '拿/带', give: '给', put: '放',
  get: '得到', keep: '保持', save: '保存/拯救', help: '帮助', work: '工作/起作用',
  use: '使用', try: '试试', want: '想要', like: '喜欢', love: '爱/很喜欢', need: '需要',
  know: '知道', think: '认为/想', wonder: '好奇/想知道', understand: '理解/听懂',
  remember: '记住', forget: '忘记', pick: '挑选', choose: '选择', win: '赢', score: '得分',
  live: '居住', stay: '保持/待在', go: '去', come: '来', sit: '坐', stand: '站',
  sleep: '睡觉', wake: '醒来', hug: '拥抱', wave: '挥手', clap: '拍手', dance: '跳舞',
  spin: '旋转', float: '飘浮', spray: '喷洒', ring: '按响', strum: '拨弦', click: '咔嚓/点击',
  explore: '探索', travel: '旅行', knock: '敲门', rattle: '咔哒作响', shake: '摇晃',
  count: '倒数/数数', start: '开始', finish: '完成', stop: '停止', wait: '等待',
};

const IRREGULAR = {
  ate: 'eat', eaten: 'eat', drank: 'drink', drunk: 'drink', flew: 'fly', flown: 'fly',
  swam: 'swim', swum: 'swim', ran: 'run', went: 'go', gone: 'go', came: 'come',
  saw: 'see', seen: 'see', heard: 'hear', said: 'say', told: 'tell', gave: 'give',
  given: 'give', took: 'take', taken: 'take', made: 'make', built: 'build',
  found: 'find', hid: 'hide', hidden: 'hide', got: 'get', had: 'have', won: 'win',
  thought: 'think', knew: 'know', felt: 'feel', sat: 'sit', stood: 'stand',
  slept: 'sleep', rode: 'ride', drove: 'drive', threw: 'throw', caught: 'catch',
  bigger: 'big', biggest: 'big', smaller: 'small', smallest: 'small',
  taller: 'tall', tallest: 'tall', faster: 'fast', fastest: 'fast',
  slower: 'slow', slowest: 'slow', happier: 'happy', happiest: 'happy',
  funnier: 'funny', cutest: 'cute', sweeter: 'sweet', sweeter: 'sweet',
  mice: 'mouse', children: 'child', teeth: 'teeth', feet: 'feet', leaves: 'leaves',
};

export function lookupWord(raw) {
  const clean = String(raw || '').trim().toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  if (!clean) return null;
  if (DICT[clean]) return {word: clean, zh: DICT[clean]};
  if (IRREGULAR[clean] && DICT[IRREGULAR[clean]]) {
    return {word: clean, base: IRREGULAR[clean], zh: DICT[IRREGULAR[clean]]};
  }
  // Try common suffixes: -s, -es, -ies, -ed, -ing, -er, -est
  const candidates = [];
  if (clean.endsWith("'s")) candidates.push(clean.slice(0, -2));
  if (clean.endsWith('ies') && clean.length > 4) candidates.push(clean.slice(0, -3) + 'y');
  if (clean.endsWith('es') && clean.length > 3) candidates.push(clean.slice(0, -2));
  if (clean.endsWith('s') && clean.length > 2) candidates.push(clean.slice(0, -1));
  if (clean.endsWith('ied') && clean.length > 4) candidates.push(clean.slice(0, -3) + 'y');
  if (clean.endsWith('ed') && clean.length > 3) {
    candidates.push(clean.slice(0, -2), clean.slice(0, -1));
    if (clean.length > 5 && clean[clean.length - 3] === clean[clean.length - 4]) {
      candidates.push(clean.slice(0, -3));
    }
  }
  if (clean.endsWith('ing') && clean.length > 4) {
    const stem = clean.slice(0, -3);
    candidates.push(stem, stem + 'e');
    if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      candidates.push(stem.slice(0, -1));
    }
  }
  for (const c of candidates) {
    if (DICT[c]) return {word: clean, base: c, zh: DICT[c]};
  }
  return {word: clean, zh: null};
}

export function tokenizeSentence(text) {
  // Split into clickable word tokens and non-word punctuation/whitespace
  const tokens = [];
  const re = /([A-Za-z]+(?:'[A-Za-z]+)?)|([^A-Za-z]+)/g;
  let m;
  while ((m = re.exec(String(text || ''))) !== null) {
    if (m[1]) tokens.push({type: 'word', text: m[1]});
    else if (m[2]) tokens.push({type: 'sep', text: m[2]});
  }
  return tokens;
}

export function speakWordSlow(word) {
  try {
    if (typeof window === 'undefined' || !window.speechSynthesis) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-US';
    u.rate = 0.82;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}
