// AI Contextual Dialogue & Grammar Correction Module (Offline + Online Dual Engine)
// Supports British (en-GB) vs American (en-US), Scenario / IELTS Exam / Free Talk,
// Voice Input (SpeechRecognition), Voice Output (speechSynthesis), and Live Correction Cards.

window.IELTS_AI_CHAT = (function () {
  'use strict';

  const CHAT_STORAGE_KEY = 'ielts_ai_chat_config_v1';

  const API_PRESETS = {
    siliconflow: {
      name: '硅基流动 SiliconFlow（免费语音 + 免费对话 · 国内直连推荐）',
      url: 'https://api.siliconflow.cn/v1/chat/completions',
      model: 'Qwen/Qwen2.5-7B-Instruct',
      asrUrl: 'https://api.siliconflow.cn/v1/audio/transcriptions',
      asrModel: 'FunAudioLLM/SenseVoiceSmall'
    },
    zhipu: {
      name: '智谱 BigModel（语音 glm-asr-2512 + 免费 glm-4-flash）',
      url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      model: 'glm-4-flash',
      asrUrl: 'https://open.bigmodel.cn/api/paas/v4/audio/transcriptions',
      asrModel: 'glm-asr-2512'
    },
    deepseek: {
      name: 'DeepSeek（对话 deepseek-chat · 语音需配硅基/智谱）',
      url: 'https://api.deepseek.com/v1/chat/completions',
      model: 'deepseek-chat',
      asrUrl: 'https://api.siliconflow.cn/v1/audio/transcriptions',
      asrModel: 'FunAudioLLM/SenseVoiceSmall'
    },
    qwen: {
      name: '通义千问 (qwen-plus)',
      url: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
      model: 'qwen-plus',
      asrUrl: 'https://api.siliconflow.cn/v1/audio/transcriptions',
      asrModel: 'FunAudioLLM/SenseVoiceSmall'
    },
    openai: {
      name: 'OpenAI (gpt-4o-mini + whisper-1)',
      url: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-4o-mini',
      asrUrl: 'https://api.openai.com/v1/audio/transcriptions',
      asrModel: 'whisper-1'
    },
    custom: {
      name: '自定义 OpenAI 兼容接口',
      url: '',
      model: '',
      asrUrl: '',
      asrModel: ''
    }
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

  // ---------- Pure-JS 16kHz Mono WAV Encoder & Domestic Cloud ASR ----------
  async function convertBlobToWav(blob) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return { blob, filename: 'speech.webm' };
      const ctx = new AudioCtx();
      const arrBuf = await blob.arrayBuffer();
      const audioBuf = await ctx.decodeAudioData(arrBuf);
      // Resample / downsample to 16kHz mono for fast upload & universal ASR compatibility
      const targetRate = 16000;
      const offline = new OfflineAudioContext(1, Math.max(1, Math.ceil(audioBuf.duration * targetRate)), targetRate);
      const src = offline.createBufferSource();
      src.buffer = audioBuf;
      src.connect(offline.destination);
      src.start(0);
      const rendered = await offline.startRendering();
      const pcm = rendered.getChannelData(0);
      const wavBuf = new ArrayBuffer(44 + pcm.length * 2);
      const view = new DataView(wavBuf);
      const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
      writeStr(0, 'RIFF');
      view.setUint32(4, 36 + pcm.length * 2, true);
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
      view.setUint32(40, pcm.length * 2, true);
      let offset = 44;
      for (let i = 0; i < pcm.length; i++) {
        const s = Math.max(-1, Math.min(1, pcm[i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      }
      ctx.close().catch(() => {});
      return { blob: new Blob([wavBuf], { type: 'audio/wav' }), filename: 'speech.wav' };
    } catch (_) {
      const ext = (blob.type || '').includes('mp4') ? 'm4a' : 'webm';
      return { blob, filename: `speech.${ext}` };
    }
  }

  async function callCloudASR(cfg, audioBlob, signal) {
    const converted = await convertBlobToWav(audioBlob);
    const fd = new FormData();
    fd.append('file', converted.blob, converted.filename);
    fd.append('model', cfg.asrModel || 'FunAudioLLM/SenseVoiceSmall');
    if ((cfg.asrUrl || '').includes('bigmodel.cn')) {
      fd.append('stream', 'false');
    }
    const resp = await fetch(cfg.asrUrl, {
      method: 'POST',
      signal,
      headers: { Authorization: `Bearer ${cfg.apiKey}` },
      body: fd
    });
    if (!resp.ok) {
      let detail = `HTTP ${resp.status}`;
      try {
        const j = await resp.json();
        if (j && j.error && j.error.message) detail = j.error.message;
        else if (j && j.message) detail = j.message;
      } catch (_) {}
      throw new Error(detail);
    }
    const data = await resp.json();
    const text = (data && (data.text || (data.data && data.data.text))) || '';
    return String(text).trim();
  }

  // ---------- Controller & UI Binding ----------
  function loadConfig() {
    const defaults = {
      engine: 'offline',
      voiceMode: 'asr', // 'asr' (MediaRecorder + domestic ASR, zero Google!) | 'browser'
      autoSendVoice: true,
      preset: 'siliconflow',
      url: API_PRESETS.siliconflow.url,
      model: API_PRESETS.siliconflow.model,
      asrUrl: API_PRESETS.siliconflow.asrUrl,
      asrModel: API_PRESETS.siliconflow.asrModel,
      apiKey: '',
      accent: 'uk',
      mode: 'scenario',
      scenarioId: SCENARIOS[0].id,
      autoSpeak: true
    };
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...defaults, ...parsed };
      }
    } catch (_) {}
    return defaults;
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
    let configDrawerOpen = false;

    // MediaRecorder state (works on 100% of Chinese Android phones + iPad, zero Google!)
    let isRecordingAsr = false;
    let asrRecorder = null;
    let asrStream = null;
    let asrChunks = [];
    let asrTimer = null;
    let asrSec = 0;
    let asrCancelFlag = false;

    const $ = (id) => document.getElementById(id);
    if (!$('aiChatMessages')) return { stopAll: () => {} };

    function stopAsrRecording(discard) {
      if (asrTimer) { clearInterval(asrTimer); asrTimer = null; }
      asrCancelFlag = Boolean(discard);
      isRecordingAsr = false;
      const recBar = $('aiRecBar');
      if (recBar) recBar.classList.add('hidden');
      const btn = $('aiMicBtn');
      if (btn && !isListeningMic) {
        btn.textContent = '🎙️ 开口说英语';
        btn.classList.remove('btn-danger');
      }
      if (asrRecorder && asrRecorder.state === 'recording') {
        try { asrRecorder.stop(); } catch (_) {}
      }
      if (asrStream) {
        asrStream.getTracks().forEach((tr) => tr.stop());
        asrStream = null;
      }
    }

    function stopMic(showMsg) {
      if (micTimeout) { clearTimeout(micTimeout); micTimeout = null; }
      const wasListening = isListeningMic;
      isListeningMic = false;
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
      stopAsrRecording(true);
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
      $('aiVoiceModeSelect').value = cfg.voiceMode || 'asr';
      $('aiAccentUkBtn').classList.toggle('active', cfg.accent === 'uk');
      $('aiAccentUsBtn').classList.toggle('active', cfg.accent === 'us');
      document.querySelectorAll('[data-ai-mode]').forEach((b) => {
        b.classList.toggle('active', b.dataset.aiMode === cfg.mode);
      });
      $('aiScenarioWrap').classList.toggle('hidden', cfg.mode !== 'scenario');
      $('aiOnlineConfigBox').classList.toggle('hidden', !(configDrawerOpen || (cfg.engine === 'online' && !cfg.apiKey)));
      $('aiPresetSelect').value = cfg.preset || 'siliconflow';
      $('aiApiUrl').value = cfg.url || '';
      $('aiApiModel').value = cfg.model || '';
      $('aiAsrUrl').value = cfg.asrUrl || '';
      $('aiAsrModel').value = cfg.asrModel || '';
      $('aiApiKey').value = cfg.apiKey || '';
      $('aiAutoSpeakChk').checked = Boolean(cfg.autoSpeak);
      $('aiAutoSendVoiceChk').checked = cfg.autoSendVoice !== false;

      const badge = $('aiStatusBadge');
      const accentTxt = cfg.accent === 'uk' ? '🇬🇧 英式' : '🇺🇸 美式';
      if (cfg.engine === 'online' && cfg.apiKey) {
        badge.textContent = `🌐 联网真 AI + 免谷歌语音 · ${accentTxt}`;
      } else if (cfg.apiKey) {
        badge.textContent = `🎙️ 免谷歌语音已就绪 + 离线纠错 · ${accentTxt}`;
      } else {
        badge.textContent = `⚡ 离线智能引擎（0 费用）· ${accentTxt}`;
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

    async function handleSend() {
      stopMic(false);
      const inp = $('aiChatInput');
      const text = inp.value.trim();
      if (!text) return;
      inp.value = '';
      $('aiSendBtn').disabled = true;

      history.push({ role: 'user', text });
      renderMessages();

      const sc = SCENARIOS.find((s) => s.id === cfg.scenarioId) || SCENARIOS[0];
      let aiResult = null;
      let userCancelled = false;
      let speaker = cfg.mode === 'scenario'
        ? (cfg.accent === 'uk' ? sc.roleUk : sc.roleUs)
        : cfg.mode === 'exam'
          ? (cfg.accent === 'uk' ? 'IELTS Examiner (UK)' : 'IELTS Examiner (US)')
          : (cfg.accent === 'uk' ? 'British Partner' : 'American Partner');

      if (cfg.engine === 'online' && cfg.apiKey && cfg.url && cfg.model) {
        $('aiBusyText').textContent = '🤖 AI 正在结合语境思考并批改你的句子...';
        $('aiTypingHint').classList.remove('hidden');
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
          if (err && err.name === 'AbortError') {
            userCancelled = true;
            helpers.showToast('已取消联网请求，已切离线引擎为你即时纠错');
          } else {
            helpers.showToast(`联网请求失败 (${err.message})，已自动切离线引擎继续对话`);
          }
        } finally {
          clearTimeout(reqTimer);
          activeAbortCtrl = null;
          $('aiTypingHint').classList.add('hidden');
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
      if (cfg.autoSpeak) speakAi(aiResult.reply);

      if (userTurnsTotal % 3 === 0 && helpers.onReward) {
        helpers.onReward(20, 20, '🤖 完成 3 轮 AI 语境口语对话');
      }
      $('aiSendBtn').disabled = false;
      inp.focus();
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
      if (cfg.engine === 'online' && !cfg.apiKey) configDrawerOpen = true;
      saveConfig(cfg);
      renderConfigUI();
    });

    $('aiToggleConfigBtn').addEventListener('click', () => {
      configDrawerOpen = !configDrawerOpen;
      renderConfigUI();
    });

    $('aiVoiceModeSelect').addEventListener('change', (e) => {
      stopAll();
      cfg.voiceMode = e.target.value;
      saveConfig(cfg);
      renderConfigUI();
    });

    $('aiAutoSendVoiceChk').addEventListener('change', (e) => {
      cfg.autoSendVoice = e.target.checked;
      saveConfig(cfg);
    });

    $('aiPresetSelect').addEventListener('change', (e) => {
      cfg.preset = e.target.value;
      const p = API_PRESETS[cfg.preset];
      if (p && p.url) {
        cfg.url = p.url;
        cfg.model = p.model;
        cfg.asrUrl = p.asrUrl;
        cfg.asrModel = p.asrModel;
      }
      saveConfig(cfg);
      renderConfigUI();
    });

    $('aiSaveApiBtn').addEventListener('click', () => {
      cfg.url = $('aiApiUrl').value.trim();
      cfg.model = $('aiApiModel').value.trim();
      cfg.asrUrl = $('aiAsrUrl').value.trim();
      cfg.asrModel = $('aiAsrModel').value.trim();
      cfg.apiKey = $('aiApiKey').value.trim();
      configDrawerOpen = false;
      saveConfig(cfg);
      renderConfigUI();
      helpers.showToast(cfg.apiKey ? '✓ 语音与 AI 配置已保存在本机！点「开口说英语」即可免谷歌说话' : '已清除 Key，将使用离线引擎');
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

    // One-Tap Jump to Doubao (豆包) with auto-copied IELTS/Scenario Context Prompt!
    function buildDoubaoPrompt() {
      const sc = SCENARIOS.find((s) => s.id === cfg.scenarioId) || SCENARIOS[0];
      const accentName = cfg.accent === 'uk' ? '纯正英式英语（British English）' : '纯正美式英语（American English）';
      let modeLine = '';
      if (cfg.mode === 'scenario') {
        const role = cfg.accent === 'uk' ? sc.roleUk : sc.roleUs;
        modeLine = `请你扮演「${role}」，与我进行场景对话：${sc.title}。`;
      } else if (cfg.mode === 'exam') {
        modeLine = '请你扮演雅思口语考官，按 Part 1 → Part 2 → Part 3 的真实流程对我进行全真提问和追问。';
      } else {
        modeLine = '请你作为我的母语语伴，和我围绕留学、CS 计算机专业与日常生活进行自由英文聊天。';
      }
      return `你好豆包！我是准备考雅思 6.5–7.0 的计算机专业大学生。${modeLine}
要求：
1. 请全程用${accentName}回复我，每次英文回复控制在 2–3 句并以一个自然问题结尾；
2. 每次我说完后，用简短中文指出我刚才的语法或中式表达错误，并给出 1 句更地道的雅思 7.0 升级表达。
现在请你先说第一句开场白！`;
    }

    async function jumpToDoubaoWithPrompt() {
      const prompt = buildDoubaoPrompt();
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(prompt);
          copied = true;
        }
      } catch (_) {}
      if (!copied) {
        try {
          const ta = document.createElement('textarea');
          ta.value = prompt;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          copied = true;
        } catch (_) {}
      }
      helpers.showToast(copied ? '✓ 已自动复制当前场景指令！正在跳转豆包，粘贴即可开聊' : '正在跳转豆包，进入后直接点语音图标开聊');
      window.open('https://www.doubao.com/chat/', '_blank', 'noopener,noreferrer');
    }

    $('aiJumpDoubaoBtn').addEventListener('click', jumpToDoubaoWithPrompt);
    if ($('aiJumpDoubaoBtn2')) $('aiJumpDoubaoBtn2').addEventListener('click', jumpToDoubaoWithPrompt);
    if ($('micJumpDoubaoBtn')) {
      $('micJumpDoubaoBtn').addEventListener('click', () => {
        $('micHelpModal').classList.add('hidden');
        jumpToDoubaoWithPrompt();
      });
    }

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

    // Multi-Brand Step-by-Step Microphone & Voice Wizard (3 Steps per Brand + Live Diagnostic)
    const BRAND_GUIDES = {
      xiaomi: {
        name: '小米 / 红米 (HyperOS / MIUI)',
        steps: [
          {
            title: '第 1 步 · 打开手机系统里的浏览器权限',
            desc: '打开手机「设置」→「应用设置」→「应用管理」→ 找到你打开本网页所用的浏览器（如小米浏览器 / Chrome / Edge）→「权限管理」→「录音 / 麦克风」设为「仅在使用中允许」。',
            extra: '提示：桌面快捷方式只是浏览器的入口，权限必须开在浏览器 App 上。'
          },
          {
            title: '第 2 步 · 检查浏览器内的「网站权限」',
            desc: '直接打开该浏览器访问 gaogao337.github.io/ielts-65-planner/ → 点击地址栏左侧的「锁 / ⓘ」图标（或底部菜单 ☰ → 设置 → 高级/隐私 → 网站权限 → 麦克风）→ 把本站改为「允许」。',
            extra: '很多时候系统权限已开，但网站本身之前点过“拒绝”会被浏览器单独拦截。'
          },
          {
            title: '第 3 步 · 实测验证（注意国内小米谷歌语音限制）',
            desc: '点击下方「🎤 立即实测权限」。如果显示“麦克风权限 ✅ 已通过”但语音转文字依然失败，说明手机未安装谷歌语音服务——这并非权限问题！直接点下方「⌨️ 改用手机键盘小话筒」（搜狗/讯飞/小米自带语音）说英文更稳更准！',
            extra: '好消息：只要麦克风硬件通了，「口语 Part 2 本地录音回放」已经可以正常使用！'
          }
        ]
      },
      huawei: {
        name: '华为 / 荣耀 (HarmonyOS / MagicOS)',
        steps: [
          {
            title: '第 1 步 · 开启浏览器系统麦克风权限',
            desc: '打开手机「设置」→「应用和服务」→「应用管理」→ 找到你使用的浏览器（华为浏览器 / Chrome / Edge）→「权限」→「麦克风」选择「仅使用期间允许」。',
            extra: '如果开启了纯净模式/隐私保护，请确保没有开启全局禁用麦克风。'
          },
          {
            title: '第 2 步 · 放行本网站的麦克风权限',
            desc: '在浏览器中打开 gaogao337.github.io/ielts-65-planner/ → 点击地址栏左侧图标或右下角「四个点 / 菜单」→「设置」→「网站设置 → 麦克风」→ 允许本站。',
            extra: '改完后建议刷新一下页面。'
          },
          {
            title: '第 3 步 · 实测与免折腾语音输入方案',
            desc: '点下方「🎤 立即实测权限」。注意华为/荣耀手机通常无谷歌框架，浏览器原生 SpeechRecognition 可能受限；若实测麦克风已通但无法转文字，请直接点下方「⌨️ 改用手机键盘小话筒」（百度/讯飞/小艺输入法语音）说英文！',
            extra: '口语 Part 2 的 2 分钟本地录音功能不依赖谷歌服务，只要麦克风通就能用。'
          }
        ]
      },
      ov: {
        name: 'OPPO / 一加 / vivo / iQOO',
        steps: [
          {
            title: '第 1 步 · 开启浏览器系统权限',
            desc: '打开手机「设置」→「应用」→「应用管理」→ 找到你用来打开本 App 的浏览器 →「权限」→「麦克风」选择「仅在使用时允许」。',
            extra: '注意同时检查“悬浮窗/后台弹窗”没有拦截权限提示框。'
          },
          {
            title: '第 2 步 · 允许该网站使用麦克风',
            desc: '打开浏览器进入 gaogao337.github.io/ielts-65-planner/ → 点地址栏左侧「锁 / 滑块图标」或菜单「设置 → 网站设置 → 麦克风」→ 允许本站。',
            extra: '如果在禁止列表里看到 gaogao337.github.io，点进去改为「允许」。'
          },
          {
            title: '第 3 步 · 实测权限或使用键盘语音',
            desc: '点击下方「🎤 立即实测权限」查看诊断结果。若因国内系统无谷歌语音引擎导致网页转文字失败，点下方「⌨️ 改用手机键盘小话筒」是最稳定、识别率最高的方案！',
            extra: '用键盘小话筒说英文同样支持英美发音识别与实时 AI 纠错。'
          }
        ]
      },
      apple: {
        name: '苹果 iPhone / iPad (iOS / iPadOS)',
        steps: [
          {
            title: '第 1 步 · 开启 Safari 系统麦克风权限',
            desc: '打开 iPhone/iPad「设置」→ 往下找到「App → Safari 浏览器」（旧版 iOS 直接在设置里找 Safari）→ 拉到下方「麦克风」→ 选择「询问」或「允许」。',
            extra: '同时可在「设置 → 通用 → 键盘」里打开「启用听写」，方便随时语音输入。'
          },
          {
            title: '第 2 步 · 检查 Safari 单个网站设置',
            desc: '在 Safari 打开本网站 → 点击地址栏左侧「大小 / 拼图图标」→ 点「网站设置」→ 把「麦克风」改为「允许」，然后点完成。',
            extra: '如果是添加到主屏幕的全屏 App，先在 Safari 网页里设一次允许，主屏幕图标也会同步生效。'
          },
          {
            title: '第 3 步 · 实测权限或用苹果自带听写',
            desc: '点击下方「🎤 立即实测权限」验证。在 iPad/iPhone 上，除了网页语音，直接点苹果键盘右下角的话筒图标（听写）说英文也非常流畅准确！',
            extra: '切换英文键盘后点听写话筒，英文识别率接近 99%。'
          }
        ]
      },
      pc: {
        name: '电脑浏览器 (Mac / Windows)',
        steps: [
          {
            title: '第 1 步 · 允许浏览器访问网站麦克风',
            desc: '点击浏览器顶部地址栏最左侧的「锁 / 调音滑块图标」→ 找到「麦克风」开关并打开为「允许」→ 刷新页面。',
            extra: 'Mac Safari 也可在顶部菜单「Safari 浏览器 → 此网站的设置 → 麦克风」设为允许。'
          },
          {
            title: '第 2 步 · 检查电脑系统隐私设置',
            desc: 'Mac：打开「系统设置 → 隐私与安全性 → 麦克风」勾选 Chrome/Safari；Windows：打开「设置 → 隐私和安全性 → 麦克风」允许浏览器访问。',
            extra: '确保电脑没有静音外接麦克风。'
          },
          {
            title: '第 3 步 · 点击实测麦克风',
            desc: '点下方「🎤 立即实测权限」查看实时结果。Chrome 在国内如无法连接谷歌语音服务器，建议直接打字或开启系统听写（Mac 双击 Fn / 听写键）。',
            extra: '电脑打字练习同时还能锻炼雅思机考打字速度！'
          }
        ]
      }
    };

    function detectBrand() {
      const ua = navigator.userAgent || '';
      if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'apple';
      if (/Miui|Xiaomi|Redmi|MIX|POCO/i.test(ua)) return 'xiaomi';
      if (/Huawei|HONOR|HarmonyOS|HMSCore/i.test(ua)) return 'huawei';
      if (/OPPO|OnePlus|vivo|iQOO|HeyTap/i.test(ua)) return 'ov';
      if (/Android/i.test(ua)) return 'xiaomi';
      return 'pc';
    }

    let wizBrand = detectBrand();
    let wizStep = 0; // 0, 1, 2
    let lastHwOk = null;
    let lastSttStatus = '待检测';

    function renderMicWizard() {
      const guide = BRAND_GUIDES[wizBrand] || BRAND_GUIDES.xiaomi;
      const stepObj = guide.steps[wizStep];

      document.querySelectorAll('#micBrandTabs [data-brand]').forEach((b) => {
        b.classList.toggle('active', b.dataset.brand === wizBrand);
      });

      $('micWizStepBadge').textContent = `步骤 ${wizStep + 1} / 3 · ${guide.name}`;
      $('micWizStepTitle').textContent = stepObj.title;
      $('micWizStepDesc').textContent = stepObj.desc;
      $('micWizStepExtra').textContent = stepObj.extra || '';

      $('micDiagHw').textContent = lastHwOk === true
        ? '🎤 麦克风硬件：✅ 已放行'
        : lastHwOk === false
          ? '🎤 麦克风硬件：❌ 未授权/被拒'
          : '🎤 麦克风硬件：待检测';
      $('micDiagStt').textContent = `🗣️ 网页语音引擎：${lastSttStatus}`;

      document.querySelectorAll('#micWizDots .wiz-dot').forEach((dot, idx) => {
        dot.classList.toggle('active', idx === wizStep);
      });

      $('micWizPrevBtn').disabled = wizStep === 0;
      $('micWizNextBtn').textContent = wizStep === 2 ? '完成，点实测 ↑' : '下一步 →';
    }

    function openMicHelpModal(reasonText, startStep) {
      if (reasonText && $('micHelpReason')) $('micHelpReason').textContent = reasonText;
      if (typeof startStep === 'number') wizStep = startStep;
      renderMicWizard();
      if ($('micHelpModal')) $('micHelpModal').classList.remove('hidden');
    }

    async function startVoiceRecognitionFlow(fromWizard) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();

      // Step 1: Probe actual microphone hardware permission first!
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const probeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          probeStream.getTracks().forEach((tr) => tr.stop());
          lastHwOk = true;
        } catch (err) {
          lastHwOk = false;
          lastSttStatus = '需先开麦克风';
          openMicHelpModal('检测到当前网站尚未获得麦克风权限，请按下方你的手机品牌分 3 步开启：', 0);
          return;
        }
      }

      // Step 2: Check browser SpeechRecognition support
      if (!SR) {
        lastSttStatus = '❌ 当前浏览器不支持';
        openMicHelpModal('好消息：你的麦克风权限已通过！但当前浏览器内核不支持网页语音转文字，请直接点下方「改用手机键盘小话筒」：', 2);
        return;
      }

      lastSttStatus = '正在启动...';
      if (fromWizard && $('micHelpModal')) $('micHelpModal').classList.add('hidden');

      try {
        const rec = new SR();
        recognition = rec;
        rec.lang = getLangCode();
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        isListeningMic = true;
        $('aiMicBtn').textContent = '⏹ 取消语音';
        $('aiMicBtn').classList.add('btn-danger');
        $('aiMicStatusStrip').classList.remove('hidden');

        micTimeout = setTimeout(() => {
          lastSttStatus = '⚠️ 谷歌语音超时';
          stopMic(false);
          openMicHelpModal('✅ 你的麦克风权限其实已正常！但国内网络无法连上浏览器内置的谷歌语音识别服务，无需再折腾权限，直接用下方「手机键盘小话筒」即可秒转英文！', 2);
        }, 10000);

        rec.onresult = (event) => {
          lastSttStatus = '✅ 正常可用';
          const transcript = event.results && event.results[0] && event.results[0][0]
            ? event.results[0][0].transcript
            : '';
          stopMic(false);
          if (transcript) {
            const inp = $('aiChatInput');
            inp.value = inp.value ? `${inp.value} ${transcript}` : transcript;
            inp.focus();
          }
        };
        rec.onerror = (ev) => {
          const code = ev && ev.error;
          stopMic(false);
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            if (lastHwOk) {
              lastSttStatus = '❌ 系统缺谷歌语音服务';
              openMicHelpModal('✅ 诊断完成：你的浏览器麦克风权限其实已经开好了！报错是因为当前手机系统缺少谷歌语音识别服务（service-not-allowed），不用再翻设置啦，点下方「⌨️ 改用手机键盘小话筒」即可畅快说英文！', 2);
            } else {
              lastSttStatus = '❌ 被拒绝';
              openMicHelpModal('浏览器拦截了语音权限，请选你的手机品牌按第 1→2 步开启：', 0);
            }
          } else if (code === 'network') {
            lastSttStatus = '⚠️ 网络受限';
            openMicHelpModal('✅ 麦克风已通，但浏览器自带语音识别无法连接外网服务器，点下方「⌨️ 改用手机键盘小话筒」国内秒转英文！', 2);
          } else {
            lastSttStatus = `⚠️ ${code || '未识别'}`;
            helpers.showToast('未识别到清晰英文，请靠近麦克风重试或用手机键盘语音键');
          }
        };
        rec.onend = () => {
          if (isListeningMic) stopMic(false);
        };
        rec.start();
      } catch (_) {
        stopMic(false);
        lastSttStatus = '❌ 启动失败';
        openMicHelpModal('网页语音识别启动失败，请按第 3 步改用手机键盘小话筒：', 2);
      }
    }

    // Wizard controls
    if ($('micBrandTabs')) {
      $('micBrandTabs').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-brand]');
        if (!btn) return;
        wizBrand = btn.dataset.brand;
        wizStep = 0;
        renderMicWizard();
      });
    }
    if ($('micWizPrevBtn')) {
      $('micWizPrevBtn').addEventListener('click', () => {
        if (wizStep > 0) { wizStep--; renderMicWizard(); }
      });
    }
    if ($('micWizNextBtn')) {
      $('micWizNextBtn').addEventListener('click', () => {
        if (wizStep < 2) { wizStep++; renderMicWizard(); }
        else startVoiceRecognitionFlow(true);
      });
    }
    if ($('closeMicHelpBtn')) {
      $('closeMicHelpBtn').addEventListener('click', () => $('micHelpModal').classList.add('hidden'));
    }
    if ($('micHelpModal')) {
      $('micHelpModal').addEventListener('click', (e) => {
        if (e.target.id === 'micHelpModal') $('micHelpModal').classList.add('hidden');
      });
    }
    if ($('micRetryPermBtn')) {
      $('micRetryPermBtn').addEventListener('click', () => startVoiceRecognitionFlow(true));
    }
    if ($('micUseKeyboardBtn')) {
      $('micUseKeyboardBtn').addEventListener('click', () => {
        $('micHelpModal').classList.add('hidden');
        const inp = $('aiChatInput');
        if (inp) {
          inp.focus();
          inp.placeholder = '点开手机输入法键盘上的小话筒，直接说英文就能转文字发送...';
        }
        helpers.showToast('已打开输入框，点击手机键盘小话筒即可说英文！');
      });
    }

    // Direct In-App Native Recording -> Domestic Cloud ASR (Works on 100% of Xiaomi/Huawei/OPPO/vivo/iPad, ZERO Google!)
    async function startDirectAsrRecording() {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        openMicHelpModal('当前浏览器环境不支持原生录音接口，请换用 Chrome / Edge / Safari 打开：', 0);
        return;
      }

      try {
        asrStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        lastHwOk = true;
      } catch (_) {
        lastHwOk = false;
        lastSttStatus = '需先开麦克风';
        openMicHelpModal('检测到浏览器尚未放行本网站的麦克风权限，请按下方你的手机品牌分步开启：', 0);
        return;
      }

      asrChunks = [];
      asrCancelFlag = false;
      asrSec = 0;
      $('aiRecTimer').textContent = '00:00';
      $('aiRecBar').classList.remove('hidden');
      $('aiLastAudioBox').classList.add('hidden');
      $('aiMicBtn').textContent = '⏹ 结束录音';
      $('aiMicBtn').classList.add('btn-danger');
      isRecordingAsr = true;

      try {
        asrRecorder = new MediaRecorder(asrStream);
      } catch (_) {
        stopAsrRecording(true);
        helpers.showToast('当前设备不支持 MediaRecorder 录音');
        return;
      }

      asrRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) asrChunks.push(e.data);
      };

      asrRecorder.onstop = async () => {
        const chunksCopy = asrChunks.slice();
        asrChunks = [];
        if (asrCancelFlag || !chunksCopy.length) return;

        const mime = (asrRecorder && asrRecorder.mimeType) || 'audio/webm';
        const rawBlob = new Blob(chunksCopy, { type: mime });
        const audioUrl = URL.createObjectURL(rawBlob);

        // If user has configured a domestic free ASR Key (SiliconFlow / Zhipu / OpenAI), transcribe in ~1s!
        if (cfg.apiKey && cfg.asrUrl) {
          $('aiBusyText').textContent = '🎧 正在用免谷歌语音引擎识别你刚说的英文...';
          $('aiTypingHint').classList.remove('hidden');
          activeAbortCtrl = new AbortController();
          const tOut = setTimeout(() => { if (activeAbortCtrl) activeAbortCtrl.abort(); }, 20000);
          try {
            const text = await callCloudASR(cfg, rawBlob, activeAbortCtrl.signal);
            clearTimeout(tOut);
            activeAbortCtrl = null;
            $('aiTypingHint').classList.add('hidden');
            if (!text) {
              helpers.showToast('未识别到清晰语音，请靠近麦克风再试一次');
              return;
            }
            $('aiChatInput').value = text;
            if (cfg.autoSendVoice !== false) {
              handleSend();
            } else {
              $('aiChatInput').focus();
              helpers.showToast('✓ 已转成英文！检查无误点「发送」即可');
            }
          } catch (err) {
            clearTimeout(tOut);
            activeAbortCtrl = null;
            $('aiTypingHint').classList.add('hidden');
            $('aiLastAudioBox').classList.remove('hidden');
            $('aiLastAudioBox').innerHTML = `
              <div><strong>⚠️ 语音转文字失败（${escapeHtml(err.message)}）</strong>，你可以先回听自己的录音或检查「⚙️ 语音 & AI 配置」里的 Key：</div>
              <audio controls src="${audioUrl}" style="width:100%;margin-top:6px;"></audio>
            `;
          }
        } else {
          // No Key yet: still play back their recording AND give 1-tap button to open free SiliconFlow/Zhipu config!
          $('aiLastAudioBox').classList.remove('hidden');
          $('aiLastAudioBox').innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong>✅ 麦克风录音已通（不依赖谷歌！）</strong>
              <button type="button" class="btn btn-primary btn-sm" id="aiOpenFreeAsrCfgBtn">免费配硅基流动 Key 开启自动转文字 →</button>
            </div>
            <p class="small-muted" style="margin:4px 0 6px;">在硅基流动 (cloud.siliconflow.cn) 免费领一把 Key 填进配置，以后点「✅ 说完了」1 秒直接转英文并自动让 AI 纠错！</p>
            <audio controls src="${audioUrl}" style="width:100%;"></audio>
          `;
          const openBtn = $('aiOpenFreeAsrCfgBtn');
          if (openBtn) {
            openBtn.addEventListener('click', () => {
              configDrawerOpen = true;
              renderConfigUI();
              $('aiApiKey').focus();
            });
          }
        }
      };

      asrRecorder.start();
      asrTimer = setInterval(() => {
        asrSec++;
        const mm = String(Math.floor(asrSec / 60)).padStart(2, '0');
        const ss = String(asrSec % 60).padStart(2, '0');
        $('aiRecTimer').textContent = `${mm}:${ss}`;
        if (asrSec >= 60) {
          stopAsrRecording(false);
          helpers.showToast('单条录音已达 60 秒上限，自动停止并识别');
        }
      }, 1000);
    }

    $('aiRecFinishBtn').addEventListener('click', () => stopAsrRecording(false));
    $('aiRecCancelBtn').addEventListener('click', () => {
      stopAsrRecording(true);
      helpers.showToast('已取消本次录音');
    });

    $('aiMicBtn').addEventListener('click', () => {
      if (isRecordingAsr) {
        stopAsrRecording(false);
        return;
      }
      if (isListeningMic) {
        stopMic('已取消语音输入');
        return;
      }
      if ((cfg.voiceMode || 'asr') === 'asr') {
        startDirectAsrRecording();
      } else {
        startVoiceRecognitionFlow(false);
      }
    });

    startNewConversation(false);
    return { stopAll };
  }

  return { init };
})();
