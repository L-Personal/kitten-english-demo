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

  // Extra kid-chat, nature, school, feelings, adjectives & daily words
  crunchy: '脆脆的', chewy: '有嚼劲的', creamy: '奶油般的', sticky: '黏黏的', yummy: '好吃的',
  spicy: '辣的', bitter: '苦的', delicious: '美味的', hungry: '饿的', starve: '饿极了',
  exciting: '令人兴奋的', interesting: '有趣的', boring: '无聊的', tricky: '有点难/狡猾的',
  easy: '简单的', simple: '简单的', difficult: '困难的', loud: '大声的', quiet: '安静的',
  noisy: '吵闹的', gentle: '温柔的', wild: '野生的/狂野的', gentle: '温柔的', tiny: '极小的',
  enormous: '巨大的', invisible: '隐形的', colorful: '五彩缤纷的', striped: '带条纹的',
  spotted: '带斑点的', furry: '毛茸茸的', scaly: '带鳞片的', slimy: '滑溜溜的',
  bouncy: '有弹性的', sparkly: '闪闪发光的', glowing: '发光的', wooden: '木制的',
  plastic: '塑料的', rubber: '橡胶的', paper: '纸', stone: '石头', rock: '岩石',
  sand: '沙子', mud: '泥巴', ice: '冰块', fire: '火焰', smoke: '烟雾', bubble: '泡泡',
  bubblegum: '泡泡糖', lollipop: '棒棒糖', popcorn: '爆米花', donut: '甜甜圈', pancake: '煎饼',
  waffle: '华夫饼', french: '法式的', fries: '薯条', hotdog: '热狗', sausage: '香肠',
  dumpling: '饺子', sushi: '寿司', steak: '牛排', salad: '沙拉', corn: '玉米',
  potato: '土豆', tomato: '西红柿', cucumber: '黄瓜', broccoli: '西兰花', mushroom: '蘑菇',
  pumpkin: '南瓜', cherry: '樱桃', pineapple: '菠萝', coconut: '椰子', kiwi: '猕猴桃',
  blueberry: '蓝莓', honey: '蜂蜜', jam: '果酱', butter: '黄油', sugar: '糖', salt: '盐',
  spoon: '勺子', fork: '叉子', knife: '刀子', straw: '吸管', bottle: '瓶子',
  whale: '鲸鱼', dolphin: '海豚', octopus: '章鱼', crab: '螃蟹', starfish: '海星',
  jellyfish: '水母', seal: '海豹', polar: '极地的', kangaroo: '袋鼠', koala: '考拉',
  hippo: '河马', rhino: '犀牛', crocodile: '鳄鱼', alligator: '短吻鳄', camel: '骆驼',
  deer: '小鹿', squirrel: '松鼠', hedgehog: '刺猬', owl: '猫头鹰', eagle: '老鹰',
  parrot: '鹦鹉', flamingo: '火烈鸟', swan: '天鹅', peacock: '孔雀', ladybug: '瓢虫',
  caterpillar: '毛毛虫', snail: '蜗牛', frog: '青蛙', lizard: '蜥蜴', unicorn: '独角兽',
  monster: '小怪兽', alien: '外星人', ghost: '小幽灵', pirate: '海盗', princess: '公主',
  prince: '王子', knight: '骑士', wizard: '魔法师', witch: '女巫', fairy: '小仙女',
  giant: '巨人', hero: '英雄', villain: '反派', ninja: '忍者', captain: '船长/队长',
  pilot: '飞行员', doctor: '医生', teacher: '老师', student: '学生', classmate: '同学',
  parent: '父母', brother: '哥哥/弟弟', sister: '姐姐/妹妹', baby: '小宝宝', family: '家庭',
  classroom: '教室', homework: '作业', desk: '课桌', chair: '椅子', pencil: '铅笔',
  pen: '钢笔', eraser: '橡皮', ruler: '尺子', crayon: '蜡笔', backpack: '书包',
  notebook: '笔记本', library: '图书馆', playground: '操场', slide: '滑梯', seesaw: '跷跷板',
  pool: '游泳池', beach: '海滩', island: '小岛', mountain: '高山', hill: '小山丘',
  volcano: '火山', cave: '山洞', castle: '城堡', bridge: '桥', tower: '高塔',
  zoo: '动物园', farm: '农场', garden: '花园', museum: '博物馆', cinema: '电影院',
  restaurant: '餐厅', supermarket: '超市', hospital: '医院', airport: '机场', station: '车站',
  galaxy: '星系', universe: '宇宙', earth: '地球', mars: '火星', comet: '彗星',
  meteor: '流星', telescope: '望远镜', satellite: '卫星', helmet: '头盔', shield: '盾牌',
  sword: '宝剑', wand: '魔法棒', crown: '皇冠', diamond: '钻石', coin: '金币',
  key: '钥匙', map: '地图', compass: '指南针', flashlight: '手电筒', tent: '帐篷',
  kite: '风筝', balloon: '气球', skateboard: '滑板', scooter: '滑板车', roller: '滚轮',
  puzzle: '拼图', block: '积木', doll: '娃娃', drum: '鼓', piano: '钢琴', violin: '小提琴',
  flute: '长笛', trumpet: '小号', microphone: '麦克风', headphone: '耳机', screen: '屏幕',
  computer: '电脑', phone: '手机', tablet: '平板电脑', clock: '时钟', watch: '手表',
  mirror: '镜子', pillow: '枕头', blanket: '毯子', towel: '毛巾', toothbrush: '牙刷',
  soap: '肥皂', shampoo: '洗发水', jacket: '夹克', coat: '外套', shirt: '衬衫',
  pants: '裤子', dress: '连衣裙', skirt: '短裙', sock: '袜子', boot: '靴子',
  glasses: '眼镜', scarf: '围巾', glove: '手套', pocket: '口袋', zipper: '拉链',
  morning: '早晨', afternoon: '下午', evening: '傍晚', midnight: '午夜', weekend: '周末',
  holiday: '假期', spring: '春天', autumn: '秋天', fall: '秋天/掉落', weather: '天气',
  thunder: '雷声', lightning: '闪电', storm: '暴风雨', fog: '大雾', puddle: '水坑',
  imagine: '想象', pretend: '假装', invent: '发明', discover: '发现', create: '创造',
  collect: '收集', trade: '交换', chase: '追逐', escape: '逃跑', protect: '保护',
  attack: '攻击', defend: '防守', dodge: '躲闪', sneaky: '悄悄的', peek: '偷看',
  tiptoe: '踮着脚走', wiggle: '扭动', bounce: '弹跳', splash: '溅水', crash: '撞击',
  zoom: '嗖地飞驰', whoosh: '呼啸声', ding: '叮咚声', crunch: '嘎吱嚼', munch: '大口嚼',
  gulp: '大口喝', sip: '小口抿', sniff: '闻一闻', sneeze: '打喷嚏', yawn: '打哈欠',
  stretch: '伸懒腰', tickle: '挠痒痒', wink: '眨眼', nod: '点头', point: '指着',
  grab: '抓住', drop: '掉落', lift: '举起', carry: '搬运', wrap: '包起来',
  unwrap: '拆开', fold: '折叠', cut: '剪/切', glue: '粘上', mix: '混合',
  stir: '搅拌', pour: '倒', wash: '洗', clean: '打扫/干净', fix: '修理',
  break: '弄坏', grow: '长大/生长', shrink: '变小', change: '改变', turn: '转身/轮到',
  follow: '跟随', lead: '带领', race: '赛跑', pass: '传递', shoot: '射门/发射',
  block: '挡住/积木', level: '关卡/等级', boss: '大Boss', skin: '皮肤/果皮', craft: '合成/手工',
  mine: '挖矿/我的', survive: '生存', build: '建造', team: '团队', match: '比赛',
  champion: '冠军', trophy: '奖杯', medal: '奖牌', secret: '秘密', mystery: '谜团',
  wonder: '想知道', curious: '好奇的', brave: '勇敢的', kind: '善良的', polite: '有礼貌的',
  awesome: '超棒的', fantastic: '极好的', brilliant: '聪明的/极好的', incredible: '不可思议的',
  favorite: '最喜欢的', special: '特别的', weird: '奇特的', silly: '逗趣的', cozy: '温暖舒适的',
  actually: '其实', really: '真的', maybe: '也许', probably: '可能', definitely: '绝对/肯定',
  almost: '几乎', already: '已经', still: '仍然', yet: '还', ever: '曾经',
  never: '从不', always: '总是', usually: '通常', sometimes: '有时候', often: '经常',
  quickly: '快速地', slowly: '慢慢地', quietly: '安静地', loudly: '大声地', carefully: '小心地',
  happily: '开心地', softly: '轻轻地', gently: '温柔地', suddenly: '突然', finally: '终于',
  actually: '实际上', instead: '而是', though: '虽然', while: '当…时候', until: '直到',
  during: '在…期间', without: '没有', something: '某个东西', anything: '任何东西', nothing: '没有什么',
  everything: '所有东西', someone: '某个人', everyone: '每个人', nobody: '没有人', somewhere: '某个地方',
  anywhere: '任何地方', everywhere: '到处',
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
  if (clean.endsWith('ly') && clean.length > 4) {
    candidates.push(clean.slice(0, -2));
    if (clean.endsWith('ily')) candidates.push(clean.slice(0, -3) + 'y');
  }
  if (clean.endsWith('er') && clean.length > 4) candidates.push(clean.slice(0, -2), clean.slice(0, -1));
  if (clean.endsWith('est') && clean.length > 5) candidates.push(clean.slice(0, -3), clean.slice(0, -2));
  for (const c of candidates) {
    if (DICT[c]) return {word: clean, base: c, zh: DICT[c]};
  }
  return {word: clean, zh: null};
}

const onlineCache = new Map();

export async function lookupWordOnline(word) {
  const clean = String(word || '').trim().toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  if (!clean) return null;
  if (onlineCache.has(clean)) return onlineCache.get(clean);
  try {
    const resp = await fetch(`/api/dict?w=${encodeURIComponent(clean)}`);
    if (!resp.ok) return null;
    const data = await resp.json();
    const zh = typeof data?.zh === 'string' && data.zh.trim() ? data.zh.trim() : null;
    if (zh) onlineCache.set(clean, zh);
    return zh;
  } catch {
    return null;
  }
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

const audioBufCache = new Map();

// Safe pronunciation playback via WebAudio decodeAudioData on the shared AudioContext.
// NEVER uses window.speechSynthesis, because iOS Safari speechSynthesis hijacks AVAudioSession
// and permanently mutes the live WebRTC microphone track!
export async function playWordAudio(word, audioCtx) {
  const clean = String(word || '').trim().toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  if (!clean || !audioCtx) return false;
  try {
    if (audioCtx.state === 'suspended') await audioCtx.resume();
    let decoded = audioBufCache.get(clean);
    if (!decoded) {
      const resp = await fetch(`/api/dict?w=${encodeURIComponent(clean)}&audio=1`);
      if (!resp.ok) return false;
      const arr = await resp.arrayBuffer();
      decoded = await audioCtx.decodeAudioData(arr.slice(0));
      audioBufCache.set(clean, decoded);
    }
    const src = audioCtx.createBufferSource();
    src.buffer = decoded;
    src.playbackRate.value = 0.92;
    src.connect(audioCtx.destination);
    src.start(0);
    return true;
  } catch {
    return false;
  }
}
