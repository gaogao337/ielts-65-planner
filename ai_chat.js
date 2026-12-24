// AI Contextual Dialogue & Grammar Correction Module (Offline + Online Dual Engine)
// Supports British (en-GB) vs American (en-US), Scenario / IELTS Exam / Free Talk,
// Voice Input (SpeechRecognition), Voice Output (speechSynthesis), and Live Correction Cards.

window.IELTS_AI_CHAT = (function () {
  'use strict';

  const CHAT_STORAGE_KEY = 'ielts_ai_chat_config_v1';

  const API_PRESETS = {
    siliconflow: {
      name: '硅基流动（免费语音识别 + Qwen2.5-7B）',
      url: 'https://api.siliconflow.cn/v1/chat/completions',
      model: 'Qwen/Qwen2.5-7B-Instruct',
      asrUrl: 'https://api.siliconflow.cn/v1/audio/transcriptions',
      asrModel: 'FunAudioLLM/SenseVoiceSmall'
    },
    zhipu: {
      name: '智谱 GLM (glm-4-flash + 语音识别)',
      url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      model: 'glm-4-flash',
      asrUrl: 'https://open.bigmodel.cn/api/paas/v4/audio/transcriptions',
      asrModel: 'glm-asr-2512'
    },
    deepseek: {
      name: 'DeepSeek (deepseek-chat)',
      url: 'https://api.deepseek.com/v1/chat/completions',
      model: 'deepseek-chat'
    },
    qwen: {
      name: '通义千问 (qwen-plus)',
      url: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
      model: 'qwen-plus'
    },
    openai: {
      name: 'OpenAI (gpt-4o-mini)',
      url: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-4o-mini'
    },
    custom: {
      name: '自定义 OpenAI 兼容接口',
      url: '',
      model: ''
    }
  };

  // Pure-JS 16kHz Mono PCM WAV encoder + Domestic Cloud ASR (Zero Google dependency)
  function encodeWav16k(float32Samples, sampleRate) {
    const targetRate = 16000;
    let samples = float32Samples;
    if (sampleRate !== targetRate) {
      const ratio = sampleRate / targetRate;
      const newLen = Math.max(1, Math.round(float32Samples.length / ratio));
      samples = new Float32Array(newLen);
      for (let i = 0; i < newLen; i++) {
        samples[i] = float32Samples[Math.min(float32Samples.length - 1, Math.round(i * ratio))];
      }
    }
    const buf = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buf);
    const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + samples.length * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, targetRate, true);
    view.setUint32(28, targetRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, samples.length * 2, true);
    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
    return new Blob([buf], { type: 'audio/wav' });
  }

  function mergeFloat32Chunks(chunks) {
    let total = 0;
    for (let i = 0; i < chunks.length; i++) total += chunks[i].length;
    const out = new Float32Array(total);
    let offset = 0;
    for (let i = 0; i < chunks.length; i++) {
      out.set(chunks[i], offset);
      offset += chunks[i].length;
    }
    return out;
  }

  async function transcribeWavWithDomesticAsr(asrCfg, wavBlob, signal) {
    const fd = new FormData();
    fd.append('file', wavBlob, 'speech.wav');
    fd.append('model', asrCfg.model);
    if (asrCfg.provider === 'zhipu') fd.append('stream', 'false');
    const resp = await fetch(asrCfg.url, {
      method: 'POST',
      signal,
      headers: { Authorization: `Bearer ${asrCfg.apiKey}` },
      body: fd
    });
    if (!resp.ok) {
      let detail = `HTTP ${resp.status}`;
      try {
        const errJson = await resp.json();
        if (errJson && (errJson.message || (errJson.error && errJson.error.message))) {
          detail = errJson.message || errJson.error.message;
        }
      } catch (_) {}
      throw new Error(detail);
    }
    const data = await resp.json();
    return (data.text || '').trim();
  }

  function getDomesticAsrConfig(cfg) {
    if (!cfg || !cfg.apiKey) return null;
    const url = (cfg.url || '').toLowerCase();
    if (cfg.preset === 'siliconflow' || url.includes('siliconflow.cn')) {
      return {
        provider: 'siliconflow',
        url: API_PRESETS.siliconflow.asrUrl,
        model: API_PRESETS.siliconflow.asrModel,
        apiKey: cfg.apiKey
      };
    }
    if (cfg.preset === 'zhipu' || url.includes('bigmodel.cn')) {
      return {
        provider: 'zhipu',
        url: API_PRESETS.zhipu.asrUrl,
        model: API_PRESETS.zhipu.asrModel,
        apiKey: cfg.apiKey
      };
    }
    return null;
  }

  // Context-aware rescue hints for the Duolingo-style Voice Call
  const CALL_HINTS = {
    'sc-rent': [
      'A quiet study environment and a short commute to campus are my top priorities.',
      'Could you tell me whether utility bills and high-speed Wi-Fi are included in the rent?'
    ],
    'sc-prof': [
      'The baseline model works fine, but I am struggling with an imbalanced dataset right now.',
      'That makes sense—I will compare a simpler tree baseline and report the F1 score by Friday.'
    ],
    'sc-customs': [
      'I am here to pursue a master’s degree in Computer Science, and here is my offer letter.',
      'I will be staying in university accommodation for the first semester.'
    ],
    'sc-cafe': [
      'Honestly, the Algorithms lectures are quite challenging, especially the dynamic programming lab.',
      'I usually hit the gym or catch up on sleep over the weekend—joining on Friday sounds brilliant!'
    ],
    'sc-interview': [
      'I am a CS junior focusing on full-stack web apps and AI tools, and I recently built an IELTS study PWA.',
      'When we hit a bottleneck, I profiled the latency first and worked with my teammate to simplify the design.'
    ],
    exam: [
      'I am currently a junior majoring in Computer Science, and I really enjoy building practical software.',
      'From my perspective, AI tools boost study efficiency as long as students still think critically on their own.'
    ],
    free: [
      'My week has been pretty hectic with coding assignments and IELTS preparation, to be honest.',
      'If I had a completely free weekend, I would probably explore a new neighbourhood and grab good coffee.'
    ]
  };

  // 5 Rich Contextual Scenarios (with UK and US authentic phrasing!)
  const SCENARIOS = [
    {
      id: 'sc-rent',
      title: '🏠 场景 1 · 海外看房与租房谈判',
      roleUk: 'London Letting Agent（伦敦租房中介）',
      roleUs: 'Boston Leasing Agent（波士顿公寓经理）',
      openUk: 'Good afternoon! Welcome to the flat viewing near the Underground station. Before we look at the bedroom, could you tell me what matters most to you in a student flat—quietness, bills included, or commute time?',
      openUs: 'Hey there! Welcome to the apartment tour right by the subway stop. Before we check out the kitchen, what’s your top priority for a student apartment—quiet space, utilities included, or a short commute?',
      turnsUk: [
        'That makes complete sense, especially for a master’s student. This flat is £850 a month with water included, though electricity is separate. How long are you planning to stay in the UK?',
        'Lovely! Just so you know, the landlord asks for a five-week refundable deposit and a student reference letter. Do you have any questions about the neighbourhood or public transport?',
        'Brilliant. The bus stop is literally two minutes down the high street, and there is secure bike storage in the basement. Would you like to reserve a viewing slot for your flatmate or put in an offer today?'
      ],
      turnsUs: [
        'Totally makes sense, especially for a grad student! Rent here is $1,450 a month with heat included, though electricity and Wi-Fi are separate. How long of a lease are you looking for?',
        'Awesome. Just a heads-up, we require a one-month security deposit and proof of enrollment. Do you have any questions about the neighborhood, laundry room, or transit?',
        'Great question! The subway is two blocks away and there’s a 24/7 gym downstairs. Would you like to lock in this unit or compare one more studio on the fourth floor?'
      ]
    },
    {
      id: 'sc-prof',
      title: '💻 场景 2 · 教授 Office Hour 讨论 CS 项目',
      roleUk: 'University Lecturer（英国高校 CS 导师）',
      roleUs: 'CS Professor（美国高校计算机教授）',
      openUk: 'Come in, have a seat! Thanks for booking an office hour slot. Tell me briefly how your machine learning coursework is coming along and which part is giving you trouble.',
      openUs: 'Hey, come on in! Glad you stopped by office hours. Walk me through your machine learning project—what’s working well so far, and where are you getting stuck?',
      turnsUk: [
        'Right, dataset imbalance is a classic headache. Have you tried comparing a simpler tree-based baseline against your neural network before tuning hyperparameters?',
        'That is a very sensible approach. For the final dissertation report, remember to justify why you chose that evaluation metric rather than merely reporting raw accuracy. When do you expect to finish the experiments?',
        'Sounds like a realistic timeline. Send me a short progress update by Friday afternoon, and we can review your charts together next week. Anything else you want to clarify?'
      ],
      turnsUs: [
        'Yeah, imbalanced training data trips up a lot of teams. Have you tried running a simple baseline model first so you can prove your neural net actually improves performance?',
        'Smart call. When you write up the final paper, make sure you explain the trade-offs in latency and memory usage, not just top-line accuracy. How are you feeling about next week’s demo deadline?',
        'That sounds totally doable. Shoot me a quick Slack message or email by Friday with your updated metrics, and we’ll polish the slides together. Any other questions?'
      ]
    },
    {
      id: 'sc-customs',
      title: '✈️ 场景 3 · 机场海关入境问答',
      roleUk: 'UK Border Officer（英国希思罗入境官）',
      roleUs: 'US CBP Officer（美国海关入境官）',
      openUk: 'Next please! Good morning. May I see your passport and student visa letter? What is the purpose of your visit to the United Kingdom today?',
      openUs: 'Next in line! Good afternoon. Hand me your passport and I-20 form, please. What brings you to the United States today?',
      turnsUk: [
        'Thank you. Which university will you be attending, and what subject are you going to study?',
        'Computer Science—very useful field. Where will you be staying during your first few weeks, and do you have enough funds to support your studies?',
        'Everything looks completely in order. Welcome to the UK, and best of luck with your master’s degree! Please proceed to baggage reclaim.'
      ],
      turnsUs: [
        'Got it. Which university are you enrolled at, and what’s your major?',
        'Computer Science, nice! Where are you staying tonight, and how long is your program expected to last?',
        'All set—your documents check out. Welcome to the US, and good luck with grad school! Head straight down to baggage claim.'
      ]
    },
    {
      id: 'sc-cafe',
      title: '☕ 场景 4 · 校园咖啡馆与外国同学闲聊',
      roleUk: 'British Classmate（英国同专业同学）',
      roleUs: 'American Classmate（美国同专业同学）',
      openUk: 'Hi! Mind if I share this table? The cafe is absolutely packed before the afternoon lecture. You’re in the Algorithms module as well, aren’t you? How are you finding the course so far?',
      openUs: 'Hey! Mind if I grab this seat? This coffee shop is super crowded right before class. You’re in Algorithms too, right? How are you liking the semester so far?',
      turnsUk: [
        'Tell me about it—last week’s lab sheet took me ages! By the way, what do you usually get up to at the weekend when you’re not coding?',
        'Oh, that sounds brilliant! A few of us are planning a quick hike or grabbing dinner after Friday’s seminar. Would you fancy joining us?',
        'Lovely, let’s swap contact details! Oh look at the time—we’d better head to the lecture theatre before all the good seats are gone.'
      ],
      turnsUs: [
        'Seriously, last week’s homework took me forever! Anyway, what do you usually like to do on weekends to unwind from coding?',
        'Oh, that sounds awesome! A bunch of us from the lab are grabbing tacos after Friday’s class—do you wanna tag along?',
        'Sweet, let’s exchange numbers! Wait, look at the clock—we should probably head over to the auditorium before it fills up.'
      ]
    },
    {
      id: 'sc-interview',
      title: '💼 场景 5 · 海外科技公司实习英文面试',
      roleUk: 'Engineering Manager（伦敦科技公司面试官）',
      roleUs: 'Tech Recruiter / EM（硅谷科技公司面试官）',
      openUk: 'Hello! Thanks for joining the video call today. To kick things off, could you introduce yourself in about a minute and tell me about a software project you are genuinely proud of?',
      openUs: 'Hi! Thanks so much for hopping on the call today. To get started, could you give me a quick intro about yourself and walk me through a technical project you’re really proud of?',
      turnsUk: [
        'That sounds like a solid piece of engineering. What was the trickiest technical bottleneck you ran into on that project, and how did you debug or resolve it?',
        'I appreciate how systematically you handled that. In a team environment, how do you deal with a teammate who disagrees with your technical design?',
        'Great answer—communication matters just as much as clean code here. Finally, why are you interested in interning with our engineering team, and do you have any questions for me?'
      ],
      turnsUs: [
        'Nice, that’s a really cool build! What was the toughest technical challenge you hit along the way, and how did you debug or ship a fix for it?',
        'Love that structured thinking. Tell me about a time you collaborated with someone who had a very different working style—how did you align as a team?',
        'Solid answer! Before we wrap up, what excites you most about this internship role, and what questions can I answer for you?'
      ]
    }
  ];

  // IELTS Speaking Exam Simulation Prompts (Part 1 -> Part 2 -> Part 3)
  const EXAM_FLOW = {
    uk: [
      'Good afternoon. My name is Sarah, and I will be your IELTS Speaking examiner today. To begin Part 1, could you tell me whether you work or are currently a student, and why you chose your subject?',
      'Thank you. Let’s talk about daily routines. Are you more productive in the morning or late in the evening, and why?',
      'Now let’s move on to Part 2. Please speak for 1–2 minutes on this topic: Describe a piece of technology or an app that helps you study efficiently. Say what it is, how often you use it, and why it is valuable to you.',
      'Thank you. Moving into Part 3 to discuss this more broadly: Do you think artificial intelligence tools make university students better learners, or do they weaken independent thinking?',
      'That’s an interesting perspective. One final Part 3 question: How might university education change over the next twenty years as digital tools become even more advanced?'
    ],
    us: [
      'Good afternoon! I’m David, your IELTS Speaking examiner today. Let’s start with Part 1: Do you work or are you a student right now, and what do you enjoy most about your major?',
      'Thanks! Staying on Part 1—let’s talk about concentration. What helps you stay focused when you have a tough deadline, and what usually distracts you?',
      'Great. Now for Part 2, take a moment and give me a detailed response: Describe a goal you set for yourself and managed to achieve. Explain what it was, what obstacles you faced, and how you felt afterward.',
      'Thank you! Now in Part 3, let’s zoom out: Why do so many people struggle to stick to long-term goals like learning a language or exercising regularly?',
      'Very thoughtful point. Last question for Part 3: Should schools spend more time teaching practical self-management habits alongside academic subjects?'
    ]
  };

  // Free Talk Opening & Adaptive Follow-ups
  const FREE_TALK = {
    uk: {
      open: 'Hi there! I’m your British English conversation partner. We can chat about anything—university life, AI and coding, travel, food, or study abroad plans. What’s been on your mind today?',
      followUps: [
        'Oh, that’s fascinating! Could you tell me a bit more about what got you interested in that in the first place?',
        'I completely see where you’re coming from. If you had a whole free weekend with no deadlines at all, how would you spend it?',
        'That’s a really fair point. Do most of your friends at university feel the same way, or do you get lively debates about it?',
        'Honestly, I quite agree with you there. Looking ahead to next year, what is one thing you’re most excited—or slightly nervous—about?'
      ]
    },
    us: {
      open: 'Hey! I’m your American English chat partner. Feel free to talk about whatever you want—coding projects, movies, daily life, grad school, or random thoughts. How’s your day going so far?',
      followUps: [
        'Whoa, that’s super interesting! What made you get into that, or what’s your favorite part about it?',
        'I totally get that! Honestly, if you could take a guilt-free day off tomorrow anywhere in the world, what would you do?',
        'Makes total sense. Have you noticed that changing a lot over the last couple of years, especially with AI and social media?',
        'I’m right there with you. Speaking of which, what’s one cool goal you’re hoping to check off before next summer?'
      ]
    }
  };

  // Offline Chinglish & IELTS Grammar / UK-US / Band 7.0 Corrector Rules
  const GRAMMAR_RULES = [
    { re: /\bvery\s+(like|love|enjoy|hate|want|hope|agree)\b/i, fix: 'really $1 / enjoy ... very much', note: '英语中 very 不能直接修饰动词（如 very like），应改为 really like 或 like ... very much。' },
    { re: /\bi\s+am\s+agree\b|\bi'm\s+agree\b/i, fix: 'I agree / I completely agree', note: 'agree 是实义动词，不能加 am！直接说 I agree。' },
    { re: /\bmore\s+(better|easier|faster|cheaper|harder|bigger|higher|lower)\b/i, fix: 'much $1', note: '不能双重比较级（more better），修饰比较级要用 much / far / a lot（如 much better）。' },
    { re: /\bmany\s+(time|information|advice|homework|work|money|equipment|knowledge|progress)\b/i, fix: 'much / a lot of $1', note: '$1 是不可数名词，不能用 many 修饰，需改为 much / a great deal of / a lot of。' },
    { re: /\bthere\s+(have|has)\b/i, fix: 'there is / there are', note: '表达“某处有某物”要用 there is / there are，不能直译为 there have！' },
    { re: /\bgo\s+to\s+(home|abroad|here|there)\b/i, fix: 'go $1', note: 'home / abroad / here / there 作地点副词，前面不加介词 to（直接说 go home / go abroad）。' },
    { re: /\bdiscuss\s+about\b/i, fix: 'discuss', note: 'discuss 是及物动词，直接接宾语，不要加 about（talk about 才加 about）。' },
    { re: /\baccording\s+to\s+me\b/i, fix: 'in my opinion / from my perspective', note: '不说 according to me！表达自己观点应说 in my opinion / personally / from my perspective。' },
    { re: /\bbecause\b.+\bso\b/i, fix: '去掉 because 或 so 其中一个', note: '英文中 because 和 so 不能在同一个句子里同时出现，二选一即可！' },
    { re: /\b(although|though)\b.+\bbut\b/i, fix: '去掉 although 或 but 其中一个', note: '英文中 although/though 和 but 不能连用，删掉其中一个立刻变地道。' },
    { re: /\bin\s+the\s+other\s+hand\b/i, fix: 'on the other hand', note: '固定搭配是 on the other hand，不是 in the other hand。' },
    { re: /\bsuggest\s+(me|him|her|us|them|you|someone)\s+to\b/i, fix: 'suggest that $1 (should) ... / advise $1 to ...', note: 'suggest 不能接 sb. to do！请用 suggest doing / suggest that sb. do 或改用 advise/encourage sb. to do。' },
    { re: /\b(i|he|she|it|we|they)\s+very\s+(good|happy|busy|tired|hard|important|useful|interesting|difficult)\b/i, fix: '$1 am/is/are quite $2', note: '主语和形容词之间漏掉了 be 动词（am / is / are），这是口语高频扣分点！' },
    { re: /\beveryday\b(?=\s*[.,!?]?$)/i, fix: 'every day', note: '句尾作时间状语表示“每天”要分开写 every day；连写 everyday 只能作定语放名词前（如 everyday life）。' },
    { re: /\bopen\s+the\s+(light|tv|computer|air conditioner)\b/i, fix: 'turn on the $1', note: '打开电器用 turn on / switch on，不用 open！' },
    { re: /\bclose\s+the\s+(light|tv|computer|air conditioner)\b/i, fix: 'turn off the $1', note: '关闭电器用 turn off / switch off，不用 close！' },
    { re: /\blearn\s+knowledge\b/i, fix: 'acquire knowledge / learn new skills', note: '地道搭配是 gain/acquire knowledge，而不是直译 learn knowledge。' }
  ];

  // UK <-> US Contextual Vocabulary Pairs
  const ACCENT_PAIRS = [
    { uk: 'flat', us: 'apartment', zh: '公寓' },
    { uk: 'underground / tube', us: 'subway', zh: '地铁' },
    { uk: 'holiday', us: 'vacation', zh: '假期' },
    { uk: 'lift', us: 'elevator', zh: '电梯' },
    { uk: 'queue', us: 'line', zh: '排队' },
    { uk: 'autumn', us: 'fall', zh: '秋天' },
    { uk: 'university / uni', us: 'college', zh: '大学' },
    { uk: 'rubbish', us: 'garbage / trash', zh: '垃圾' },
    { uk: 'mobile phone', us: 'cell phone', zh: '手机' },
    { uk: 'CV', us: 'resume', zh: '简历' },
    { uk: 'colour / favour / programme', us: 'color / favor / program', zh: '英美拼写' }
  ];

  // Band 7.0 Upgrade Hints
  const UPGRADE_HINTS = [
    { re: /\bvery good\b|\bgreat\b/i, up: 'impressive / rewarding / top-notch（美式）或 brilliant / spot-on（英式）' },
    { re: /\bvery important\b/i, up: 'crucial / vital / a top priority' },
    { re: /\bi think\b/i, up: 'from my perspective / I’d say / honestly, I feel that...' },
    { re: /\bvery busy\b/i, up: 'hectic / swamped / packed with deadlines' },
    { re: /\bvery hard\b|\bvery difficult\b/i, up: 'challenging / demanding / tricky' },
    { re: /\ba lot of\b/i, up: 'a wide range of / plenty of / a substantial amount of' },
    { re: /\bhelp me\b/i, up: 'enable me to / make it much easier for me to' }
  ];

  function analyzeOffline(userText, accent, mode) {
    const issues = [];
    GRAMMAR_RULES.forEach((rule) => {
      const m = userText.match(rule.re);
      if (m) {
        const replacement = m[0].replace(rule.re, rule.fix);
        issues.push(`• 发现「${m[0]}」→ 建议改为 **${replacement}**（${rule.note}）`);
      }
    });

    // Check accent-specific wording
    let accentTip = '';
    for (const pair of ACCENT_PAIRS) {
      const ukWord = pair.uk.split(' / ')[0];
      const usWord = pair.us.split(' / ')[0];
      if (accent === 'uk' && new RegExp(`\\b${usWord}\\b`, 'i').test(userText)) {
        accentTip = `🇬🇧 英式语境小贴士：你用了美式词 "${usWord}"，在英国日常/考场里更地道的是 "${pair.uk}"（${pair.zh}）。`;
        break;
      }
      if (accent === 'us' && new RegExp(`\\b${ukWord}\\b`, 'i').test(userText)) {
        accentTip = `🇺🇸 美式语境小贴士：你用了英式词 "${ukWord}"，在美国语境下更常说 "${pair.us}"（${pair.zh}）。`;
        break;
      }
    }

    // Length & expansion coaching
    const words = userText.trim().split(/\s+/).filter(Boolean);
    if (words.length < 8) {
      issues.push('• 回答偏短（不足 8 词）：雅思/真实对话中建议用 **直接回答 + 1 个原因/具体例子** 拉长到 15–30 词，更容易冲 6.5+！');
    }

    // Band 7.0 vocabulary upgrades
    const upgrades = [];
    UPGRADE_HINTS.forEach((h) => {
      const m = userText.match(h.re);
      if (m) upgrades.push(`「${m[0]}」可升级为：${h.up}`);
    });

    const opener = accent === 'uk'
      ? (mode === 'exam' ? 'Honestly, I’d say that ' : 'To be quite honest, ')
      : (mode === 'exam' ? 'Honestly, from my perspective, ' : 'Yeah, for sure—');
    const cleanSentence = userText.trim().replace(/^i think\s+/i, '').replace(/^[a-z]/, (c) => c.toLowerCase());
    const polished = upgrades.length
      ? `${opener}${cleanSentence}（可替换：${upgrades[0]}）`
      : `${opener}${cleanSentence}${/[.!?]$/.test(cleanSentence) ? '' : '.'}`;

    return {
      hasErrors: issues.length > 0,
      correction: issues.length
        ? issues.join('\n')
        : '✓ 句子主干清晰，未发现明显中式语法硬伤！继续保持完整句展开。',
      accentTip,
      upgrade: polished
    };
  }

  // ---------- Online LLM System Prompt & Fetch ----------
  function buildSystemPrompt(accent, mode, scenarioObj) {
    const accentDesc = accent === 'uk'
      ? 'British English (UK spelling like colour/programme, authentic UK phrasing like flat, tube, cheers, brilliant, quite, mate where natural)'
      : 'American English (US spelling like color/program, authentic US phrasing like apartment, subway, awesome, totally, grad school)';

    let roleDesc = '';
    if (mode === 'scenario' && scenarioObj) {
      roleDesc = `Roleplay as ${accent === 'uk' ? scenarioObj.roleUk : scenarioObj.roleUs} in the scenario "${scenarioObj.title}". Stay strictly in character and keep the realistic dialogue moving naturally.`;
    } else if (mode === 'exam') {
      roleDesc = 'Act as an official IELTS Speaking Examiner conducting a realistic Part 1 -> Part 2 -> Part 3 speaking test with natural follow-up questions.';
    } else {
      roleDesc = 'Act as a friendly native-speaking conversation partner having a natural, engaging free-talk chat with a Chinese Computer Science undergraduate preparing for IELTS 6.5–7.0.';
    }

    return `You are an expert English coach & conversation partner.
Accent & Register: Strictly use ${accentDesc}.
Mode: ${roleDesc}
The user is a Chinese CS junior currently around IELTS 5.0–5.5 aiming for 6.5–7.0.

CRITICAL OUTPUT FORMAT: Return ONLY a valid JSON object (no markdown fences) with these exact 4 keys:
{
  "reply": "Your natural in-character English response (2-4 sentences, ending with a natural follow-up question to keep context flowing)",
  "correction": "Concise Chinese feedback pointing out grammar, tense, article, or Chinglish issues in the user's last message. If clean, praise briefly in Chinese.",
  "upgrade": "A natural Band 7.0+ ${accent === 'uk' ? 'British' : 'American'} English rewrite of what the user just tried to express",
  "accentNote": "Optional 1-sentence Chinese tip on a useful ${accent === 'uk' ? 'British' : 'American'} idiom/word in this context (or empty string)"
}`;
  }

  async function callOnlineLLM(cfg, messages, systemPrompt, signal) {
    const resp = await fetch(cfg.url, {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cfg.apiKey}`
      },
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0.7,
        messages: [{ role: 'system', content: systemPrompt }, ...messages]
      })
    });
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    const data = await resp.json();
    const raw = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    const cleaned = raw.trim().replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
    try {
      const parsed = JSON.parse(cleaned);
      if (parsed && parsed.reply) return parsed;
    } catch (_) {
      // If model replied plain text instead of JSON, wrap cleanly
      return {
        reply: cleaned || 'That is an interesting point! Could you tell me a bit more about it?',
        correction: '已收到 AI 联网回复（模型未返回结构化纠错字段，可继续多轮追问）。',
        upgrade: '',
        accentNote: ''
      };
    }
    throw new Error('Empty AI reply');
  }

  // ---------- Controller & UI Binding ----------
  function loadConfig() {
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      engine: 'offline', // 'offline' | 'online'
      preset: 'zhipu',
      url: API_PRESETS.zhipu.url,
      model: API_PRESETS.zhipu.model,
      apiKey: '',
      accent: 'uk', // 'uk' | 'us'
      mode: 'scenario', // 'scenario' | 'exam' | 'free'
      scenarioId: SCENARIOS[0].id,
      autoSpeak: true
    };
  }

  function saveConfig(cfg) {
    try { localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(cfg)); } catch (_) {}
  }

  function init(helpers) {
    const cfg = loadConfig();
    let history = []; // [{ role: 'assistant'|'user', text, meta }]
    let turnIndex = 0;
    let userTurnsTotal = 0;
    let recognition = null;
    let isListeningMic = false;
    let micTimeout = null;
    let activeAbortCtrl = null;
    let callActive = false;
    let chatMicStream = null;
    let chatMicCtx = null;
    let chatMicProc = null;
    let chatMicChunks = [];
    let chatMicRate = 48000;

    function cleanupChatPcmMic() {
      if (chatMicProc) { try { chatMicProc.onaudioprocess = null; chatMicProc.disconnect(); } catch (_) {} chatMicProc = null; }
      if (chatMicCtx) { try { chatMicCtx.close(); } catch (_) {} chatMicCtx = null; }
      if (chatMicStream) { try { chatMicStream.getTracks().forEach((t) => t.stop()); } catch (_) {} chatMicStream = null; }
      chatMicChunks = [];
    }

    const $ = (id) => document.getElementById(id);
    if (!$('aiChatMessages')) return { stopAll: () => {} };

    function stopMic(showMsg) {
      if (micTimeout) { clearTimeout(micTimeout); micTimeout = null; }
      const wasListening = isListeningMic;
      isListeningMic = false;
      cleanupChatPcmMic();
      const btn = $('aiMicBtn');
      if (btn) {
        btn.textContent = '🎙️ 开口说英语';
        btn.classList.remove('btn-danger');
      }
      const strip = $('aiMicStatusStrip');
      if (strip) strip.classList.add('hidden');
      if (recognition) {
        const ref = recognition;
        recognition = null;
        try { ref.onresult = null; ref.onerror = null; ref.onend = null; ref.abort(); } catch (_) {}
      }
      if (wasListening && showMsg) helpers.showToast(showMsg);
    }

    function stopAll() {
      stopMic(false);
      const ov = $('callOverlay');
      if (callActive || (ov && !ov.classList.contains('hidden'))) endVoiceCall(true);
      if (activeAbortCtrl) {
        try { activeAbortCtrl.abort(); } catch (_) {}
        activeAbortCtrl = null;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      const hint = $('aiTypingHint');
      if (hint) hint.classList.add('hidden');
      const sendBtn = $('aiSendBtn');
      if (sendBtn) sendBtn.disabled = false;
    }

    function getLangCode() {
      return cfg.accent === 'uk' ? 'en-GB' : 'en-US';
    }

    function speakAi(text) {
      if (!text) return;
      helpers.speakText(text, getLangCode(), 0.96);
    }

    function escapeHtml(s) {
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function renderConfigUI() {
      $('aiEngineSelect').value = cfg.engine;
      $('aiAccentUkBtn').classList.toggle('active', cfg.accent === 'uk');
      $('aiAccentUsBtn').classList.toggle('active', cfg.accent === 'us');
      document.querySelectorAll('[data-ai-mode]').forEach((b) => {
        b.classList.toggle('active', b.dataset.aiMode === cfg.mode);
      });
      $('aiScenarioWrap').classList.toggle('hidden', cfg.mode !== 'scenario');
      $('aiOnlineConfigBox').classList.toggle('hidden', cfg.engine !== 'online');
      $('aiPresetSelect').value = cfg.preset || 'zhipu';
      $('aiApiUrl').value = cfg.url || '';
      $('aiApiModel').value = cfg.model || '';
      $('aiApiKey').value = cfg.apiKey || '';
      $('aiAutoSpeakChk').checked = Boolean(cfg.autoSpeak);

      const badge = $('aiStatusBadge');
      if (cfg.engine === 'online' && cfg.apiKey) {
        badge.textContent = `🌐 联网真 AI (${cfg.model || '已配置'}) · ${cfg.accent === 'uk' ? '🇬🇧 英式' : '🇺🇸 美式'}`;
      } else if (cfg.engine === 'online') {
        badge.textContent = `⚠️ 联网模式未填 Key（将自动回退离线引擎）`;
      } else {
        badge.textContent = `⚡ 离线智能引擎（0 费用免 Key）· ${cfg.accent === 'uk' ? '🇬🇧 英式' : '🇺🇸 美式'}`;
      }
    }

    function renderMessages() {
      const box = $('aiChatMessages');
      box.innerHTML = history
        .map((m, idx) => {
          if (m.role === 'user') {
            return `
              <div class="chat-msg user">
                <div class="chat-bubble user-bubble">
                  <div class="chat-sender">你（${cfg.accent === 'uk' ? '英式练习' : '美式练习'}）</div>
                  <div>${escapeHtml(m.text)}</div>
                </div>
              </div>
            `;
          }
          const corrHtml = m.meta && m.meta.correction
            ? `
              <div class="chat-feedback-card">
                <div class="cf-row"><strong>🩺 语法与表达纠错：</strong><div class="cf-pre">${escapeHtml(m.meta.correction).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</div></div>
                ${m.meta.accentTip ? `<div class="cf-row cf-accent">${escapeHtml(m.meta.accentTip)}</div>` : ''}
                ${m.meta.upgrade ? `<div class="cf-row cf-up"><strong>✨ ${cfg.accent === 'uk' ? '英式' : '美式'} Band 7.0 升级表达：</strong>${escapeHtml(m.meta.upgrade)} <button type="button" class="mini-spk-btn" data-speak-upgrade="${idx}" title="跟读升级句">🔊</button></div>` : ''}
              </div>
            `
            : '';
          return `
            <div class="chat-msg ai">
              <div class="chat-bubble ai-bubble">
                <div class="chat-sender-row">
                  <span class="chat-sender">${escapeHtml(m.speaker || 'AI 语伴')}</span>
                  <button type="button" class="mini-spk-btn" data-speak-msg="${idx}" title="朗读这句">🔊 朗读</button>
                </div>
                <div class="chat-ai-text">${escapeHtml(m.text)}</div>
                ${corrHtml}
              </div>
            </div>
          `;
        })
        .join('');
      box.scrollTop = box.scrollHeight;
    }

    function startNewConversation(shouldSpeak) {
      stopAll();
      history = [];
      turnIndex = 0;
      const sc = SCENARIOS.find((s) => s.id === cfg.scenarioId) || SCENARIOS[0];
      let speaker = '';
      let opening = '';

      if (cfg.mode === 'scenario') {
        speaker = cfg.accent === 'uk' ? sc.roleUk : sc.roleUs;
        opening = cfg.accent === 'uk' ? sc.openUk : sc.openUs;
      } else if (cfg.mode === 'exam') {
        speaker = cfg.accent === 'uk' ? 'IELTS Examiner (UK · Sarah)' : 'IELTS Examiner (US · David)';
        opening = EXAM_FLOW[cfg.accent][0];
      } else {
        speaker = cfg.accent === 'uk' ? 'British Partner · Oliver' : 'American Partner · Alex';
        opening = FREE_TALK[cfg.accent].open;
      }

      history.push({ role: 'assistant', speaker, text: opening });
      renderConfigUI();
      renderMessages();
      if (shouldSpeak && cfg.autoSpeak) speakAi(opening);
    }

    function getOfflineReply() {
      const sc = SCENARIOS.find((s) => s.id === cfg.scenarioId) || SCENARIOS[0];
      if (cfg.mode === 'scenario') {
        const list = cfg.accent === 'uk' ? sc.turnsUk : sc.turnsUs;
        const reply = list[turnIndex % list.length];
        return { speaker: cfg.accent === 'uk' ? sc.roleUk : sc.roleUs, reply };
      }
      if (cfg.mode === 'exam') {
        const list = EXAM_FLOW[cfg.accent];
        const nextIdx = Math.min(turnIndex + 1, list.length - 1);
        const reply = turnIndex + 1 < list.length
          ? list[nextIdx]
          : (cfg.accent === 'uk'
              ? 'Thank you very much—that concludes our mock IELTS Speaking test! Overall you communicated your ideas clearly. Feel free to click "重新开局" or switch to another scenario to keep practising.'
              : 'Thanks so much—that wraps up our IELTS Speaking practice! You stayed responsive and clear throughout. Click "重新开局" anytime to run another round or try a new mode!');
        return { speaker: cfg.accent === 'uk' ? 'IELTS Examiner (UK · Sarah)' : 'IELTS Examiner (US · David)', reply };
      }
      const list = FREE_TALK[cfg.accent].followUps;
      return {
        speaker: cfg.accent === 'uk' ? 'British Partner · Oliver' : 'American Partner · Alex',
        reply: list[turnIndex % list.length]
      };
    }

    async function processUserMessage(text, opts) {
      const fromCall = Boolean(opts && opts.fromCall);
      history.push({ role: 'user', text });
      renderMessages();

      const sc = SCENARIOS.find((s) => s.id === cfg.scenarioId) || SCENARIOS[0];
      let aiResult = null;
      let speaker = cfg.mode === 'scenario'
        ? (cfg.accent === 'uk' ? sc.roleUk : sc.roleUs)
        : cfg.mode === 'exam'
          ? (cfg.accent === 'uk' ? 'IELTS Examiner (UK)' : 'IELTS Examiner (US)')
          : (cfg.accent === 'uk' ? 'British Partner' : 'American Partner');

      if (cfg.engine === 'online' && cfg.apiKey && cfg.url && cfg.model) {
        if (!fromCall) $('aiTypingHint').classList.remove('hidden');
        activeAbortCtrl = new AbortController();
        const reqTimer = setTimeout(() => {
          if (activeAbortCtrl) activeAbortCtrl.abort();
        }, 20000);
        try {
          const apiMsgs = history.slice(-8).map((m) => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.text
          }));
          const res = await callOnlineLLM(cfg, apiMsgs, buildSystemPrompt(cfg.accent, cfg.mode, sc), activeAbortCtrl.signal);
          aiResult = {
            reply: res.reply,
            meta: {
              correction: res.correction || '✓ 表达自然清晰！',
              accentTip: res.accentNote || '',
              upgrade: res.upgrade || ''
            }
          };
        } catch (err) {
          if (!fromCall) {
            if (err && err.name === 'AbortError') {
              helpers.showToast('已取消联网请求，已切离线引擎为你即时纠错');
            } else {
              helpers.showToast(`联网请求失败 (${err.message})，已自动切离线引擎继续对话`);
            }
          }
        } finally {
          clearTimeout(reqTimer);
          activeAbortCtrl = null;
          if (!fromCall) $('aiTypingHint').classList.add('hidden');
        }
      }

      if (!aiResult) {
        const analysis = analyzeOffline(text, cfg.accent, cfg.mode);
        const off = getOfflineReply();
        speaker = off.speaker;
        aiResult = {
          reply: off.reply,
          meta: {
            correction: analysis.correction,
            accentTip: analysis.accentTip,
            upgrade: analysis.upgrade
          }
        };
      }

      turnIndex++;
      userTurnsTotal++;
      history.push({ role: 'assistant', speaker, text: aiResult.reply, meta: aiResult.meta });
      renderMessages();

      if (!fromCall && cfg.autoSpeak) speakAi(aiResult.reply);

      if (userTurnsTotal % 3 === 0 && helpers.onReward) {
        helpers.onReward(20, 20, '🤖 完成 3 轮 AI 语境口语对话');
      }
      return { speaker, reply: aiResult.reply, meta: aiResult.meta };
    }

    async function handleSend() {
      stopMic(false);
      const inp = $('aiChatInput');
      const text = inp.value.trim();
      if (!text) return;
      inp.value = '';
      $('aiSendBtn').disabled = true;
      await processUserMessage(text, { fromCall: false });
      $('aiSendBtn').disabled = false;
      inp.focus();
    }

    // ==================== DUOLINGO-STYLE IN-APP AI VOICE CALL (ZERO-GOOGLE PCM + DOMESTIC ASR) ====================
    let callState = 'idle'; // 'idle' | 'setup' | 'mic_error' | 'ringing' | 'speaking' | 'listening' | 'thinking' | 'summary'
    let callSeconds = 0;
    let callTimerId = null;
    let callTurns = 0;
    let callCaptionsOn = true;
    let callLastAiText = '';
    let callLastReplayAt = 0;
    let callSpeakGuardId = null;
    let callMicTimeoutId = null;
    let callMediaStream = null;
    let callAudioCtx = null;
    let callSourceNode = null;
    let callProcNode = null;
    let callMuteGain = null;
    let callPcmChunks = [];
    let callSampleRate = 48000;
    let callCapturing = false;
    let callVadHeardSpeech = false;
    let callVadSilentSince = 0;
    let callAsrAbort = null;
    let callFallbackMode = false;

    function playCallTone(kind) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        if (kind === 'connect') {
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.14);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
          osc.start(now);
          osc.stop(now + 0.37);
        } else if (kind === 'listen') {
          osc.frequency.setValueAtTime(587.33, now);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          osc.start(now);
          osc.stop(now + 0.15);
        } else {
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.setValueAtTime(329.63, now + 0.12);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.start(now);
          osc.stop(now + 0.32);
        }
        setTimeout(() => { try { ctx.close(); } catch (_) {} }, 500);
      } catch (_) {}
    }

    function formatCallTime(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function resetEqBars() {
      const bars = $('callEqBars') ? $('callEqBars').querySelectorAll('i') : [];
      bars.forEach((b) => { b.style.height = ''; });
    }

    function setCallState(nextState, statusText) {
      callState = nextState;
      const stage = $('callOrbStage');
      if (stage) {
        stage.classList.remove('state-ringing', 'state-speaking', 'state-listening', 'state-thinking', 'state-summary');
        if (nextState !== 'idle' && nextState !== 'setup' && nextState !== 'mic_error') {
          stage.classList.add(`state-${nextState}`);
        }
      }
      if (statusText && $('callStatusPill')) {
        $('callStatusPill').textContent = statusText;
      }
      const micBtn = $('callMicBtn');
      const micIco = $('callMicIco');
      const micLbl = $('callMicLabel');
      if (micBtn && micIco && micLbl) {
        micBtn.classList.toggle('is-listening', nextState === 'listening');
        if (nextState === 'listening') {
          micIco.textContent = '⏹';
          micLbl.textContent = '说完了';
        } else if (nextState === 'speaking') {
          micIco.textContent = '🎙️';
          micLbl.textContent = '打断说话';
        } else if (nextState === 'thinking') {
          micIco.textContent = '✨';
          micLbl.textContent = '识别中';
        } else {
          micIco.textContent = '🎙️';
          micLbl.textContent = '点击说话';
        }
      }
    }

    function updateCallHeaderMeta() {
      const sc = SCENARIOS.find((s) => s.id === cfg.scenarioId) || SCENARIOS[0];
      const isUk = cfg.accent === 'uk';
      if ($('callAvatarFace')) $('callAvatarFace').textContent = isUk ? '🇬🇧' : '🇺🇸';
      if ($('callTutorName')) {
        if (cfg.mode === 'exam') {
          $('callTutorName').textContent = isUk ? 'Sarah · 英国雅思考官' : 'David · 美国雅思考官';
        } else if (cfg.mode === 'scenario') {
          $('callTutorName').textContent = isUk ? sc.roleUk.split('（')[0] : sc.roleUs.split('（')[0];
        } else {
          $('callTutorName').textContent = isUk ? 'Oliver · 伦敦语伴' : 'Alex · 纽约语伴';
        }
      }
      if ($('callModeLabel')) {
        const modeText = cfg.mode === 'scenario'
          ? sc.title.replace(/^[^\s]+\s*/, '')
          : (cfg.mode === 'exam' ? '雅思口语全真模考' : '英语自由畅聊');
        $('callModeLabel').textContent = `${modeText} · ${isUk ? '🇬🇧 英式' : '🇺🇸 美式'}`;
      }
      if ($('callSetUkBtn')) $('callSetUkBtn').classList.toggle('active', isUk);
      if ($('callSetUsBtn')) $('callSetUsBtn').classList.toggle('active', !isUk);
      renderCallHints();
    }

    function renderCallHints() {
      const box = $('callHintChips');
      if (!box) return;
      const key = cfg.mode === 'scenario' ? cfg.scenarioId : cfg.mode;
      const list = CALL_HINTS[key] || CALL_HINTS.free;
      box.innerHTML = list.map((txt) => `<button type="button" class="call-hint-chip" data-call-hint="${escapeHtml(txt)}">${escapeHtml(txt)}</button>`).join('');
    }

    function pauseCallCapture() {
      callCapturing = false;
      callVadHeardSpeech = false;
      callVadSilentSince = 0;
      if (callMicTimeoutId) { clearTimeout(callMicTimeoutId); callMicTimeoutId = null; }
      resetEqBars();
    }

    function closePersistentCallMic() {
      pauseCallCapture();
      callPcmChunks = [];
      if (callAsrAbort) {
        try { callAsrAbort.abort(); } catch (_) {}
        callAsrAbort = null;
      }
      if (callProcNode) {
        try { callProcNode.onaudioprocess = null; callProcNode.disconnect(); } catch (_) {}
        callProcNode = null;
      }
      if (callSourceNode) {
        try { callSourceNode.disconnect(); } catch (_) {}
        callSourceNode = null;
      }
      if (callMuteGain) {
        try { callMuteGain.disconnect(); } catch (_) {}
        callMuteGain = null;
      }
      if (callAudioCtx) {
        try { callAudioCtx.close(); } catch (_) {}
        callAudioCtx = null;
      }
      if (callMediaStream) {
        try { callMediaStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
        callMediaStream = null;
      }
    }

    async function openPersistentCallMic() {
      if (callMediaStream && callAudioCtx && callAudioCtx.state !== 'closed') {
        if (callAudioCtx.state === 'suspended') {
          try { await callAudioCtx.resume(); } catch (_) {}
        }
        return true;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('NO_MEDIA_API');
      }
      // Request directly inside user click gesture so Android/iOS triggers the native "允许使用麦克风" dialog!
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      callMediaStream = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        try { await ctx.resume(); } catch (_) {}
      }
      callAudioCtx = ctx;
      callSampleRate = ctx.sampleRate || 48000;

      const source = ctx.createMediaStreamSource(stream);
      const proc = ctx.createScriptProcessor(4096, 1, 1);
      const muteGain = ctx.createGain();
      muteGain.gain.value = 0;

      const eqBars = $('callEqBars') ? Array.from($('callEqBars').querySelectorAll('i')) : [];

      proc.onaudioprocess = (ev) => {
        if (!callActive || !callCapturing) return;
        const input = ev.inputBuffer.getChannelData(0);
        callPcmChunks.push(new Float32Array(input));

        // Compute RMS volume for live equalizer bars + auto-VAD silence stop
        let sum = 0;
        for (let i = 0; i < input.length; i += 4) {
          sum += input[i] * input[i];
        }
        const rms = Math.sqrt(sum / (input.length / 4));
        const now = Date.now();
        eqBars.forEach((b, idx) => {
          const wave = Math.sin(now / 120 + idx * 0.9) * 0.3 + 0.7;
          const h = Math.max(5, Math.min(20, Math.round(5 + rms * 165 * wave)));
          b.style.height = `${h}px`;
        });

        if (rms > 0.02) {
          callVadHeardSpeech = true;
          callVadSilentSince = 0;
        } else if (callVadHeardSpeech) {
          if (!callVadSilentSince) callVadSilentSince = now;
          if (now - callVadSilentSince > 1650) {
            finishAndTranscribeCallTurn();
          }
        }
      };

      source.connect(proc);
      proc.connect(muteGain);
      muteGain.connect(ctx.destination);
      callSourceNode = source;
      callProcNode = proc;
      callMuteGain = muteGain;
      return true;
    }

    function stopCallSpeaking() {
      if (callSpeakGuardId) { clearTimeout(callSpeakGuardId); callSpeakGuardId = null; }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }

    function speakCallText(text, rate, onDone) {
      stopCallSpeaking();
      pauseCallCapture();
      callLastAiText = text;
      if ($('callAiCaption')) $('callAiCaption').textContent = text;
      setCallState('speaking', '🔊 对方正在说话…（点麦克风可随时打断）');

      const finish = () => {
        if (callSpeakGuardId) { clearTimeout(callSpeakGuardId); callSpeakGuardId = null; }
        if (!callActive || callState !== 'speaking') return;
        if (onDone) onDone();
      };

      if (!('speechSynthesis' in window)) {
        callSpeakGuardId = setTimeout(finish, 1800);
        return;
      }

      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = getLangCode();
        u.rate = rate || 0.96;
        const voices = window.speechSynthesis.getVoices();
        if (voices && voices.length) {
          const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === u.lang.toLowerCase());
          const prefix = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
          if (exact || prefix) u.voice = exact || prefix;
        }
        u.onend = finish;
        u.onerror = finish;
        window.speechSynthesis.speak(u);

        const estMs = Math.min(28000, Math.max(3200, text.split(/\s+/).length * 480 + 2200));
        callSpeakGuardId = setTimeout(finish, estMs);
      } catch (_) {
        callSpeakGuardId = setTimeout(finish, 1600);
      }
    }

    async function finishAndTranscribeCallTurn() {
      if (!callActive || !callCapturing) return;
      const chunks = callPcmChunks.slice();
      callPcmChunks = [];
      pauseCallCapture();

      const merged = mergeFloat32Chunks(chunks);
      // Require at least ~0.35s of audio
      if (merged.length < callSampleRate * 0.35) {
        setCallState('idle', '说话时间太短，点一下麦克风再说一遍');
        return;
      }

      const asrCfg = getDomesticAsrConfig(cfg);
      if (!asrCfg) {
        showCallSetupScreen();
        return;
      }

      setCallState('thinking', '✨ 正在识别你的英语语音...');
      if ($('callUserCaption')) {
        $('callUserCaption').textContent = '✨ 正在转写你的回答...';
        $('callUserCaption').classList.remove('hidden');
      }

      try {
        const wavBlob = encodeWav16k(merged, callSampleRate);
        callAsrAbort = new AbortController();
        const timeoutId = setTimeout(() => {
          if (callAsrAbort) callAsrAbort.abort();
        }, 16000);
        let text = '';
        try {
          text = await transcribeWavWithDomesticAsr(asrCfg, wavBlob, callAsrAbort.signal);
        } finally {
          clearTimeout(timeoutId);
          callAsrAbort = null;
        }
        if (!callActive) return;
        if (text) {
          handleCallUserText(text);
        } else {
          setCallState('idle', '没听清刚才那句，点一下麦克风再说一遍');
          if ($('callUserCaption')) $('callUserCaption').textContent = '（未检测到清晰语音，请靠近麦克风再试）';
        }
      } catch (err) {
        callAsrAbort = null;
        if (!callActive) return;
        const msg = err && err.message ? err.message : '网络异常';
        setCallState('idle', `识别失败（${msg}），请检查 Key 或点麦克风重试`);
        if ($('callUserCaption')) {
          $('callUserCaption').textContent = `⚠️ 语音识别返回异常：${msg}（可在右上角 ⚙️ 核对 API Key）`;
          $('callUserCaption').classList.remove('hidden');
        }
      }
    }

    function beginCallListening() {
      if (!callActive) return;
      stopCallSpeaking();

      if (callFallbackMode) {
        setCallState('idle', '🎙️ 轮到你啦，用下方输入法语音键说英文');
        if ($('callFallbackBar')) $('callFallbackBar').classList.remove('hidden');
        return;
      }

      if (!callMediaStream) {
        openPersistentCallMic()
          .then(() => {
            if (callActive) beginCallListening();
          })
          .catch((err) => showMicPermissionRetry(err));
        return;
      }

      callPcmChunks = [];
      callVadHeardSpeech = false;
      callVadSilentSince = 0;
      callCapturing = true;
      playCallTone('listen');
      setCallState('listening', '🎙️ 正在听你讲英语… 说完停顿自动发，或点「说完了」');
      if ($('callUserCaption')) {
        $('callUserCaption').textContent = '🎙️ 请直接开口说英语...';
        $('callUserCaption').classList.remove('hidden');
      }

      if (callMicTimeoutId) clearTimeout(callMicTimeoutId);
      callMicTimeoutId = setTimeout(() => {
        if (callActive && callCapturing) finishAndTranscribeCallTurn();
      }, 20000);
    }

    async function handleCallUserText(spokenText) {
      const clean = (spokenText || '').trim();
      if (!clean || !callActive) return;
      pauseCallCapture();
      stopCallSpeaking();
      callTurns++;

      if ($('callUserCaption')) {
        $('callUserCaption').textContent = `你：${clean}`;
        $('callUserCaption').classList.remove('hidden');
      }
      if ($('callTipCaption')) $('callTipCaption').classList.add('hidden');
      if ($('callHintDrawer')) $('callHintDrawer').classList.add('hidden');
      if ($('callHintBtn')) $('callHintBtn').classList.remove('active');

      setCallState('thinking', '✨ 正在理解你的表达并组织回复...');

      const res = await processUserMessage(clean, { fromCall: true });
      if (!callActive) return;

      if ($('callTipCaption') && res.meta) {
        const firstLine = (res.meta.correction || '').split('\n')[0].replace(/\*\*/g, '');
        const tip = res.meta.upgrade
          ? `✨ 7.0 升级：${res.meta.upgrade.replace(/（.*?）/g, '')}`
          : firstLine;
        if (tip) {
          $('callTipCaption').textContent = tip;
          $('callTipCaption').classList.remove('hidden');
        }
      }

      speakCallText(res.reply, 0.96, () => {
        if (!callActive) return;
        if (callFallbackMode) {
          setCallState('idle', '🎙️ 轮到你回复啦（点下方输入法语音键说话）');
        } else {
          beginCallListening();
        }
      });
    }

    function showCallStagePanels(mode) {
      // mode: 'setup' | 'mic_error' | 'active' | 'summary'
      const show = (id, yes) => { if ($(id)) $(id).classList.toggle('hidden', !yes); };
      show('callSetupCard', mode === 'setup');
      show('callMicRetryCard', mode === 'mic_error');
      show('callSummaryCard', mode === 'summary');
      show('callOrbTap', mode === 'active');
      show('callStatusPill', mode === 'active');
      show('callCaptionBox', mode === 'active' && callCaptionsOn);
      show('callDock', mode === 'active');
      if (mode !== 'active') {
        show('callHintDrawer', false);
        show('callFallbackBar', false);
        show('callSettingsSheet', false);
      }
    }

    function showCallSetupScreen() {
      callActive = false;
      stopCallSpeaking();
      closePersistentCallMic();
      if (callTimerId) { clearInterval(callTimerId); callTimerId = null; }
      if ($('callOverlay')) $('callOverlay').classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      updateCallHeaderMeta();
      const preset = cfg.preset === 'zhipu' ? 'zhipu' : 'siliconflow';
      if ($('callSetupPreset')) $('callSetupPreset').value = preset;
      if ($('callSetupKeyInput')) $('callSetupKeyInput').value = cfg.apiKey || '';
      updateSetupLinkForPreset(preset);
      setCallState('setup', '');
      showCallStagePanels('setup');
    }

    function updateSetupLinkForPreset(preset) {
      const link = $('callGetKeyLink');
      if (!link) return;
      if (preset === 'zhipu') {
        link.href = 'https://open.bigmodel.cn/usercenter/apikeys';
        link.textContent = '1. 点此打开智谱开放平台领 API Key ↗';
      } else {
        link.href = 'https://cloud.siliconflow.cn/account/ak';
        link.textContent = '1. 点此打开硅基流动领免费 Key ↗';
      }
    }

    function showMicPermissionRetry(err) {
      callActive = false;
      stopCallSpeaking();
      closePersistentCallMic();
      if (callTimerId) { clearInterval(callTimerId); callTimerId = null; }
      if ($('callOverlay')) $('callOverlay').classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      const errName = err && (err.name || err.message) ? (err.name || err.message) : '';
      let desc = '请在浏览器地址栏左侧点「🔒」→ 打开「麦克风」权限后点下方重试（安卓建议用 Chrome / Edge 打开，部分国产自带浏览器会拦截录音）。';
      if (errName === 'NO_MEDIA_API') {
        desc = '当前浏览器内核不支持网页录音接口。请改用手机上的 Chrome 或 Edge 打开本网址（或先用输入法语音键进入通话）。';
      } else if (errName === 'NotFoundError') {
        desc = '未检测到可用麦克风设备，请检查耳机/系统麦克风设置后重试。';
      }
      if ($('callMicRetryDesc')) $('callMicRetryDesc').textContent = desc;
      setCallState('mic_error', '');
      showCallStagePanels('mic_error');
    }

    async function launchActiveVoiceCall(useFallbackOnly) {
      stopMic(false);
      stopCallSpeaking();

      if ($('callOverlay')) $('callOverlay').classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      updateCallHeaderMeta();

      callFallbackMode = Boolean(useFallbackOnly);
      if (!callFallbackMode) {
        try {
          // CRITICAL: Trigger native OS/browser microphone permission prompt right inside user click!
          await openPersistentCallMic();
        } catch (err) {
          showMicPermissionRetry(err);
          return;
        }
      }

      callActive = true;
      callSeconds = 0;
      callTurns = 0;
      callCaptionsOn = true;

      if ($('callCaptionBtn')) $('callCaptionBtn').classList.add('active');
      if ($('callHintBtn')) $('callHintBtn').classList.remove('active');
      if ($('callUserCaption')) $('callUserCaption').classList.add('hidden');
      if ($('callTipCaption')) $('callTipCaption').classList.add('hidden');
      if ($('callTimer')) $('callTimer').textContent = '00:00';
      if ($('callQuickKey')) $('callQuickKey').value = cfg.apiKey || '';
      if ($('callQuickPreset')) {
        $('callQuickPreset').value = cfg.preset === 'zhipu' ? 'zhipu' : 'siliconflow';
      }
      showCallStagePanels('active');
      if (callFallbackMode && $('callFallbackBar')) {
        $('callFallbackBar').classList.remove('hidden');
      }

      setCallState('ringing', '📞 正在接通 AI 口语外教...');
      playCallTone('connect');

      if (callTimerId) clearInterval(callTimerId);
      callTimerId = setInterval(() => {
        callSeconds++;
        if ($('callTimer')) $('callTimer').textContent = formatCallTime(callSeconds);
      }, 1000);

      if (!history.length) startNewConversation(false);
      const lastAi = [...history].reverse().find((m) => m.role === 'assistant');
      const opening = lastAi ? lastAi.text : 'Hello! How is your day going so far?';

      setTimeout(() => {
        if (!callActive) return;
        speakCallText(opening, 0.96, () => {
          if (callActive) beginCallListening();
        });
      }, 420);
    }

    function startVoiceCall() {
      const asrCfg = getDomesticAsrConfig(cfg);
      if (!asrCfg) {
        showCallSetupScreen();
        return;
      }
      launchActiveVoiceCall(false);
    }

    function endVoiceCall(silentClose) {
      stopCallSpeaking();
      closePersistentCallMic();
      if (callTimerId) { clearInterval(callTimerId); callTimerId = null; }

      if (silentClose || !callActive) {
        callActive = false;
        callState = 'idle';
        if ($('callOverlay')) $('callOverlay').classList.add('hidden');
        document.body.style.overflow = '';
        return;
      }

      callActive = false;
      playCallTone('hangup');
      const bonusCoins = callTurns >= 2 ? 20 : (callTurns === 1 ? 10 : 0);
      if (bonusCoins > 0 && helpers.onReward) {
        helpers.onReward(bonusCoins, bonusCoins, `📞 完成 AI 语音通话（${callTurns} 轮）`);
      }

      setCallState('summary', '');
      showCallStagePanels('summary');
      if ($('callSumDuration')) $('callSumDuration').textContent = formatCallTime(callSeconds);
      if ($('callSumTurns')) $('callSumTurns').textContent = `${callTurns} 轮`;
      if ($('callSumCoins')) $('callSumCoins').textContent = `+${bonusCoins} 🪙`;
    }

    // Bind Voice Call Setup & Controls
    if ($('aiStartCallBtn')) {
      $('aiStartCallBtn').addEventListener('click', startVoiceCall);
    }
    if ($('callSetupPreset')) {
      $('callSetupPreset').addEventListener('change', (e) => updateSetupLinkForPreset(e.target.value));
    }
    if ($('callSetupStartBtn')) {
      $('callSetupStartBtn').addEventListener('click', () => {
        const pKey = $('callSetupPreset') ? $('callSetupPreset').value : 'siliconflow';
        const keyVal = $('callSetupKeyInput') ? $('callSetupKeyInput').value.trim() : '';
        if (!keyVal) {
          helpers.showToast('请先粘贴硅基流动或智谱的 API Key');
          if ($('callSetupKeyInput')) $('callSetupKeyInput').focus();
          return;
        }
        const presetObj = API_PRESETS[pKey] || API_PRESETS.siliconflow;
        cfg.engine = 'online';
        cfg.preset = pKey;
        cfg.url = presetObj.url;
        cfg.model = presetObj.model;
        cfg.apiKey = keyVal;
        saveConfig(cfg);
        renderConfigUI();
        launchActiveVoiceCall(false);
      });
    }
    if ($('callSetupCloseBtn')) {
      $('callSetupCloseBtn').addEventListener('click', () => endVoiceCall(true));
    }
    if ($('callRetryMicBtn')) {
      $('callRetryMicBtn').addEventListener('click', () => launchActiveVoiceCall(false));
    }
    if ($('callUseFallbackBtn')) {
      $('callUseFallbackBtn').addEventListener('click', () => launchActiveVoiceCall(true));
    }
    if ($('callHangupBtn')) {
      $('callHangupBtn').addEventListener('click', () => endVoiceCall(false));
    }
    if ($('callSumCloseBtn')) {
      $('callSumCloseBtn').addEventListener('click', () => {
        if ($('callOverlay')) $('callOverlay').classList.add('hidden');
        document.body.style.overflow = '';
        renderMessages();
      });
    }
    if ($('callMicBtn')) {
      $('callMicBtn').addEventListener('click', () => {
        if (!callActive) return;
        if (callState === 'listening') {
          finishAndTranscribeCallTurn();
          return;
        }
        if (callState === 'thinking') return;
        callFallbackMode = false;
        if ($('callFallbackBar')) $('callFallbackBar').classList.add('hidden');
        beginCallListening();
      });
    }
    if ($('callOrbTap')) {
      $('callOrbTap').addEventListener('click', () => {
        if (!callActive || callState === 'thinking') return;
        if (callState === 'speaking') {
          beginCallListening();
        } else if (callState === 'listening') {
          finishAndTranscribeCallTurn();
        } else {
          beginCallListening();
        }
      });
    }
    if ($('callCaptionBtn')) {
      $('callCaptionBtn').addEventListener('click', () => {
        callCaptionsOn = !callCaptionsOn;
        $('callCaptionBtn').classList.toggle('active', callCaptionsOn);
        if ($('callCaptionBox')) $('callCaptionBox').classList.toggle('hidden', !callCaptionsOn);
      });
    }
    if ($('callHintBtn')) {
      $('callHintBtn').addEventListener('click', () => {
        const drawer = $('callHintDrawer');
        if (!drawer) return;
        const willOpen = drawer.classList.contains('hidden');
        drawer.classList.toggle('hidden', !willOpen);
        $('callHintBtn').classList.toggle('active', willOpen);
      });
    }
    if ($('callHintChips')) {
      $('callHintChips').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-call-hint]');
        if (!btn || !callActive) return;
        handleCallUserText(btn.dataset.callHint);
      });
    }
    if ($('callReplayBtn')) {
      $('callReplayBtn').addEventListener('click', () => {
        if (!callActive || !callLastAiText) return;
        const now = Date.now();
        const slow = now - callLastReplayAt < 5000;
        callLastReplayAt = now;
        pauseCallCapture();
        speakCallText(callLastAiText, slow ? 0.8 : 0.96, () => {
          if (callActive && !callFallbackMode) beginCallListening();
        });
        if (slow) helpers.showToast('🐢 已用 0.8x 慢速重读');
      });
    }
    if ($('callGearBtn')) {
      $('callGearBtn').addEventListener('click', () => {
        if ($('callSettingsSheet')) $('callSettingsSheet').classList.toggle('hidden');
      });
    }
    if ($('callSetUkBtn')) {
      $('callSetUkBtn').addEventListener('click', () => {
        cfg.accent = 'uk';
        saveConfig(cfg);
        renderConfigUI();
        updateCallHeaderMeta();
        helpers.showToast('已切换 🇬🇧 英式口音');
      });
    }
    if ($('callSetUsBtn')) {
      $('callSetUsBtn').addEventListener('click', () => {
        cfg.accent = 'us';
        saveConfig(cfg);
        renderConfigUI();
        updateCallHeaderMeta();
        helpers.showToast('已切换 🇺🇸 美式口音');
      });
    }
    if ($('callQuickSaveBtn')) {
      $('callQuickSaveBtn').addEventListener('click', () => {
        const pKey = $('callQuickPreset').value;
        const k = $('callQuickKey').value.trim();
        const presetObj = API_PRESETS[pKey];
        if (k && presetObj) {
          cfg.engine = 'online';
          cfg.preset = pKey;
          cfg.url = presetObj.url;
          cfg.model = presetObj.model;
          cfg.apiKey = k;
          saveConfig(cfg);
          renderConfigUI();
          callFallbackMode = false;
          if ($('callFallbackBar')) $('callFallbackBar').classList.add('hidden');
          if ($('callSettingsSheet')) $('callSettingsSheet').classList.add('hidden');
          helpers.showToast('✓ 已保存免谷歌语音 Key！');
        } else {
          cfg.apiKey = '';
          saveConfig(cfg);
          renderConfigUI();
          helpers.showToast('已清除 Key');
        }
      });
    }
    if ($('callFallbackSendBtn')) {
      $('callFallbackSendBtn').addEventListener('click', () => {
        const inp = $('callFallbackInput');
        if (!inp) return;
        const val = inp.value.trim();
        if (!val) return;
        inp.value = '';
        handleCallUserText(val);
      });
    }
    if ($('callFallbackInput')) {
      $('callFallbackInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = $('callFallbackInput').value.trim();
          if (!val) return;
          $('callFallbackInput').value = '';
          handleCallUserText(val);
        }
      });
    }

    // Populate dropdowns
    $('aiScenarioSelect').innerHTML = SCENARIOS.map((s) => `<option value="${s.id}">${escapeHtml(s.title)}</option>`).join('');
    $('aiScenarioSelect').value = cfg.scenarioId;

    $('aiPresetSelect').innerHTML = Object.entries(API_PRESETS)
      .map(([k, v]) => `<option value="${k}">${escapeHtml(v.name)}</option>`)
      .join('');

    // Bind Controls
    $('aiEngineSelect').addEventListener('change', (e) => {
      cfg.engine = e.target.value;
      saveConfig(cfg);
      renderConfigUI();
    });

    $('aiPresetSelect').addEventListener('change', (e) => {
      cfg.preset = e.target.value;
      const p = API_PRESETS[cfg.preset];
      if (p && p.url) {
        cfg.url = p.url;
        cfg.model = p.model;
      }
      saveConfig(cfg);
      renderConfigUI();
    });

    $('aiSaveApiBtn').addEventListener('click', () => {
      cfg.url = $('aiApiUrl').value.trim();
      cfg.model = $('aiApiModel').value.trim();
      cfg.apiKey = $('aiApiKey').value.trim();
      saveConfig(cfg);
      renderConfigUI();
      helpers.showToast(cfg.apiKey ? '✓ AI 接口配置已保存在本地浏览器' : '已清除 Key，将使用离线引擎');
    });

    $('aiAccentUkBtn').addEventListener('click', () => {
      cfg.accent = 'uk';
      saveConfig(cfg);
      startNewConversation(true);
      helpers.showToast('已切换为 🇬🇧 英式英语语境与英音朗读');
    });

    $('aiAccentUsBtn').addEventListener('click', () => {
      cfg.accent = 'us';
      saveConfig(cfg);
      startNewConversation(true);
      helpers.showToast('已切换为 🇺🇸 美式英语语境与美音朗读');
    });

    document.querySelectorAll('[data-ai-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cfg.mode = btn.dataset.aiMode;
        saveConfig(cfg);
        startNewConversation(false);
      });
    });

    $('aiScenarioSelect').addEventListener('change', (e) => {
      cfg.scenarioId = e.target.value;
      saveConfig(cfg);
      startNewConversation(false);
    });

    $('aiAutoSpeakChk').addEventListener('change', (e) => {
      cfg.autoSpeak = e.target.checked;
      saveConfig(cfg);
    });

    $('aiRestartBtn').addEventListener('click', () => startNewConversation(true));
    $('aiStopSpeakBtn').addEventListener('click', () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      helpers.showToast('已停止语音朗读');
    });
    $('aiCancelReqBtn').addEventListener('click', () => {
      if (activeAbortCtrl) activeAbortCtrl.abort();
    });
    $('aiCancelMicBtn').addEventListener('click', () => stopMic('已取消语音输入'));

    $('aiSendBtn').addEventListener('click', handleSend);
    $('aiChatInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });

    // Quick sample starter chips for low-confidence moments
    $('aiQuickReplies').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-quick-text]');
      if (!chip) return;
      $('aiChatInput').value = chip.dataset.quickText;
      $('aiChatInput').focus();
    });

    // Speak individual AI messages or upgrades
    $('aiChatMessages').addEventListener('click', (e) => {
      const msgBtn = e.target.closest('[data-speak-msg]');
      if (msgBtn) {
        const m = history[Number(msgBtn.dataset.speakMsg)];
        if (m) speakAi(m.text);
        return;
      }
      const upBtn = e.target.closest('[data-speak-upgrade]');
      if (upBtn) {
        const m = history[Number(upBtn.dataset.speakUpgrade)];
        if (m && m.meta && m.meta.upgrade) {
          speakAi(m.meta.upgrade.replace(/（.*?）/g, ''));
        }
      }
    });

    // Google-Free Pure-PCM Voice Input for Text Chat Bar (uses SiliconFlow/Zhipu ASR when configured)
    $('aiMicBtn').addEventListener('click', async () => {
      const asrCfg = getDomesticAsrConfig(cfg);
      if (!asrCfg) {
        showCallSetupScreen();
        return;
      }
      if (isListeningMic) {
        const chunks = chatMicChunks.slice();
        const rate = chatMicRate;
        cleanupChatPcmMic();
        stopMic(false);
        const merged = mergeFloat32Chunks(chunks);
        if (merged.length < rate * 0.3) {
          helpers.showToast('说话时间太短，请重试');
          return;
        }
        helpers.showToast('✨ 正在识别你的英语语音...');
        try {
          const wavBlob = encodeWav16k(merged, rate);
          const text = await transcribeWavWithDomesticAsr(asrCfg, wavBlob);
          if (text) {
            const inp = $('aiChatInput');
            inp.value = inp.value ? `${inp.value} ${text}` : text;
            inp.focus();
            helpers.showToast('✓ 语音已转成英文');
          } else {
            helpers.showToast('未识别到清晰英语，请靠近麦克风重试');
          }
        } catch (err) {
          helpers.showToast(`语音识别失败：${err.message}`);
        }
        return;
      }

      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        helpers.showToast('当前浏览器不支持网页录音，建议用 Chrome / Edge 打开');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
        chatMicStream = stream;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') { try { await ctx.resume(); } catch (_) {} }
        chatMicCtx = ctx;
        chatMicRate = ctx.sampleRate || 48000;
        chatMicChunks = [];
        const src = ctx.createMediaStreamSource(stream);
        const proc = ctx.createScriptProcessor(4096, 1, 1);
        const gain = ctx.createGain();
        gain.gain.value = 0;
        proc.onaudioprocess = (ev) => {
          if (isListeningMic) chatMicChunks.push(new Float32Array(ev.inputBuffer.getChannelData(0)));
        };
        src.connect(proc);
        proc.connect(gain);
        gain.connect(ctx.destination);
        chatMicProc = proc;

        isListeningMic = true;
        $('aiMicBtn').textContent = '⏹ 说完点此识别';
        $('aiMicBtn').classList.add('btn-danger');
        $('aiMicStatusStrip').classList.remove('hidden');
        micTimeout = setTimeout(() => {
          if (isListeningMic) $('aiMicBtn').click();
        }, 20000);
      } catch (_) {
        cleanupChatPcmMic();
        stopMic('未能获取麦克风权限，请在浏览器地址栏 🔒 中允许麦克风');
      }
    });

    startNewConversation(false);
    return { stopAll };
  }

  return { init };
})();
