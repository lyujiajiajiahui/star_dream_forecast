(function () {
  const { dreamSymbols, tarotDeck, spreadPositions } = window.ArcaneData

  const emotionPriority = ['恐惧', '焦虑', '压迫', '困惑', '悲伤', '愤怒', '渴望', '孤独', '被爱', '自由', '喜悦', '平静']

  const emotionMeaning = {
    恐惧: '你现在最敏感的是安全边界，梦里很多画面都像在帮你提前演练风险。',
    焦虑: '你的神经系统没有真正放松，白天没处理完的压力被梦接手了。',
    压迫: '你最近像被什么东西压着走，梦在替那种“喘不过气”的感觉说话。',
    困惑: '你还没找到最贴合自己的答案，所以梦里会反复出现岔路、寻找和看不清。',
    悲伤: '这类梦通常发生在内心正在悄悄告别的时候。',
    愤怒: '你白天压住的力量感和不公平感，正在夜里找出口。',
    渴望: '梦里反复出现的靠近、追寻和远方感，通常是在说你有一个重要需要没有被照顾到。',
    孤独: '你并不一定缺人，但很可能缺真正被理解的感觉。',
    被爱: '梦正在把你对连结、接纳和回应的需要推到更明显的位置。',
    自由: '你已经感觉到自己不想再被旧节奏困住了。',
    喜悦: '这不是普通的好梦，更像潜意识在确认某条路的确适合你。',
    平静: '梦能安静下来，往往说明你内里已经开始整合某些东西。',
  }

  const sceneRules = [
    {
      id: 'chased',
      label: '一直在躲或被追',
      patterns: ['被追', '追赶', '有人追', '逃跑', '跑不动', '追我'],
      theme: '回避与压力',
      weight: 5,
      summary: '这类梦很少真的在说危险，更像是在说某件事已经逼近到不能继续拖。',
      reality: '现实里常见于工作期限、人际冲突、情绪压抑，或者你明知该处理却一直往后放的议题。',
      suggestion: '先找一个你最想躲开的现实点，只处理最小的一步。梦里跑不动，往往是因为现实里拖得太久。',
      symbolHints: ['chased'],
    },
    {
      id: 'falling',
      label: '失重、坠落或掉下去',
      patterns: ['坠落', '掉下', '下坠', '往下掉', '摔下'],
      theme: '失控与地位焦虑',
      weight: 5,
      summary: '坠落梦通常对应现实里抓不住、稳不住的阶段。',
      reality: '它常出现在角色变化、节奏被打乱、或者你担心自己做不好某件重要事情的时候。',
      suggestion: '先把最近最让你失控的一件事写清楚，再把它拆成今天能做的一小步，让身体重新找回着力点。',
      symbolHints: ['falling'],
    },
    {
      id: 'exam',
      label: '考试、试卷、赶考场',
      patterns: ['考试', '试卷', '考场', '不会做', '交卷'],
      theme: '评价压力',
      weight: 6,
      summary: '考试梦背后的核心几乎总是“我够不够好”。',
      reality: '它常和项目汇报、关系里的自我要求、表现焦虑以及童年的被评价经验连在一起。',
      suggestion: '不要继续只问“我会不会过”，改问“这件事真正需要我做到哪一步就已经足够”。',
      symbolHints: ['exam', 'school', 'teacher'],
    },
    {
      id: 'late',
      label: '迟到、赶不上、来不及',
      patterns: ['迟到', '来不及', '赶不上', '错过'],
      theme: '时间焦虑',
      weight: 5,
      summary: '这类梦会把时间压力具象化，像在反复放大“我是不是慢了”的担心。',
      reality: '它常出现在高压项目、人生节奏比较、重大节点前后，以及长期缺乏休息时。',
      suggestion: '删掉今天最不必要的一件事，让自己亲自体验一次“少做一点也不会出事”。',
      symbolHints: ['late', 'clock'],
    },
    {
      id: 'teeth',
      label: '牙齿松动、脱落或开裂',
      patterns: ['掉牙', '牙齿掉', '牙齿脱落', '牙碎', '牙松'],
      theme: '无力与自我形象焦虑',
      weight: 7,
      summary: '掉牙梦最常碰到的是无力感。你不是不知道问题在哪，而是觉得自己暂时没有足够力量处理它。',
      reality: '这种梦也常和外貌压力、表达受阻、家庭变化以及长期精神紧绷有关。',
      suggestion: '留意最近哪句话你最想说却一直没说。梦里掉下来的，可能正是现实里被压回去的表达。',
      symbolHints: ['teeth_falling', 'teeth'],
    },
    {
      id: 'water',
      label: '被水包围、淹没或困在水里',
      patterns: ['淹', '溺水', '海里', '河里', '水里', '大浪'],
      theme: '情绪淹没',
      weight: 5,
      summary: '水势越大，通常说明情绪越难被语言装下。',
      reality: '现实里你也许已经连续很久在忍，梦才会用水来替你表达那种“快撑不住”的感觉。',
      suggestion: '今天不要立刻解释情绪对不对，先承认自己确实有情绪，再决定要怎么处理。',
      symbolHints: ['water', 'ocean', 'swimming'],
    },
    {
      id: 'house',
      label: '房子、房间、旧家或陌生屋子',
      patterns: ['房子', '房间', '家里', '旧家', '屋子'],
      theme: '自我结构与安全感',
      weight: 5,
      summary: '梦里的房子基本都和“你自己”有关。',
      reality: '房间越乱、越暗、越破，通常越说明你最近内部很乱，或者某个心理房间被你长期关着。',
      suggestion: '梦里最让你在意的是哪个房间，就去对照现实里哪个议题你最不敢打开。',
      symbolHints: ['house'],
    },
    {
      id: 'basement',
      label: '地下室、黑暗角落、下不去或不敢看',
      patterns: ['地下室', '黑房间', '黑暗角落', '很黑', '下楼'],
      theme: '被压抑的内容浮上来',
      weight: 5,
      summary: '这类梦通常说明你已经接近某个被长期压住的问题。',
      reality: '它常和旧创伤、羞耻感、家族经验或没处理完的关系感受有关。',
      suggestion: '不要一次把自己逼得太深，先记录“我不想面对的到底是什么”，让模糊的恐惧先变成可描述的东西。',
      symbolHints: ['basement', 'house'],
    },
    {
      id: 'driving',
      label: '开车、刹不住、方向失控',
      patterns: ['开车', '刹车', '车失控', '撞车'],
      theme: '人生方向与掌控感',
      weight: 5,
      summary: '开车梦和现实中的掌控感关系很强。',
      reality: '当你觉得事情越开越快、越做越多，却没有真正握住方向盘时，这类梦就很容易出现。',
      suggestion: '问自己一句很实际的话：我现在是在主动驾驶，还是只是在被事务推着跑？',
      symbolHints: ['driving'],
    },
    {
      id: 'naked',
      label: '裸露、来不及遮掩、怕被看见',
      patterns: ['裸体', '裸着', '没穿衣服', '没穿裤子'],
      theme: '暴露与羞耻',
      weight: 6,
      summary: '这类梦最常说的是脆弱感，而不是色情。',
      reality: '你也许正在担心自己不够好、怕被识破、怕别人看见真实状态。',
      suggestion: '留意你最近在哪段关系里最想“把自己整理好再出现”，那里往往就是羞耻感最重的位置。',
      symbolHints: ['naked'],
    },
    {
      id: 'hospital',
      label: '医院、医生、等待治疗',
      patterns: ['医院', '医生', '病房', '看病'],
      theme: '修复与求助',
      weight: 4,
      summary: '这类梦一般不是坏事，更多是在提示某部分真的需要被照顾了。',
      reality: '有时是身体累了，有时是情绪早就透支了，只是你白天还在撑。',
      suggestion: '把“我要扛住”换成“我需要恢复”，这一步对你现在很关键。',
      symbolHints: ['hospital', 'doctor'],
    },
    {
      id: 'bridge',
      label: '桥、门、出口、过不去',
      patterns: ['桥', '门', '打不开', '出口', '过不去'],
      theme: '过渡与选择',
      weight: 4,
      summary: '梦里反复出现入口、边界和通道，往往说明你已经来到转场期。',
      reality: '你大概率不是不知道该变，而是不确定自己是否准备好承受变化之后的新身份。',
      suggestion: '不要逼自己一次跨过去，先确认你真正想进入的是哪扇门。',
      symbolHints: ['bridge', 'door', 'window'],
    },
  ]

  const traditionalMap = {
    water: '从传统经验看，水常和财气、情势流动有关。水清偏吉，水浊偏乱；如果你梦里已经被水淹到喘不过气，更像提醒你情绪或现实牵扯已经超量。',
    ocean: '海比普通的水更大，在传统里也常被看作大局、远行和命势起伏。',
    fire: '在许多传统解梦里，火既可以烧掉旧物，也象征突如其来的变动与口舌是非。火势越旺，越说明局面已经到了必须正视、不能再拖的时刻。',
    snake: '传统里蛇并不只是凶意，它也和变化、隐秘信息、转机、财路有关系。关键要看你梦里是被惊吓，还是被提醒。',
    house: '房屋在传统梦解里和家宅、根基、安全感紧密相关。房子出问题，常常不只是环境问题，而是整个生活秩序在动。',
    exam: '传统角度里，考试梦常被视作现实中的试炼将近，提醒人收心、稳神、少分散。',
    teeth: '牙齿问题在传统经验里经常和家中变化、口舌是非以及压力过重有关。',
    bridge: '桥在传统里很像“渡”。能过去，说明事情有机会转；过不去，说明时机或内在准备还不够。',
    hospital: '医院类梦在传统经验中并不全是坏兆，常常反而是在提醒你去病、调息、及时修整。',
    moon: '月亮常连到女性关系、隐秘情绪、夜间直觉和姻缘议题。',
    fish: '鱼在传统里多和盈余、收获、财路、好消息有关，但也要结合梦里的水势与体感。',
    chased: '被人追、一路躲的梦，在传统解梦里经常和债务、责任、旧事上门相关。你越不想面对，它越容易在梦里追上来。',
    flying: '飞起来的梦，传统会和“名声、科第、前程”连在一起。飞得稳，多半是运势渐起；飞得乱，则提醒你脚下根基还需要打牢。',
    mother: '梦见母亲在传统中多与家宅安宁、身体气血、滋养和照顾相关。母亲状态越虚弱，越提醒你该把精力放回自己和家人身上。',
    father: '梦里的父亲，往往对照的是事业、声望与权威。父亲态度是严厉还是支持，常常就是现实里外在评价的缩影。',
    child: '梦里的小孩在传统里有时被视作“喜事”“新气象”，有时也提醒要防小人、照顾好弱小的一方。',
    default: '传统经验会更关注梦里出现的“象”和梦后留下来的气感。这个梦里的意象不是随便来的，它通常会把现实中的某个重点放大给你看。',
  }

  const freudMap = {
    snake: '从弗洛伊德角度看，蛇容易触发本能冲动、欲望、戒备和性象征。它不一定只指向性，也可能是在说你对某种力量既被吸引又本能防备。',
    water: '弗洛伊德会把大量水意象看作被压住的感受和欲望正在找出口。',
    fire: '火在精神分析里常像一股压了太久的冲动：愤怒、欲望、竞争心，或者那个你白天努力保持冷静、晚上却压不住的自己。',
    teeth: '掉牙梦在经典精神分析里常和无力感、焦虑、身体形象和说不出口的冲突有关。',
    exam: '考试梦很符合超我在夜里继续考核你的状态。你白天已经要求自己太多，所以梦里才会继续补考。',
    naked: '裸露场景经常和羞耻、暴露、害怕不够体面有关。',
    chased: '被追赶像是压抑内容在回头追你。你越想绕开，它越容易进入梦。',
    flying: '飞起来有时像欲望突然脱离控制，也像一种对白天规训的反弹：你太久没让自己真正松开了。',
    house: '房子常被视作自我与身体的替身，尤其是内部空间，很适合拿来承载压抑和欲望。',
    driving: '车的失控很像本我与控制系统发生冲突，说明某个力量正在突破原本的自控安排。',
    mother: '梦里的母亲经常牵出依赖、照料、被爱和退行愿望。你越想靠近，越说明最近对安全感的饥饿越明显。',
    father: '父亲意象在弗洛伊德那里常连到规则、评价、竞争和“我要被认可”的压力。',
    default: '从弗洛伊德角度看，梦不是随便联想，而是被压住的需要和冲突换了一种更安全的表达方式。',
  }

  const jungMap = {
    stranger: '荣格会把陌生人看作阴影原型。对方越让你在意，越可能带着你不太愿承认、但其实属于你的那部分特质。',
    mother: '母亲原型会牵出滋养、依附、安全感和退行需要。',
    father: '父亲原型更接近规则、判断、社会秩序和“我要成为怎样的大人”。',
    child: '孩子常是内在小孩原型，代表还没被保护好、但也最有生命力的一部分。',
    snake: '蛇在荣格那里常和转化、生命能量以及潜意识深层素材有关，它像是在提醒：旧皮已经不适合现在的你。',
    house: '房子非常适合用荣格的结构来读。楼上、楼下、地下室，都像人格不同层次。',
    water: '大面积的水很接近集体潜意识。你碰到的可能不只是这周的情绪，而是更深层的生命经验。',
    fire: '火很像意识被点燃的转化时刻。它既可能是毁坏，也可能是炼金过程里旧我被烧掉、新我开始成形。',
    flying: '飞行常带有超越原型的味道：意识想挣脱地面逻辑，去靠近更大的视角和更自由的自我。',
    chased: '被追并不只是危险，更像阴影在逼近。那个你白天不想碰的部分，正要求被你认出来。',
    moon: '月亮常和阿尼玛、直觉、模糊但真实的内在感受有关。',
    dragon: '龙像巨大的原型能量。它让人敬畏，也意味着你身上有一股还没完全学会使用的力量。',
    default: '从荣格角度看，梦像是潜意识给意识发来的校正信号。它不是胡说，而是在帮你把被割裂的部分重新接回来。',
  }

  const themeAdviceMap = {
    '回避与压力': '你现在最需要的不是再想一遍，而是结束拖延，让现实里那件最卡的事真正往前动一点。',
    '失控与地位焦虑': '先把“必须立刻稳住一切”的压力放下，改成恢复最基本的秩序感。',
    '评价压力': '把注意力从“别人怎么看我”转回“我到底想完成什么”，紧张会立刻少一半。',
    '时间焦虑': '少接一个新任务，比再提升一点效率更重要。',
    '无力与自我形象焦虑': '这个阶段不是拼狠，而是先恢复自己的表达权和行动感。',
    '情绪淹没': '给情绪留出口，不要再试图全靠理性控制。',
    '自我结构与安全感': '你要修的可能不是某个局部，而是整套让你安心运转的生活结构。',
    '被压抑的内容浮上来': '先允许自己承认那个最不想碰的点，不必急着一次处理干净。',
    '人生方向与掌控感': '放慢推进速度，把方向感放回第一位。',
    '暴露与羞耻': '你最需要的是更温柔的自我接纳，而不是继续包装自己。',
    '修复与求助': '恢复不是退步。你现在的身体和情绪，比面子更需要被照顾。',
    '过渡与选择': '真正重要的问题不是“要不要变”，而是“要往哪一种新状态变”。',
    '默认主题': '这个梦像是在帮你把白天绕开的感受推到台前。只要你肯面对，它就不是敌人。',
  }

  const symbolActionMap = {
    water(symbol, scenes) {
      return '如果梦里的水势很强，今晚可以选一个最让你觉得“快撑不住”的现实场景，只写下它的来龙去脉，再补一句“我真正害怕的是……”。让被水淹没的感觉，先变成一句句清楚的文字。'
    },
    fire(symbol, scenes) {
      return '留意最近哪件事最容易点燃你的火气。与其继续压着，不如找一个安全的出口——比如写信、运动、或和信任的人讲清楚——让这团火有地方燃烧，而不是一直在心里闷烧。'
    },
    chased(symbol, scenes) {
      return '从现实里挑出一件你最想躲开的任务，只为它安排一个 20 分钟的“直面时间”，哪怕只是整理资料或发出一条消息，让身体体验一次“我可以转身面对”。'
    },
    flying(symbol, scenes) {
      return '给自己的“飞行”找一个轻盈又具体的小尝试，比如报名一个一直想学的课、发起一次小小的约见或出行计划，让梦里的轻盈感变成现实里真正伸出去的一只手。'
    },
    house(symbol, scenes) {
      return '今天可以选一个你常待的空间角落，好好整理一次：丢掉不再需要的东西，重新摆放真正有用和喜欢的物品。整理外在房间的同时，也在整理你对自己的安放方式。'
    },
    mother(symbol, scenes) {
      return '想一想最近你在哪些时候最想被照顾，却习惯说“没事”。可以尝试向一个可信的人开口表达一次需求，让自己体验一下不必总是扛到底。'
    },
    father(symbol, scenes) {
      return '写下你最近最在意的一条“应该”，然后问自己：这真的是我此刻的人生标准吗？把不再适合的那条规矩打个问号，给自己换一个更贴近当下状态的要求。'
    },
    child(symbol, scenes) {
      return '刻意留出一小段只为自己开心的时间，不为成果、不为别人，只做一件能让你觉得轻松的事，让梦里的那个孩子在现实里也有机会喘一口气。'
    },
    default(symbol, scenes) {
      if (!symbol) {
        return '今晚可以把这个梦里最刺眼的一个画面写下来，再补一句“它最像我现实中的哪一幕”。让模糊的意象和具体的生活挂上钩。'
      }
      return `今天不必解决所有问题，只需要围绕“${symbol.name}”做一个很小的对应动作——哪怕只是写下它最像你现实中的哪件事，让梦里的提示先落到纸上。`
    },
  }

  function pickSeeded(seed, list) {
    let hash = 0
    const value = String(seed || 'arcane')
    for (let index = 0; index < value.length; index += 1) {
      hash = ((hash << 5) - hash) + value.charCodeAt(index)
      hash |= 0
    }
    return list[Math.abs(hash) % list.length]
  }

  function uniqueBy(list, keyGetter) {
    const map = new Map()
    list.forEach((item) => {
      map.set(keyGetter(item), item)
    })
    return Array.from(map.values())
  }

  function normalizeText(text) {
    return String(text || '').replace(/\s+/g, ' ').trim()
  }

  function extractSnippet(text, keyword) {
    const safeText = normalizeText(text)
    if (!keyword) return safeText.slice(0, 48)
    const index = safeText.indexOf(keyword)
    if (index === -1) return safeText.slice(0, 48)
    const start = Math.max(0, index - 12)
    const end = Math.min(safeText.length, index + keyword.length + 18)
    return safeText.slice(start, end)
  }

  function getDominantEmotion(emotions) {
    const list = Array.isArray(emotions) ? emotions : []
    for (const item of emotionPriority) {
      if (list.includes(item)) return item
    }
    return list[0] || '困惑'
  }

  function detectScenes(text) {
    const source = normalizeText(text)
    return sceneRules
      .map((rule) => {
        const hits = rule.patterns.filter((pattern) => source.includes(pattern))
        if (!hits.length) return null
        return {
          ...rule,
          hits,
          score: rule.weight + hits.length,
          snippet: extractSnippet(source, hits[0]),
        }
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
  }

  function detectSymbols(text, selectedSymbols, scenes) {
    const source = normalizeText(text)
    const scoreMap = new Map()

    function addScore(symbolId, delta, cue) {
      const symbol = dreamSymbols.find((item) => item.id === symbolId || item.name === symbolId)
      if (!symbol) return
      const current = scoreMap.get(symbol.id) || {
        symbol,
        score: 0,
        cues: [],
        snippet: '',
      }
      current.score += delta
      if (cue) current.cues.push(cue)
      if (!current.snippet) {
        current.snippet = extractSnippet(source, cue || symbol.name)
      }
      scoreMap.set(symbol.id, current)
    }

    dreamSymbols.forEach((symbol) => {
      let hitCount = 0
      if (source.includes(symbol.name)) hitCount += 1
      symbol.aliases.forEach((alias) => {
        if (alias && source.includes(alias)) hitCount += 1
      })
      if (hitCount > 0) addScore(symbol.id, hitCount * 3, symbol.name)
    })

    ;(selectedSymbols || []).forEach((name) => {
      const symbol = dreamSymbols.find((item) => item.name === name)
      if (symbol) addScore(symbol.id, 4, symbol.name)
    })

    scenes.forEach((scene) => {
      scene.symbolHints.forEach((symbolId) => addScore(symbolId, 2, scene.hits[0]))
    })

    const ranked = Array.from(scoreMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)

    return ranked.length
      ? ranked
      : [{
          symbol: dreamSymbols.find((item) => item.id === 'moon') || dreamSymbols[0],
          score: 1,
          cues: ['整体氛围'],
          snippet: source.slice(0, 40),
        }]
  }

  function joinNatural(values) {
    const list = values.filter(Boolean)
    if (!list.length) return ''
    if (list.length === 1) return list[0]
    if (list.length === 2) return `${list[0]}和${list[1]}`
    return `${list.slice(0, -1).join('、')}和${list[list.length - 1]}`
  }

  function firstSentence(text) {
    const sentence = String(text || '').split('。').map((item) => item.trim()).find(Boolean)
    return sentence ? `${sentence}。` : ''
  }

  function softenSnippet(snippet) {
    return normalizeText(snippet)
      .replace(/^(我梦见|我在梦里|梦见自己|梦见|我看到|看到|后来又|后来|然后又|然后)/, '')
      .replace(/[，。；、,;！？!?\s]+$/g, '')
      .trim()
  }

  function buildDreamMoment(text, symbols) {
    const raw = softenSnippet(symbols[0]?.snippet || extractSnippet(text, symbols[0]?.symbol?.name))
    if (!raw) return ''
    if (/^我/.test(raw)) return `你记得${raw}`
    if (/^(自己|一直|反复|被|在|怎么|忽然|总是)/.test(raw)) return `你记得自己${raw}`
    return `你记得的那一幕是${raw}`
  }

  function buildSymbolBrief(symbol) {
    const specificMap = {
      house: '房子在梦里很少只是房子，它更像你此刻安放自己的方式。门有没有关紧、房间是亮是暗，往往都在回应你的安全感和内在秩序。',
      horse: '马带着很强的生命力和推进感。它出现时，通常说明你心里有一股想要往前冲的力量，只是这股力量还在找真正适合自己的方向。',
      self: '梦里反复看见自己，不是在重复画面，而是潜意识把“你现在是谁、正在站在什么位置”重新推到眼前。',
      water: '水会把情绪放大。它一出现，梦就不再只是讲事情，而是在讲你心里那层流动却还没被安顿好的感受。',
      fire: '火在梦里出现，很少只是景象，更像你身上被点燃的一段情绪或欲望。它烧向哪里、烧到什么程度，往往对应你最近在哪个领域最怕“控不住”。',
      snake: '蛇往往不是单纯的惊吓，它更像变化逼近前的本能预警，也像一股你还没完全驯服的深层力量。',
      stranger: '陌生人常常不是别人，而是你暂时还不熟悉的自己。对方越让你在意，越说明那部分特质正准备浮上来。',
      chased: '追逐感本身就是信息。你究竟在被什么追？是任务、是他人的期待，还是自己不肯放过自己的那一部分？',
      flying: '飞起来的那一刻，说明你确实渴望离开某种束缚。是工作、关系，还是一整套生活方式，都值得你回头看一眼。',
      mother: '母亲的身影通常和“我是不是被好好照顾了”有关。她在梦里的状态，很容易映照出你此刻的内在安全感。',
      father: '父亲在梦中更多地带着规则和评价的气味。你在梦里是被支持，还是被审视，这一点很关键。',
      child: '梦里的孩子很容易承载你最柔软、也最害怕受伤的那部分自己。Ta 在做什么，其实就是在告诉你，那部分现在过得好不好。',
    }

    return specificMap[symbol.id] || `${symbol.name}在梦里常会牵出${symbol.meanings.slice(0, 2).join('与')}。它不是路过的背景，而是潜意识特意留下来的路标。`
  }

  function buildSymbolPsychology(symbol) {
    const specificMap = {
      house: '从心理层面看，房子的不同角落就像人格的不同房间。你最在意哪里，往往就说明最近哪一部分自己最需要被照顾。',
      horse: '从心理层面看，马更接近本能驱力、行动感和生命力。它跑得太急，常说明你既想冲出去，又怕自己收不住。',
      self: '从心理层面看，看见自己意味着自我观察正在变强。你开始不只是在经历事情，也在看见事情如何塑造你。',
      fire: '从心理层面看，火对应的是既想烧掉旧东西、又怕自己“失控”的状态。你越压，它越容易在梦里失控。',
      chased: '从心理层面看，被追赶往往是在演一出“我再拖就来不及了”的戏。真正追上来的，通常是你自己没处理完的压力。',
      flying: '从心理层面看，飞行和自我扩张、自信以及逃离现实压力交织在一起。你飞得越高，越要确认脚下有没有一个真实的支点。',
      mother: '从心理层面看，母亲形象牵动的是你如何照顾自己，又如何被他人照顾。梦里她离你有多近，往往和你对亲密的期待成正比。',
      father: '从心理层面看，父亲常常是你内心那个“要求你成熟”的声音。他温柔还是严厉，通常和你对自我要求的方式高度重合。',
      child: '从心理层面看，孩子原型指向的是你的内在小孩——那些想玩、想哭、想被抱一抱的冲动。梦里的孩子越被忽视，你越需要停下来听听这部分的声音。',
    }

    return specificMap[symbol.id] || `从心理层面看，${symbol.psychology}`
  }

  function buildTraditional(symbol) {
    const bySymbol = traditionalMap[symbol.id]
    return bySymbol || `从传统经验看，${symbol.name}多半不会无缘无故入梦，它往往会把${symbol.meanings[0]}这一层意思带进来。`
  }

  function buildFreud(symbol) {
    const bySymbol = freudMap[symbol.id]
    return bySymbol || `从弗洛伊德的角度看，${symbol.name}像是被压住的需要或冲突换了一种方式出现。它没有直接说破，只是借梦把那股力量推到了前台。`
  }

  function buildJung(symbol) {
    return jungMap[symbol.id] || `从荣格的角度看，${symbol.name}像一枚原型碎片，承载着关于${symbol.meanings.slice(0, 2).join('与')}的内在形象。它出现，不是为了吓你，而是为了让你把这部分自己重新认出来。`
  }

  function buildRealityHint(symbol, dominantEmotion, scenes) {
    const sceneIntro = scenes[0] ? `如果把梦里“${scenes[0].label}”这条线放回白天，` : '如果把这个梦放回白天，'
    return `${sceneIntro}${themeAdviceMap[scenes[0]?.theme || '默认主题']}`
  }

  function buildSummary(text, dominantEmotion, theme, symbols, scenes) {
    const sceneLead = scenes[0]
      ? `这个梦先把“${scenes[0].label}”推到前景，`
      : '这个梦没有靠复杂情节取胜，'
    const symbolCluster = joinNatural(symbols.slice(0, 3).map((item) => item.symbol.name))
    const symbolLead = symbolCluster
      ? `${symbolCluster}这些意象被串到了同一条线上，`
      : '几个反复出现的细节被串到了同一条线上，'
    const momentLead = buildDreamMoment(text, symbols)
    const emotionLead = dominantEmotion ? `醒来后那股${dominantEmotion}还留在身上，` : ''
    return `${sceneLead}${symbolLead}${momentLead ? `${momentLead}，` : ''}${emotionLead}说明潜意识正在集中处理和${theme}有关的现实压力。它不是在随机拼贴画面，而是在把你白天还没真正说透的部分，用更诚实的方式摆到夜里。${emotionMeaning[dominantEmotion]}`
  }

  function buildReplay(text, symbols) {
    const topSymbol = symbols[0]
    const secondary = symbols[1]?.symbol.name
    const keyNames = joinNatural(symbols.map((item) => item.symbol.name).slice(0, 3))
    const momentLead = buildDreamMoment(text, symbols)
    const focusLead = topSymbol
      ? `${topSymbol.symbol.name}${secondary ? `和${secondary}` : ''}不是各说各话，它们更像同一股心事从两个角度露了面。`
      : `${keyNames || '这些片段'}不是随机路过的布景，而是潜意识故意留下的路标。`
    return `${momentLead ? `${momentLead}。` : ''}${focusLead} 整个梦像一支被放慢的夜间短片：真正重要的不是情节有多离奇，而是你已经开始看见，自己究竟被什么拉住、又想往哪里去。`
  }

  function buildKeySymbolCards(symbols, dominantEmotion, scenes) {
    return symbols.slice(0, 3).map((item) => {
      const cue = item.cues[0] || item.symbol.name
      return {
        name: item.symbol.name,
        category: item.symbol.category,
        cue,
        snippet: item.snippet,
        brief: buildSymbolBrief(item.symbol),
        psychology: buildSymbolPsychology(item.symbol),
        traditional: buildTraditional(item.symbol),
        freud: buildFreud(item.symbol),
        jung: buildJung(item.symbol),
        reality: buildRealityHint(item.symbol, dominantEmotion, scenes),
      }
    })
  }

  function buildSymbolNarrative(symbols) {
    const focusSymbols = symbols.slice(0, 3)
    const [first, second, third] = focusSymbols
    if (!first) {
      return '这个梦最重要的，不是某个单独的道具，而是那些反复出现的画面正在一起把白天没说完的事往前推。'
    }

    const parts = [
      `${first.symbol.name}是最先亮起来的意象，${buildSymbolBrief(first.symbol)}`,
    ]

    if (second) {
      parts.push(`${second.symbol.name}紧跟着出现，让这个梦没有停在表面的剧情上。${buildSymbolPsychology(second.symbol).replace(/^从心理层面看，/, '')}`)
    }

    if (third) {
      parts.push(`${third.symbol.name}像补上的底色。${buildTraditional(third.symbol).replace(/^从传统经验看，/, '')} ${buildJung(third.symbol).replace(/^从荣格的角度看，/, '')}`)
    }

    const symbolCluster = joinNatural(focusSymbols.map((item) => item.symbol.name))
    const meaningCluster = joinNatural(focusSymbols.map((item) => item.symbol.meanings[0]).filter(Boolean))
    const closing = focusSymbols.length > 1
      ? `把${symbolCluster}放在一起看，它们不像三张分开的提示，更像同一件心事先后露出的不同侧面：${meaningCluster}。`
      : `单看${first.symbol.name}，已经足够把这个梦的重心照出来。`

    return `${parts.join(' ')} ${closing}`.trim()
  }

  function buildEmotionAction(dominantEmotion, mainSymbol) {
    const symbolName = mainSymbol?.name || '这个梦'
    if (dominantEmotion === '焦虑' || dominantEmotion === '压迫') {
      return `把明天最压你的那件事写成三行：最坏结果、可控部分、第一步联系人或动作。今晚只做第三行，让${symbolName}带出的紧绷感先真正落地一点。`
    }
    if (dominantEmotion === '悲伤') {
      return '给最近正在失去或告别的人、关系或阶段写一段不发送的话。别急着振作，先让情绪有一个正式落点。'
    }
    if (dominantEmotion === '愤怒') {
      return '把那句最想说却一直咽回去的话写成“当___发生时，我其实感到___，我需要___”。哪怕今晚不发，也先替自己把边界写出来。'
    }
    if (dominantEmotion === '孤独') {
      return '主动向一个你信任的人发出很具体的邀约：二十分钟通话、一起散步，或一句“我今晚有点想找人说说话”。具体，才会真的连上。'
    }
    if (dominantEmotion === '恐惧') {
      return '列出眼下最让你不安的那件事，再补三条实际保护动作：我能提前准备什么、我可以找谁、最坏时我怎么收场。让恐惧从模糊变成可应对。'
    }
    if (dominantEmotion === '渴望' || dominantEmotion === '被爱') {
      return '别只在心里等回应。选一个具体对象，发出一次明确而温柔的靠近：一句邀请、一次感谢，或一个不再绕弯子的表达。'
    }
    if (dominantEmotion === '自由') {
      return '从明天的安排里删掉一个并非真正重要、却长期消耗你的项目，让身体真实体验一次“我可以不照旧活”。'
    }
    return `睡前用三句话复述${symbolName}带出的重点：我看见了什么、我真正感到什么、我明天准备先回应哪一步。让梦别只停在理解里。`
  }

  function buildSuggestions(theme, dominantEmotion, scenes, symbols) {
    const sceneAdvice = scenes[0]?.suggestion || themeAdviceMap[theme] || themeAdviceMap['默认主题']
    const mainSymbol = symbols[0]?.symbol
    const symbolId = mainSymbol?.id
    const symbolActionBuilder = symbolActionMap[symbolId] || symbolActionMap.default
    const symbolAction = symbolActionBuilder(mainSymbol, scenes)
    const sceneLabel = scenes[0]?.label

    return [
      {
        title: '今天先动哪一步',
        text: sceneLabel
          ? `既然梦把“${sceneLabel}”推到了最前面，现实里就先别一口气解决全部，只处理最能减压的第一步：${sceneAdvice}`
          : `先别急着把整件事想完。今天更适合做的，是让现实往前挪动半步：${sceneAdvice}`,
      },
      {
        title: '今晚把哪件小事落地',
        text: mainSymbol
          ? `${mainSymbol.name}是这次最醒目的意象。把它放回白天，今晚最适合落地的小动作是：${symbolAction}`
          : symbolAction,
      },
      {
        title: '这一周最该守住什么',
        text: buildEmotionAction(dominantEmotion, mainSymbol),
      },
    ]
  }

  function buildPerspectives(theme, dominantEmotion, scenes, symbols) {
    const focusSymbols = symbols.slice(0, 3)
    const firstSymbol = focusSymbols[0]?.symbol
    const secondSymbol = focusSymbols[1]?.symbol
    const thirdSymbol = focusSymbols[2]?.symbol
    const symbolCluster = joinNatural(focusSymbols.map((item) => item.symbol.name))
    const meaningCluster = joinNatural(focusSymbols.map((item) => item.symbol.meanings[0]).filter(Boolean))

    const traditionalLead = scenes[0]
      ? `传统经验会先把这个梦看成现实气压的回声：当“${scenes[0].label}”和${symbolCluster || '这些意象'}被放进同一晚里，重点往往不在神秘预兆，而在提醒你，和${theme}有关的事已经走到不能继续含糊的位置。`
      : '传统经验会先把这个梦看成现实气压的回声：夜里反复浮现的画面，多半都在替白天没说完的事补一句。'

    const freudLead = firstSymbol
      ? `再往潜意识深一层看，${firstSymbol.name}并不是单纯的场景道具，${buildFreud(firstSymbol).replace(/^从弗洛伊德的角度看，/, '').replace(/。$/, '')}。${secondSymbol ? `${secondSymbol.name}紧跟着出现，说明真正被压住的需要并不只停在一瞬，而是在持续绕路发声。` : ''}`
      : '如果从潜意识的角度读，它更像一股被压住的需要正在寻找出口。'

    const jungLead = firstSymbol
      ? `而在荣格那里，${symbolCluster || firstSymbol.name}像同一组原型的不同侧面：${buildJung(firstSymbol).replace(/^从荣格的角度看，/, '').replace(/。$/, '')}。${thirdSymbol ? `${thirdSymbol.name}又把${joinNatural(thirdSymbol.meanings.slice(0, 2))}这一层补上，于是梦真正要求你整合的，不只是某一种情绪，而是几部分还没坐到一起的自己。` : ''}`
      : '从荣格角度看，这个梦更像潜意识递来的一面镜子，提醒你把被割裂的部分重新接回来。'

    const closing = `${themeAdviceMap[theme] || themeAdviceMap['默认主题']}${meaningCluster ? ` 这次一起被抬到台前的，还有你对${meaningCluster}的持续在意。` : ''}`

    return `${traditionalLead} ${freudLead} ${jungLead} ${closing}`.trim()
  }

  function analyzeDream(text, selectedSymbols, emotions, inputMode) {
    const cleanText = normalizeText(text)
    const dominantEmotion = getDominantEmotion(emotions)
    const scenes = detectScenes(cleanText)
    const theme = scenes[0]?.theme || '默认主题'
    const symbols = detectSymbols(cleanText, selectedSymbols, scenes)
    const keySymbols = buildKeySymbolCards(symbols, dominantEmotion, scenes)
    const summary = buildSummary(cleanText, dominantEmotion, theme, symbols, scenes)
    const replay = buildReplay(cleanText, symbols)
    const symbolNarrative = buildSymbolNarrative(symbols)
    const perspectives = buildPerspectives(theme, dominantEmotion, scenes, symbols)
    const suggestions = buildSuggestions(theme, dominantEmotion, scenes, symbols)
    const insight = pickSeeded(`${cleanText}${dominantEmotion}`, [
      `你真正怕的，可能不是梦里的场景本身，而是它背后那种已经快要失去掌控的感觉。`,
      `这个梦最珍贵的地方，在于它没有继续替你掩饰，而是把真正的压力源指了出来。`,
      `梦里最反复出现的意象，其实就是你最近最该认真对待的现实线索。`,
      `当梦开始变得具体，通常说明你也快要准备好面对那个一直没被说透的问题了。`,
    ])

    return {
      dominantEmotion,
      theme,
      inputMode,
      summary,
      replay,
      symbolNarrative,
      keySymbols,
      perspectives,
      suggestions,
      insight,
      rawScenes: scenes,
      rawSymbols: symbols.map((item) => item.symbol.name),
    }
  }

  function buildTarotActionSeed(keyword, tone, cardName) {
    const cautious = tone === '逆位'
    const actionMap = {
      新开始: '今天就为这件事开一个最小入口：发那条消息、建那个文档、报上那个名，不要再把开始拖到“我完全准备好以后”。',
      纯真: '先把复杂判断放下半天，只问自己一句：如果我不急着自我否定，我最想怎么试一次？然后真的去试那个最小版本。',
      冒险: '给自己留一个允许试错的窗口，比如 30 分钟的小尝试或一次低成本实验。先动起来，比继续预演风险更有用。',
      自由: '今天最适合松开一条旧绳子：取消一个不必要的承诺、退出一个消耗性的讨论，或者停止一段早就不想维持的配合。',
      潜力: '别急着证明自己，先把那件已经有光的事推进一个清晰节点：补完提纲、交出初稿，或给自己定下第一次对外展示。',
      鲁莽: '先慢一步，把“我立刻想做的事”写下来，再补一句“它最可能带来的代价是什么”。看清代价之后再决定要不要做。',
      停滞: '现在最重要的不是逼自己前进，而是找到卡点。把它写成一句具体的话：我到底停在哪一步、卡在谁、还是卡在什么情绪上。',
      盲目: '先重排事实：发生了什么、我以为发生了什么、我还缺什么信息。把第三行补齐之前，不要急着下判断。',
      创造力: '把脑海里的想法落到手上：画一版草图、写一段开头、做一个 demo。今天先产出一个看得见的雏形。',
      意志力: '你不是没有方向，而是力气分散了。挑一件最能代表你立场的事，把今天最完整的一段时间留给它。',
      行动: '今天最适合的，不是继续想，而是把那件你已经知道该做的事直接做掉第一步：发、约、改、交、停。',
      直觉: '给自己十分钟不被打断的安静，把第一反应写下来。别立刻评判它，只看它反复指向哪一个人、哪件事。',
      潜意识: '把梦、身体反应和那些说不清的预感记下来，再圈出重复出现的词。它们正在替理性补上遗漏的部分。',
      平衡: '不要急着二选一，先把最冲突的两端都写出来，再各给它们一个现实位置。平衡不是妥协，而是重新分配重量。',
      失衡: '本周先停掉一件持续透支你的安排，把腾出来的时间还给睡眠、吃饭或真正的休息。节奏不先稳住，别的都撑不久。',
      束缚: '把你最近最常说的“没办法”写下来，再在旁边补一条“其实我现在能动的最小一步”。先验证那一步，而不是继续相信无力感。',
      解放: '已经看见枷锁了，下一步就是亲手松开一环。今天先做一个象征性动作：删掉、拒绝、退出，或明确表态。',
      希望: '给自己留一个更亮的小动作：约一个支持你的人、把计划往前推进一点，或者让房间里真的出现一处新的光。',
      恐惧: '别和恐惧硬碰硬，先把它具体化：它究竟在提醒你哪个风险、哪段旧经验、哪种最怕再次发生的结果？',
      喜悦: '把让你发亮的东西排回今天的行程里，不要继续往后推。喜悦不是奖励，而是你重新回到生命力里的方式。',
      觉醒: '如果心里已经听见某个召唤，就别再假装没听见。今天先给它一个现实响应：做笔记、回消息，或确认下一次推进时间。',
      完成: '先把手上这个阶段好好收尾：补完最后一处、发出最终版本、说清结束的话。门关好，新的门才会真正打开。',
    }

    const action = actionMap[keyword]
    if (action) {
      return cautious ? `先不要急着硬冲。${action}` : action
    }

    return cautious
      ? `${cardName}${tone}更适合你先停下来核对一次现实：我现在最清楚的一步是什么，最不该硬冲的一步又是什么。把前者做出来，把后者先按住。`
      : `${cardName}${tone}更适合落成一个很小但真实的动作：把你心里最清楚的那一步，今天就做出来，不必等到万事俱备。`
  }

  function generateTarotReading(cards, spreadType) {
    const stories = cards.map((drawn, index) => {
      const tone = drawn.reversed ? '逆位' : '正位'
      const meaning = drawn.reversed ? drawn.card.meaning.reversed : drawn.card.meaning.upright
      const keywords = drawn.reversed ? drawn.card.keywords.reversed : drawn.card.keywords.upright
      return {
        title: drawn.position?.label || spreadPositions[spreadType][index],
        cardName: `${drawn.card.nameCN} · ${tone}`,
        text: `${meaning} 这张牌落在这里，最明显带出的关键词是 ${keywords.slice(0, 3).join('、')}。`,
      }
    })

    const summaryMap = {
      single: '这张牌像一束聚光，专门照你此刻最该面对的那个点。',
      three: '这组三张牌像一条流动的时间线，把旧能量、当前重心和下一步趋势都摆到了桌面上。',
      celtic: '这组牌阵更像一张立体地图，让表面现象、内在驱动和后续走向同时现身。',
    }

    const focusCard = cards[spreadType === 'three' ? 1 : 0]
    const focusTone = focusCard.reversed ? '逆位' : '正位'
    const focusKeywords = focusCard.reversed ? focusCard.card.keywords.reversed : focusCard.card.keywords.upright
    const overview = `${summaryMap[spreadType]} 这次最值得你盯住的中心主题，是 ${focusKeywords[0]}；真正的着力点，不在想更多，而在把这张 ${focusCard.card.nameCN} 要求你的那一步做实。`

    let actionTitle = `${focusKeywords[0]}，是这组牌最想推进的一步`
    let action = buildTarotActionSeed(focusKeywords[0], focusTone, focusCard.card.nameCN)

    if (spreadType === 'single') {
      actionTitle = `${focusCard.card.nameCN}${focusTone}给你的现实落点`
      action = `${focusCard.card.nameCN}${focusTone}把问题收得很近。它不像在给你抽象建议，更像把手按在一个现实按钮上：${buildTarotActionSeed(focusKeywords[0], focusTone, focusCard.card.nameCN)}`
    }

    if (spreadType === 'three') {
      const past = cards[0]
      const present = cards[1]
      const future = cards[2]
      const pastKeyword = (past.reversed ? past.card.keywords.reversed : past.card.keywords.upright)[0]
      const futureKeyword = (future.reversed ? future.card.keywords.reversed : future.card.keywords.upright)[0]
      actionTitle = `把“${focusKeywords[0]}”真正落到现在这一步`
      action = `过去位置的${past.card.nameCN}还在带着“${pastKeyword}”的余波，现在位置的${present.card.nameCN}把重心压在“${focusKeywords[0]}”上，而未来位置的${future.card.nameCN}已经把“${futureKeyword}”摆在前面。与其同时处理三张牌，不如先把“现在”这张牌真正做成一个动作：${buildTarotActionSeed(focusKeywords[0], focusTone, present.card.nameCN)} 只要这一步落地，未来那张牌就不会只停在想象里。`
    }

    if (spreadType === 'celtic') {
      const obstacle = cards[1]
      const root = cards[2]
      const outcome = cards[4]
      const obstacleKeyword = (obstacle.reversed ? obstacle.card.keywords.reversed : obstacle.card.keywords.upright)[0]
      const rootKeyword = (root.reversed ? root.card.keywords.reversed : root.card.keywords.upright)[0]
      const outcomeKeyword = (outcome.reversed ? outcome.card.keywords.reversed : outcome.card.keywords.upright)[0]
      actionTitle = '先松开最核心的那道卡点'
      action = `这组牌没有催你立刻选答案，而是在提醒你：表面的问题之外，还有“${obstacleKeyword}”这道阻力和“${rootKeyword}”这层底因一直牵着局面。你现在更适合做的，不是硬冲结果，而是先做一个能让局面向“${outcomeKeyword}”靠近的小动作：${buildTarotActionSeed(focusKeywords[0], focusTone, focusCard.card.nameCN)}`
    }

    return {
      headline: `${focusCard.card.nameCN} 把今天的重心说得很清楚`,
      overview,
      stories,
      actionTitle,
      action,
    }
  }

  function combineDreamAndTarot(dreamResult, tarotResult) {
    const card = tarotResult.card
    const reversed = tarotResult.reversed
    const cardMeaning = reversed ? card.meaning.reversed : card.meaning.upright
    const keyword = reversed ? card.keywords.reversed[0] : card.keywords.upright[0]
    const symbol = dreamResult.keySymbols[0]?.name || '这个梦'

    const summary = `这张牌和你的梦，在说同一件事。梦里由 ${symbol} 先把问题抛出来，牌面则把应对它的方式说得更清楚。`
    const bridge = `梦里的主题是“${dreamResult.theme}”，而 ${card.nameCN}${reversed ? '逆位' : '正位'} 指向的是 ${keyword}。${cardMeaning} 把两者放在一起看，说明你现在最需要的不是继续解释，而是找到一个更具体的动作，去回应那个反复出现的内在信号。`
    const action = reversed
      ? `接下来一周，每次又被旧情绪拉回去时，都问自己一句：如果这张逆位的 ${card.nameCN} 是在提醒我停下来，它最担心我继续重复什么？`
      : `接下来一周，选一件和“${keyword}”有关的小事主动去做。让梦里的提醒，不只停在理解上，也落到行动里。`

    return { summary, bridge, action }
  }

  window.ArcaneAnalysis = {
    analyzeDream,
    generateTarotReading,
    combineDreamAndTarot,
  }
})()
