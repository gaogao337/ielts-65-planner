// IELTS Academic 5.0 -> 6.5/7.0 (16-Week Real-Exam Cambridge 14-20 Plan)
// Tailored for CS Junior targeting 28Fall QS100 (HK / SG / US / AU / UK)

window.IELTS_DATA = (function () {
  const PHASES = [
    {
      id: 1,
      weeks: [1, 2, 3, 4],
      title: '阶段一：真题筑基期（5.0 → 5.5+）· 吃透剑 14',
      shortTitle: '真题筑基 · 剑 14',
      badge: 'Week 1–4',
      goal: '不盲目求快，先把剑 14 四套真题逐篇精听、精读、整理同义替换与听力拼写词，建立正确的雅思解题逻辑。',
      books: '剑桥雅思 14 (Test 1–4)'
    },
    {
      id: 2,
      weeks: [5, 6, 7, 8, 9, 10],
      title: '阶段二：分科真题突破期（5.5 → 6.0+）· 精刷剑 15–17',
      shortTitle: '分科突破 · 剑 15–17',
      badge: 'Week 5–10',
      goal: '攻克听力 Part 1/4 满分拼写与 Part 2/3 选择题、阅读三大核心题型（填空/判断/配对）、写作大/小作文标准框架与当季口语核心题卡。',
      books: '剑桥雅思 15 / 16 / 17'
    },
    {
      id: 3,
      weeks: [11, 12, 13, 14],
      title: '阶段三：机考配速与模考期（6.0 → 6.5）· 卡表刷剑 18–19',
      shortTitle: '机考提速 · 剑 18–19',
      badge: 'Week 11–14',
      goal: '专治“考试时间太长、后半程体力崩盘”：严格按雅思机考真实时长刷剑 18–19 整套真题，稳住听/读 27+ 题（6.5–7.0），写/口保底 6.0。',
      books: '剑桥雅思 18 / 19'
    },
    {
      id: 4,
      weeks: [15, 16],
      title: '阶段四：考前全真冲刺期（稳拿 6.5 冲 7.0）· 压轴剑 20',
      shortTitle: '全真冲刺 · 剑 20',
      badge: 'Week 15–16',
      goal: '用最新剑 20 全真机考模拟，清零听力拼写错词本、固化写作模板与口语串题语料，确保 2027 年 5–6 月首考一次过线！',
      books: '剑桥雅思 20 + 当季口语题库'
    }
  ];

  // Official Cambridge Books Tracker definition (C14 - C20, 4 tests each = 28 real tests)
  const CAMBRIDGE_BOOKS = [14, 15, 16, 17, 18, 19, 20].map((num) => ({
    book: num,
    title: `剑桥雅思 ${num}`,
    phaseHint:
      num === 14 ? '阶段一精刷' :
      num <= 17 ? '阶段二专项' :
      num <= 19 ? '阶段三限时' : '阶段四压轴模考',
    tests: [1, 2, 3, 4].map((t) => ({
      id: `c${num}-t${t}`,
      book: num,
      test: t,
      label: `剑${num} Test ${t}`
    }))
  }));

  // Build 16 weeks (112 days) mapped strictly to Cambridge 14–20 real tests
  function makeDay(week, dow, title, focus, camRef, coachTip, frag, main, isRest) {
    const dayNum = (week - 1) * 7 + dow;
    const phase = week <= 4 ? 1 : week <= 10 ? 2 : week <= 14 ? 3 : 4;
    return {
      dayNum,
      week,
      dow,
      phase,
      title,
      focus, // ['L','R','W','S'] or ['Review']
      camRef, // e.g., '剑14 Test 1'
      coachTip,
      isRest: Boolean(isRest),
      tasks: [
        ...frag.map((t, i) => ({ id: `d${dayNum}-f${i + 1}`, slot: 'fragment', ...t })),
        ...main.map((t, i) => ({ id: `d${dayNum}-m${i + 1}`, slot: 'focus', ...t }))
      ]
    };
  }

  const PLAN_DAYS = [];

  // -------- PHASE 1: Weeks 1-4 (Cambridge 14 Test 1-4, foundation 5.0 -> 5.5+) --------
  for (let w = 1; w <= 4; w++) {
    const ref = `剑14 Test ${w}`;
    PLAN_DAYS.push(
      makeDay(w, 1, `听力筑基：${ref} Part 1 & Part 4 填空精听`, ['L'], ref,
        '5.0 起步最稳的提分点就是听力 Part 1（生活填空）和 Part 4（学术填空）：把这 20 题做到对 16+，听力直接保底 6.0！',
        [
          { text: '在本站「听力真题拼写听写」听写 15 个高频易错词（重点练单复数与双写字母）', mins: 15, tag: '听写' },
          { text: '浏览今天要听的题目，圈出空前空后的定位词并预判词性', mins: 10, tag: '听力' }
        ],
        [
          { text: `做完 ${ref} Listening Part 1 + Part 4（先不追求一遍全对，重点抓答案词）`, mins: 30, tag: '真题' },
          { text: '对照录音原文逐句精听错题，把没听出来的连读和拼写错词记到下方笔记', mins: 30, tag: '精听' }
        ]
      ),
      makeDay(w, 2, `阅读筑基：${ref} Passage 1 精读与定位`, ['R'], ref,
        '雅思阅读不用通篇逐字翻译！先读题干划人名/数字/专有名词，回原文定位，重点积累“题干词 ↔ 原文同义替换”。',
        [
          { text: '复习昨日听力拼写错词 + 听写 15 个新词', mins: 15, tag: '听写' },
          { text: '朗读 2 道口语 Part 1 高频真题并录音（每天保持口腔热身）', mins: 15, tag: '口语' }
        ],
        [
          { text: `精做 ${ref} Reading Passage 1（阶段一放宽到 25 分钟，练准度不盲目蒙题）`, mins: 30, tag: '真题' },
          { text: '逐题整理 Passage 1 的同义替换对（至少摘录 8 组）+ 拆解 3 个长难句', mins: 30, tag: '精读' }
        ]
      ),
      makeDay(w, 3, `听力筑基：${ref} Part 2 & Part 3 选项精析`, ['L'], ref,
        'Part 2/3 选择题难在“干扰项”（先说 A 再用 but/actually 否定选 B）。精听时专门圈出转折词和替换表达。',
        [
          { text: '复习昨日阅读同义替换表', mins: 15, tag: '词汇' },
          { text: '本站听力拼写听写 15 词', mins: 15, tag: '听写' }
        ],
        [
          { text: `完成 ${ref} Listening Part 2 + Part 3，做完把全套正确数录入「剑雅真题库」`, mins: 30, tag: '真题' },
          { text: '对照原文画出每道选择题的“干扰陷阱”与正确同义替换句', mins: 30, tag: '精听' }
        ]
      ),
      makeDay(w, 4, `阅读筑基：${ref} Passage 2 精读拆解`, ['R'], ref,
        'Passage 2 常出段落信息配对题和填空题。记住技巧：先做有顺序的细节题/填空题，顺带看懂段落大意后再收割配对题。',
        [
          { text: '复习昨日听力干扰替换表达', mins: 15, tag: '复盘' },
          { text: '口语 Part 1 练习 3 题（每题说满 2–3 句，直接答+原因/例子）', mins: 15, tag: '口语' }
        ],
        [
          { text: `精做 ${ref} Reading Passage 2（约 25 分钟）`, mins: 30, tag: '真题' },
          { text: '重点复盘 T/F/NG 或配对错题，标注自己是“定位错”还是“理解反了”', mins: 30, tag: '精读' }
        ]
      ),
      makeDay(w, 5, `写作筑基：${ref} Task 1 小作文真题精仿`, ['W'], ref,
        'CS 同学目标写作 6.0 即可！小作文最稳的拿分逻辑：改写题目 → 写清楚最明显的总体趋势（Overview）→ 分两组挑极值与关键对比。',
        [
          { text: '背熟 6 个小作文高频趋势/占比表达（rise sharply, account for, overtake 等）', mins: 15, tag: '写作' },
          { text: '复习本周拼写错词', mins: 15, tag: '听写' }
        ],
        [
          { text: `看懂 ${ref} Writing Task 1 题目与书后官方高分范文，画出段首句和 Overview`, mins: 25, tag: '真题' },
          { text: `不看范文，按结构自己写一遍 ${ref} Task 1（≥150 词），再对照修正语法错`, mins: 35, tag: '写作' }
        ]
      ),
      makeDay(w, 6, `阅读 P3 + 写作 Task 2 审题与口语 Part 2 初探`, ['R', 'W', 'S'], ref,
        '5.0 起步写大作文最怕“跑题”和“中式长句”。先保证审清题型（双边/同意与否/原因方案），用简单准确的句型讲清 2 个分论点。',
        [
          { text: `在「真题口语台」挑 1 张 Part 2 当季真题卡，用 1 分钟写 5 个关键词并试说 2 分钟`, mins: 20, tag: '口语' },
          { text: '快过一遍本周阅读同义替换笔记', mins: 10, tag: '复盘' }
        ],
        [
          { text: `完成 ${ref} Reading Passage 3（并将 ${ref} 阅读总对题数记入「剑雅真题库」）`, mins: 30, tag: '真题' },
          { text: `精读 ${ref} Writing Task 2 题干，列提纲 + 写完开头段和 1 个主体段（重点检查主谓一致）`, mins: 30, tag: '写作' }
        ]
      ),
      makeDay(w, 7, `第 ${w} 周复盘：${ref} 错题清零与休整`, ['Review'], ref,
        '剑 14 每一套都极其经典，花 40 分钟复盘这周错题比多刷一套新题提分快两倍！',
        [
          { text: `集中重听本周 ${ref} 听错的 5 个片段，确保不看文本也能听清`, mins: 20, tag: '复盘' }
        ],
        [
          { text: `重测本周拼写错词 + 重看 ${ref} 阅读错题定位句，随后彻底放松保住下周精力`, mins: 25, tag: '复盘' }
        ], true
      )
    );
  }

  // -------- PHASE 2: Weeks 5-10 (Cambridge 15, 16, 17 — 2 weeks per book, targeted skill boost 5.5 -> 6.0+) --------
  const p2Configs = [
    { w: 5, refA: '剑15 Test 1', refB: '剑15 Test 2', theme: '听力 Part 1/4 零失误 + 阅读判断题 T/F/NG 突破' },
    { w: 6, refA: '剑15 Test 3', refB: '剑15 Test 4', theme: '听力地图/流程题 + 阅读填空与摘要题提速' },
    { w: 7, refA: '剑16 Test 1', refB: '剑16 Test 2', theme: '听力 Part 3 学术讨论 + 写作 Task 2 同意与否/双边讨论' },
    { w: 8, refA: '剑16 Test 3', refB: '剑16 Test 4', theme: '阅读段落标题/信息配对 + 口语 Part 2 人物与地点串题' },
    { w: 9, refA: '剑17 Test 1', refB: '剑17 Test 2', theme: '阅读 20 分钟/篇提速 + 写作 Task 1 动态图/静态图固化' },
    { w: 10, refA: '剑17 Test 3', refB: '剑17 Test 4', theme: '听力 1.1x 倍速抗压 + 口语 Part 2 物品/事件串题与 Part 3 拓展' }
  ];

  p2Configs.forEach(({ w, refA, refB, theme }) => {
    PLAN_DAYS.push(
      makeDay(w, 1, `听力突破：${refA} 全套真题限时 + 精听`, ['L'], refA,
        `本周重点：${theme}。进入阶段二，听力开始严格一次性连听 30 分钟，练出稳态 24–27/40（6.0–6.5）的底气！`,
        [
          { text: '在本站听写 20 个高频真题听力词（错词马上复写 3 遍）', mins: 15, tag: '听写' },
          { text: '速览上次听力最容易丢分的题型提醒', mins: 10, tag: '复盘' }
        ],
        [
          { text: `一次性连做 ${refA} Listening 全套（30 分钟），对答案并录入「剑雅真题库」`, mins: 35, tag: '真题' },
          { text: '只精听错题所在段落，标出同义替换与连读吞音点', mins: 25, tag: '精听' }
        ]
      ),
      makeDay(w, 2, `阅读突破：${refA} Passage 1 & 2 限时 40m`, ['R'], refA,
        '把 P1 控制在 17 分钟、P2 控制在 20 分钟，这样将来整套考试才能给最难的 P3 留出 23 分钟，不会时间不够！',
        [
          { text: '复习昨日听力错词 + 跟读 3 句 Part 3 对话', mins: 15, tag: '听口' },
          { text: '在「真题口语台」练 4 道 Part 1 高频真题', mins: 15, tag: '口语' }
        ],
        [
          { text: `严格卡表 38–40 分钟完成 ${refA} Reading P1 + P2`, mins: 40, tag: '真题' },
          { text: '逐题复盘错题（重点区分 False 矛盾 vs Not Given 未提及）并摘录替换词', mins: 20, tag: '精读' }
        ]
      ),
      makeDay(w, 3, `写作突破：${refA} Task 2 大作文 40 分钟实战`, ['W'], refA,
        '写作 6.0–6.5 核心公式：四段式（开头亮立场 + 主体段 1 + 主体段 2 + 简洁结尾），每段一个清晰中心句 + 因果展开 + 1 个具体例子。',
        [
          { text: '积累 5 个大作文高频主题词组（科技/教育/环境/工作类，CS 同学写科技题极占优势）', mins: 15, tag: '写作' },
          { text: '复习本周听力拼写错词', mins: 15, tag: '听写' }
        ],
        [
          { text: `在「机考写作台」或文档严格限时 40 分钟写完 ${refA} Writing Task 2（≥250 词）`, mins: 40, tag: '真题' },
          { text: '对照官方范文修改 5 处语法/用词错误，重点查冠词、单复数和从句连接', mins: 20, tag: '精改' }
        ]
      ),
      makeDay(w, 4, `阅读 P3 + 听力强化：${refA} P3 & ${refB} Part 1/4`, ['R', 'L'], `${refA} / ${refB}`,
        'P3 生词多很正常，别被吓住！先拿住填空题和人名观点配对题，保证 P3 也能拿到 8–10/14 分，阅读就能稳上 6.5–7.0。',
        [
          { text: '在本站听写 15 个 Part 4 学术场景高频词', mins: 15, tag: '听写' },
          { text: '口语热身：抽 1 张 Part 2 真题卡做 1 分钟列点训练', mins: 15, tag: '口语' }
        ],
        [
          { text: `限时 22 分钟做 ${refA} Reading P3（录总分入真题库）+ 做 ${refB} Listening Part 1 & 4`, mins: 42, tag: '真题' },
          { text: '复盘错题与漏听的拼写词', mins: 18, tag: '复盘' }
        ]
      ),
      makeDay(w, 5, `听力 + 口语专项：${refB} Part 2/3 + 当季口语串题`, ['L', 'S'], refB,
        '口语 6.0 绝不是背 50 篇稿子！用“串题法”把 50 个 Part 2 话题合并成 10 个你最熟的真实故事（项目/朋友/校园/城市/电子产品）。',
        [
          { text: '整理 1 个可复用口语故事素材（用英文写下 6 个核心词，不要逐字背诵）', mins: 15, tag: '口语' },
          { text: '复习本周阅读同义替换表', mins: 15, tag: '词汇' }
        ],
        [
          { text: `完成 ${refB} Listening Part 2 & 3（录总分入真题库）并精听错题`, mins: 32, tag: '真题' },
          { text: '用本站「真题口语台」严格按 1m 准备 + 2m 录音完成 2 道 Part 2 及对应 Part 3 追问', mins: 28, tag: '口语' }
        ]
      ),
      makeDay(w, 6, `读写综合实战：${refB} 阅读全套 + Task 1 限时 20m`, ['R', 'W'], refB,
        '每周六把阅读整套 60 分钟和 20 分钟小作文拉出来练一次，提前适应高强度脑力输出！',
        [
          { text: '速览小作文对比/趋势句型与本周拼写错词', mins: 15, tag: '复盘' }
        ],
        [
          { text: `严格 60 分钟连做 ${refB} Reading 全部 3 篇（录分入「剑雅真题库」）`, mins: 60, tag: '真题' },
          { text: `限时 20 分钟完成 ${refB} Writing Task 1（≥150 词），检查是否写了 Overview`, mins: 20, tag: '真题' }
        ]
      ),
      makeDay(w, 7, `第 ${w} 周复盘：剑雅错题归因与休息`, ['Review'], `${refA} & ${refB}`,
        '阶段二每两周刷完一本剑雅真题！检查一下真题库里的折线：听力和阅读有没有稳步向 27/40 靠近？',
        [
          { text: '集中复测本周错词本中的所有听力拼写错词', mins: 20, tag: '复盘' }
        ],
        [
          { text: '复盘周六阅读整套错题与 Task 1 语法错，写下下周最要改的 1 个毛病，随后休息', mins: 25, tag: '复盘' }
        ], true
      )
    );
  });

  // -------- PHASE 3: Weeks 11-14 (Cambridge 18 & 19 — Real Computer-Delivered Timing & Full Mocks 6.0 -> 6.5) --------
  const p3Tests = [
    { w: 11, refA: '剑18 Test 1', refB: '剑18 Test 2' },
    { w: 12, refA: '剑18 Test 3', refB: '剑18 Test 4' },
    { w: 13, refA: '剑19 Test 1', refB: '剑19 Test 2' },
    { w: 14, refA: '剑19 Test 3', refB: '剑19 Test 4' }
  ];

  p3Tests.forEach(({ w, refA, refB }, idx) => {
    const mockNo = idx + 1;
    PLAN_DAYS.push(
      makeDay(w, 1, `机考配速：${refA} 听力全套（30m）+ 错题精听`, ['L'], refA,
        '剑 18–19 最贴近 2026–2027 真实考场难度与语速！电脑上用机考界面或文档直接打字填空，顺手练盲打拼写准确度。',
        [
          { text: '本站听写 20 个高频陷阱词（星期/月份/设施/学科）', mins: 15, tag: '听写' },
          { text: '口语 Part 1 随机抽 4 题快速热身', mins: 10, tag: '口语' }
        ],
        [
          { text: `严格 30 分钟机考方式完成 ${refA} Listening 全套（录分入真题库）`, mins: 32, tag: '真题' },
          { text: '精听错题段 + 把听漏的替换词记入错题笔记', mins: 28, tag: '精听' }
        ]
      ),
      makeDay(w, 2, `机考配速：${refA} 阅读全套（60m 严格卡表）`, ['R'], refA,
        '严格遵守 17m / 20m / 23m 配速！某一道选择题卡壳超过 90 秒立刻标记跳过，千万别因 1 道题丢掉后面 5 道送分填空题。',
        [
          { text: '复习昨日听力错词', mins: 10, tag: '听写' }
        ],
        [
          { text: `严格 60 分钟一口气做完 ${refA} Reading 全套 40 题（录分入真题库）`, mins: 60, tag: '真题' },
          { text: '核对答案，标出超时原因与丢分最多的题型', mins: 20, tag: '复盘' }
        ]
      ),
      makeDay(w, 3, `机考写作连写：${refA} Task 1 + Task 2（60m）`, ['W'], refA,
        '机考写作最大福利是可以随时复制粘贴调顺序、自动显示字数！先花 40 分钟写完权重 2/3 的 Task 2，再花 20 分钟写 Task 1。',
        [
          { text: '速览自己的写作万能衔接词与易错语法清单（单复数/时态/从句）', mins: 15, tag: '写作' }
        ],
        [
          { text: `在「机考写作台」严格 60 分钟连写 ${refA} Task 2 (40m) + Task 1 (20m)`, mins: 60, tag: '真题' },
          { text: '最后逐句查拼写、标点与动词三单，挑出 3 句最生硬的中式表达改地道', mins: 15, tag: '精改' }
        ]
      ),
      makeDay(w, 4, `口语全真模考：Part 1 + Part 2 + Part 3 连续 14m`, ['S'], refA,
        '不要怕开口语法有小错！雅思口语 6.0–6.5 看重的是“愿意展开说 + 不长时间冷场 + 逻辑听得懂”，把平时准备的串题流畅说出来就稳了。',
        [
          { text: '复看自己整理好的 10 个核心 Part 2 串题关键词卡', mins: 15, tag: '口语' },
          { text: '听 1 段剑雅 Part 3 对话保耳感', mins: 15, tag: '听力' }
        ],
        [
          { text: '用本站「真题口语台」连续做 2 轮完整口语模拟（每轮 P1 4题 + P2 1题 + P3 3题，全程录音）', mins: 35, tag: '口语' },
          { text: '回听录音：记下卡顿处和重复使用的词汇，针对最卡的 1 个 Part 2 重说一遍', mins: 25, tag: '复盘' }
        ]
      ),
      makeDay(w, 5, `弱项定点补强（${refA} 错题清零）`, ['R', 'L', 'W', 'S'], refA,
        '明天是全真模考日！今天专挑这周丢分最多的 1 个题型（如听力 Part 3、阅读配对、或大作文论证）定点修补 45 分钟。',
        [
          { text: '默写本周听力拼写错词本', mins: 15, tag: '听写' },
          { text: '快速重做本周做错的阅读题（不看解析再选一遍）', mins: 15, tag: '复盘' }
        ],
        [
          { text: '针对本周最弱的 1–2 个题型做专项复练与思路整理', mins: 45, tag: '专项' },
          { text: '提前清空明天上午 3 小时，准备好全真模考环境（模拟真实考场时间）', mins: 10, tag: '准备' }
        ]
      ),
      makeDay(w, 6, `全真机考模考 #${mockNo}：${refB} 完整三科连考`, ['L', 'R', 'W'], refB,
        '把“考场时间太长”提前脱敏！严格按 9:00–11:45 连考 听力(30m) → 阅读(60m) → 写作(60m)，中间不刷手机、不暂停！',
        [
          { text: '考前 10 分钟听一段熟悉音频热耳', mins: 10, tag: '热身' }
        ],
        [
          { text: `严格按真实机考连考 ${refB} 听 + 读 + 写（2.5 小时，周末集中完成）`, mins: 150, tag: '模考' },
          { text: `将 ${refB} 成绩录入「模考与算分」和「剑雅真题库」，观察是否触达 6.5`, mins: 15, tag: '复盘' }
        ]
      ),
      makeDay(w, 7, `模考 #${mockNo} 深度复盘日`, ['Review'], refB,
        '全真模考后一定要复盘体力和配速：第几小时开始走神？哪科拖了总分后腿？下周直接对症下药。',
        [
          { text: `逐题复盘 ${refB} 听力与阅读错题，统计是“粗心/拼写”还是“能力盲区”`, mins: 30, tag: '复盘' }
        ],
        [
          { text: `复盘 ${refB} 两篇作文的时间分配与语法硬伤，然后彻底休息`, mins: 25, tag: '复盘' }
        ], true
      )
    );
  });

  // -------- PHASE 4: Weeks 15-16 (Cambridge 20 Final Sprint & Exam Readiness) --------
  const p4Weeks = [
    { w: 15, refA: '剑20 Test 1', refB: '剑20 Test 2' },
    { w: 16, refA: '剑20 Test 3', refB: '剑20 Test 4' }
  ];

  p4Weeks.forEach(({ w, refA, refB }, idx) => {
    const isLastWeek = w === 16;
    PLAN_DAYS.push(
      makeDay(w, 1, `压轴真题：${refA} 听 + 读连考（90m 稳态冲刺）`, ['L', 'R'], refA,
        '剑 20 是最新官方真题！目标把听力和阅读稳在 27–30/40（6.5–7.0），给写作和口语留足安全垫。',
        [
          { text: '考前高频错词快速听写 15 词', mins: 15, tag: '听写' }
        ],
        [
          { text: `连续 90 分钟完成 ${refA} Listening + Reading（录分入真题库）`, mins: 90, tag: '真题' }
        ]
      ),
      makeDay(w, 2, `压轴复盘 + 写作模板终极固化（${refA}）`, ['W', 'R', 'L'], refA,
        '最后两周不再学花哨生僻词！只用你写得最熟、最不会拼错的 6.5 分稳妥句型，把低级语法错压到最低。',
        [
          { text: `复盘昨天 ${refA} 听读错题（只抓可立刻避免的失误）`, mins: 25, tag: '复盘' }
        ],
        [
          { text: `限时 60 分钟完成 ${refA} Writing Task 1 + Task 2 并自查语法拼写`, mins: 60, tag: '真题' }
        ]
      ),
      makeDay(w, 3, `当季口语高频真题总串讲`, ['S'], refA,
        '把当季 Part 2 四大类（人物/地点/物品/事件）的核心故事各顺一遍，确保无论抽到哪张卡都能 10 秒内套上自己最熟的素材！',
        [
          { text: '口语 Part 1 高频必考题（Study/CS/Hometown/Accommodation）各练 2 遍', mins: 20, tag: '口语' }
        ],
        [
          { text: '在「真题口语台」连续抽取 4 张不同类别 Part 2 题卡做 1m 准备 + 2m 录音', mins: 45, tag: '口语' },
          { text: '回听并微调自然开场句与过渡词（Well actually / What impressed me most was...）', mins: 15, tag: '复盘' }
        ]
      ),
      makeDay(w, 4, isLastWeek ? `终极全真模考：${refB}（考前定心丸）` : `全真压轴模考：${refB}`, ['L', 'R', 'W'], refB,
        isLastWeek
          ? '最后一次完整全真机考演练，做完把成绩录入曲线——只要均分站上 6.25+，你上考场就能稳稳出 6.5！'
          : '用剑 20 Test 2 检验 15 周积累，重点关注阅读和听力的稳定度与写作不超时。',
        [
          { text: '10 分钟听力热耳', mins: 10, tag: '热身' }
        ],
        [
          { text: `严格按真实机考完成 ${refB} 听 + 读 + 写全套（录分入模考曲线）`, mins: 150, tag: '模考' }
        ]
      ),
      makeDay(w, 5, isLastWeek ? '考前错词与 1 页纸清单总清零' : `${refB} 错题精修 + 口语压轴练`, ['Review', 'S'], refB,
        isLastWeek
          ? '绝不熬夜刷偏题！只看自己 16 周攒下来的错词本、阅读定位口诀和写作自查表。'
          : '修补模考暴露的最后 2 个小漏洞，保持平稳心态。',
        [
          { text: '总过一遍 16 周最常拼错的 30 个听力高频词', mins: 20, tag: '听写' }
        ],
        [
          { text: `复盘 ${refB} 错题 + 口语 Part 1/2 轻量开口 15 分钟保语感`, mins: 40, tag: '复盘' }
        ]
      ),
      makeDay(w, 6, isLastWeek ? '考前 1 天：考务核对 + 轻松保温' : '轻量保温：四科各 15 分钟维持手感', ['Review'], refB,
        isLastWeek
          ? '核对准考证、身份证/护照、考场交通和入场时间！听 10 分钟英语顺耳朵，今晚必须睡满 8 小时。'
          : '周末适当放松半天，让大脑在最后一周保持饱满精力。',
        [
          { text: '听 1 段熟悉的 Part 1 音频 + 开口说 2 道简单口语题唤醒口腔', mins: 15, tag: '热身' }
        ],
        [
          { text: isLastWeek ? '核对考试证件与考场路线，只看 1 页纸考前提醒，早点休息' : '整理自己最顺手的写作框架与口语串题清单', mins: 25, tag: '准备' }
        ], true
      ),
      makeDay(w, 7, isLastWeek ? '实战上岸日 / 16 周圆满收官！' : '第 15 周休整：准备最后冲刺周', isLastWeek ? ['L', 'R', 'W', 'S'] : ['Review'], refB,
        isLastWeek
          ? '16 周刷透剑 14–20，你已经比 90% 的考生准备得更扎实！机考冷静配速、听写查单复数、口语自信开口，祝首考直接 6.5+ 上岸！'
          : '离终点只剩最后 1 周，今天好好休息调整状态！',
        [
          { text: isLastWeek ? '考前听 5 分钟英语、朗读 3 句热嗓子' : '简单回顾本周进步，放松休息', mins: 10, tag: '热身' }
        ],
        [
          { text: isLastWeek ? '沉着完成雅思机考实战（3–5 天出分），之后把重心切回大三 GPA 与 CS 实习！' : '确认下周最后 1 套剑 20 模考时间', mins: isLastWeek ? 165 : 20, tag: isLastWeek ? '实战' : '复盘' }
        ], !isLastWeek
      )
    );
  });

  // Official Academic Raw Score (out of 40) -> Band Conversion
  function rawToListeningBand(score) {
    const s = Number(score);
    if (s >= 39) return 9.0;
    if (s >= 37) return 8.5;
    if (s >= 35) return 8.0;
    if (s >= 32) return 7.5;
    if (s >= 30) return 7.0;
    if (s >= 26) return 6.5;
    if (s >= 23) return 6.0;
    if (s >= 18) return 5.5;
    if (s >= 16) return 5.0;
    if (s >= 13) return 4.5;
    if (s >= 10) return 4.0;
    return 3.5;
  }

  function rawToReadingBand(score) {
    const s = Number(score);
    if (s >= 39) return 9.0;
    if (s >= 37) return 8.5;
    if (s >= 35) return 8.0;
    if (s >= 33) return 7.5;
    if (s >= 30) return 7.0;
    if (s >= 27) return 6.5;
    if (s >= 23) return 6.0;
    if (s >= 19) return 5.5;
    if (s >= 15) return 5.0;
    if (s >= 13) return 4.5;
    if (s >= 10) return 4.0;
    return 3.5;
  }

  // Real High-Frequency IELTS Listening Spelling Trap Words (Cambridge 14-20 Part 1 & Part 4)
  const DICTATION_SETS = [
    {
      id: 'dic-p1-life',
      title: 'Part 1 高频生活与租房/预约必考词（15 词）',
      words: [
        { word: 'accommodation', meaning: '住宿（双 c 双 m，最高频陷阱）', part: 'Part 1' },
        { word: 'Wednesday', meaning: '星期三（注意 d 不发音）', part: 'Part 1' },
        { word: 'February', meaning: '二月（注意第一个 r）', part: 'Part 1' },
        { word: 'receipt', meaning: '收据（注意 p 不发音）', part: 'Part 1' },
        { word: 'brochure', meaning: '宣传册', part: 'Part 1' },
        { word: 'facilities', meaning: '设施（常考复数）', part: 'Part 1' },
        { word: 'deposit', meaning: '押金、定金', part: 'Part 1' },
        { word: 'insurance', meaning: '保险', part: 'Part 1' },
        { word: 'vegetarian', meaning: '素食者', part: 'Part 1' },
        { word: 'exhibition', meaning: '展览', part: 'Part 1' },
        { word: 'reference', meaning: '推荐人/参考编号', part: 'Part 1' },
        { word: 'schedule', meaning: '日程表', part: 'Part 1' },
        { word: 'beginner', meaning: '初学者（双 n）', part: 'Part 1' },
        { word: 'equipment', meaning: '设备（不可数，不加 s）', part: 'Part 1' },
        { word: 'volunteer', meaning: '志愿者', part: 'Part 1' }
      ]
    },
    {
      id: 'dic-p4-acad',
      title: 'Part 4 学术讲座高频拼写词（15 词）',
      words: [
        { word: 'environment', meaning: '环境（别漏 n）', part: 'Part 4' },
        { word: 'questionnaire', meaning: '调查问卷（双 n）', part: 'Part 4' },
        { word: 'maintenance', meaning: '维护、保养', part: 'Part 4' },
        { word: 'architecture', meaning: '建筑学', part: 'Part 4' },
        { word: 'psychology', meaning: '心理学（p 不发音）', part: 'Part 4' },
        { word: 'archaeology', meaning: '考古学', part: 'Part 4' },
        { word: 'laboratory', meaning: '实验室', part: 'Part 4' },
        { word: 'colleague', meaning: '同事', part: 'Part 4' },
        { word: 'guarantee', meaning: '保证、担保', part: 'Part 4' },
        { word: 'committee', meaning: '委员会（双 m 双 t 双 e）', part: 'Part 4' },
        { word: 'government', meaning: '政府（别漏 n）', part: 'Part 4' },
        { word: 'temperature', meaning: '温度', part: 'Part 4' },
        { word: 'agriculture', meaning: '农业', part: 'Part 4' },
        { word: 'satellite', meaning: '卫星（单 t 双 l）', part: 'Part 4' },
        { word: 'strategy', meaning: '策略', part: 'Part 4' }
      ]
    },
    {
      id: 'dic-cs-sci',
      title: '科技 / 校园 / 地理高频词（15 词）',
      words: [
        { word: 'algorithm', meaning: '算法（CS 常遇）', part: 'Part 3/4' },
        { word: 'database', meaning: '数据库', part: 'Part 3/4' },
        { word: 'software', meaning: '软件（不可数）', part: 'Part 3/4' },
        { word: 'statistics', meaning: '统计学/统计数据', part: 'Part 4' },
        { word: 'curriculum', meaning: '课程设置（双 r）', part: 'Part 3' },
        { word: 'assessment', meaning: '评估、考核（两组双 s）', part: 'Part 3' },
        { word: 'certificate', meaning: '证书', part: 'Part 1/3' },
        { word: 'hypothesis', meaning: '假设', part: 'Part 4' },
        { word: 'renewable', meaning: '可再生的', part: 'Part 4' },
        { word: 'pollution', meaning: '污染（双 l）', part: 'Part 4' },
        { word: 'species', meaning: '物种（单复同形）', part: 'Part 4' },
        { word: 'bacteria', meaning: '细菌（复数）', part: 'Part 4' },
        { word: 'efficient', meaning: '高效的', part: 'Part 4' },
        { word: 'transportation', meaning: '交通运输', part: 'Part 2/4' },
        { word: 'corridor', meaning: '走廊（双 r，地图题高频）', part: 'Part 2' }
      ]
    }
  ];

  // Real IELTS Speaking High-Frequency Topics (Part 1 + Part 2 & 3 Cue Cards)
  const SPEAKING_TOPICS = {
    part1: [
      { topic: 'Work or Studies（必考）', qs: ['What subject are you studying?', 'Why did you choose Computer Science?', 'What do you find most challenging about your major?', 'Do you prefer studying in the morning or at night?'] },
      { topic: 'Hometown & Accommodation（必考）', qs: ['Where is your hometown?', 'What do you like most about living there?', 'Do you live in a dormitory or an apartment?', 'What kind of place would you like to live in the future?'] },
      { topic: 'Technology & Computers（CS 优势题）', qs: ['How often do you use a computer or laptop?', 'What apps or software do you use most every day?', 'Do you think people rely too much on smartphones?', 'Would you like to learn a new technical skill?'] },
      { topic: 'Daily Routine & Concentration', qs: ['What helps you concentrate when you are studying?', 'What usually distracts you from your work?', 'Do you like making a daily to-do list?', 'How do you usually relax after a busy week?'] }
    ],
    part2: [
      {
        id: 'sp2-1',
        category: '物品/科技类（CS 最易串题）',
        title: 'Describe a piece of technology (not a phone) that you find useful in your study or daily life',
        bullets: ['What it is', 'When you started using it', 'How you use it', 'And explain why you find it so useful'],
        part3: [
          'How has technology changed the way university students learn compared to 20 years ago?',
          'Do you think older people find it harder to adapt to new technology? Why?',
          'Are there any drawbacks to relying heavily on AI tools for studying?'
        ],
        storyHint: '直接聊你的笔记本电脑 / GitHub / AI 编程助手，既真实又好展开，还能顺带串到“最喜欢的学习工具/想买的物品/提高效率的习惯”！'
      },
      {
        id: 'sp2-2',
        category: '人物类（万能串题）',
        title: 'Describe a person who encouraged you to achieve a goal',
        bullets: ['Who this person is', 'What the goal was', 'How this person encouraged you', 'And explain how you felt after achieving it'],
        part3: [
          'Why do some people give up easily when facing a difficult task?',
          'Is encouragement from teachers more effective than from parents?',
          'How can managers motivate team members at work?'
        ],
        storyHint: '可以聊一位带过你做课程项目/算法比赛的学长或老师，同一素材可复用在“聪明的人 / 乐于助人的人 / 擅长团队合作的人”。'
      },
      {
        id: 'sp2-3',
        category: '地点类（万能串题）',
        title: 'Describe a quiet place you like to go to study or relax',
        bullets: ['Where it is', 'How often you go there', 'What you usually do there', 'And explain why you like this place'],
        part3: [
          'Why is it becoming harder to find quiet places in modern cities?',
          'Do you think public libraries are still necessary in the digital age?',
          'How does noise pollution affect people’s daily efficiency?'
        ],
        storyHint: '聊学校图书馆的靠窗自习区或校园里一个安静角落，可串到“喜欢的建筑 / 常去的公共场所 / 放松的地方”。'
      },
      {
        id: 'sp2-4',
        category: '事件/经历类（万能串题）',
        title: 'Describe a time when you worked in a team to finish an important project',
        bullets: ['What the project was', 'Who you worked with', 'What role you played', 'And explain what you learned from the experience'],
        part3: [
          'What qualities make someone a good team leader?',
          'Why do conflicts sometimes happen in group projects?',
          'Is teamwork more important in technology companies than in other industries?'
        ],
        storyHint: '直接聊大二/大三一次课程软件开发大作业（分工写前端/后端/debug 赶 deadline），真实有细节，考官极爱听！'
      }
    ]
  };

  // Authentic IELTS Writing Prompts (Cambridge real-exam style topics)
  const WRITING_PROMPTS = [
    {
      id: 'wr-t2-ai',
      type: 'Task 2',
      mins: 40,
      minWords: 250,
      title: 'Task 2 · 科技与教育（同意与否 · 高频真题话题）',
      prompt: 'Some people believe that artificial intelligence and online platforms will eventually replace human teachers in universities. To what extent do you agree or disagree?',
      outline: '四段式参考结构：\n1. 开头段（40词）：改写题目 + 明确立场（AI 是强辅助，但无法完全取代人类教师）。\n2. 主体段 1（95词）：承认 AI 在个性化答疑、海量资料检索上的效率优势 + 举例。\n3. 主体段 2（95词）：论证人类教师在启发批判性思维、科研指导与情感激励上不可替代 + 举例。\n4. 结尾段（35词）：重申观点，总结人机协作才是未来。'
    },
    {
      id: 'wr-t2-remote',
      type: 'Task 2',
      mins: 40,
      minWords: 250,
      title: 'Task 2 · 远程办公利弊（利大于弊 · 剑雅高频题型）',
      prompt: 'In many countries, an increasing number of companies allow employees to work from home instead of commuting to an office every day. Do the advantages of this trend outweigh the disadvantages?',
      outline: '四段式参考结构：\n1. 开头段：背景改写 + 亮明立场（总体利大于弊）。\n2. 主体段 1（让步弊端）：团队沟通成本上升、居家容易缺乏边界感。\n3. 主体段 2（核心优势）：省下大量通勤时间、提升专注效率，且帮企业降低办公场地成本。\n4. 结尾段：总结只要有良好协作工具，远程办公优势明显大于弊端。'
    },
    {
      id: 'wr-t2-env',
      type: 'Task 2',
      mins: 40,
      minWords: 250,
      title: 'Task 2 · 环境与交通（原因与解决 · 经典真题话题）',
      prompt: 'Traffic congestion and air pollution have become serious problems in many major cities. What are the main causes of these problems, and what measures can governments take to solve them?',
      outline: '四段式参考结构：\n1. 开头段：引出城市拥堵与污染问题，点明下文将分析原因并提出措施。\n2. 主体段 1（原因）：私家车数量激增 + 公共交通覆盖不足/高峰期体验差。\n3. 主体段 2（措施）：投资地铁与新能源公交 + 征收高峰拥堵费或鼓励拼车/错峰上班。\n4. 结尾段：总结多管齐下才能改善城市交通与空气质量。'
    },
    {
      id: 'wr-t1-chart',
      type: 'Task 1',
      mins: 20,
      minWords: 150,
      title: 'Task 1 · 动态数据对比小作文（机考 20 分钟练习）',
      prompt: 'The table below shows the percentage of university graduates in four different fields (Computer Science, Business, Engineering, and Arts) who found full-time employment within six months of graduation in 2015, 2020, and 2025.\n[数据参考] CS: 78% → 86% → 91% | Business: 72% → 70% → 74% | Engineering: 75% → 79% → 82% | Arts: 58% → 54% → 56%.\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      outline: '四段式小作文骨架：\n1. 开头改写（25词）：The table compares the proportions of graduates from four disciplines securing full-time jobs...\n2. Overview 总体特征（45词，必写！）：Overall, Computer Science and Engineering experienced steady upward trends and maintained the highest employment rates, whereas Arts remained the lowest throughout the decade.\n3. 细节段 1（50词）：重点写 CS（从 78% 升至最高 91%）与 Engineering（75%→82%）。\n4. 细节段 2（45词）：对比 Business（小幅波动 72%→70%→74%）与 Arts（始终低于 60%）。'
    }
  ];

  // Official Free & Authentic Resource Links
  const OFFICIAL_RESOURCES = [
    {
      name: 'IELTS 官方免费样题（ielts.org）',
      url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions',
      desc: '官方权威 Academic 听/读/写/口样题与答案，100% 真实考试标准。'
    },
    {
      name: 'British Council 免费雅思机考体验（TakeIELTS）',
      url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests',
      desc: '英国文化教育协会官方免费机考模拟，帮你提前熟悉真实机考界面与高亮笔记功能。'
    },
    {
      name: 'IDP 官方机考模拟体验',
      url: 'https://ielts.idp.com/prepare/article-free-practice-tests',
      desc: 'IDP 官方免费全套机考样题，支持体验机考阅读分屏与写作字数统计。'
    }
  ];

  // Target Presets for CS QS100
  const PRESETS = [
    {
      id: 'cs-65',
      name: 'CS QS100 稳妥过线 · 6.5（小分 ≥ 6.0，默认）',
      desc: '直接覆盖港三 CS、NTU CS、澳洲八大 CS 及英国多数 QS100 CS 门槛',
      targets: { L: 6.5, R: 7.0, W: 6.0, S: 6.0 }
    },
    {
      id: 'cs-70',
      name: 'CS 顶尖名校进阶 · 7.0（小分 ≥ 6.5）',
      desc: '全面覆盖美国 QS100 CS、英国 G5/爱丁堡高标准及奖学金申请',
      targets: { L: 7.5, R: 7.5, W: 6.5, S: 6.5 }
    },
    {
      id: 'cs-60-step',
      name: '阶段首考保底 · 6.0（先上岸再冲 6.5）',
      desc: '适合 5.0 起步前 8 周小目标，达标 HKU CS 底线及英澳语言班要求',
      targets: { L: 6.0, R: 6.5, W: 5.5, S: 6.0 }
    }
  ];

  // Gamification: CS-flavored Levels, Real-Life Rewards, Achievements & Practical Anchors
  const LEVELS = [
    { lv: 1, minXp: 0, title: 'Hello World · 5.0 启航', badge: '🌱' },
    { lv: 2, minXp: 250, title: 'Debug 学徒 · 语法扫雷中', badge: '🔧' },
    { lv: 3, minXp: 700, title: '剑14 通关者 · 稳冲 5.5+', badge: '📘' },
    { lv: 4, minXp: 1400, title: '6.0 稳态工程师', badge: '⚡' },
    { lv: 5, minXp: 2400, title: '6.5 Offer 收割机', badge: '🚀' },
    { lv: 6, minXp: 3800, title: 'QS100 架构师 · 7.0+', badge: '👑' }
  ];

  const DEFAULT_REWARDS = [
    { id: 'rw-tea', icon: '🧋', title: '喝一杯加满小料的奶茶 / 咖啡', cost: 80, desc: '完成 1–2 天打卡就能兑换的小确幸' },
    { id: 'rw-game', icon: '🎮', title: '毫无负罪感打 1 小时游戏 / 刷剧', cost: 120, desc: '光明正大地玩，不内耗！' },
    { id: 'rw-snack', icon: '🍰', title: '点一份平时舍不得吃的外卖 / 甜品', cost: 200, desc: '连续稳住 3–4 天奖励自己' },
    { id: 'rw-hotpot', icon: '🍲', title: '周末吃顿火锅 / 烤肉犒劳自己', cost: 400, desc: '每刷完一本剑雅真题的仪式感' },
    { id: 'rw-wish', icon: '🛍️', title: '买一件购物车躺了很久的心愿小物', cost: 800, desc: '阶段性里程碑大奖' }
  ];

  const MOTIVATION_QUOTES = [
    '别想 112 天，今天就只骗自己学 2 分钟——起步了就赢了一大半。',
    '港大 HKU CS 雅思只要 6.0，你离它只差 1.0 分，每拼对 3 个词都在缩短距离。',
    '没兴趣太正常了！把雅思当成打怪攒金币换奶茶和游戏时间，不用逼自己爱上它。',
    '大三把 6.5 拿下，明年暑假你就能安心去卷 CS 实习、不用顶着焦虑考语言了。',
    '状态差也没关系：用「2 分钟启动」或「冰冻保连胜卡」苟住不断档，就是胜利。',
    'CS 申请语言“过线就行”，不用完美主义，把听力和阅读稳到 6.5–7.0 就能解放！'
  ];

  const BADGES = [
    { id: 'b-first-step', icon: '🐣', name: '破冰起步', desc: '完成第 1 个任务或 2 分钟微启动' },
    { id: 'b-streak-3', icon: '🔥', name: '三日不熄', desc: '连续打卡达到 3 天' },
    { id: 'b-streak-7', icon: '⚡', name: '一周稳态', desc: '连续打卡达到 7 天（额外赠 1 张冰冻卡）' },
    { id: 'b-cam-1', icon: '📘', name: '真题首杀', desc: '录入第 1 套剑雅 14–20 成绩' },
    { id: 'b-band-60', icon: '🎯', name: '突破 6.0', desc: '任意一套剑雅听力或阅读达到 6.0+' },
    { id: 'b-band-65', icon: '🏆', name: '站上 6.5', desc: '任意一套剑雅听力或阅读达到 6.5+' },
    { id: 'b-reward-1', icon: '🧋', name: '懂得犒劳', desc: '用学习币兑换第 1 个现实奖励' },
    { id: 'b-micro-5', icon: '🛡️', name: '反拖延大师', desc: '累计用「2 分钟无痛启动」救场 5 次' }
  ];

  return {
    PHASES,
    CAMBRIDGE_BOOKS,
    PLAN_DAYS,
    DICTATION_SETS,
    SPEAKING_TOPICS,
    WRITING_PROMPTS,
    OFFICIAL_RESOURCES,
    PRESETS,
    LEVELS,
    DEFAULT_REWARDS,
    MOTIVATION_QUOTES,
    BADGES,
    rawToListeningBand,
    rawToReadingBand
  };
})();
