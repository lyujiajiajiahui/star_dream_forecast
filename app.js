(function () {
  const routes = [
    { id: 'home', label: '今日一卡', icon: '✦', hint: '从一张牌进入今夜' },
    { id: 'divination', label: '占卜室', icon: '☾', hint: '翻开此刻的命运波纹' },
    { id: 'dream', label: '解梦室', icon: '☁', hint: '听梦把心事说完' },
    { id: 'square', label: '广场', icon: '◌', hint: '看看别人的夜在低语' },
    { id: 'profile', label: '个人中心', icon: '☼', hint: '收起属于你的夜航痕迹' },
  ]

  const divinationCopy = {
    single: {
      chip: '一张牌，照亮此刻',
      lead: '当你心里只有一个最想问清的问题时，就让一张牌直直落下。它不会绕路，只会把当下最该看见的部分推到你面前。',
      useCase: '适合想快速看清当下一个问题，或需要一句明确提醒的时候。',
      breath: '把问题收成一句话，让这一张牌替你回应。',
      resultTitle: '这一张牌，已经把重心说出来了',
      resultSubtitle: '先看它落在哪个点上，再决定要不要继续追问。',
    },
    three: {
      chip: '过去 · 现在 · 未来',
      lead: '有些问题不能只看眼前。让三张牌把时间的脉络慢慢铺开，你会看见事情是怎么走到这里，又会往哪里去。',
      useCase: '适合想看清过去、现在、未来之间的牵引关系时使用。',
      breath: '把呼吸放慢，让时间自己排成一条线。',
      resultTitle: '时间的线，已经在牌面上展开了',
      resultSubtitle: '先别急着下结论，看看过去如何仍在影响现在。',
    },
    celtic: {
      chip: '复杂局面，适合慢慢翻',
      lead: '当你心里不只一个声音在拉扯，就别急着求快。让五张牌把表面、阻力、内心和走向一起摆出来。',
      useCase: '适合处理复杂纠结的局面，尤其是明知有拉扯却还看不清症结时。',
      breath: '先稳住心，再让更深的一层慢慢浮上来。',
      resultTitle: '这组牌，把纠结的纹路一层层摊开了',
      resultSubtitle: '从表面看到底层，你会更明白真正卡住的是哪里。',
    },
  }

  const STORAGE_KEY = 'arcane_whispers_static_state'
  const root = document.getElementById('app-root')
  const desktopNav = document.getElementById('desktop-nav')
  const mobileNav = document.getElementById('mobile-nav')
  const topStatus = document.getElementById('top-status')
  const modalRoot = document.getElementById('modal-root')

  const state = loadState()

  const ui = {
    route: getRouteFromHash(),
    homeFlipped: true,
    divination: {
      spreadType: 'single',
      stage: 'idle',
      breathIndex: 0,
      cards: [],
      revealedCount: 0,
      reading: null,
      saved: false,
      published: false,
    },
    dream: {
      tab: 'interpret',
      mode: 'free',
      text: '',
      guidedAnswers: Array.from({ length: window.ArcaneData.guidedQuestions.length }, () => ''),
      selectedSymbols: [],
      emotions: [],
      symbolQuery: '',
      category: '全部',
      loading: false,
      analysis: null,
      guidance: null,
      saved: false,
      published: false,
    },
    squareFilter: 'all',
    profileTab: 'readings',
    share: {
      anonymous: false,
    },
    timers: [],
  }

  ensureCommunitySeed()
  initStarfield()
  bindGlobalEvents()
  renderNavigation()
  renderApp()

  function bindGlobalEvents() {
    window.addEventListener('hashchange', () => {
      clearUiTimers()
      ui.route = getRouteFromHash()
      renderNavigation()
      renderApp()
    })

    document.getElementById('random-enter').addEventListener('click', () => {
      const candidates = routes.map((route) => route.id)
      goTo(candidates[Math.floor(Math.random() * candidates.length)])
    })

    modalRoot.addEventListener('click', (event) => {
      if (event.target === modalRoot || event.target.closest('[data-close-modal]')) {
        closeModal()
      }
    })
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return defaultState()
      return { ...defaultState(), ...JSON.parse(raw) }
    } catch (error) {
      return defaultState()
    }
  }

  function defaultState() {
    return {
      userName: '',
      isLoggedIn: false,
      readings: [],
      dreamEntries: [],
      communityReadings: [],
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    updateTopStatus()
  }

  function ensureCommunitySeed() {
    if (!state.communityReadings.length) {
      state.communityReadings = JSON.parse(JSON.stringify(window.ArcaneData.communitySeed))
      saveState()
    }
  }

  function getRouteFromHash() {
    const hash = (window.location.hash || '#/home').replace('#/', '')
    if (hash === 'dream-result') return 'dream-result'
    return routes.find((route) => route.id === hash)?.id || 'home'
  }

  function goTo(routeId) {
    window.location.hash = `#/${routeId}`
  }

  function uid() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  function formatRichText(text) {
    return escapeHtml(text).replace(/\n/g, '<br />')
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleString('zh-CN', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
    })
  }

  function formatDateShort(dateStr) {
    return new Date(dateStr).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
  }

  function formatDateWithWeekday(dateStr) {
    return new Date(dateStr).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  function getSnippet(text, length = 50) {
    const safe = String(text || '').replace(/\s+/g, ' ').trim()
    if (!safe) return ''
    return safe.length > length ? `${safe.slice(0, length)}…` : safe
  }

  function getShareDisplayName() {
    if (ui.share?.anonymous) return '匿名星行者'
    if (state.isLoggedIn && state.userName) return state.userName
    return '星海访客'
  }

  function convertSecondPersonToFirstPerson(text) {
    let result = String(text || '').trim()
    const replacements = [
      [/你们的/g, '我们的'],
      [/你的/g, '我的'],
      [/你最近/g, '我最近'],
      [/你现在/g, '我现在'],
      [/你已经/g, '我已经'],
      [/你正在/g, '我正在'],
      [/你会/g, '我会'],
      [/你要/g, '我要'],
      [/你想/g, '我想'],
      [/你该/g, '我该'],
      [/让你/g, '让我'],
      [/给你/g, '给我'],
      [/帮你/g, '帮我'],
      [/替你/g, '替我'],
      [/对你/g, '对我'],
      [/把你/g, '把我'],
      [/陪你/g, '陪我'],
      [/提醒你/g, '提醒我'],
      [/告诉你/g, '告诉我'],
      [/需要你/g, '需要我'],
      [/你/g, '我'],
    ]
    replacements.forEach(([pattern, replacement]) => {
      result = result.replace(pattern, replacement)
    })
    return result
  }

  function renderShareIdentityStrip(metaText) {
    const signedName = state.isLoggedIn && state.userName ? state.userName : '星海访客'
    return `
      <div class="share-strip">
        <div class="share-choice-group">
          <button type="button" class="toggle-chip ${ui.share.anonymous ? '' : 'active'}" data-share-identity="named">署名发布 · ${escapeHtml(signedName)}</button>
          <button type="button" class="toggle-chip ${ui.share.anonymous ? 'active' : ''}" data-share-identity="anonymous">匿名发布 · 匿名星行者</button>
        </div>
        <div class="share-meta">${metaText}</div>
      </div>
    `
  }

  function syncShareIdentityChips() {
    document.querySelectorAll('[data-share-identity]').forEach((button) => {
      const isAnonymous = button.dataset.shareIdentity === 'anonymous'
      button.classList.toggle('active', ui.share.anonymous === isAnonymous)
    })
  }

  function bindShareIdentitySwitches() {
    document.querySelectorAll('[data-share-identity]').forEach((button) => {
      button.addEventListener('click', () => {
        const nextAnonymous = button.dataset.shareIdentity === 'anonymous'
        if (ui.share.anonymous === nextAnonymous) return
        ui.share.anonymous = nextAnonymous
        syncShareIdentityChips()
      })
    })
  }

  function getEmptyGuidedAnswers() {
    return Array.from({ length: window.ArcaneData.guidedQuestions.length }, () => '')
  }

  function buildKeywordDreamText(selectedSymbols, emotions) {
    const symbolNames = (selectedSymbols || []).filter(Boolean)
    const emotionNames = (emotions || []).filter(Boolean)

    if (!symbolNames.length && !emotionNames.length) return ''
    if (symbolNames.length && emotionNames.length) {
      return `梦里反复出现 ${symbolNames.join('、')}，醒来后最明显的感受是 ${emotionNames.join('、')}。这些片段一直停在心里，没有散去。`
    }
    if (symbolNames.length) {
      return `梦里反复出现 ${symbolNames.join('、')}。这些意象在心里停了很久，像在提醒我留意某件还没说完的事。`
    }
    return `醒来后最明显的感受是 ${emotionNames.join('、')}。虽然画面已经模糊了，但那股情绪还留在身上。`
  }

  function getDreamVisibleSymbols() {
    const matchedIds = new Set(window.ArcaneData.searchSymbols(ui.dream.symbolQuery).map((item) => item.id))
    return window.ArcaneData.getSymbolsByCategory(ui.dream.category)
      .filter((item) => matchedIds.has(item.id))
  }

  function getDreamSymbolLimit() {
    return ui.dream.mode === 'keywords' ? 36 : 30
  }

  function renderDreamSymbolGridMarkup() {
    const symbols = getDreamVisibleSymbols().slice(0, getDreamSymbolLimit())
    if (!symbols.length) {
      return '<div class="field-help">今晚还没有找到对应的意象，换个词试试看。</div>'
    }

    return symbols.map((symbol) => `
      <button class="input-chip ${ui.dream.selectedSymbols.includes(symbol.name) ? 'active' : ''}" data-symbol="${escapeHtml(symbol.name)}">${escapeHtml(symbol.name)}</button>
    `).join('')
  }

  function syncDreamKeywordPreview() {
    const preview = document.querySelector('.dream-preview-card .result-text')
    if (!preview) return
    preview.textContent = buildKeywordDreamText(ui.dream.selectedSymbols, ui.dream.emotions) || '先点几枚词，让梦的轮廓慢慢浮起来。'
  }

  function syncDreamCategoryChips() {
    document.querySelectorAll('[data-symbol-category]').forEach((button) => {
      button.classList.toggle('active', button.dataset.symbolCategory === ui.dream.category)
    })
  }

  function refreshDreamSymbolGrid() {
    const grid = document.querySelector('.symbol-grid')
    if (!grid) return
    grid.innerHTML = renderDreamSymbolGridMarkup()
  }

  function getDreamSubmission() {
    if (ui.dream.mode === 'guided') {
      const answers = ui.dream.guidedAnswers
        .map((answer, index) => ({
          question: window.ArcaneData.guidedQuestions[index],
          answer: String(answer || '').trim(),
        }))
        .filter((item) => item.answer)

      return {
        analysisText: answers.map((item) => `${item.question} ${item.answer}`).join(' '),
        archiveContent: answers.map((item) => `${item.question}\n${item.answer}`).join('\n\n'),
      }
    }

    if (ui.dream.mode === 'keywords') {
      const keywordText = buildKeywordDreamText(ui.dream.selectedSymbols, ui.dream.emotions)
      return {
        analysisText: keywordText,
        archiveContent: keywordText,
      }
    }

    return {
      analysisText: String(ui.dream.text || '').trim(),
      archiveContent: String(ui.dream.text || '').trim(),
    }
  }

  function updateDreamMode(nextMode) {
    ui.dream.mode = nextMode
    ui.dream.analysis = null
    ui.dream.guidance = null
    ui.dream.saved = false
    ui.dream.published = false
  }

  function resetDreamDraft() {
    ui.dream = {
      ...ui.dream,
      text: '',
      guidedAnswers: getEmptyGuidedAnswers(),
      selectedSymbols: [],
      emotions: [],
      symbolQuery: '',
      category: '全部',
      loading: false,
      analysis: null,
      guidance: null,
      saved: false,
      published: false,
    }
  }

  function addReadingRecord() {
    if (!ui.divination.reading || !ui.divination.cards.length) return
    const entry = {
      id: uid(),
      date: new Date().toISOString(),
      spreadType: ui.divination.spreadType,
      cards: ui.divination.cards,
      interpretation: `${ui.divination.reading.overview} ${ui.divination.reading.action}`,
      isPublic: false,
      likes: 0,
      likedByMe: false,
      postType: 'tarot',
      title: ui.divination.reading.headline,
      emotionTags: [],
    }
    state.readings.unshift(entry)
    ui.divination.saved = true
    saveState()
  }

  function addDreamRecord(submission) {
    if (!ui.dream.analysis) return
    const title = `${ui.dream.analysis.keySymbols[0]?.name || '这个梦'}带出的 ${ui.dream.analysis.theme}`
    const content = submission.archiveContent
    const lucidity = Math.min(10, Math.max(3, Math.floor(content.length / 20)))
    state.dreamEntries.unshift({
      id: uid(),
      date: new Date().toISOString(),
      title,
      content,
      inputMode: ui.dream.mode,
      symbols: ui.dream.selectedSymbols,
      interpretation: ui.dream.analysis.summary,
      analysis: ui.dream.analysis,
      emotionTags: ui.dream.emotions,
      lucidity,
    })
    ui.dream.saved = true
    saveState()
  }

  function publishCommunityPost(payload) {
    const normalizedPayload = {
      ...payload,
      interpretation: convertSecondPersonToFirstPerson(payload.interpretation),
    }

    state.communityReadings.unshift({
      id: uid(),
      date: new Date().toISOString(),
      isPublic: true,
      likes: Math.floor(Math.random() * 10),
      likedByMe: false,
      authorName: getShareDisplayName(),
      anonymous: Boolean(ui.share?.anonymous),
      ...normalizedPayload,
    })
    saveState()
  }

  function getCombinedRecords() {
    const readingRecords = state.readings.map((item) => ({
      id: item.id,
      recordType: 'tarot',
      icon: '☾',
      typeLabel: '占卜',
      date: item.date,
      title: item.title || '一组牌阵',
      summary: getSnippet(item.interpretation, 52),
      detail: item.interpretation,
      meta: item.spreadType === 'three' ? '时间之流' : item.spreadType === 'celtic' ? '简易十字' : '单张神谕',
      tags: item.cards?.map((card) => `${card.card.nameCN}${card.reversed ? '逆位' : '正位'}`).slice(0, 5) || [],
    }))

    const dreamRecords = state.dreamEntries.map((item) => ({
      id: item.id,
      recordType: 'dream',
      icon: '☁',
      typeLabel: '解梦',
      date: item.date,
      title: item.title,
      summary: getSnippet(item.content || item.interpretation, 52),
      detail: item.analysis?.summary || item.interpretation,
      rawText: item.content,
      meta: item.inputMode === 'guided' ? '问题引导' : item.inputMode === 'keywords' ? '关键词拼梦' : '自由讲述',
      tags: item.emotionTags || [],
    }))

    return [...readingRecords, ...dreamRecords].sort((a, b) => new Date(b.date) - new Date(a.date))
  }

  function updateTopStatus() {
    topStatus.textContent = state.isLoggedIn ? `${state.userName}，欢迎回来` : '访客模式'
  }

  function isActiveRoute(routeId) {
    return ui.route === routeId || (ui.route === 'dream-result' && routeId === 'dream')
  }

  function renderNavigation() {
    updateTopStatus()
    const desktopHtml = `
      <div class="nav-list">
        ${routes.map((route) => `
          <button class="nav-item ${isActiveRoute(route.id) ? 'active' : ''}" data-route="${route.id}">
            <span class="nav-icon">${route.icon}</span>
            <span class="nav-copy">
              <strong>${route.label}</strong>
              <span>${route.hint}</span>
            </span>
          </button>
        `).join('')}
      </div>
    `
    desktopNav.innerHTML = desktopHtml

    const mobileHtml = `
      <div class="mobile-nav-grid">
        ${routes.map((route) => `
          <button class="mobile-item ${isActiveRoute(route.id) ? 'active' : ''}" data-route="${route.id}">
            <span>${route.icon}</span>
            <span>${route.label}</span>
          </button>
        `).join('')}
      </div>
    `
    mobileNav.innerHTML = mobileHtml

    document.querySelectorAll('[data-route]').forEach((button) => {
      button.addEventListener('click', () => goTo(button.dataset.route))
    })
  }

  function clearUiTimers() {
    while (ui.timers.length) {
      const timer = ui.timers.pop()
      clearTimeout(timer)
      clearInterval(timer)
    }
  }

  function renderApp() {
    let view = null
    if (ui.route === 'home') view = renderHome()
    if (ui.route === 'divination') view = renderDivination()
    if (ui.route === 'dream') view = renderDreamRoom()
    if (ui.route === 'dream-result') view = renderDreamResult()
    if (ui.route === 'square') view = renderSquare()
    if (ui.route === 'profile') view = renderProfile()

    root.innerHTML = view.html
    renderNavigation()
    updateTopStatus()
    bindRouteButtons(root)
    view.mount?.()
  }

  function bindRouteButtons(scope) {
    scope.querySelectorAll('[data-route]').forEach((button) => {
      button.addEventListener('click', () => goTo(button.dataset.route))
    })
  }

  function renderTarotCard(drawn, options) {
    const symbol = window.ArcaneData.symbolSvgs[drawn.card.symbol] || window.ArcaneData.symbolSvgs['circle-cross']
    const sizeClass = options?.size === 'small' ? 'small' : ''
    const flipped = options?.flipped !== false
    const reversedClass = drawn.reversed ? 'reversed' : ''
    const indexAttr = typeof options?.cardIndex === 'number' ? `data-flip-card="${options.cardIndex}"` : ''
    return `
      <div class="tarot-card ${sizeClass} ${flipped ? 'flipped' : ''}" ${indexAttr}>
        <div class="card-shell">
          <div class="card-face card-back">
            <div class="card-back-core"><span>✦</span></div>
          </div>
          <div class="card-face card-front ${reversedClass}">
            <div class="card-head">
              <div class="roman">${drawn.card.roman}</div>
              <div class="name-cn">${drawn.card.nameCN}</div>
              <div class="name-en">${drawn.card.name}</div>
            </div>
            <div class="symbol-holder">${symbol}</div>
            <div class="card-foot">
              <div class="card-badge">${drawn.reversed ? '逆位' : '正位'}</div>
              <div class="card-meta">${escapeHtml((drawn.reversed ? drawn.card.keywords.reversed : drawn.card.keywords.upright).slice(0, 3).join('、'))}</div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  function runDivinationFlipSequence() {
    const cards = Array.from(document.querySelectorAll('.tarot-card[data-flip-card]'))
    if (!cards.length) return
    ui.divination.revealedCount = ui.divination.cards.length
    cards.forEach((card, index) => {
      ui.timers.push(setTimeout(() => {
        card.classList.add('flipped')
      }, 220 * index))
    })
  }

  function renderHome() {
    const daily = window.ArcaneData.getDailyCardSeeded()
    const features = [
      { title: '解梦室', text: '让梦里的雾，慢慢显出名字。', route: 'dream', icon: '☁' },
      { title: '占卜室', text: '翻开牌面，听命运轻声落下。', route: 'divination', icon: '☾' },
      { title: '广场', text: '看见别人的夜，也照见自己的心。', route: 'square', icon: '◌' },
      { title: '个人中心', text: '把每一次抽牌与梦醒，收进你的秘境档案。', route: 'profile', icon: '☼' },
    ]

    return {
      html: `
        <div class="page panel-stack">
          <section class="hero-panel glass-panel">
            <div class="hero-grid">
              <div class="hero-copy">
                <div class="small-chip active">深空暗色 · 金色微光 · 夜色秘境</div>
                <h1>把抽牌和解梦，做成一场真正有回应的夜间对话</h1>
                <p class="lead">在安静的夜里，抽一张牌，听一个梦，让那些白天说不出口的心事慢慢浮上来。</p>
                <div class="hero-actions">
                  <button class="primary-button" data-route="dream">先去解一个梦</button>
                  <button class="secondary-button" data-route="divination">抽一组牌看看</button>
                </div>
                <div class="stats-grid" style="margin-top:24px;">
                    <div class="metric-card">
                    <div class="metric-label">梦境档案</div>
                    <div class="metric-value">${state.dreamEntries.length}</div>
                    <div class="muted" style="color:#f2f6ff;">每一次记录，都会让潜意识的线条更清楚。</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-label">牌阵记录</div>
                    <div class="metric-value">${state.readings.length}</div>
                    <div class="muted" style="color:#f2f6ff;">你抽过的牌，会慢慢拼出你的主题。</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-label">广场共鸣</div>
                    <div class="metric-value">${state.communityReadings.length}</div>
                    <div class="muted" style="color:#f2f6ff;">别人的夜晚，也常常照见自己的夜晚。</div>
                  </div>
                </div>
              </div>
              <div class="card-stage">
                <div>
                  ${renderTarotCard(daily, { flipped: ui.homeFlipped })}
                  <div class="section-panel" style="margin-top:18px; padding:18px; text-align:center;">
                    <div class="floating-hint"><span class="pulse-dot"></span><span>今日一卡</span></div>
                    <h3 class="tarot-title" style="margin:10px 0 6px;">${daily.card.nameCN} ${daily.reversed ? '逆位' : '正位'}</h3>
                    <p class="muted">${escapeHtml(daily.reversed ? daily.card.meaning.reversed : daily.card.meaning.upright)}</p>
                    <div class="button-row" style="justify-content:center; margin-top:14px;">
                      <button class="soft-button" id="daily-flip">${ui.homeFlipped ? '重新合上' : '翻开今日之牌'}</button>
                      <button class="secondary-button" data-route="divination">进入占卜室</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div class="section-header">
              <div>
                <h2 class="section-title">今晚可以从哪里进入</h2>
                <p class="section-subtitle">每个入口都带着不同的语气，但会通向同一个目标：更了解自己。</p>
              </div>
            </div>
            <div class="feature-grid">
              ${features.map((item) => `
                <div class="feature-card">
                  <div class="mode-icon">${item.icon}</div>
                  <h3>${item.title}</h3>
                  <p class="card-sub" style="color:#f2f6ff;">${item.text}</p>
                  <div class="button-row" style="margin-top:14px;">
                    <button class="soft-button" data-route="${item.route}">现在进入</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>

          <section class="quote-card section-panel">
            <p class="result-quote">你看见的每一个梦，不一定在预言未来，但几乎都在诚实地告诉你此刻的内在天气。</p>
          </section>
        </div>
      `,
      mount() {
        const flipButton = document.getElementById('daily-flip')
        if (flipButton) {
          flipButton.addEventListener('click', () => {
            ui.homeFlipped = !ui.homeFlipped
            renderApp()
          })
        }
      },
    }
  }

  function renderDivination() {
    const reading = ui.divination.reading
    const spreadOption = window.ArcaneData.spreadOptions.find((item) => item.type === ui.divination.spreadType)
    const spreadMeta = divinationCopy[ui.divination.spreadType]
    const cardsHtml = ui.divination.cards.map((card, index) => `
      <div style="display:grid; gap:12px; justify-items:center;">
        ${renderTarotCard(card, { size: ui.divination.cards.length > 1 ? 'small' : '', flipped: index < ui.divination.revealedCount, cardIndex: index })}
        <div class="small-chip active">${escapeHtml(card.position?.label || '')}</div>
      </div>
    `).join('')

    return {
      html: `
        <div class="page panel-stack">
          ${ui.divination.stage === 'idle' ? `
            <section class="hero-panel glass-panel">
              <div class="hero-grid">
                <div class="hero-copy">
                  <div class="small-chip active">${escapeHtml(spreadMeta.chip)}</div>
                  <h2>占卜室</h2>
                  <p class="lead">${escapeHtml(spreadMeta.lead)}</p>
                  <div class="tabs">
                    ${window.ArcaneData.spreadOptions.map((spread) => `
                      <button class="tab-button ${ui.divination.spreadType === spread.type ? 'active' : ''}" data-spread="${spread.type}">
                        ${spread.label}
                      </button>
                    `).join('')}
                  </div>
                </div>
                <div class="section-panel" style="padding:22px;">
                  <div class="card-label">这组牌什么时候最适合翻开</div>
                  <h3 class="card-title">${escapeHtml(spreadOption.label)}</h3>
                  <p class="card-sub">${escapeHtml(spreadMeta.useCase)}</p>
                  <div class="detail-text" style="margin-top:12px; color:#f2f6ff;">${escapeHtml(spreadOption.desc)}</div>
                  <div class="button-row" style="margin-top:14px;">
                    <button class="primary-button" id="start-draw">开始抽牌</button>
                    <button class="secondary-button" id="reset-draw">清空重来</button>
                  </div>
                </div>
              </div>
            </section>
          ` : ''}

          ${ui.divination.stage === 'breathing' ? `
            <section class="section-panel breath-panel divination-stage-panel">
              <div class="breath-orb"></div>
              <div class="breath-stage">吸气 · 停留 · 呼气</div>
              <div class="breath-line"><span class="pulse-dot pulse-soft"></span><span>${escapeHtml(spreadMeta.breath)}</span></div>
            </section>
          ` : ''}

          ${ui.divination.stage === 'result' ? `
            <section class="section-panel divination-stage-panel" style="padding:24px;">
              <div class="section-header">
                <div>
                  <div class="small-chip active">${escapeHtml(spreadMeta.chip)}</div>
                  <h2 class="section-title" style="margin-top:12px;">${escapeHtml(spreadMeta.resultTitle)}</h2>
                  <p class="section-subtitle">${escapeHtml(spreadMeta.resultSubtitle)}</p>
                </div>
              </div>
              <div class="divination-cards-grid">${cardsHtml}</div>
            </section>
          ` : ''}

          ${reading ? `
            <section class="panel-stack divination-stage-panel">
              <div class="result-card highlight">
                <div class="result-header">
                  <div class="result-icon">✦</div>
                  <div>
                    <div class="card-label">这次抽牌最核心的一句话</div>
                    <h3 class="card-title">${escapeHtml(reading.headline)}</h3>
                  </div>
                </div>
                <div class="result-text">${escapeHtml(reading.overview)}</div>
              </div>

              <div class="results-grid">
                ${reading.stories.map((story) => `
                  <div class="result-card">
                    <div class="result-header">
                      <div class="result-icon">☾</div>
                      <div>
                        <div class="card-label">${escapeHtml(story.title)}</div>
                        <h3 class="card-title">${escapeHtml(story.cardName)}</h3>
                      </div>
                    </div>
                    <div class="result-text">${escapeHtml(story.text)}</div>
                  </div>
                `).join('')}
              </div>

                              <div class="result-card">

                              <div class="result-header">

                                <div class="result-icon">☼</div>

                                <div>

                                  <div class="card-label">更适合你现在的行动方式</div>

                                  <h3 class="card-title">${escapeHtml(reading.actionTitle)}</h3>

                                </div>

                              </div>

              
                <div class="result-text">${escapeHtml(reading.action)}</div>
                <div class="auto-save-banner">
                  <span>已自动收录到个人记录</span>
                  <span>${escapeHtml(formatDateWithWeekday(new Date().toISOString()))}</span>
                </div>
                ${renderShareIdentityStrip('默认公开展示 · 一键同步到广场')}
                <div class="button-row" style="margin-top:16px;">
                  <button class="secondary-button" id="publish-reading">${ui.divination.published ? '已发布到广场' : '发布到广场'}</button>
                  <button class="secondary-button" id="draw-again">重新选牌阵</button>
                </div>
              </div>
            </section>
          ` : ''}
        </div>
      `,
      mount() {
        document.querySelectorAll('[data-spread]').forEach((button) => {
          button.addEventListener('click', () => {
            ui.divination.spreadType = button.dataset.spread
            ui.divination.stage = 'idle'
            ui.divination.cards = []
            ui.divination.revealedCount = 0
            ui.divination.reading = null
            ui.divination.saved = false
            ui.divination.published = false
            renderApp()
          })
        })

        const resetDrawButton = document.getElementById('reset-draw')
        if (resetDrawButton) {
          resetDrawButton.addEventListener('click', () => {
            clearUiTimers()
            ui.divination = {
              spreadType: ui.divination.spreadType,
              stage: 'idle', breathIndex: 0, cards: [], revealedCount: 0, reading: null, saved: false, published: false,
            }
            renderApp()
          })
        }

        const startDrawButton = document.getElementById('start-draw')
        if (startDrawButton) {
          startDrawButton.addEventListener('click', () => {
            clearUiTimers()
            const selectedSpread = ui.divination.spreadType
            ui.divination.stage = 'breathing'
            ui.divination.reading = null
            ui.divination.cards = []
            ui.divination.revealedCount = 0
            ui.divination.saved = false
            ui.divination.published = false
            renderApp()
            requestAnimationFrame(() => {
              document.querySelector('.divination-stage-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            })

            ui.timers.push(setTimeout(() => {
              const cards = window.ArcaneData.drawSpread(selectedSpread)
              ui.divination.spreadType = selectedSpread
              ui.divination.cards = cards
              ui.divination.stage = 'result'
              ui.divination.revealedCount = 0
              ui.divination.reading = window.ArcaneAnalysis.generateTarotReading(cards, selectedSpread)
              addReadingRecord()
              renderApp()
            }, 3400))
          })
        }

        if (ui.divination.stage === 'result' && ui.divination.cards.length && ui.divination.revealedCount === 0) {
          requestAnimationFrame(() => {
            runDivinationFlipSequence()
          })
        }

        const saveReadingButton = document.getElementById('save-reading')
        if (saveReadingButton) {
          saveReadingButton.addEventListener('click', () => {
            if (ui.divination.saved) return
            state.readings.unshift({
              id: uid(),
              date: new Date().toISOString(),
              spreadType: ui.divination.spreadType,
              cards: ui.divination.cards,
              interpretation: `${ui.divination.reading.overview} ${ui.divination.reading.action}`,
              isPublic: false,
              likes: 0,
              likedByMe: false,
              postType: 'tarot',
              title: ui.divination.reading.headline,
              emotionTags: [],
            })
            ui.divination.saved = true
            saveState()
            renderApp()
          })
        }

        const publishReadingButton = document.getElementById('publish-reading')
        if (publishReadingButton) {
          publishReadingButton.addEventListener('click', () => {
            if (ui.divination.published || !ui.divination.reading) return
            publishCommunityPost({
              spreadType: ui.divination.spreadType,
              cards: ui.divination.cards,
              interpretation: `${ui.divination.reading.overview} ${ui.divination.reading.action}`,
              postType: 'tarot',
              title: ui.divination.reading.headline,
              emotionTags: [],
            })
            ui.divination.published = true
            renderApp()
          })
        }

        bindShareIdentitySwitches()

        const drawAgainButton = document.getElementById('draw-again')
        if (drawAgainButton) {
          drawAgainButton.addEventListener('click', () => {
            clearUiTimers()
            ui.divination.stage = 'idle'
            ui.divination.cards = []
            ui.divination.revealedCount = 0
            ui.divination.reading = null
            ui.divination.saved = false
            ui.divination.published = false
            renderApp()
          })
        }
      },
    }
  }

  function renderDreamRoom() {
    const symbols = getDreamVisibleSymbols()

    const analysis = ui.dream.analysis
    const guidance = ui.dream.guidance
    const dreamDraft = getDreamSubmission()
    const keywordPreview = buildKeywordDreamText(ui.dream.selectedSymbols, ui.dream.emotions)

    return {
      html: `
        <div class="page panel-stack">
          <section class="hero-panel glass-panel">
            <div class="hero-grid">
              <div class="hero-copy">
                <div class="small-chip active">梦里旧影 · 原型回声 · 夜色解读</div>
                <h2>解梦室</h2>
                <p class="lead">把记得的片段交给夜色。那些反复出现的人、路、门与水面，也许正替你说出还没说出口的心事。</p>
                <div class="tabs">
                  <button class="tab-button ${ui.dream.tab === 'interpret' ? 'active' : ''}" data-dream-tab="interpret">开始解一个梦</button>
                  <button class="tab-button ${ui.dream.tab === 'journal' ? 'active' : ''}" data-dream-tab="journal">查看梦境档案</button>
                </div>
              </div>
              <div class="section-panel" style="padding:22px;">
                <div class="card-label">夜色会替你记住那些细节</div>
                <h3 class="card-title">梦不会被草率解释</h3>
                <p class="card-sub">它会像一封迟来的夜信，慢慢显出真正指向你的句子。</p>
              </div>
            </div>
          </section>

          <div class="panel-stack">
            <section class="panel-stack">
              ${ui.dream.tab === 'interpret' ? `
                <div class="section-panel" style="padding:24px;">
                  <div class="section-header">
                    <div>
                      <h2 class="section-title">把梦交给夜色</h2>
                      <p class="section-subtitle">选一种最顺手的方式，把今夜还留在心里的片段说出来。</p>
                    </div>
                  </div>
                  <div class="tabs">
                    <button class="mode-button ${ui.dream.mode === 'free' ? 'active' : ''}" data-dream-mode="free">自由讲述</button>
                    <button class="mode-button ${ui.dream.mode === 'guided' ? 'active' : ''}" data-dream-mode="guided">问题引导</button>
                    <button class="mode-button ${ui.dream.mode === 'keywords' ? 'active' : ''}" data-dream-mode="keywords">关键词拼梦</button>
                  </div>

                  ${ui.dream.mode === 'free' ? `
                    <div style="margin-top:18px;">
                      <textarea id="dream-text" placeholder="比如：我梦见自己一直在旧学校找教室，明明要考试了，却怎么都找不到门。后来我看到一条蛇从楼梯旁边慢慢爬出来，心里很慌，但腿像灌了铅一样跑不动。">${escapeHtml(ui.dream.text)}</textarea>
                      <div class="field-help" style="margin-top:10px;">把你记得最清楚的画面、动作和醒来时的感觉写下来就好。</div>
                    </div>
                  ` : ''}

                  ${ui.dream.mode === 'guided' ? `
                    <div class="guided-flow" style="margin-top:18px;">
                      ${window.ArcaneData.guidedQuestions.map((question, index) => `
                        <div class="dream-mode guided-step">
                          <div class="guided-index">${String(index + 1).padStart(2, '0')}</div>
                          <div class="panel-stack" style="gap:10px;">
                            <div>
                              <h3>${escapeHtml(question)}</h3>
                              <p class="card-sub">顺着这一问往下写，不必完整，也不必漂亮。</p>
                            </div>
                            <textarea data-guided-answer="${index}" placeholder="把这一段记得的内容写下来……">${escapeHtml(ui.dream.guidedAnswers[index] || '')}</textarea>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}

                  ${ui.dream.mode === 'keywords' ? `
                    <div class="panel-stack" style="margin-top:18px;">
                      <div>
                        <div class="card-label" style="margin-bottom:12px;">把梦里出现过的元素点出来</div>
                        <div class="button-row" style="margin-bottom:12px;">
                          <input id="symbol-query" placeholder="搜索意象，比如 蛇、考试、水、房子" value="${escapeHtml(ui.dream.symbolQuery)}" />
                        </div>
                        <div class="filter-row" style="margin-bottom:12px;">
                          ${window.ArcaneData.dreamCategories.map((category) => `
                            <button class="filter-chip ${ui.dream.category === category ? 'active' : ''}" data-symbol-category="${category}">${category}</button>
                          `).join('')}
                        </div>
                        <div class="symbol-grid">
                          ${symbols.slice(0, 36).map((symbol) => `
                            <button class="input-chip ${ui.dream.selectedSymbols.includes(symbol.name) ? 'active' : ''}" data-symbol="${symbol.name}">${symbol.name}</button>
                          `).join('')}
                        </div>
                        <div class="field-help" style="margin-top:10px;">不用自己组织句子，点出你记得的词，梦就会慢慢成形。</div>
                      </div>
                    </div>
                  ` : ''}
                </div>

                <div class="section-panel" style="padding:24px;">
                  <div class="section-header">
                    <div>
                      <h2 class="section-title">${ui.dream.mode === 'guided' ? '最后点一下情绪' : ui.dream.mode === 'keywords' ? '把词的温度补全' : '再留一点醒来的感觉'}</h2>
                      <p class="section-subtitle">${ui.dream.mode === 'guided' ? '问题已经帮你把梦铺开了，这里只需要留下醒来后最明显的感受。' : ui.dream.mode === 'keywords' ? '词已经够了，只要补上醒来后的情绪，轮廓就会更完整。' : '写完梦以后，只补醒来后的感觉，再挑几个最忘不掉的意象就够了。'}</p>
                    </div>
                  </div>

                  <div class="panel-stack">
                    ${ui.dream.mode === 'free' ? `
                      <div>
                        <div class="card-label" style="margin-bottom:12px;">如果还有几个意象停在心里，也可以点出来</div>
                        <div class="button-row" style="margin-bottom:12px;">
                          <input id="symbol-query" placeholder="搜索意象，比如 蛇、考试、水、房子" value="${escapeHtml(ui.dream.symbolQuery)}" />
                        </div>
                        <div class="filter-row" style="margin-bottom:12px;">
                          ${window.ArcaneData.dreamCategories.map((category) => `
                            <button class="filter-chip ${ui.dream.category === category ? 'active' : ''}" data-symbol-category="${category}">${category}</button>
                          `).join('')}
                        </div>
                        <div class="symbol-grid">
                          ${symbols.slice(0, 30).map((symbol) => `
                            <button class="input-chip ${ui.dream.selectedSymbols.includes(symbol.name) ? 'active' : ''}" data-symbol="${symbol.name}">${symbol.name}</button>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}

                    <div>
                      <div class="card-label" style="margin-bottom:12px;">醒来后最明显的感受</div>
                      <div class="tag-row">
                        ${window.ArcaneData.dreamEmotionTags.map((tag) => `
                          <button class="tag-chip ${ui.dream.emotions.includes(tag) ? 'active' : ''}" data-emotion="${tag}">${tag}</button>
                        `).join('')}
                      </div>
                    </div>

                    ${ui.dream.mode === 'keywords' ? `
                      <div class="result-card highlight dream-preview-card">
                        <div class="result-header">
                          <div class="result-icon">✧</div>
                          <div>
                            <div class="card-label">今夜的片段</div>
                            <h3 class="card-title">词已经开始连成梦</h3>
                          </div>
                        </div>
                        <div class="result-text">${escapeHtml(keywordPreview || '先点几枚词，让梦的轮廓慢慢浮起来。')}</div>
                      </div>
                    ` : ''}
                  </div>

                  <div class="button-row" style="margin-top:18px;">
                    <button class="primary-button" id="analyze-dream">${ui.dream.loading ? '夜色正在整理这些片段…' : '开始解梦'}</button>
                    <button class="secondary-button" id="reset-dream">清空重来</button>
                  </div>
                </div>
              ` : `
                <div class="section-panel" style="padding:24px;">
                  <div class="section-header">
                    <div>
                      <h2 class="section-title">梦境档案</h2>
                      <p class="section-subtitle">你已经记录的梦，会慢慢拼出一些长期反复的主题。</p>
                    </div>
                  </div>
                  <div class="panel-stack">
                    ${state.dreamEntries.length ? state.dreamEntries.map((entry) => `
                      <div class="journal-card">
                        <div class="detail-head">
                          <div class="result-icon">☁</div>
                          <div>
                            <div class="card-label">${formatDate(entry.date)}</div>
                            <h3 class="card-title">${escapeHtml(entry.title)}</h3>
                          </div>
                        </div>
                        <div class="detail-text">${escapeHtml(entry.interpretation)}</div>
                        <div class="button-row" style="margin-top:14px;">
                          <button class="soft-button" data-open-dream="${entry.id}">查看完整解读</button>
                          <button class="secondary-button" data-delete-dream="${entry.id}">删除这条记录</button>
                        </div>
                      </div>
                    `).join('') : '<div class="empty-state">你还没有保存过梦。先去解一个梦，留住第一份记录吧。</div>'}
                  </div>
                </div>
              `}
            </section>

            <section class="panel-stack">
              ${analysis ? `
                <div class="result-card highlight">
                  <div class="result-header">
                    <div class="result-icon">✦</div>
                    <div>
                      <div class="card-label">上一份解读已经被收进独立结果页</div>
                      <h3 class="card-title">这次的梦，不会再挤在输入框下面了</h3>
                    </div>
                  </div>
                  <div class="result-text">${escapeHtml(analysis.summary)}</div>
                  <div class="button-row" style="margin-top:16px;">
                    <button class="secondary-button" data-route="dream-result">打开上一份完整解读</button>
                    <button class="soft-button" id="start-fresh-dream">重新开始一条新梦</button>
                  </div>
                </div>
              ` : `
                <div class="quote-card result-card">
                  <p class="result-quote">梦不是要你立刻得出答案，而是先把真正该被看见的部分送到你面前。</p>
                </div>
              `}
            </section>
          </div>
        </div>
      `,
      mount() {
        document.querySelectorAll('[data-dream-tab]').forEach((button) => {
          button.addEventListener('click', () => {
            ui.dream.tab = button.dataset.dreamTab
            renderApp()
          })
        })

        document.querySelectorAll('[data-dream-mode]').forEach((button) => {
          button.addEventListener('click', () => {
            updateDreamMode(button.dataset.dreamMode)
            renderApp()
          })
        })

        document.querySelectorAll('[data-guided-answer]').forEach((field) => {
          field.addEventListener('input', (event) => {
            const index = Number(event.target.dataset.guidedAnswer)
            ui.dream.guidedAnswers[index] = event.target.value
          })
        })

        const dreamInteractiveZone = root.querySelector('.page')
        if (dreamInteractiveZone) {
          dreamInteractiveZone.addEventListener('click', (event) => {
            const target = event.target instanceof Element ? event.target : null
            if (!target) return

            const emotionButton = target.closest('[data-emotion]')
            if (emotionButton) {
              const tag = emotionButton.dataset.emotion
              if (ui.dream.emotions.includes(tag)) {
                ui.dream.emotions = ui.dream.emotions.filter((item) => item !== tag)
              } else {
                ui.dream.emotions = [...ui.dream.emotions, tag]
              }
              emotionButton.classList.toggle('active', ui.dream.emotions.includes(tag))
              syncDreamKeywordPreview()
              return
            }

            const categoryButton = target.closest('[data-symbol-category]')
            if (categoryButton) {
              const nextCategory = categoryButton.dataset.symbolCategory
              if (nextCategory === ui.dream.category) return
              ui.dream.category = nextCategory
              syncDreamCategoryChips()
              refreshDreamSymbolGrid()
              return
            }

            const symbolButton = target.closest('[data-symbol]')
            if (symbolButton) {
              const name = symbolButton.dataset.symbol
              if (ui.dream.selectedSymbols.includes(name)) {
                ui.dream.selectedSymbols = ui.dream.selectedSymbols.filter((item) => item !== name)
              } else {
                ui.dream.selectedSymbols = [...ui.dream.selectedSymbols, name]
              }
              symbolButton.classList.toggle('active', ui.dream.selectedSymbols.includes(name))
              syncDreamKeywordPreview()
            }
          })
        }

        const symbolQueryInput = document.getElementById('symbol-query')
        if (symbolQueryInput) {
          symbolQueryInput.addEventListener('input', (event) => {
            ui.dream.symbolQuery = event.target.value
            refreshDreamSymbolGrid()
          })
        }

        const dreamText = document.getElementById('dream-text')
        if (dreamText) {
          dreamText.addEventListener('input', (event) => {
            ui.dream.text = event.target.value
          })
        }

        const resetDream = document.getElementById('reset-dream')
        if (resetDream) {
          resetDream.addEventListener('click', () => {
            clearUiTimers()
            resetDreamDraft()
            renderApp()
          })
        }

        const startFreshDream = document.getElementById('start-fresh-dream')
        if (startFreshDream) {
          startFreshDream.addEventListener('click', () => {
            clearUiTimers()
            resetDreamDraft()
            renderApp()
          })
        }

        const analyzeButton = document.getElementById('analyze-dream')
        if (analyzeButton) {
          analyzeButton.addEventListener('click', () => {
            clearUiTimers()
            const freeText = (document.getElementById('dream-text')?.value || '').trim()
            if (ui.dream.mode === 'free') {
              ui.dream.text = freeText
            }
            const submission = getDreamSubmission()
            if (!submission.analysisText) {
              openModal(`
                <div class="profile-card login-panel">
                  <div class="profile-letter">!</div>
                  <h3 class="card-title">先把梦写下来</h3>
                  <p class="card-sub">至少留下一道你最忘不掉的画面，夜色才知道该从哪里开口。</p>
                  <div class="button-row" style="justify-content:center; margin-top:14px;"><button class="primary-button" data-close-modal>我知道了</button></div>
                </div>
              `)
              return
            }

            ui.dream.saved = false
            ui.dream.published = false
            ui.dream.loading = true
            renderApp()
            ui.timers.push(setTimeout(() => {
              const analysis = window.ArcaneAnalysis.analyzeDream(
                submission.analysisText,
                ui.dream.selectedSymbols,
                ui.dream.emotions,
                ui.dream.mode,
              )
              ui.dream.analysis = analysis
              ui.dream.loading = false
              ui.dream.guidance = null
              addDreamRecord(submission)
              goTo('dream-result')
            }, 900))
          })
        }

        const saveDreamButton = document.getElementById('save-dream')
        if (saveDreamButton) {
          saveDreamButton.addEventListener('click', () => {
            if (ui.dream.saved || !ui.dream.analysis) return
            const submission = getDreamSubmission()
            const title = `${ui.dream.analysis.keySymbols[0]?.name || '这个梦'}带出的 ${ui.dream.analysis.theme}`
            state.dreamEntries.unshift({
              id: uid(),
              date: new Date().toISOString(),
              title,
              content: submission.archiveContent,
              inputMode: ui.dream.mode,
              symbols: ui.dream.selectedSymbols,
              interpretation: ui.dream.analysis.summary,
              analysis: ui.dream.analysis,
              emotionTags: ui.dream.emotions,
              lucidity: Math.min(10, Math.max(3, Math.floor(submission.archiveContent.length / 20))),
            })
            ui.dream.saved = true
            saveState()
            renderApp()
          })
        }

        const publishDreamButton = document.getElementById('publish-dream')
        if (publishDreamButton) {
          publishDreamButton.addEventListener('click', () => {
            if (ui.dream.published || !ui.dream.analysis) return
            publishCommunityPost({
              spreadType: 'single',
              cards: [],
              interpretation: `${ui.dream.analysis.summary} ${ui.dream.analysis.insight}`,
              postType: guidance ? 'combined' : 'dream',
              title: `${ui.dream.analysis.keySymbols[0]?.name || '这个梦'}告诉我的事`,
              emotionTags: ui.dream.emotions,
            })
            ui.dream.published = true
            renderApp()
          })
        }

        bindShareIdentitySwitches()

        const drawGuidanceButton = document.getElementById('draw-guidance')
        if (drawGuidanceButton) {
          drawGuidanceButton.addEventListener('click', () => {
            const card = window.ArcaneData.drawRandomCard()
            ui.dream.guidance = {
              card,
              ...window.ArcaneAnalysis.combineDreamAndTarot(ui.dream.analysis, card),
            }
            renderApp()
            startTypewriter()
          })
        }

        document.querySelectorAll('[data-open-dream]').forEach((button) => {
          button.addEventListener('click', () => {
            const entry = state.dreamEntries.find((item) => item.id === button.dataset.openDream)
            if (!entry) return
            openModal(`
              <div class="profile-card" style="max-width:820px; margin:40px auto;">
                <div class="detail-head"><div class="result-icon">☁</div><div><div class="card-label">${formatDate(entry.date)}</div><h3 class="card-title">${escapeHtml(entry.title)}</h3></div></div>
                <div class="detail-text">${formatRichText(entry.content)}</div>
                <div class="detail-text" style="margin-top:18px;">${escapeHtml(entry.analysis?.summary || entry.interpretation)}</div>
                <div class="button-row" style="margin-top:18px;"><button class="primary-button" data-close-modal>关闭</button></div>
              </div>
            `)
          })
        })

        document.querySelectorAll('[data-delete-dream]').forEach((button) => {
          button.addEventListener('click', () => {
            state.dreamEntries = state.dreamEntries.filter((item) => item.id !== button.dataset.deleteDream)
            saveState()
            renderApp()
          })
        })
      },
    }
  }

  function renderDreamResult() {
    const analysis = ui.dream.analysis
    const guidance = ui.dream.guidance
    const focusSymbols = analysis?.keySymbols?.map((item) => item.name).slice(0, 3) || []
    const focusLabel = focusSymbols.length ? focusSymbols.join(' · ') : '今夜梦境'
    const savedAt = formatDateWithWeekday(new Date().toISOString())

    if (!analysis) {
      return {
        html: `
          <div class="page panel-stack">
            <section class="hero-panel glass-panel">
              <div class="hero-grid">
                <div class="hero-copy">
                  <div class="small-chip active">结果页暂时还没有被点亮</div>
                  <h2>梦的结果页</h2>
                  <p class="lead">先把梦写下来，夜色才知道该从哪一段旧影开始回应你。</p>
                  <div class="hero-actions">
                    <button class="primary-button" data-route="dream">回到解梦室</button>
                  </div>
                </div>
                <div class="section-panel" style="padding:22px;">
                  <div class="card-label">还没有本次解读</div>
                  <h3 class="card-title">先留下一个梦，再来这里看完整回应</h3>
                  <p class="card-sub">结果页会在你点击“开始解梦”后自动展开，不会再挤在输入区下方。</p>
                </div>
              </div>
            </section>
          </div>
        `,
      }
    }

    return {
      html: `
        <div class="page panel-stack">
          <section class="hero-panel glass-panel">
            <div class="hero-grid">
              <div class="hero-copy">
                <div class="small-chip active">${escapeHtml(focusLabel)}</div>
                <h2>梦的结果页</h2>
                <p class="lead">这一次，不把答案压在输入框下面。让梦单独占一页，把真正重要的部分完整说完。</p>
                <div class="hero-actions">
                  <button class="secondary-button" data-route="dream">回到解梦室修改片段</button>
                  <button class="soft-button" id="start-fresh-dream-result">重新开始一条新梦</button>
                </div>
              </div>
              <div class="section-panel" style="padding:22px;">
                <div class="card-label">这一页记录的是</div>
                <h3 class="card-title">${escapeHtml(analysis.theme)}</h3>
                <p class="card-sub">从最醒目的意象到现实里的回应方式，都被收拢在这里，方便你完整看完再离开。</p>
              </div>
            </div>
          </section>

          <section class="panel-stack">
            <div class="result-card highlight">
              <div class="result-header">
                <div class="result-icon">✦</div>
                <div>
                  <div class="card-label">这一次梦最核心的话</div>
                  <h3 class="card-title">夜色先替你把重心说出来</h3>
                </div>
              </div>
              <div id="dream-typewriter" class="result-text typewriter" data-text="${escapeHtml(analysis.summary)}"></div>
              <div class="auto-save-banner">
                <span>已自动收录到个人记录</span>
                <span>${escapeHtml(savedAt)}</span>
              </div>
              ${renderShareIdentityStrip('默认公开展示 · 一步同步到广场')}
              <div class="button-row" style="margin-top:16px;">
                <button class="secondary-button" id="publish-dream">${ui.dream.published ? '已发布到广场' : '发布到广场'}</button>
              </div>
            </div>

            <div class="dream-result-grid">
              <div class="result-card">
                <div class="result-header">
                  <div class="result-icon">☁</div>
                  <div>
                    <div class="card-label">如果把它当成一段短片</div>
                    <h3 class="card-title">梦里最亮的镜头</h3>
                  </div>
                </div>
                <div class="result-text">${escapeHtml(analysis.replay)}</div>
              </div>

              <div class="result-card">
                <div class="result-header">
                  <div class="result-icon">◎</div>
                  <div>
                    <div class="card-label">关键意象不是三张散卡</div>
                    <h3 class="card-title">它们其实在一起说同一件事</h3>
                  </div>
                </div>
                <div class="result-text">${escapeHtml(analysis.symbolNarrative)}</div>
              </div>
            </div>

            <div class="result-card">
              <div class="result-header">
                <div class="result-icon">✧</div>
                <div>
                  <div class="card-label">把传统、弗洛伊德与荣格缝在一起看</div>
                  <h3 class="card-title">这不是三段平行答案，而是一条完整解释</h3>
                </div>
              </div>
              <div class="result-text">${escapeHtml(analysis.perspectives)}</div>
            </div>

            <div class="results-grid">
              ${analysis.suggestions.map((item) => `
                <div class="result-card highlight">
                  <div class="result-header">
                    <div class="result-icon">☼</div>
                    <div>
                      <div class="card-label">现实里的动作</div>
                      <h3 class="card-title">${escapeHtml(item.title)}</h3>
                    </div>
                  </div>
                  <div class="result-text">${escapeHtml(item.text)}</div>
                </div>
              `).join('')}
            </div>

            <div class="quote-card result-card">
              <p class="result-quote">${escapeHtml(analysis.insight)}</p>
            </div>

            <div class="section-panel" style="padding:24px;">
              <div class="section-header">
                <div>
                  <h2 class="section-title">再抽一张陪伴牌</h2>
                  <p class="section-subtitle">有时候梦把问题说出来，牌会把回应方式再压实一点。</p>
                </div>
                <button class="soft-button" id="draw-guidance">${guidance ? '换一张陪伴牌' : '抽一张陪伴牌'}</button>
              </div>
              ${guidance ? `
                <div class="daily-layout">
                  <div class="card-stage">${renderTarotCard(guidance.card, { flipped: true })}</div>
                  <div class="panel-stack">
                    <div class="result-card highlight">
                      <div class="result-header"><div class="result-icon">✦</div><div><div class="card-label">梦和牌正在一起说什么</div><h3 class="card-title">${escapeHtml(guidance.summary)}</h3></div></div>
                      <div class="result-text">${escapeHtml(guidance.bridge)}</div>
                    </div>
                    <div class="result-card">
                      <div class="result-header"><div class="result-icon">☼</div><div><div class="card-label">接下来一周</div><h3 class="card-title">适合你的回应方式</h3></div></div>
                      <div class="result-text">${escapeHtml(guidance.action)}</div>
                    </div>
                  </div>
                </div>
              ` : '<div class="empty-state">如果你想让梦境和塔罗互相印证，就抽一张陪伴牌看看。</div>'}
            </div>
          </section>
        </div>
      `,
      mount() {
        const publishDreamButton = document.getElementById('publish-dream')
        if (publishDreamButton) {
          publishDreamButton.addEventListener('click', () => {
            if (ui.dream.published || !ui.dream.analysis) return
            publishCommunityPost({
              spreadType: 'single',
              cards: [],
              interpretation: `${ui.dream.analysis.summary} ${ui.dream.analysis.insight}`,
              postType: ui.dream.guidance ? 'combined' : 'dream',
              title: `${ui.dream.analysis.keySymbols[0]?.name || '这个梦'}告诉我的事`,
              emotionTags: ui.dream.emotions,
            })
            ui.dream.published = true
            renderApp()
          })
        }

        bindShareIdentitySwitches()

        const drawGuidanceButton = document.getElementById('draw-guidance')
        if (drawGuidanceButton) {
          drawGuidanceButton.addEventListener('click', () => {
            const card = window.ArcaneData.drawRandomCard()
            ui.dream.guidance = {
              card,
              ...window.ArcaneAnalysis.combineDreamAndTarot(ui.dream.analysis, card),
            }
            renderApp()
          })
        }

        const startFreshDreamResult = document.getElementById('start-fresh-dream-result')
        if (startFreshDreamResult) {
          startFreshDreamResult.addEventListener('click', () => {
            clearUiTimers()
            resetDreamDraft()
            goTo('dream')
          })
        }

        startTypewriter()
      },
    }
  }

  function renderSquare() {
    const posts = state.communityReadings.filter((item) => {
      if (ui.squareFilter === 'all') return true
      return item.postType === ui.squareFilter
    })

    return {
      html: `
        <div class="page panel-stack">
          <section class="hero-panel glass-panel">
            <div class="hero-grid">
              <div class="hero-copy">
                <div class="small-chip active">神谕片段 · 梦的回声 · 共鸣广场</div>
                <h2>广场</h2>
                <p class="lead">这里收着别人的牌和梦。你会发现很多让你以为只有自己才会有的情绪，其实也在别人的夜里出现过。</p>
              </div>
              <div class="section-panel" style="padding:22px;">
                <div class="card-label">筛选一下想看的内容</div>
                <div class="filter-bar" style="margin-top:12px;">
                  ${[
                    ['all', '全部'],
                    ['tarot', '塔罗'],
                    ['dream', '梦境'],
                    ['combined', '梦与牌一起看'],
                  ].map(([value, label]) => `
                    <button class="filter-button ${ui.squareFilter === value ? 'active' : ''}" data-square-filter="${value}">${label}</button>
                  `).join('')}
                </div>
              </div>
            </div>
          </section>

          <section>
            <div class="feed-grid">
              ${posts.map((post) => `
                <div class="feed-card">
                  <div class="feed-head">
                    <div class="feed-author">
                      <div class="feed-avatar">${post.postType === 'dream' ? '☁' : post.postType === 'combined' ? '✦' : '☾'}</div>
                      <div>
                        <div class="card-title" style="font-size:1.4rem; margin:0;">${escapeHtml(post.title || '一段记录')}</div>
                        <div class="feed-meta">${formatDateShort(post.date)} · ${post.postType === 'dream' ? '梦境' : post.postType === 'combined' ? '梦与牌' : '塔罗'} · ${escapeHtml(post.anonymous ? '匿名' : (post.authorName || '星海访客'))}</div>
                      </div>
                    </div>
                    <button class="like-button ${post.likedByMe ? 'active' : ''}" data-like-post="${post.id}">♥ ${post.likes}</button>
                  </div>
                  <div class="feed-copy">${escapeHtml(post.interpretation)}</div>
                  ${post.emotionTags?.length ? `<div class="tag-row" style="margin-top:14px;">${post.emotionTags.map((tag) => `<span class="small-chip active">${escapeHtml(tag)}</span>`).join('')}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        </div>
      `,
      mount() {
        document.querySelectorAll('[data-square-filter]').forEach((button) => {
          button.addEventListener('click', () => {
            ui.squareFilter = button.dataset.squareFilter
            renderApp()
          })
        })

        document.querySelectorAll('[data-like-post]').forEach((button) => {
          button.addEventListener('click', () => {
            const post = state.communityReadings.find((item) => item.id === button.dataset.likePost)
            if (!post) return
            post.likedByMe = !post.likedByMe
            post.likes += post.likedByMe ? 1 : -1
            saveState()
            renderApp()
          })
        })
      },
    }
  }

  function renderProfile() {
    if (!state.isLoggedIn) {
      return {
        html: `
          <div class="page panel-stack">
            <section class="hero-panel glass-panel">
              <div class="hero-grid">
                <div class="hero-copy">
                  <div class="small-chip active">把你的名字留在夜里</div>
                  <h2>个人中心</h2>
                  <p class="lead">给自己留一个名字，让抽过的牌和梦过的夜，都有地方安静归档。</p>
                </div>
                <div class="profile-card login-panel">
                  <div class="profile-letter">✦</div>
                  <h3 class="card-title">先留一个名字吧</h3>
                  <p class="card-sub">真名或夜名都可以，只要它像你。</p>
                  <input id="login-name" placeholder="比如 吕佳慧 / 夜航人 / Whisper" />
                  <div class="button-row" style="justify-content:center; margin-top:14px;">
                    <button class="primary-button" id="login-button">进入个人中心</button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        `,
        mount() {
          document.getElementById('login-button').addEventListener('click', () => {
            const input = document.getElementById('login-name')
            const name = input.value.trim()
            if (!name) return
            state.userName = name
            state.isLoggedIn = true
            saveState()
            renderApp()
          })
        },
      }
    }

    const combinedRecords = getCombinedRecords()

    return {
      html: `
        <div class="page panel-stack">
          <section class="hero-panel glass-panel">
            <div class="hero-grid">
              <div class="hero-copy">
                <div class="small-chip active">欢迎回来，${escapeHtml(state.userName)}</div>
                <h2>个人中心</h2>
                <p class="lead">你留下来的每一张牌、每一个梦，都会在这里慢慢连成一条线。</p>
                <div class="button-row">
                  <button class="secondary-button" id="logout-button">退出当前身份</button>
                </div>
              </div>
              <div class="stats-grid">
                <div class="metric-card"><div class="metric-label">牌阵记录</div><div class="metric-value">${state.readings.length}</div><div class="muted">你已经留下的抽牌时刻。</div></div>
                <div class="metric-card"><div class="metric-label">梦境档案</div><div class="metric-value">${state.dreamEntries.length}</div><div class="muted">你已经保存下来的梦。</div></div>
                <div class="metric-card"><div class="metric-label">广场互动</div><div class="metric-value">${state.communityReadings.filter((item) => item.likedByMe).length}</div><div class="muted">你最近和多少内容产生过共鸣。</div></div>
              </div>
            </div>
          </section>

          <section class="section-panel" style="padding:24px; margin-top:18px;">
            <div class="section-header">
              <div>
                <h2 class="section-title">个人记录时间线</h2>
                <p class="section-subtitle">按时间自动收集的占卜与解梦，每一张卡片都是一个清晰的节点。</p>
              </div>
            </div>
            <div class="panel-stack" style="margin-top:16px;">
              ${combinedRecords.length
                ? combinedRecords.map((record) => `
                    <div class="journal-card" data-${record.recordType === 'tarot' ? 'open-reading' : 'open-dream'}="${record.id}">
                      <div class="detail-head">
                        <div class="result-icon">${record.icon}</div>
                        <div>
                          <div class="card-label">${formatDateWithWeekday(record.date)}</div>
                          <h3 class="card-title">${escapeHtml(record.title)}</h3>
                        </div>
                      </div>
                      <div class="detail-text">${escapeHtml(record.summary)}</div>
                      <div class="meta-row" style="margin-top:8px; gap:8px; flex-wrap:wrap;">
                        <span class="small-chip active">${record.typeLabel}</span>
                        ${record.meta ? `<span class="small-chip">${escapeHtml(record.meta)}</span>` : ''}
                        ${record.tags && record.tags.length ? record.tags.slice(0, 4).map((tag) => `<span class="small-chip">${escapeHtml(tag)}</span>`).join('') : ''}
                      </div>
                    </div>
                  `).join('')
                : '<div class="empty-state">你还没有任何记录。去占卜室或解梦室走一圈，第一张卡片就会出现。</div>'}
            </div>
          </section>

          <section class="section-panel" style="padding:24px;">
            <div class="tabs">
              <button class="tab-button ${ui.profileTab === 'readings' ? 'active' : ''}" data-profile-tab="readings">我的牌阵</button>
              <button class="tab-button ${ui.profileTab === 'dreams' ? 'active' : ''}" data-profile-tab="dreams">我的梦</button>
            </div>
            <div class="panel-stack" style="margin-top:18px;">
              ${ui.profileTab === 'readings'
                ? (state.readings.length ? state.readings.map((item) => `
                    <div class="profile-card">
                      <div class="profile-head">
                        <div class="result-icon">☾</div>
                        <div>
                          <div class="card-label">${formatDate(item.date)}</div>
                          <h3>${escapeHtml(item.title || '一组牌阵')}</h3>
                        </div>
                      </div>
                      <div class="detail-text">${escapeHtml(item.interpretation)}</div>
                      <div class="button-row" style="margin-top:14px;">
                        <button class="soft-button" data-open-reading="${item.id}">查看细节</button>
                      </div>
                    </div>
                  `).join('') : '<div class="empty-state">你还没有保存过任何牌阵。去占卜室翻一组牌吧。</div>')
                : (state.dreamEntries.length ? state.dreamEntries.map((item) => `
                    <div class="profile-card">
                      <div class="profile-head">
                        <div class="result-icon">☁</div>
                        <div>
                          <div class="card-label">${formatDate(item.date)}</div>
                          <h3>${escapeHtml(item.title)}</h3>
                        </div>
                      </div>
                      <div class="detail-text">${escapeHtml(item.interpretation)}</div>
                      <div class="button-row" style="margin-top:14px;">
                        <button class="soft-button" data-open-dream="${item.id}">查看细节</button>
                      </div>
                    </div>
                  `).join('') : '<div class="empty-state">你还没有保存过梦境。去解梦室留下一条记录吧。</div>')}
            </div>
          </section>
        </div>
      `,
      mount() {
        document.getElementById('logout-button').addEventListener('click', () => {
          state.userName = ''
          state.isLoggedIn = false
          saveState()
          renderApp()
        })

        document.querySelectorAll('[data-profile-tab]').forEach((button) => {
          button.addEventListener('click', () => {
            ui.profileTab = button.dataset.profileTab
            renderApp()
          })
        })

        document.querySelectorAll('[data-open-reading]').forEach((button) => {
          button.addEventListener('click', () => {
            const item = state.readings.find((entry) => entry.id === button.dataset.openReading)
            if (!item) return
            openModal(`
              <div class="profile-card" style="max-width:820px; margin:40px auto;">
                <div class="detail-head"><div class="result-icon">☾</div><div><div class="card-label">${formatDate(item.date)}</div><h3 class="card-title">${escapeHtml(item.title || '一组牌阵')}</h3></div></div>
                <div class="detail-text">${escapeHtml(item.interpretation)}</div>
                <div class="button-row" style="margin-top:18px;"><button class="primary-button" data-close-modal>关闭</button></div>
              </div>
            `)
          })
        })

        document.querySelectorAll('[data-open-dream]').forEach((button) => {
          button.addEventListener('click', () => {
            const entry = state.dreamEntries.find((item) => item.id === button.dataset.openDream)
            if (!entry) return
            openModal(`
              <div class="profile-card" style="max-width:820px; margin:40px auto;">
                <div class="detail-head"><div class="result-icon">☁</div><div><div class="card-label">${formatDate(entry.date)}</div><h3 class="card-title">${escapeHtml(entry.title)}</h3></div></div>
                <div class="detail-text">${formatRichText(entry.content)}</div>
                <div class="detail-text" style="margin-top:18px;">${escapeHtml(entry.analysis?.summary || entry.interpretation)}</div>
                <div class="button-row" style="margin-top:18px;"><button class="primary-button" data-close-modal>关闭</button></div>
              </div>
            `)
          })
        })
      },
    }
  }

  function openModal(content) {
    modalRoot.innerHTML = `<div style="min-height:100vh; padding:20px; display:grid; place-items:center; background:rgba(6, 8, 18, 0.72);">${content}</div>`
    modalRoot.classList.remove('hidden')
  }

  function closeModal() {
    modalRoot.innerHTML = ''
    modalRoot.classList.add('hidden')
  }

  modalRoot.classList.add('hidden')

  function startTypewriter() {
    clearUiTimers()
    const element = document.getElementById('dream-typewriter')
    if (!element) return
    const fullText = element.dataset.text || ''
    element.textContent = fullText
  }

  function initStarfield() {
    const canvas = document.getElementById('starfield')
    const ctx = canvas.getContext('2d')
    const stars = []
    let width = 0
    let height = 0

    function resize() {
      width = canvas.width = window.innerWidth * devicePixelRatio
      height = canvas.height = window.innerHeight * devicePixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      stars.length = 0
      for (let i = 0; i < 120; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: (Math.random() * 1.6 + 0.4) * devicePixelRatio,
          alpha: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.2 + 0.05,
        })
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)
      stars.forEach((star) => {
        star.y += star.speed
        if (star.y > height) star.y = 0
        ctx.beginPath()
        ctx.fillStyle = `rgba(255, 245, 214, ${star.alpha})`
        ctx.shadowBlur = 12 * devicePixelRatio
        ctx.shadowColor = 'rgba(212, 175, 55, 0.45)'
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fill()
      })
      requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
  }
})()
