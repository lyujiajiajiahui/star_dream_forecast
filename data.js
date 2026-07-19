(function () {
  const tarotDeck = [
    {
      id: 0,
      name: 'The Fool',
      nameCN: '愚人',
      roman: '0',
      keywords: {
        upright: ['新开始', '纯真', '冒险', '自由', '潜力'],
        reversed: ['鲁莽', '疏忽', '不切实际', '停滞', '盲目'],
      },
      meaning: {
        upright: '愚人像一扇刚刚打开的门，提醒你放下预设，允许未知进入生活。现在最重要的不是把一切想清楚，而是承认自己已经站在新的起点。',
        reversed: '逆位的愚人像是在轻轻拦你一下。你也许太着急，或者只看见了自由的诱惑，却没认真看脚下的路。先稳住节奏，再决定要不要往前跳。',
      },
      element: '风',
      planet: '天王星',
      symbol: 'circle-cross',
    },
    {
      id: 1,
      name: 'The Magician',
      nameCN: '魔术师',
      roman: 'I',
      keywords: {
        upright: ['创造力', '意志力', '显化', '专注', '行动'],
        reversed: ['欺骗', '操控', '力量滥用', '错失良机', '缺乏方向'],
      },
      meaning: {
        upright: '魔术师出现时，通常说明资源已经在你手里。你缺的不是能力，而是把想法真正落地的那一下。只要开始，局面就会变。',
        reversed: '逆位的魔术师提醒你，不要把精力耗在表面的花招上。现在更值得做的是核对动机、理清优先级，别让分散和怀疑削弱了原本的力量。',
      },
      element: '风',
      planet: '水星',
      symbol: 'lemniscate',
    },
    {
      id: 2,
      name: 'The High Priestess',
      nameCN: '女祭司',
      roman: 'II',
      keywords: {
        upright: ['直觉', '潜意识', '智慧', '神秘', '内在声音'],
        reversed: ['孤立', '表面化', '压抑直觉', '秘密暴露', '拒绝倾听'],
      },
      meaning: {
        upright: '女祭司像夜色中的一盏灯，她不催你行动，而是提醒你先安静下来。有些答案不能靠追问得到，只能在放慢之后自己浮现。',
        reversed: '逆位时，她更像在问你：你是不是太依赖外部意见了？如果你一直绕开自己的真实感受，再多建议也只会让你更乱。',
      },
      element: '水',
      planet: '月亮',
      symbol: 'crescent-moon',
    },
    {
      id: 3,
      name: 'The Empress',
      nameCN: '皇后',
      roman: 'III',
      keywords: {
        upright: ['丰饶', '母性', '创造力', '自然', '感官愉悦'],
        reversed: ['贫瘠', '依赖', '创造力阻塞', '过度放纵', '忽视自我'],
      },
      meaning: {
        upright: '皇后让人想起被滋养、被接住、被允许舒展的状态。她出现时，往往是在提醒你照顾身体、感受、创造力，以及那些真正让你活过来的东西。',
        reversed: '逆位时，这张牌常常提示你正在过度付出，或者长期忽略自己的感受。先把自己照顾好，并不是自私，而是恢复生命力。',
      },
      element: '土',
      planet: '金星',
      symbol: 'venus',
    },
    {
      id: 4,
      name: 'The Emperor',
      nameCN: '皇帝',
      roman: 'IV',
      keywords: {
        upright: ['权威', '结构', '秩序', '父性', '掌控'],
        reversed: ['专制', '僵化', '失控', '父权阴影', '缺乏纪律'],
      },
      meaning: {
        upright: '皇帝代表边界、秩序和成熟的承担。不是让你变得冷硬，而是提醒你：有些事情需要规则，需要清楚地站稳自己的位置。',
        reversed: '逆位时，这股力量可能变成控制、僵化，或者完全失去边界。你也许不是缺力量，而是缺一种更健康的使用方式。',
      },
      element: '火',
      planet: '火星',
      symbol: 'ram-horns',
    },
    {
      id: 5,
      name: 'The Hierophant',
      nameCN: '教皇',
      roman: 'V',
      keywords: {
        upright: ['传统', '信仰', '教育', '精神指引', '群体归属'],
        reversed: ['反叛', '非正统', '教条主义', '个人信仰', '打破规则'],
      },
      meaning: {
        upright: '教皇提醒你，不必每次都独自摸索。这个阶段适合向成熟经验靠近，从传统、体系或前人经验里借一束光。',
        reversed: '逆位时，它又像是在提醒你：别把规则当成真理本身。真正适合你的那条路，可能要比标准答案更个人化。',
      },
      element: '土',
      planet: '木星',
      symbol: 'triple-crown',
    },
    {
      id: 6,
      name: 'The Lovers',
      nameCN: '恋人',
      roman: 'VI',
      keywords: {
        upright: ['爱情', '选择', '和谐', '价值观', '结合'],
        reversed: ['不和谐', '错误选择', '失衡', '自我分裂', '诱惑'],
      },
      meaning: {
        upright: '恋人牌谈的不只是关系，更是选择时是否忠于自己。眼前的议题也许看起来是关于别人，其实更像是在问：你要不要站回自己的价值里。',
        reversed: '逆位时，常常意味着关系、欲望和价值观没有对齐。你可能表面答应了什么，心里却始终不认同，于是产生持续的拉扯。',
      },
      element: '风',
      planet: '水星',
      symbol: 'six-pointed-star',
    },
    {
      id: 7,
      name: 'The Chariot',
      nameCN: '战车',
      roman: 'VII',
      keywords: {
        upright: ['意志力', '决心', '胜利', '控制', '前进'],
        reversed: ['失控', '侵略性', '缺乏方向', '挫败', '内耗'],
      },
      meaning: {
        upright: '战车是在说，你现在并不是没有力量，而是需要把散开的力量重新握回手里。目标越明确，推进感越强。',
        reversed: '逆位常常对应内耗和失控。你也许正在很用力地往前冲，但内部并不一致，所以越努力越疲惫。',
      },
      element: '水',
      planet: '月亮',
      symbol: 'star-crown',
    },
    {
      id: 8,
      name: 'Strength',
      nameCN: '力量',
      roman: 'VIII',
      keywords: {
        upright: ['勇气', '耐心', '内在力量', '温柔', '自控'],
        reversed: ['软弱', '怀疑', '焦躁', '压抑', '失控的情绪'],
      },
      meaning: {
        upright: '力量牌强调的不是硬撑，而是用柔软驯服失控的部分。真正厉害的人，不是没有情绪，而是能稳稳抱住自己的情绪。',
        reversed: '逆位时，你可能在过度压抑，也可能在情绪里被带着走。试着少一点硬碰硬，多一点温和的自我接触。',
      },
      element: '火',
      planet: '太阳',
      symbol: 'lemniscate',
    },
    {
      id: 9,
      name: 'The Hermit',
      nameCN: '隐者',
      roman: 'IX',
      keywords: {
        upright: ['独处', '内省', '智慧', '指引', '寻找真理'],
        reversed: ['孤独', '隔绝', '迷失', '拒绝帮助', '退缩'],
      },
      meaning: {
        upright: '隐者出现时，世界会安静一点。你可能需要暂时退出外界的噪音，把注意力收回来，重新听见自己真正的判断。',
        reversed: '逆位时，独处可能已经变成隔绝。你不是必须一个人扛完所有事，适当求助并不会削弱你的成熟。',
      },
      element: '土',
      planet: '水星',
      symbol: 'lantern-star',
    },
    {
      id: 10,
      name: 'Wheel of Fortune',
      nameCN: '命运之轮',
      roman: 'X',
      keywords: {
        upright: ['命运', '转折点', '周期', '机遇', '业力'],
        reversed: ['阻力', '停滞', '抗拒改变', '错失良机', '循环反复'],
      },
      meaning: {
        upright: '命运之轮提醒你，事情正在转向。眼前的变化未必完全可控，但它往往带来新的入口。关键不是抓牢旧节奏，而是学会顺势调整。',
        reversed: '逆位时，常常说明你知道该变了，却还在抓着旧循环不放。真正让人困住的，不只是外部局面，也是不愿松手的内部习惯。',
      },
      element: '火',
      planet: '木星',
      symbol: 'wheel-spokes',
    },
    {
      id: 11,
      name: 'Justice',
      nameCN: '正义',
      roman: 'XI',
      keywords: {
        upright: ['公正', '因果', '责任', '真理', '平衡'],
        reversed: ['不公', '逃避责任', '偏颇', '不诚实', '失衡'],
      },
      meaning: {
        upright: '正义牌像是在请你把事情看清楚。感受当然重要，但真相也很重要。这个阶段，越诚实，越容易脱离混乱。',
        reversed: '逆位时，你可能在回避某个不舒服的事实，或者对自己太苛刻、对别人又太宽松。失衡久了，内心自然会不安。',
      },
      element: '风',
      planet: '金星',
      symbol: 'balanced-scales',
    },
    {
      id: 12,
      name: 'The Hanged Man',
      nameCN: '倒吊人',
      roman: 'XII',
      keywords: {
        upright: ['牺牲', '新视角', '放手', '等待', '顿悟'],
        reversed: ['抗拒', '停滞', '无意义的牺牲', '固执', '逃避'],
      },
      meaning: {
        upright: '倒吊人不是失败，而是暂停。你现在也许暂时不能推进，却能借这个停住的时刻换一个角度重新理解自己。',
        reversed: '逆位说明你已经卡住很久了。问题不一定是外部不动，而是你仍然在用旧方式逼自己得到新答案。',
      },
      element: '水',
      planet: '海王星',
      symbol: 'tree-of-life',
    },
    {
      id: 13,
      name: 'Death',
      nameCN: '死神',
      roman: 'XIII',
      keywords: {
        upright: ['结束', '转化', '重生', '释放', '必然的改变'],
        reversed: ['抗拒结束', '停滞', '恐惧改变', '残留的过去', '拖延'],
      },
      meaning: {
        upright: '死神谈的不是灾难，而是更新。旧阶段已经走到尽头，真正折磨人的往往不是结束本身，而是明知该结束还迟迟不肯放手。',
        reversed: '逆位更像一段拖延已久的告别。你心里知道某种模式已经没有生命力了，只是还舍不得松开。',
      },
      element: '水',
      planet: '冥王星',
      symbol: 'white-rose',
    },
    {
      id: 14,
      name: 'Temperance',
      nameCN: '节制',
      roman: 'XIV',
      keywords: {
        upright: ['平衡', '调和', '耐心', '中庸', '炼金'],
        reversed: ['极端', '失衡', '过度', '焦躁', '缺乏调和'],
      },
      meaning: {
        upright: '节制说明你需要的不是更猛，而是更稳。把对立的部分一点点调和起来，结果往往比直接二选一更适合现在的你。',
        reversed: '逆位时，你可能已经在某个情绪或节奏里偏得太远了。先别继续放大，试着回到身体和呼吸，慢慢找回中线。',
      },
      element: '火',
      planet: '木星',
      symbol: 'flowing-cups',
    },
    {
      id: 15,
      name: 'The Devil',
      nameCN: '恶魔',
      roman: 'XV',
      keywords: {
        upright: ['束缚', '欲望', '物质主义', '上瘾', '阴影'],
        reversed: ['解放', '挣脱枷锁', '直面阴影', '觉知', '改变'],
      },
      meaning: {
        upright: '恶魔牌会把你不愿承认的执念、依赖和欲望照亮。最可怕的不是它们存在，而是你一直假装它们不存在。',
        reversed: '逆位说明你已经开始觉察某种束缚。虽然不一定一下就能挣开，但只要看清它，解放就已经开始了。',
      },
      element: '土',
      planet: '土星',
      symbol: 'inverted-pentagram',
    },
    {
      id: 16,
      name: 'The Tower',
      nameCN: '塔',
      roman: 'XVI',
      keywords: {
        upright: ['突变', '崩塌', '觉醒', '解放', '真相'],
        reversed: ['延迟爆发', '内在崩塌', '抗拒觉醒', '逃避真相', '渐进变化'],
      },
      meaning: {
        upright: '塔牌像突如其来的雷。它不一定舒服，却经常是真相最直接的进入方式。倒下的不是你，而是那些已经不再稳固的结构。',
        reversed: '逆位说明变化早就在发生了，只是还没彻底显形。与其被动等它炸开，不如主动拆掉那部分早已失效的旧框架。',
      },
      element: '火',
      planet: '火星',
      symbol: 'lightning-tower',
    },
    {
      id: 17,
      name: 'The Star',
      nameCN: '星星',
      roman: 'XVII',
      keywords: {
        upright: ['希望', '灵感', '宁静', '信心', '宇宙指引'],
        reversed: ['绝望', '缺乏信心', '灵感枯竭', '迷失', '拒绝希望'],
      },
      meaning: {
        upright: '星星牌是风暴之后的空气。它不会马上替你解决一切，但会让你重新相信，事情是可以一点点变好的。',
        reversed: '逆位时，希望感变弱了。你可能太久没有休息，也太久没有被温柔对待，所以才会觉得光好像不见了。',
      },
      element: '风',
      planet: '天王星',
      symbol: 'eight-pointed-star',
    },
    {
      id: 18,
      name: 'The Moon',
      nameCN: '月亮',
      roman: 'XVIII',
      keywords: {
        upright: ['幻觉', '恐惧', '潜意识', '直觉', '未知旅程'],
        reversed: ['迷雾散去', '真相浮现', '释放焦虑', '混乱结束', '梦境清晰'],
      },
      meaning: {
        upright: '月亮牌常常对应看不清、说不准、却又非常有感觉的阶段。你并不是疯了，只是理性还没跟上潜意识正在发生的变化。',
        reversed: '逆位说明迷雾正在慢慢散。曾经把你困住的担忧，也许并没有你想象中那么牢固，真相已经在浮上来了。',
      },
      element: '水',
      planet: '月亮',
      symbol: 'crescent-towers',
    },
    {
      id: 19,
      name: 'The Sun',
      nameCN: '太阳',
      roman: 'XIX',
      keywords: {
        upright: ['喜悦', '活力', '成功', '纯真', '生命力'],
        reversed: ['短暂阴霾', '延迟快乐', '过度乐观', '隐藏阴影', '恢复中'],
      },
      meaning: {
        upright: '太阳带来的是非常直接的生命感。你会更清楚自己在为什么发光，也更愿意把真实状态坦然地放到阳光下。',
        reversed: '逆位不是没有光，而是光暂时被云挡住了。先别急着怀疑自己，也许你只是太累了。',
      },
      element: '火',
      planet: '太阳',
      symbol: 'radiant-sun',
    },
    {
      id: 20,
      name: 'Judgement',
      nameCN: '审判',
      roman: 'XX',
      keywords: {
        upright: ['觉醒', '重生', '清算', '宽恕', '召唤'],
        reversed: ['自我审判', '拒绝召唤', '逃避责任', '无法宽恕', '未完成课题'],
      },
      meaning: {
        upright: '审判像一声清晰的召唤。你可能已经走到了不能再装作没听见的阶段，某个更真实的自己正要求被看见。',
        reversed: '逆位时，最重的负担往往来自你对自己的苛责。不是事情不能翻篇，而是你还没允许自己真的放过自己。',
      },
      element: '火',
      planet: '冥王星',
      symbol: 'angel-trumpet',
    },
    {
      id: 21,
      name: 'The World',
      nameCN: '世界',
      roman: 'XXI',
      keywords: {
        upright: ['完成', '圆满', '成就', '整合', '宇宙意识'],
        reversed: ['未完成循环', '缺乏收尾', '最后努力', '终点徘徊', '整合不足'],
      },
      meaning: {
        upright: '世界牌意味着一个阶段真正完成了。你并不是突然变强，而是在一轮轮经历里慢慢长成了现在这个更完整的自己。',
        reversed: '逆位时，你也许已经走得很远，却总觉得还差一点。先别急着否定自己的过程，有时最后的收尾本来就最需要耐心。',
      },
      element: '土',
      planet: '土星',
      symbol: 'laurel-wreath',
    },
  ]

  const dreamSymbols = [
    { id: 'water', name: '水', category: '自然', meanings: ['情绪流动', '净化', '潜意识'], psychology: '水常常对应情绪状态。清澈的水更像被允许流动的感受，浑浊或汹涌的水则更像内心已经积压到快要漫出来的情绪。', aliases: ['海水', '河水', '湖水'] },
    { id: 'fire', name: '火', category: '自然', meanings: ['激情', '破坏', '转化'], psychology: '火代表生命能量与冲动。可控的火偏向创造力，失控的火则常常和压抑已久的愤怒、欲望或变化压力有关。', aliases: ['火焰'] },
    { id: 'wind', name: '风', category: '自然', meanings: ['变化', '讯息', '不稳定'], psychology: '风像是无形却真实存在的力量。它常常说明环境在变，或者你心里已经感受到某种变化将近。', aliases: [] },
    { id: 'mountain', name: '山', category: '自然', meanings: ['目标', '障碍', '根基'], psychology: '山既代表挑战，也代表高度与支撑。梦里出现山，常常说明你正在面对一个不能绕开的现实课题。', aliases: ['高山'] },
    { id: 'forest', name: '森林', category: '自然', meanings: ['未知', '迷失', '探索'], psychology: '森林在梦里像潜意识的深处。你越往里走，越可能碰见那些白天不愿碰的感受和记忆。', aliases: ['树林'] },
    { id: 'ocean', name: '海洋', category: '自然', meanings: ['集体潜意识', '情绪深度', '包容'], psychology: '海洋比普通的水更深，也更难完全掌控。它常和无法一次说清的情绪、巨大的人生感受，以及想被容纳的需要有关。', aliases: ['大海', '海'] },
    { id: 'sky', name: '天空', category: '自然', meanings: ['理想', '自由', '视野'], psychology: '天空代表你对更大空间的想象。仰望它的时候，通常也在仰望自己尚未展开的部分。', aliases: [] },
    { id: 'rain', name: '雨', category: '自然', meanings: ['释放', '悲伤', '滋养'], psychology: '雨常常像情绪的出口。尤其是细雨和暴雨，会分别对应克制的情绪表达和压抑后的决堤。', aliases: ['下雨', '暴雨'] },
    { id: 'snow', name: '雪', category: '自然', meanings: ['冻结', '纯净', '隔离'], psychology: '雪既可能是洁净，也可能是情感冻结。梦到雪时，往往要看你在梦里的体感是安静还是寒冷。', aliases: [] },
    { id: 'sun', name: '太阳', category: '自然', meanings: ['意识', '生命力', '照亮'], psychology: '太阳代表清晰、自信和生命能量。它出现时，常常在提示某个问题已经到了适合被看清的时候。', aliases: [] },
    { id: 'moon', name: '月亮', category: '自然', meanings: ['直觉', '隐秘', '阴性情绪'], psychology: '月亮像潜意识的镜面，常和模糊、预感、说不清但很真实的感受联系在一起。', aliases: [] },
    { id: 'stars', name: '星星', category: '自然', meanings: ['希望', '指引', '远方'], psychology: '星星在梦里经常意味着某种还没完全落地，但已经足够支撑你继续走下去的希望。', aliases: [] },
    { id: 'snake', name: '蛇', category: '动物', meanings: ['转化', '危险', '本能'], psychology: '蛇往往和本能、戒备、蜕变有关。它既可能是警报，也可能是生命要换皮之前出现的信号。', aliases: [] },
    { id: 'bird', name: '鸟', category: '动物', meanings: ['自由', '讯息', '离开'], psychology: '鸟偏向轻盈和向外。它可能说明你想挣脱、想飞走，也可能意味着内心在等一个消息。', aliases: [] },
    { id: 'cat', name: '猫', category: '动物', meanings: ['独立', '直觉', '边界'], psychology: '猫更像细腻的边界感。梦到猫时，常在提示你：你的感受其实已经给出答案，只是你还没完全相信它。', aliases: [] },
    { id: 'dog', name: '狗', category: '动物', meanings: ['忠诚', '保护', '本能'], psychology: '狗会把关系中的忠诚、依赖、安全与警觉放大。它友善或凶猛，通常对应你对身边关系的身体感受。', aliases: [] },
    { id: 'horse', name: '马', category: '动物', meanings: ['驱动力', '自由', '前进'], psychology: '马代表推动力和本能意志。梦到奔跑的马，常和你强烈的行动冲动或生命力恢复有关。', aliases: [] },
    { id: 'fish', name: '鱼', category: '动物', meanings: ['潜意识内容', '富足', '灵感'], psychology: '鱼在梦里经常像从更深水域浮上来的内容。它可能是情绪、灵感，也可能是你一直没有说出口的需要。', aliases: [] },
    { id: 'butterfly', name: '蝴蝶', category: '动物', meanings: ['蜕变', '轻盈', '短暂'], psychology: '蝴蝶象征变化已经发生，只是你正在适应新的形态。', aliases: [] },
    { id: 'spider', name: '蜘蛛', category: '动物', meanings: ['编织', '控制', '关系网络'], psychology: '蜘蛛既有创造的一面，也有束缚的一面。它常常出现于你既想掌控、又怕被困住的阶段。', aliases: [] },
    { id: 'wolf', name: '狼', category: '动物', meanings: ['野性', '孤独', '警觉'], psychology: '狼会放大生存本能。它可能象征你不想示弱的部分，也可能象征长期处在防御里的自己。', aliases: [] },
    { id: 'bear', name: '熊', category: '动物', meanings: ['力量', '防御', '保护'], psychology: '熊更像沉重而真实的力量。梦里遇到它，常常和被冒犯后的防御、权威压力、或需要退回去休整有关。', aliases: [] },
    { id: 'dragon', name: '龙', category: '动物', meanings: ['巨大力量', '神秘', '天赋'], psychology: '龙象征很大的生命能量。它可能让人敬畏，也可能让人害怕，关键在于你是否敢承认自己确实拥有某种强大。', aliases: [] },
    { id: 'self', name: '自己', category: '人物', meanings: ['自我观察', '身份状态', '当前心理'], psychology: '梦中看见自己，常常说明你已经开始从旁观视角审视自己的状态。', aliases: ['我'] },
    { id: 'stranger', name: '陌生人', category: '人物', meanings: ['未知自我', '阴影', '新际遇'], psychology: '陌生人常常不是别人，而是你还不熟悉的自己。尤其当对方让你很在意时，更值得留意。', aliases: [] },
    { id: 'mother', name: '母亲', category: '人物', meanings: ['照顾', '依附', '滋养'], psychology: '母亲原型通常会牵出安全感、依赖感、被照顾需求，以及你对温柔和接纳的内部记忆。', aliases: ['妈妈'] },
    { id: 'father', name: '父亲', category: '人物', meanings: ['规则', '权威', '责任'], psychology: '父亲原型常和评价、责任、被要求成熟、以及外部世界的秩序感相关。', aliases: ['爸爸'] },
    { id: 'child', name: '孩子', category: '人物', meanings: ['初心', '脆弱', '未发展潜能'], psychology: '孩子在梦里往往代表你仍然柔软、需要保护、也最有创造力的那部分。', aliases: ['小孩'] },
    { id: 'teacher', name: '老师', category: '人物', meanings: ['评价', '学习', '指导'], psychology: '老师常常对应现实里的考核感，也可能指向你内部那个会不断给自己打分的声音。', aliases: [] },
    { id: 'doctor', name: '医生', category: '人物', meanings: ['修复', '求助', '治愈'], psychology: '医生出现时，多半在提醒你：有些部分需要被照顾，而不是继续硬撑。', aliases: [] },
    { id: 'friend', name: '朋友', category: '人物', meanings: ['支持', '陪伴', '社交关系'], psychology: '朋友会带出你当下对关系中的信任感、连接感以及被理解的期待。', aliases: [] },
    { id: 'enemy', name: '敌人', category: '人物', meanings: ['对抗', '被拒绝部分', '竞争'], psychology: '敌人经常承载你自己不太愿意承认的那部分力量、攻击性或焦虑。', aliases: [] },
    { id: 'lover', name: '恋人', category: '人物', meanings: ['亲密', '欲望', '投射'], psychology: '恋人梦常与亲密关系需求、自我认同和理想化投射有关。', aliases: ['爱人'] },
    { id: 'eyes', name: '眼睛', category: '身体', meanings: ['看见', '真相', '被注视'], psychology: '眼睛对应觉察和真相，也会牵出“我是不是正在被看见”的紧张。', aliases: [] },
    { id: 'hands', name: '手', category: '身体', meanings: ['行动', '掌控', '触碰'], psychology: '手代表行动能力。梦中手的状态，常反映你对自己是否有办法改变现状的判断。', aliases: [] },
    { id: 'hair', name: '头发', category: '身体', meanings: ['形象', '力量', '身份'], psychology: '头发常和自我形象、魅力、以及某种长期缠绕的烦恼感有关。', aliases: [] },
    { id: 'teeth', name: '牙齿', category: '身体', meanings: ['力量', '表达', '自信'], psychology: '牙齿是很典型的焦虑意象，常常和无力、衰老感、形象压力或沟通受阻有关。', aliases: [] },
    { id: 'heart', name: '心脏', category: '身体', meanings: ['情感中心', '爱', '生命感'], psychology: '心脏是很直接的情感核心，它出现时，往往说明这个梦已经碰到你非常真实的感受层。', aliases: ['心'] },
    { id: 'blood', name: '血', category: '身体', meanings: ['生命力', '牺牲', '强烈情绪'], psychology: '血会放大事情的重要性。梦里一旦出现血，通常说明某个议题已经不是轻飘飘的困扰，而是切到了核心。', aliases: ['血液'] },
    { id: 'bones', name: '骨头', category: '身体', meanings: ['支撑', '本质', '结构'], psychology: '骨头偏向最底层的结构问题。它常常在提醒你，真正需要看的不是表面，而是支撑系统本身。', aliases: ['骨骼'] },
    { id: 'feet', name: '脚', category: '身体', meanings: ['立足', '方向', '前进能力'], psychology: '脚和现实感关系很强。梦里脚出问题，常说明你知道该往前，但身体层面并不觉得稳。', aliases: [] },
    { id: 'house', name: '房子', category: '场所', meanings: ['自我结构', '安全感', '内在房间'], psychology: '房子是很典型的“自己”意象。不同房间、明暗、破损程度，往往都在映射你当前的心理结构。', aliases: ['家', '房间'] },
    { id: 'stairs', name: '楼梯', category: '场所', meanings: ['层级', '上升下降', '阶段变化'], psychology: '楼梯通常和心理层次、社会位置、以及是否正在进入新阶段有关。', aliases: [] },
    { id: 'door', name: '门', category: '场所', meanings: ['选择', '边界', '入口'], psychology: '门很像机会与边界的象征。能不能打开，常常比门后面是什么更重要。', aliases: [] },
    { id: 'window', name: '窗户', category: '场所', meanings: ['视野', '观察', '内外连接'], psychology: '窗户是内外世界的接口。它常常说明你正在看、正在想，也在犹豫自己要不要真正走出去。', aliases: ['窗'] },
    { id: 'bridge', name: '桥', category: '场所', meanings: ['过渡', '连接', '跨越'], psychology: '桥表示正在从一个状态过渡到另一个状态。梦里桥稳不稳，直接关系到你对变化的信任程度。', aliases: [] },
    { id: 'school', name: '学校', category: '场所', meanings: ['成长', '评价系统', '旧课题'], psychology: '学校经常不是在说读书本身，而是在说你又一次回到被评价、被比较、被要求表现的情境。', aliases: [] },
    { id: 'hospital', name: '医院', category: '场所', meanings: ['修复', '脆弱', '求助'], psychology: '医院说明某部分已经在发出求救信号。也许不是疾病，而是心理或关系层面的透支。', aliases: [] },
    { id: 'cemetery', name: '墓地', category: '场所', meanings: ['结束', '哀悼', '放下'], psychology: '墓地更像一个需要告别的地方。它不一定是坏兆头，很多时候恰恰意味着某个旧阶段已经该安放好了。', aliases: [] },
    { id: 'elevator', name: '电梯', category: '场所', meanings: ['快速升降', '控制', '地位变化'], psychology: '电梯和失控感很有关，尤其是快速上升或下坠，常常对应现实里节奏太快、自己却还没跟上的状态。', aliases: [] },
    { id: 'basement', name: '地下室', category: '场所', meanings: ['潜意识', '秘密', '压抑内容'], psychology: '地下室往往是被你长期放在底层、不轻易触碰的内容。走进去，通常就是开始面对。', aliases: [] },
    { id: 'labyrinth', name: '迷宫', category: '场所', meanings: ['困惑', '循环', '找出口'], psychology: '迷宫说明你不是没有努力，而是努力常常落在一个重复回圈里。', aliases: [] },
    { id: 'flying', name: '飞行', category: '行为', meanings: ['自由', '超越', '解放'], psychology: '飞行大多和自由、自信、摆脱束缚有关，也可能暗示你想暂时离开现实压力。', aliases: ['飞起来'] },
    { id: 'falling', name: '坠落', category: '行为', meanings: ['失控', '焦虑', '下沉'], psychology: '坠落是经典的失控感表达。现实里一旦出现抓不住、跟不上、稳不住的压力，就很容易通过这种方式进入梦里。', aliases: ['掉下去', '下坠'] },
    { id: 'chased', name: '被追赶', category: '行为', meanings: ['逃避', '压力', '被迫面对'], psychology: '被追赶通常不单纯是恐惧，更像你有一件事已经不能再拖。你越躲，梦里追得越紧。', aliases: ['被追', '逃跑', '跑不动'] },
    { id: 'exam', name: '考试', category: '行为', meanings: ['评价', '准备不足', '自我怀疑'], psychology: '考试梦很少真的是考试，更多是“我是否足够好”的旧焦虑在夜里被重新点亮。', aliases: ['试卷', '考场'] },
    { id: 'late', name: '迟到', category: '行为', meanings: ['来不及', '错过', '节奏焦虑'], psychology: '迟到梦对应的是一种现实层面的追赶感。你心里总像在担心，自己是不是慢了半拍。', aliases: [] },
    { id: 'naked', name: '裸身', category: '行为', meanings: ['暴露', '真实', '羞耻'], psychology: '裸身梦会让脆弱感变得很具体。它往往和害怕被看穿、害怕失去伪装后的不安全有关。', aliases: ['裸体'] },
    { id: 'teeth_falling', name: '牙齿脱落', category: '行为', meanings: ['无力', '衰老焦虑', '表达受阻'], psychology: '牙齿脱落是焦虑感非常典型的表达，尤其和自我形象、无力感、话说不出口有关。', aliases: ['掉牙'] },
    { id: 'wedding', name: '婚礼', category: '行为', meanings: ['承诺', '结合', '新阶段'], psychology: '婚礼常常不只是在说婚姻，而是在说你是否愿意进入一个更正式、更稳定、更有承诺的阶段。', aliases: [] },
    { id: 'driving', name: '开车', category: '行为', meanings: ['掌控方向', '推进', '失控'], psychology: '开车对应你在现实里“我能不能把这段路开下去”的感觉。顺畅与失控，往往就是当前掌控感的直接投影。', aliases: ['驾车'] },
    { id: 'swimming', name: '游泳', category: '行为', meanings: ['在情绪里前进', '探索', '适应'], psychology: '游泳会显示你和情绪的关系。顺着游、逆着游、溺水或漂浮，都很有信息。', aliases: [] },
    { id: 'money', name: '钱', category: '物品', meanings: ['价值感', '资源', '安全'], psychology: '梦里的钱往往在说价值感。得到、失去、数不清，都和“我值不值得”“我够不够”有关。', aliases: ['现金'] },
    { id: 'key', name: '钥匙', category: '物品', meanings: ['答案', '入口', '掌控'], psychology: '钥匙是解法感。它出现时，往往说明你已经隐约知道答案在哪里，只是还没真正去转动那一下。', aliases: [] },
    { id: 'mirror', name: '镜子', category: '物品', meanings: ['自我认知', '真实映照', '外在形象'], psychology: '镜子会把你看向自己的方式放大。你看到的不是客观形象，而是你此刻最在意的自我版本。', aliases: [] },
    { id: 'book', name: '书', category: '物品', meanings: ['知识', '故事', '信息'], psychology: '书经常在说还没被读懂的内容。那可能是现实信息，也可能是你自己。', aliases: [] },
    { id: 'knife', name: '刀', category: '物品', meanings: ['决断', '切割', '冲突'], psychology: '刀意味着分开、结束、切断或防御。梦里它出现时，通常说明你已经碰到一个不能继续含糊下去的点。', aliases: [] },
    { id: 'ring', name: '戒指', category: '物品', meanings: ['承诺', '连接', '循环'], psychology: '戒指常和承诺、关系、归属感有关，也会触发“我要不要被绑定”的复杂感受。', aliases: [] },
    { id: 'clock', name: '钟表', category: '物品', meanings: ['时间焦虑', '节奏', '等待'], psychology: '钟表几乎总和时间压力有关。你看时间的方式，也就是你对人生进度的感受。', aliases: ['时钟'] },
    { id: 'phone', name: '电话', category: '物品', meanings: ['沟通', '联系', '讯息'], psychology: '电话说明你在等、在传递、在想靠近某个回应。打不通尤其值得留意，它常常反映关系中的卡顿。', aliases: ['手机'] },
    { id: 'flower', name: '花', category: '物品', meanings: ['生命力', '美', '情感表达'], psychology: '花是很温柔的意象，但也会提醒你某种美好正在盛开或消逝。', aliases: [] },
    { id: 'crown', name: '王冠', category: '物品', meanings: ['荣誉', '价值感', '负担'], psychology: '王冠不仅代表被看见，也代表随之而来的责任和压力。', aliases: [] },
  ]

  const dreamCategories = ['全部', '自然', '动物', '人物', '身体', '场所', '行为', '物品']

  const dreamEmotionTags = ['恐惧', '焦虑', '喜悦', '悲伤', '平静', '困惑', '愤怒', '渴望', '孤独', '被爱', '自由', '压迫']

  const guidedQuestions = [
    '这个梦最开始是什么场景？你一进入梦里，第一感觉是什么？',
    '梦里最让你忘不掉的画面是什么？是人、地方、动作，还是一句话？',
    '梦里有没有谁让你特别在意？他出现时，你身体是什么感觉？',
    '如果把这个梦浓缩成一句话，它最像在提醒你什么？',
    '梦醒之后，你带着哪一种情绪最久？',
  ]

  const spreadOptions = [
    { type: 'single', label: '单张神谕', desc: '适合想快速看清当下重心的时候', count: 1 },
    { type: 'three', label: '时间之流', desc: '用过去、现在、未来看能量走向', count: 3 },
    { type: 'celtic', label: '简易十字', desc: '适合处理更复杂的局面和拉扯', count: 5 },
  ]

  const spreadPositions = {
    single: ['此刻的核心讯息'],
    three: ['过去的余波', '现在的重心', '接下来的走向'],
    celtic: ['你所在的位置', '真正的阻力', '内心底层动力', '刚刚经历的部分', '更可能靠近的结果'],
  }

  const symbolSvgs = {
    'circle-cross': '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="14" stroke="currentColor" fill="none" stroke-width="1.2"></circle><line x1="24" y1="10" x2="24" y2="38" stroke="currentColor" stroke-width="1"></line><line x1="10" y1="24" x2="38" y2="24" stroke="currentColor" stroke-width="1"></line></svg>',
    lemniscate: '<svg viewBox="0 0 48 48"><path d="M12 24 C12 14 20 14 24 24 C28 14 36 14 36 24 C36 34 28 34 24 24 C20 34 12 34 12 24" stroke="currentColor" fill="none" stroke-width="1.5"></path></svg>',
    'crescent-moon': '<svg viewBox="0 0 48 48"><path d="M28 8 C16 8 16 40 28 40 C24 40 20 32 20 24 C20 16 24 8 28 8" stroke="currentColor" fill="none" stroke-width="1.5"></path></svg>',
    venus: '<svg viewBox="0 0 48 48"><circle cx="24" cy="18" r="10" stroke="currentColor" fill="none" stroke-width="1.2"></circle><line x1="24" y1="28" x2="24" y2="42" stroke="currentColor" stroke-width="1.2"></line><line x1="18" y1="36" x2="30" y2="36" stroke="currentColor" stroke-width="1.2"></line></svg>',
    'ram-horns': '<svg viewBox="0 0 48 48"><path d="M8 32 C8 16 16 12 24 12 C32 12 40 16 40 32" stroke="currentColor" fill="none" stroke-width="1.5"></path><line x1="24" y1="12" x2="24" y2="6" stroke="currentColor" stroke-width="1.2"></line></svg>',
    'triple-crown': '<svg viewBox="0 0 48 48"><line x1="16" y1="16" x2="16" y2="8" stroke="currentColor" stroke-width="1.5"></line><line x1="24" y1="16" x2="24" y2="4" stroke="currentColor" stroke-width="1.5"></line><line x1="32" y1="16" x2="32" y2="8" stroke="currentColor" stroke-width="1.5"></line><path d="M12 16 L36 16 L32 36 L16 36 Z" stroke="currentColor" fill="none" stroke-width="1.2"></path></svg>',
    'six-pointed-star': '<svg viewBox="0 0 48 48"><path d="M24 6 L30 20 L44 20 L32 30 L38 44 L24 34 L10 44 L16 30 L4 20 L18 20 Z" stroke="currentColor" fill="none" stroke-width="1.2"></path></svg>',
    'star-crown': '<svg viewBox="0 0 48 48"><path d="M24 4 L28 18 L42 18 L30 26 L34 40 L24 30 L14 40 L18 26 L6 18 L20 18 Z" stroke="currentColor" fill="none" stroke-width="1.2"></path></svg>',
    'lantern-star': '<svg viewBox="0 0 48 48"><rect x="16" y="8" width="16" height="28" rx="2" stroke="currentColor" fill="none" stroke-width="1.2"></rect><path d="M18 14 L24 20 L30 14" stroke="currentColor" fill="none" stroke-width="1"></path><circle cx="24" cy="28" r="4" stroke="currentColor" fill="none" stroke-width="1"></circle><line x1="24" y1="36" x2="24" y2="42" stroke="currentColor" stroke-width="1"></line></svg>',
    'wheel-spokes': '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16" stroke="currentColor" fill="none" stroke-width="1.2"></circle><circle cx="24" cy="24" r="6" stroke="currentColor" fill="none" stroke-width="1"></circle><line x1="24" y1="8" x2="24" y2="40" stroke="currentColor" stroke-width="1"></line><line x1="8" y1="24" x2="40" y2="24" stroke="currentColor" stroke-width="1"></line></svg>',
    'balanced-scales': '<svg viewBox="0 0 48 48"><line x1="24" y1="6" x2="24" y2="42" stroke="currentColor" stroke-width="1.5"></line><line x1="8" y1="20" x2="40" y2="20" stroke="currentColor" stroke-width="1.2"></line><circle cx="24" cy="4" r="3" stroke="currentColor" fill="none" stroke-width="1"></circle></svg>',
    'tree-of-life': '<svg viewBox="0 0 48 48"><line x1="24" y1="4" x2="24" y2="44" stroke="currentColor" stroke-width="1.5"></line><line x1="16" y1="12" x2="32" y2="12" stroke="currentColor" stroke-width="1"></line><line x1="14" y1="20" x2="34" y2="20" stroke="currentColor" stroke-width="1"></line><line x1="18" y1="28" x2="30" y2="28" stroke="currentColor" stroke-width="1"></line><line x1="12" y1="36" x2="36" y2="36" stroke="currentColor" stroke-width="1"></line></svg>',
    'white-rose': '<svg viewBox="0 0 48 48"><circle cx="24" cy="18" r="8" stroke="currentColor" fill="none" stroke-width="1.2"></circle><path d="M18 14 C20 10 28 10 30 14 C34 16 34 24 30 26" stroke="currentColor" fill="none" stroke-width="1"></path><line x1="24" y1="26" x2="24" y2="44" stroke="currentColor" stroke-width="1.2"></line><line x1="16" y1="36" x2="32" y2="36" stroke="currentColor" stroke-width="1"></line></svg>',
    'flowing-cups': '<svg viewBox="0 0 48 48"><path d="M12 12 Q12 8 16 8 L20 8 Q24 8 24 12 L24 24 Q24 28 20 28 L16 28 Q12 28 12 24 Z" stroke="currentColor" fill="none" stroke-width="1.2"></path><path d="M24 12 Q24 8 28 8 L32 8 Q36 8 36 12 L36 24 Q36 28 32 28 L28 28 Q24 28 24 24 Z" stroke="currentColor" fill="none" stroke-width="1.2"></path><path d="M18 28 Q24 36 30 28" stroke="currentColor" fill="none" stroke-width="1"></path></svg>',
    'inverted-pentagram': '<svg viewBox="0 0 48 48"><path d="M24 8 L28 20 L40 20 L30 28 L34 40 L24 32 L14 40 L18 28 L8 20 L20 20 Z" stroke="currentColor" fill="none" stroke-width="1.5"></path></svg>',
    'lightning-tower': '<svg viewBox="0 0 48 48"><path d="M18 10 L30 10 L28 6 L20 6 Z" stroke="currentColor" fill="none" stroke-width="1"></path><rect x="18" y="10" width="12" height="28" stroke="currentColor" fill="none" stroke-width="1.5"></rect><path d="M26 2 L22 14 L28 14 L24 26" stroke="currentColor" fill="none" stroke-width="1.5"></path></svg>',
    'eight-pointed-star': '<svg viewBox="0 0 48 48"><path d="M24 4 L28 18 L42 18 L30 26 L34 40 L24 30 L14 40 L18 26 L6 18 L20 18 Z" stroke="currentColor" fill="none" stroke-width="1.2"></path><path d="M18 36 Q24 32 30 36" stroke="currentColor" fill="none" stroke-width="1"></path></svg>',
    'crescent-towers': '<svg viewBox="0 0 48 48"><path d="M30 8 C18 8 18 28 30 28 C26 28 22 20 22 14 C22 8 26 8 30 8" stroke="currentColor" fill="none" stroke-width="1.5"></path><path d="M12 32 L16 28 L20 32" stroke="currentColor" fill="none" stroke-width="1"></path><path d="M28 32 L32 28 L36 32" stroke="currentColor" fill="none" stroke-width="1"></path></svg>',
    'radiant-sun': '<svg viewBox="0 0 48 48"><circle cx="24" cy="16" r="7" stroke="currentColor" fill="none" stroke-width="1.5"></circle><line x1="24" y1="6" x2="24" y2="2" stroke="currentColor" stroke-width="1"></line><line x1="24" y1="26" x2="24" y2="30" stroke="currentColor" stroke-width="1"></line><line x1="14" y1="16" x2="10" y2="16" stroke="currentColor" stroke-width="1"></line><line x1="34" y1="16" x2="38" y2="16" stroke="currentColor" stroke-width="1"></line><circle cx="24" cy="38" r="3" stroke="currentColor" fill="none" stroke-width="1"></circle></svg>',
    'angel-trumpet': '<svg viewBox="0 0 48 48"><path d="M18 8 L24 4 L30 8" stroke="currentColor" fill="none" stroke-width="1"></path><path d="M24 8 L24 16" stroke="currentColor" stroke-width="1"></path><path d="M14 16 Q24 12 34 16" stroke="currentColor" fill="none" stroke-width="1"></path><rect x="18" y="32" width="4" height="6" stroke="currentColor" fill="none" stroke-width="1"></rect><rect x="26" y="32" width="4" height="6" stroke="currentColor" fill="none" stroke-width="1"></rect></svg>',
    'laurel-wreath': '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16" stroke="currentColor" fill="none" stroke-width="1.2" stroke-dasharray="3 2"></circle><path d="M24 16 Q28 20 24 24 Q20 28 24 32 Q28 28 24 24" stroke="currentColor" fill="none" stroke-width="1.5"></path></svg>',
  }

  const communitySeed = [
    {
      id: 'comm-1',
      date: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
      spreadType: 'three',
      cards: [],
      interpretation: '今天抽到的时间之流让我看清了一件事：我不是在原地踏步，而是在做一个很慢但很真实的转身。过去那张牌像旧习惯还没完全退场，现在这张牌提醒我先稳住自己。',
      isPublic: true,
      likes: 36,
      likedByMe: false,
      postType: 'tarot',
      title: '慢慢转身，也是在前进',
      emotionTags: ['平静'],
      authorName: '星海访客',
      anonymous: true,
    },
    {
      id: 'comm-2',
      date: new Date(Date.now() - 1000 * 60 * 140).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '梦见自己一直在学校找教室，明明知道考试要开始了，却怎么都走不到。解梦后我才意识到，这根本不是梦里迷路，而是现实里太怕自己交不出满意答案。',
      isPublic: true,
      likes: 52,
      likedByMe: false,
      postType: 'dream',
      title: '找不到教室的考试梦',
      emotionTags: ['焦虑', '困惑'],
      authorName: '星海访客',
      anonymous: true,
    },
    {
      id: 'comm-3',
      date: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '昨晚梦见一条蛇从水里慢慢游出来，醒来一直心里发紧。新的解读把蛇、水和我的工作变动连在一起，我第一次觉得这个梦不是吓我，而是在提醒我：变化已经到了门口。',
      isPublic: true,
      likes: 67,
      likedByMe: false,
      postType: 'combined',
      title: '蛇、水和最近这段变化期',
      emotionTags: ['恐惧', '渴望'],
      authorName: '星海访客',
      anonymous: true,
    },
    {
      id: 'comm-4',
      date: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '今天的单张牌很准。它没有告诉我一定会发生什么，而是很清楚地指出，我现在最该面对的是一直在回避的那部分不安。',
      isPublic: true,
      likes: 29,
      likedByMe: false,
      postType: 'tarot',
      title: '这张牌像一面镜子',
      emotionTags: ['困惑'],
      authorName: '星海访客',
      anonymous: true,
    },
  ]

  function pickBySeed(seed, list) {
    let hash = 0
    for (let i = 0; i < seed.length; i += 1) {
      hash = ((hash << 5) - hash) + seed.charCodeAt(i)
      hash |= 0
    }
    return list[Math.abs(hash) % list.length]
  }

  function drawRandomCard() {
    const index = Math.floor(Math.random() * tarotDeck.length)
    return {
      card: tarotDeck[index],
      reversed: Math.random() > 0.6,
    }
  }

  function drawSpread(type) {
    const count = type === 'single' ? 1 : type === 'three' ? 3 : 5
    const used = new Set()
    const result = []
    while (result.length < count) {
      const index = Math.floor(Math.random() * tarotDeck.length)
      if (used.has(index)) continue
      used.add(index)
      result.push({
        card: tarotDeck[index],
        reversed: Math.random() > 0.6,
        position: {
          index: result.length,
          label: spreadPositions[type][result.length],
        },
      })
    }
    return result
  }

  function getDailyCardSeeded() {
    const today = new Date().toDateString()
    const card = pickBySeed(today, tarotDeck)
    const reversed = Math.abs(today.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)) % 10 > 5
    return { card, reversed }
  }

  function searchSymbols(query) {
    const value = String(query || '').trim().toLowerCase()
    if (!value) return dreamSymbols
    return dreamSymbols.filter((item) => {
      return item.name.toLowerCase().includes(value)
        || item.category.toLowerCase().includes(value)
        || item.meanings.some((meaning) => meaning.toLowerCase().includes(value))
        || item.aliases.some((alias) => alias.toLowerCase().includes(value))
    })
  }

  function getSymbolsByCategory(category) {
    if (!category || category === '全部') return dreamSymbols
    return dreamSymbols.filter((item) => item.category === category)
  }

  window.ArcaneData = {
    tarotDeck,
    dreamSymbols,
    dreamCategories,
    dreamEmotionTags,
    guidedQuestions,
    spreadOptions,
    spreadPositions,
    symbolSvgs,
    communitySeed,
    drawRandomCard,
    drawSpread,
    getDailyCardSeeded,
    searchSymbols,
    getSymbolsByCategory,
  }
})()
