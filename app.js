// IELTS Academic 5.0 -> 6.5/7.0 Real-Exam Planner (Cambridge 14–20)
(function () {
  'use strict';

  const STORAGE_KEY = 'ielts_65_cambridge_planner_v1';
  const IGNORED_VER_KEY = 'ielts_65_ignored_update_ver';
  const JUST_UPDATED_KEY = 'ielts_65_just_updated_ver';
  const APP_VERSION = '2.7.1';
  const FALLBACK_CHANGELOG = [
    {
      version: '2.7.1',
      date: '2026-12-24',
      tag: '最新',
      items: [
        '🫛 新增「一键带当前场景跳豆包语音练」按钮：自动复制英/美考官或场景指令并直接跳转豆包，零配置免权限实时语音练口语！',
        '🔗 配置面板新增直达跳转按钮（一键跳硅基流动 / 智谱领免费 Key），不用看长文字自己找网址'
      ]
    },
    {
      version: '2.7.0',
      date: '2026-12-24',
      tag: '重磅',
      items: [
        '🎙️ 彻底摆脱谷歌依赖！新增「免谷歌 App 内一键录音转文字」：小米/华为/OPPO/vivo/iPad 点按钮直接录音说话',
        '🚀 内置纯前端 16kHz WAV 音频转码 + 硅基流动免费 SenseVoiceSmall / 智谱 glm-asr-2512 国内直连预设',
        '✨ 一把免费 API Key 同时搞定「1 秒语音转英文自动发送」+「联网真 AI 语境对话与纠错」'
      ]
    },
    {
      version: '2.6.4',
      date: '2026-12-24',
      tag: '优化',
      items: [
        '🧭 新增「分品牌 3 步语音权限向导弹窗」：支持小米/红米、华为/荣耀、OPPO/vivo、苹果 iPhone/iPad、电脑逐步引导',
        '🔬 实时硬件与引擎双项诊断：自动区分“没开权限”还是“国内手机缺谷歌语音服务”，避免白折腾设置'
      ]
    },
    {
      version: '2.6.3',
      date: '2026-12-24',
      tag: '优化',
      items: [
        '🎙️ 点「开口说英语」先主动拉起系统一键授权弹窗；无权限时弹出引导弹窗',
        '⌨️ 新增「一键改用手机键盘语音」平替入口，免折腾浏览器权限直接说英文'
      ]
    },
    {
      version: '2.6.2',
      date: '2026-12-24',
      tag: '优化',
      items: [
        '🎙️ 修复 AI 语境对话「开口说英语」无法取消/卡死问题：支持秒级取消 + 12 秒防卡死超时',
        '🔇 新增 AI 对话「停止朗读」与口语示范稿点击切换停止；切换标签页自动静音与停麦',
        '⚡ 联网 AI 请求新增 20 秒超时与随时取消按钮；按 Esc 可一键关闭任意弹窗'
      ]
    },
    {
      version: '2.6.1',
      date: '2026-12-24',
      tag: '修复',
      items: [
        '🔧 彻底修复点「立即更新」后因浏览器 HTTP 缓存导致的重复弹窗问题',
        '🛡️ 为静态资源增加版本号防缓存后缀，更新时自动注销旧 SW 并强制拉取最新页面'
      ]
    },
    {
      version: '2.6.0',
      date: '2026-12-24',
      tag: '优化',
      items: [
        '📱 在「App 安装与设置」页面最顶部新增专属「版本与更新中心」卡片，一眼查看当前版本、线上最新版本',
        '🔄 卡片内直接提供「检查更新」「立即更新」「更新日志」三个快捷入口，手机端无需翻找'
      ]
    },
    {
      version: '2.5.0',
      date: '2026-12-24',
      tag: '优化',
      items: [
        '📱 修复手机端顶部挤压排版：标题整行清爽展示 + 状态胶囊整齐横排',
        '🔔 改为原生风格「发现新版本」居中选择弹窗：支持选「立即更新」或「暂不更新」',
        '☑️ 弹窗右下角支持勾选「不再提示此版本」；不勾选则每次进入 App 继续提醒'
      ]
    },
    {
      version: '2.3.0',
      date: '2026-12-23',
      tag: '重磅',
      items: [
        '🤖 新增「AI 语境对话」：离线免 Key + 联网大模型（智谱/DeepSeek/通义千问）双引擎',
        '🇬🇧🇺🇸 支持英式/美式语境、口音与用词切换，涵盖 5 大场景、雅思考试、自由聊天',
        '🩺 每轮对话自动抓取 17 类中式语法病句并给出 Band 7.0 升级句与语音跟读'
      ]
    },
    {
      version: '2.2.0',
      date: '2026-12-06',
      tag: '核心',
      items: [
        '📚 新增「站内直接学」6 大课堂：机考分屏阅读 6 篇、Part 1–4 仿真听力、120 同义替换闪卡、Band 7.0 写作范文、2026 口语示范与自动错词本',
        '📱 补全安卓 Chrome 192×192 / 512×512 PNG 独立全屏 PWA 图标'
      ]
    },
    {
      version: '2.1.0',
      date: '2026-12-05',
      tag: '激励',
      items: [
        '🚀 上线低自制力防拖延套装：2 分钟无痛启动、只看眼前 1 件事、冰冻保连胜卡与金币兑换现实奖励柜'
      ]
    }
  ];
  const DATA = window.IELTS_DATA;
  const LESSONS = window.IELTS_LESSONS;
  const TOTAL_DAYS = DATA.PLAN_DAYS.length; // 112 days (16 weeks)

  // ---------- Helpers ----------
  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function addDays(isoDate, offset) {
    const [y, m, d] = isoDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d + offset);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function diffDays(isoA, isoB) {
    const [y1, m1, d1] = isoA.split('-').map(Number);
    const [y2, m2, d2] = isoB.split('-').map(Number);
    return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000);
  }

  function formatShortDate(iso) {
    if (!iso) return '';
    const [, m, d] = iso.split('-');
    return `${Number(m)}/${Number(d)}`;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  // Official IELTS rounding: .25 -> .5, .75 -> next whole band
  function ieltsRound(avg) {
    return Math.round(avg * 2) / 2;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function playChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.11, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (_) {}
  }

  function speakText(text, lang, rate) {
    if (!('speechSynthesis' in window)) {
      showToast('当前浏览器不支持语音朗读，请直接核对文本');
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || 'en-GB';
    u.rate = rate || 0.95;
    window.speechSynthesis.speak(u);
  }

  function defaultGamification() {
    return {
      xp: 0,
      coins: 0,
      freezeCards: 2,
      frozenDays: {},
      microDays: {},
      microCount: 0,
      awardedTasks: {},
      awardedFullDays: {},
      awardedCamTests: {},
      unlockedBadges: {},
      rewards: DATA.DEFAULT_REWARDS.map((r) => ({ ...r })),
      redeemLog: [],
      singleFocusMode: false
    };
  }

  // ---------- State ----------
  function defaultState() {
    return {
      version: 2,
      theme: 'light',
      settings: {
        planName: '雅思 5.0 → 6.5 真题 16 周打卡计划',
        startDate: todayISO(),
        examDate: '2027-05-15',
        targets: { L: 6.5, R: 7.0, W: 6.0, S: 6.0 }
      },
      activeDay: 1,
      completedTasks: {},
      customTasks: {},
      notes: {},
      cambridgeLog: {}, // { 'c14-t1': { lRaw: '', rRaw: '', w1: false, w2: false, note: '' } }
      writingDrafts: {}, // { promptId: text }
      masteredVocab: {}, // { 'deckId::word': true }
      wrongDictationWords: [], // [{ word, meaning, part }]
      completedLessons: {}, // { 'rd-1': true, 'ls-p1-housing': true }
      gamification: defaultGamification(),
      mockScores: [
        { id: 'm-init', label: '历史摸底起点', date: todayISO(), L: 5.0, R: 5.0, W: 5.0, S: 5.0, overall: 5.0 }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        settings: {
          ...base.settings,
          ...(parsed.settings || {}),
          targets: { ...base.settings.targets, ...((parsed.settings && parsed.settings.targets) || {}) }
        },
        gamification: {
          ...defaultGamification(),
          ...(parsed.gamification || {}),
          rewards:
            parsed.gamification && Array.isArray(parsed.gamification.rewards)
              ? parsed.gamification.rewards
              : defaultGamification().rewards
        }
      };
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();
  let roadmapPhaseFilter = 'all';
  let camBookFilter = 'all';
  let aiChatApi = null;
  let stopListeningExternal = null;
  let stopSpeakingExternal = null;

  function stopAllActiveMedia() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (aiChatApi && aiChatApi.stopAll) aiChatApi.stopAll();
    if (stopListeningExternal) stopListeningExternal();
    if (stopSpeakingExternal) stopSpeakingExternal();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast('本地存储空间不足，请导出 JSON 备份');
    }
  }

  function getTargetOverall() {
    const t = state.settings.targets;
    return ieltsRound((Number(t.L) + Number(t.R) + Number(t.W) + Number(t.S)) / 4);
  }

  function getScheduledTodayDayNum() {
    const offset = diffDays(state.settings.startDate, todayISO()) + 1;
    if (offset < 1) return 1;
    if (offset > TOTAL_DAYS) return TOTAL_DAYS;
    return offset;
  }

  function getDayTasks(dayNum) {
    const planDay = DATA.PLAN_DAYS[dayNum - 1];
    const customs = (state.customTasks[dayNum] || []).map((t) => ({ ...t, slot: 'custom', isCustom: true }));
    return {
      planDay,
      fragment: planDay.tasks.filter((t) => t.slot === 'fragment'),
      focus: planDay.tasks.filter((t) => t.slot === 'focus'),
      custom: customs,
      all: [...planDay.tasks, ...customs]
    };
  }

  function getDayCompletion(dayNum) {
    const { all } = getDayTasks(dayNum);
    const total = all.length;
    const done = all.filter((t) => state.completedTasks[t.id]).length;
    const minsDone = all.filter((t) => state.completedTasks[t.id]).reduce((s, t) => s + (Number(t.mins) || 0), 0);
    return { done, total, ratio: total ? done / total : 0, isComplete: total > 0 && done === total, minsDone };
  }

  function getCambridgeStats() {
    let touchedTests = 0;
    let lSum = 0, lCnt = 0, rSum = 0, rCnt = 0;
    DATA.CAMBRIDGE_BOOKS.forEach((b) => {
      b.tests.forEach((t) => {
        const rec = state.cambridgeLog[t.id];
        if (!rec) return;
        const hasL = rec.lRaw !== '' && rec.lRaw !== undefined && !isNaN(Number(rec.lRaw));
        const hasR = rec.rRaw !== '' && rec.rRaw !== undefined && !isNaN(Number(rec.rRaw));
        if (hasL || hasR || rec.w1 || rec.w2) touchedTests++;
        if (hasL) { lSum += DATA.rawToListeningBand(rec.lRaw); lCnt++; }
        if (hasR) { rSum += DATA.rawToReadingBand(rec.rRaw); rCnt++; }
      });
    });
    return {
      touchedTests,
      avgL: lCnt ? (lSum / lCnt).toFixed(1) : '—',
      avgR: rCnt ? (rSum / rCnt).toFixed(1) : '—'
    };
  }

  function isStreakActiveDay(d) {
    const g = state.gamification;
    return getDayCompletion(d).isComplete || Boolean(g.microDays[d]) || Boolean(g.frozenDays[d]);
  }

  function getLevelInfo(xp) {
    let cur = DATA.LEVELS[0];
    let next = DATA.LEVELS[1] || null;
    for (let i = 0; i < DATA.LEVELS.length; i++) {
      if (xp >= DATA.LEVELS[i].minXp) {
        cur = DATA.LEVELS[i];
        next = DATA.LEVELS[i + 1] || null;
      }
    }
    const pct = next ? Math.min(100, Math.round(((xp - cur.minXp) / (next.minXp - cur.minXp)) * 100)) : 100;
    return { cur, next, pct };
  }

  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#0f766e', '#2563eb', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
    const particles = Array.from({ length: 75 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 11 - 4,
      size: 6 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      life: 1
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rot += p.vrot;
        p.life -= 0.014;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      });
      if (alive && frame < 110) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  function grantRewardPoints(xpDelta, coinDelta, reason) {
    const g = state.gamification;
    const prevLv = getLevelInfo(g.xp).cur.lv;
    g.xp += xpDelta;
    g.coins += coinDelta;
    const newLv = getLevelInfo(g.xp).cur.lv;
    if (newLv > prevLv) {
      launchConfetti();
      playChime();
      showToast(`🎉 升级啦！晋升至 Lv.${newLv} ${getLevelInfo(g.xp).cur.title}`);
    } else if (reason) {
      showToast(`${reason}（+${coinDelta} 币）`);
    }
    checkAchievements();
  }

  function checkAchievements() {
    const g = state.gamification;
    const stats = getOverallStats();
    const camStats = getCambridgeStats();
    let maxBand = 0;
    Object.values(state.cambridgeLog).forEach((rec) => {
      if (rec.lRaw !== '' && !isNaN(Number(rec.lRaw))) maxBand = Math.max(maxBand, DATA.rawToListeningBand(rec.lRaw));
      if (rec.rRaw !== '' && !isNaN(Number(rec.rRaw))) maxBand = Math.max(maxBand, DATA.rawToReadingBand(rec.rRaw));
    });

    const conditions = {
      'b-first-step': Object.keys(state.completedTasks).length > 0 || g.microCount > 0,
      'b-streak-3': stats.streak >= 3,
      'b-streak-7': stats.streak >= 7,
      'b-cam-1': camStats.touchedTests >= 1,
      'b-band-60': maxBand >= 6.0,
      'b-band-65': maxBand >= 6.5,
      'b-reward-1': g.redeemLog.length >= 1,
      'b-micro-5': g.microCount >= 5
    };

    Object.entries(conditions).forEach(([id, met]) => {
      if (met && !g.unlockedBadges[id]) {
        g.unlockedBadges[id] = true;
        g.coins += 30;
        g.xp += 30;
        if (id === 'b-streak-7') g.freezeCards += 1;
        const badge = DATA.BADGES.find((b) => b.id === id);
        if (badge) {
          launchConfetti();
          showToast(`🏅 解锁成就「${badge.name}」！奖励 +30 学习币`);
        }
      }
    });
  }

  function getOverallStats() {
    let completedDays = 0;
    let totalMins = 0;
    const secStats = {
      L: { label: '听力 Listening', done: 0, total: 0 },
      R: { label: '阅读 Reading', done: 0, total: 0 },
      W: { label: '写作 Writing', done: 0, total: 0 },
      S: { label: '口语 Speaking', done: 0, total: 0 }
    };

    for (let d = 1; d <= TOTAL_DAYS; d++) {
      const comp = getDayCompletion(d);
      if (comp.isComplete) completedDays++;
      totalMins += comp.minsDone;
      DATA.PLAN_DAYS[d - 1].focus.forEach((f) => {
        if (secStats[f]) {
          secStats[f].total++;
          if (comp.isComplete) secStats[f].done++;
        }
      });
    }

    let anchor = getScheduledTodayDayNum();
    if (!isStreakActiveDay(anchor) && anchor > 1 && isStreakActiveDay(anchor - 1)) anchor--;
    if (!isStreakActiveDay(anchor)) {
      for (let d = TOTAL_DAYS; d >= 1; d--) {
        if (isStreakActiveDay(d)) { anchor = d; break; }
      }
    }
    let streak = 0;
    if (isStreakActiveDay(anchor)) {
      for (let d = anchor; d >= 1; d--) {
        if (isStreakActiveDay(d)) streak++;
        else break;
      }
    }

    return { completedDays, totalHours: (totalMins / 60).toFixed(1), streak, secStats };
  }

  // ---------- Theme & Navigation ----------
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeIcon').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  function switchTab(tabId) {
    stopAllActiveMedia();
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const match = btn.dataset.tab === tabId;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabId}`));
    if (tabId === 'rewards') renderRewardsTab();
    if (tabId === 'roadmap') renderRoadmap();
    if (tabId === 'cambridge') renderCambridgeTab();
    if (tabId === 'scores') renderScoresTab();
    if (tabId === 'settings') renderSettingsTab();
  }

  // ---------- Header & KPIs ----------
  function renderHeaderAndKpis() {
    const stats = getOverallStats();
    const camStats = getCambridgeStats();
    const t = state.settings.targets;
    const overallTarget = getTargetOverall();

    const g = state.gamification;
    const lvInfo = getLevelInfo(g.xp);
    document.getElementById('headerPlanName').textContent = state.settings.planName;
    document.getElementById('headerSubtitle').textContent =
      `CS 28Fall QS100 · 目标 ${overallTarget.toFixed(1)} 分 · 全程剑雅 14–20 真题（16 周）`;
    document.getElementById('headerLevelPill').textContent = `${lvInfo.cur.badge} Lv.${lvInfo.cur.lv}`;
    document.getElementById('headerCoinPill').textContent = `🪙 ${g.coins}`;
    document.getElementById('headerFreezePill').textContent = `🧊 ${g.freezeCards}`;
    document.getElementById('headerStreakPill').textContent = `🔥 ${stats.streak} 天`;

    document.getElementById('kpiCompletedDays').textContent = stats.completedDays;
    document.getElementById('kpiProgressBar').style.width = `${Math.round((stats.completedDays / TOTAL_DAYS) * 100)}%`;
    document.getElementById('kpiStreak').textContent = stats.streak;
    document.getElementById('kpiHoursText').textContent = `累计投入 ${stats.totalHours} 小时`;
    document.getElementById('kpiTargetOverall').textContent = `${overallTarget.toFixed(1)} 分`;
    document.getElementById('kpiTargetSplit').textContent =
      `L ${Number(t.L).toFixed(1)} · R ${Number(t.R).toFixed(1)} · W ${Number(t.W).toFixed(1)} · S ${Number(t.S).toFixed(1)}`;

    document.getElementById('kpiCamDone').textContent = camStats.touchedTests;
    if (state.settings.examDate) {
      const left = diffDays(todayISO(), state.settings.examDate);
      document.getElementById('kpiCountdownSub').textContent =
        left > 0 ? `距首考日 (${state.settings.examDate}) 还剩 ${left} 天` : `目标考期：${state.settings.examDate}`;
    } else {
      document.getElementById('kpiCountdownSub').textContent = `剑雅均分：听 ${camStats.avgL} · 读 ${camStats.avgR}`;
    }

    document.getElementById('sectionProgressBars').innerHTML = Object.entries(stats.secStats)
      .map(([k, item]) => {
        const pct = item.total ? Math.round((item.done / item.total) * 100) : 0;
        return `
          <div class="sec-bar-row">
            <div class="sec-bar-head">
              <span><span class="tag-sec tag-${k}">${k}</span> ${item.label}</span>
              <span class="small-muted">${item.done}/${item.total} 天 (${pct}%)</span>
            </div>
            <div class="mini-progress"><div class="mini-progress-bar" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join('');
  }

  // ---------- Today Tab ----------
  function populateJumpSelects() {
    const weekSel = document.getElementById('weekJumpSelect');
    const daySel = document.getElementById('dayJumpSelect');
    if (!weekSel.options.length) {
      for (let w = 1; w <= 16; w++) {
        const opt = document.createElement('option');
        opt.value = w;
        opt.textContent = `第 ${w} 周`;
        weekSel.appendChild(opt);
      }
    }
    const activePlan = DATA.PLAN_DAYS[state.activeDay - 1];
    weekSel.value = activePlan.week;

    daySel.innerHTML = '';
    const dows = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    for (let d = 1; d <= 7; d++) {
      const dn = (activePlan.week - 1) * 7 + d;
      const opt = document.createElement('option');
      opt.value = dn;
      opt.textContent = `Day ${dn} (${dows[d - 1]}) ${getDayCompletion(dn).isComplete ? '✓' : ''}`;
      daySel.appendChild(opt);
    }
    daySel.value = state.activeDay;
  }

  function inferLessonLink(task, dayNum) {
    if (task.isCustom) return null;
    const tag = task.tag || '';
    const txt = task.text || '';
    if (tag === '听写' || txt.includes('听写') || txt.includes('错词')) {
      return { drill: 'dictation', label: '▶ 站内听写' };
    }
    if (tag === '词汇' || txt.includes('同义替换')) {
      const deckIdx = (dayNum - 1) % LESSONS.VOCAB_DECKS.length;
      return { drill: 'vocab', index: deckIdx, label: '▶ 站内背闪卡' };
    }
    if (tag === '阅读' || tag === '精读' || txt.includes('Reading') || txt.includes('Passage') || txt.includes('阅读')) {
      const rdIdx = (dayNum - 1) % LESSONS.READING_PASSAGES.length;
      return { drill: 'reading', index: rdIdx, label: '▶ 站内刷阅读' };
    }
    if (tag === '听力' || tag === '精听' || txt.includes('Listening') || txt.includes('Part 1') || txt.includes('Part 2') || txt.includes('Part 3') || txt.includes('Part 4') || txt.includes('听力')) {
      const lsIdx = (dayNum - 1) % LESSONS.LISTENING_UNITS.length;
      return { drill: 'listening', index: lsIdx, label: '▶ 站内听精听' };
    }
    if (tag === '写作' || tag === '精改' || txt.includes('Writing') || txt.includes('Task 1') || txt.includes('Task 2') || txt.includes('作文')) {
      const wrIdx = txt.includes('Task 1') ? 3 : (dayNum - 1) % LESSONS.WRITING_LESSONS.length;
      return { drill: 'writing', index: wrIdx, label: '▶ 站内学写作' };
    }
    if (tag === '口语' || tag === '听口' || txt.includes('口语') || txt.includes('Part 2') || txt.includes('朗读')) {
      const spIdx = (dayNum - 1) % LESSONS.SPEAKING_2026.part2.length;
      return { drill: 'speaking', index: spIdx, label: '▶ 站内练口语' };
    }
    if (tag === '真题' || tag === '模考') {
      return { drill: 'reading', index: (dayNum - 1) % LESSONS.READING_PASSAGES.length, label: '▶ 站内刷真题' };
    }
    return null;
  }

  function renderTaskList(containerId, tasks, dayNum) {
    const ul = document.getElementById(containerId);
    if (!tasks.length) {
      ul.innerHTML = containerId === 'customTaskList'
        ? '<li class="small-muted" style="padding:4px 2px;">暂无自定义任务，可随时添加。</li>'
        : '<li class="small-muted" style="padding:4px 2px;">本时段无固定安排。</li>';
      return;
    }
    ul.innerHTML = tasks
      .map((t) => {
        const checked = Boolean(state.completedTasks[t.id]);
        const link = inferLessonLink(t, dayNum);
        const linkBtn = link
          ? `<button type="button" class="task-go-btn" data-go-drill="${link.drill}" data-go-index="${link.index !== undefined ? link.index : ''}">${link.label}</button>`
          : '';
        return `
          <li class="task-item ${checked ? 'done' : ''}">
            <input type="checkbox" id="chk-${t.id}" data-task-id="${t.id}" ${checked ? 'checked' : ''} />
            <div class="task-body">
              <label class="task-text" for="chk-${t.id}">${escapeHtml(t.text)}</label>
              <div class="task-meta">
                <span class="task-tag">${escapeHtml(t.tag || '自定义')}</span>
                <span class="task-mins">约 ${t.mins || 15} 分钟</span>
              </div>
            </div>
            ${linkBtn}
            ${t.isCustom ? `<button class="task-del-btn" data-del-custom="${t.id}" data-day="${dayNum}" title="删除">×</button>` : ''}
          </li>
        `;
      })
      .join('');
  }

  function renderActiveDay() {
    const dayNum = state.activeDay;
    const { planDay, fragment, focus, custom } = getDayTasks(dayNum);
    const phaseObj = DATA.PHASES.find((p) => p.id === planDay.phase);
    const calDate = addDays(state.settings.startDate, dayNum - 1);
    const comp = getDayCompletion(dayNum);

    document.getElementById('dayPhaseBadge').textContent = `Week ${planDay.week} · ${phaseObj.shortTitle}`;
    document.getElementById('dayCamBadge').textContent = `📘 ${planDay.camRef}`;
    document.getElementById('dayCalendarDate').textContent = `Day ${dayNum} · ${calDate}`;
    document.getElementById('dayTitle').textContent = planDay.title;
    document.getElementById('dayCoachTip').textContent = planDay.coachTip;

    const focusMap = { L: '听力', R: '阅读', W: '写作', S: '口语', Review: '复盘' };
    document.getElementById('dayFocusTags').innerHTML = planDay.focus
      .map((f) => `<span class="tag-sec tag-${f}">${focusMap[f] || f}</span>`)
      .join('');

    const completeBtn = document.getElementById('completeDayBtn');
    if (comp.isComplete) {
      completeBtn.textContent = '✓ 今日已打卡（点击撤销）';
      completeBtn.classList.add('btn-done-state');
      completeBtn.classList.remove('btn-primary');
    } else {
      completeBtn.textContent = '一键完成今日打卡';
      completeBtn.classList.remove('btn-done-state');
      completeBtn.classList.add('btn-primary');
    }

    document.getElementById('fragmentCount').textContent =
      `${fragment.filter((t) => state.completedTasks[t.id]).length}/${fragment.length}`;
    document.getElementById('focusCount').textContent =
      `${focus.filter((t) => state.completedTasks[t.id]).length}/${focus.length}`;

    renderTaskList('fragmentTaskList', fragment, dayNum);
    renderTaskList('focusTaskList', focus, dayNum);
    renderTaskList('customTaskList', custom, dayNum);

    document.getElementById('dayNoteTextarea').value = state.notes[dayNum] || '';
    document.getElementById('prevDayBtn').disabled = dayNum <= 1;
    document.getElementById('nextDayBtn').disabled = dayNum >= TOTAL_DAYS;

    const qIdx = (dayNum - 1) % DATA.MOTIVATION_QUOTES.length;
    document.getElementById('dailyAnchorQuote').textContent = DATA.MOTIVATION_QUOTES[qIdx];

    const freezeBtn = document.getElementById('useFreezeBtn');
    if (state.gamification.frozenDays[dayNum]) {
      freezeBtn.textContent = '🧊 今日已冰冻保连胜';
      freezeBtn.disabled = true;
    } else {
      freezeBtn.textContent = `🧊 冰冻今日保连胜 (余 ${state.gamification.freezeCards})`;
      freezeBtn.disabled = false;
    }

    renderSingleFocusMode(dayNum);
    populateJumpSelects();
    renderHeaderAndKpis();
  }

  function renderSingleFocusMode(dayNum) {
    const isSingle = Boolean(state.gamification.singleFocusMode);
    const card = document.getElementById('singleFocusCard');
    const toggleBtn = document.getElementById('toggleSingleFocusBtn');
    const heroCard = document.querySelector('.day-hero-card');
    toggleBtn.textContent = isSingle ? '📋 恢复完整列表' : '🎯 只看眼前 1 件事';
    card.classList.toggle('hidden', !isSingle);
    if (heroCard) heroCard.classList.toggle('hidden', isSingle);
    if (!isSingle) return;

    const { all } = getDayTasks(dayNum);
    const nextTask = all.find((t) => !state.completedTasks[t.id]);
    const body = document.getElementById('singleFocusBody');
    if (!nextTask) {
      body.innerHTML = `
        <div>
          <div class="single-focus-task">🎉 Day ${dayNum} 所有任务全部清零！</div>
          <p class="small-muted" style="margin:4px 0 0;">快去「🎁 奖励与成就」用赚到的学习币犒劳自己吧！</p>
        </div>
        <button class="btn btn-primary" id="sfGoRewardBtn">去兑换奖励 🧋</button>
      `;
      const goBtn = document.getElementById('sfGoRewardBtn');
      if (goBtn) goBtn.addEventListener('click', () => switchTab('rewards'));
    } else {
      const doneCnt = all.filter((t) => state.completedTasks[t.id]).length;
      body.innerHTML = `
        <div style="flex:1;min-width:220px;">
          <div class="small-muted" style="margin-bottom:4px;">进度 ${doneCnt}/${all.length} · 约 ${nextTask.mins || 15} 分钟 · ${escapeHtml(nextTask.tag || '任务')}</div>
          <div class="single-focus-task">${escapeHtml(nextTask.text)}</div>
        </div>
        <button class="btn btn-primary" data-sf-complete="${nextTask.id}">搞定这一步 (+20 币) ✓</button>
      `;
    }
  }

  // ---------- Rewards & Achievements Tab ----------
  function renderRewardsTab() {
    const g = state.gamification;
    const lvInfo = getLevelInfo(g.xp);
    document.getElementById('rwLevelIcon').textContent = lvInfo.cur.badge;
    document.getElementById('rwLevelTitle').textContent = `Lv.${lvInfo.cur.lv} ${lvInfo.cur.title}`;
    document.getElementById('rwXpBar').style.width = `${lvInfo.pct}%`;
    document.getElementById('rwXpText').textContent = lvInfo.next
      ? `${g.xp} XP · 距离 Lv.${lvInfo.next.lv}（${lvInfo.next.title}）还差 ${lvInfo.next.minXp - g.xp} XP`
      : `${g.xp} XP · 已达最高段位 QS100 架构师！`;

    document.getElementById('rwCoinBalance').textContent = `🪙 ${g.coins}`;
    document.getElementById('rwFreezeCount').textContent = `🧊 ${g.freezeCards} 张`;
    document.getElementById('rwMicroCount').textContent = `🚀 ${g.microCount} 次`;

    document.getElementById('rewardShopGrid').innerHTML = g.rewards
      .map((r) => {
        const canAfford = g.coins >= r.cost;
        return `
          <div class="reward-card">
            <div>
              <div class="reward-head">
                <span class="reward-icon">${escapeHtml(r.icon || '🎁')}</span>
                <button class="task-del-btn" data-del-reward="${r.id}" title="删除奖励">×</button>
              </div>
              <div class="reward-title">${escapeHtml(r.title)}</div>
              <p class="small-muted" style="margin:4px 0 0;">${escapeHtml(r.desc || '自定义学习犒劳')}</p>
            </div>
            <div class="reward-footer">
              <span class="reward-cost">🪙 ${r.cost}</span>
              <button class="btn btn-sm ${canAfford ? 'btn-primary' : 'btn-ghost'}" data-redeem-id="${r.id}" ${canAfford ? '' : 'disabled'}>
                ${canAfford ? '立即兑换' : `还差 ${r.cost - g.coins}`}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    const histBox = document.getElementById('redeemHistoryBox');
    histBox.innerHTML = g.redeemLog.length
      ? `<strong>最近兑换记录：</strong>${g.redeemLog
          .slice(-5)
          .reverse()
          .map((h) => `${escapeHtml(h.title)} (${h.date})`)
          .join(' · ')}`
      : '还没有兑换过奖励——先勾选几个任务或做一次「2 分钟无痛启动」攒金币吧！';

    document.getElementById('achievementBadgeGrid').innerHTML = DATA.BADGES.map((b) => {
      const unlocked = Boolean(g.unlockedBadges[b.id]);
      return `
        <div class="ach-card ${unlocked ? 'unlocked' : ''}">
          <div class="ach-icon">${b.icon}</div>
          <div>
            <div class="ach-name">${escapeHtml(b.name)} ${unlocked ? '✓' : ''}</div>
            <div class="ach-desc">${escapeHtml(b.desc)}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ---------- 2-Minute Micro-Starter Modal ----------
  let microWords = [];

  function pickMicroWords() {
    const allWords = DATA.DICTATION_SETS.flatMap((s) => s.words);
    const pool = allWords.slice();
    const picked = [];
    for (let i = 0; i < 3 && pool.length; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(idx, 1)[0]);
    }
    microWords = picked;
    document.getElementById('microFeedback').innerHTML = '';
    document.getElementById('microWordList').innerHTML = microWords
      .map(
        (w, i) => `
        <div class="dic-row" data-micro-row="${i}">
          <button type="button" class="dic-play-btn" data-micro-play="${i}" title="听第 ${i + 1} 词">🔊</button>
          <div class="dic-input-wrap">
            <input type="text" class="dic-input" data-micro-idx="${i}" placeholder="点左侧 🔊 听音拼写第 ${i + 1} 个真题词" autocomplete="off" spellcheck="false" />
            <div class="dic-ans-hint hidden" data-micro-hint="${i}"><strong>${escapeHtml(w.word)}</strong> · ${escapeHtml(w.meaning)}</div>
          </div>
        </div>
      `
      )
      .join('');
  }

  function setupMicroStarter() {
    const modal = document.getElementById('microModal');
    document.getElementById('openMicroBtn').addEventListener('click', () => {
      pickMicroWords();
      modal.classList.remove('hidden');
      setTimeout(() => {
        if (microWords[0]) speakText(microWords[0].word, 'en-GB', 0.9);
      }, 250);
    });

    document.getElementById('closeMicroBtn').addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });

    document.getElementById('microRefreshBtn').addEventListener('click', () => {
      pickMicroWords();
      if (microWords[0]) speakText(microWords[0].word, 'en-GB', 0.9);
    });

    document.getElementById('microWordList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-micro-play]');
      if (!btn) return;
      const idx = Number(btn.dataset.microPlay);
      speakText(microWords[idx].word, 'en-GB', 0.9);
      const inp = document.querySelector(`.dic-input[data-micro-idx="${idx}"]`);
      if (inp) inp.focus();
    });

    document.getElementById('microWordList').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const inp = e.target.closest('.dic-input');
      if (!inp) return;
      e.preventDefault();
      const idx = Number(inp.dataset.microIdx);
      if (idx + 1 < microWords.length) {
        const nextInp = document.querySelector(`.dic-input[data-micro-idx="${idx + 1}"]`);
        if (nextInp) nextInp.focus();
        speakText(microWords[idx + 1].word, 'en-GB', 0.9);
      } else {
        document.getElementById('microSubmitBtn').click();
      }
    });

    document.getElementById('microSubmitBtn').addEventListener('click', () => {
      let ok = 0;
      microWords.forEach((w, i) => {
        const inp = document.querySelector(`.dic-input[data-micro-idx="${i}"]`);
        const row = document.querySelector(`[data-micro-row="${i}"]`);
        const hint = document.querySelector(`[data-micro-hint="${i}"]`);
        row.classList.remove('correct', 'wrong');
        hint.classList.remove('hidden');
        if (inp.value.trim().toLowerCase() === w.word.toLowerCase()) {
          ok++;
          row.classList.add('correct');
        } else {
          row.classList.add('wrong');
        }
      });

      const g = state.gamification;
      const d = state.activeDay;
      const firstToday = !g.microDays[d];
      g.microDays[d] = true;
      g.microCount += 1;
      if (firstToday) {
        grantRewardPoints(25, 25, '🚀 2 分钟无痛启动成功！今日连胜已点亮');
      } else {
        grantRewardPoints(10, 10, '🚀 额外完成一轮 2 分钟微练习');
      }
      saveState();
      launchConfetti();
      playChime();
      renderActiveDay();

      document.getElementById('microFeedback').innerHTML =
        `<div class="fb-box fb-ok">👏 拼对 <strong>${ok}/3</strong> 个词！你已经成功跨过最难的“起步线”，今日连胜已保住！如果现在有一点点状态了，可以顺手关掉弹窗做 1 个小任务；实在累了今天这样也很棒。</div>`;
    });
  }

  // ---------- Exam Countdown Timer ----------
  let timerTotalSec = 1200;
  let timerRemainSec = 1200;
  let timerInterval = null;

  function updateTimerUI() {
    document.getElementById('timerDisplay').textContent = formatMMSS(timerRemainSec);
    document.getElementById('timerStartPauseBtn').textContent = timerInterval ? '暂停计时' : '开始计时';
  }

  function stopStudyTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    updateTimerUI();
  }

  function setupStudyTimer() {
    document.getElementById('timerStartPauseBtn').addEventListener('click', () => {
      if (timerInterval) {
        stopStudyTimer();
      } else {
        if (timerRemainSec <= 0) timerRemainSec = timerTotalSec;
        timerInterval = setInterval(() => {
          timerRemainSec--;
          updateTimerUI();
          if (timerRemainSec <= 0) {
            stopStudyTimer();
            playChime();
            showToast('⏰ 计时结束！记得勾选任务并把对题数录入剑雅真题库');
          }
        }, 1000);
        updateTimerUI();
      }
    });

    document.getElementById('timerResetBtn').addEventListener('click', () => {
      stopStudyTimer();
      timerRemainSec = timerTotalSec;
      updateTimerUI();
    });

    document.getElementById('timerPresets').addEventListener('click', (e) => {
      const btn = e.target.closest('.preset-chip');
      if (!btn) return;
      stopStudyTimer();
      document.querySelectorAll('#timerPresets .preset-chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      timerTotalSec = Number(btn.dataset.mins) * 60;
      timerRemainSec = timerTotalSec;
      document.getElementById('timerModeLabel').textContent = btn.dataset.label;
      updateTimerUI();
    });
  }

  // ---------- 16-Week Roadmap & Heatmap ----------
  function renderRoadmap() {
    const hm = document.getElementById('heatmapGrid');
    let hmHtml = '';
    for (let w = 1; w <= 16; w++) {
      hmHtml += `<div class="hm-week-label">W${w} · 剑${w <= 4 ? 14 : w <= 6 ? 15 : w <= 8 ? 16 : w <= 10 ? 17 : w <= 12 ? 18 : w <= 14 ? 19 : 20}</div>`;
      for (let d = 1; d <= 7; d++) {
        const dn = (w - 1) * 7 + d;
        const comp = getDayCompletion(dn);
        let lvl = 0;
        if (comp.ratio > 0 && comp.ratio < 0.5) lvl = 1;
        else if (comp.ratio >= 0.5 && comp.ratio < 1) lvl = 2;
        else if (comp.isComplete) lvl = 3;
        const cal = formatShortDate(addDays(state.settings.startDate, dn - 1));
        hmHtml += `
          <button class="hm-cell lvl-${lvl} ${dn === state.activeDay ? 'is-active-day' : ''}" data-jump-day="${dn}" title="Day ${dn} (${cal}): ${escapeHtml(DATA.PLAN_DAYS[dn - 1].title)}">
            D${dn}<span class="hm-sub">${cal}</span>
          </button>
        `;
      }
    }
    hm.innerHTML = hmHtml;

    const phases = roadmapPhaseFilter === 'all'
      ? DATA.PHASES
      : DATA.PHASES.filter((p) => String(p.id) === String(roadmapPhaseFilter));

    document.getElementById('roadmapContainer').innerHTML = phases
      .map((phase) => {
        const weeksHtml = phase.weeks
          .map((w) => {
            const wDays = DATA.PLAN_DAYS.filter((d) => d.week === w);
            const wDone = wDays.filter((d) => getDayCompletion(d.dayNum).isComplete).length;
            return `
              <div class="week-block">
                <div class="week-title-row">
                  <strong>第 ${w} 周（${wDays[0].camRef}）</strong>
                  <span class="small-muted">已完成 ${wDone}/7 天</span>
                </div>
                <div class="week-days-grid">
                  ${wDays.map((d) => {
                    const comp = getDayCompletion(d.dayNum);
                    const ds = formatShortDate(addDays(state.settings.startDate, d.dayNum - 1));
                    return `
                      <div class="mini-day-card ${comp.isComplete ? 'done' : ''}" data-jump-day="${d.dayNum}">
                        <div class="mini-day-top">
                          <span>Day ${d.dayNum} · ${ds}</span>
                          <span>${comp.done}/${comp.total} ${comp.isComplete ? '✓' : ''}</span>
                        </div>
                        <div class="mini-day-title">${escapeHtml(d.title)}</div>
                        <div class="focus-tags">${d.focus.map((f) => `<span class="tag-sec tag-${f}">${f}</span>`).join('')}</div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          })
          .join('');

        return `
          <div class="phase-block">
            <span class="badge badge-phase">${phase.badge} · ${phase.books}</span>
            <h3 style="margin:6px 0 4px;">${phase.title}</h3>
            <p class="small-muted" style="margin:0;">${phase.goal}</p>
            ${weeksHtml}
          </div>
        `;
      })
      .join('');
  }

  // ---------- Cambridge 14–20 Real Papers Tracker ----------
  function bandPillHtml(band) {
    if (band === null) return '<span class="band-pill band-low">—</span>';
    const cls = band >= 6.5 ? 'band-hi' : band >= 6.0 ? 'band-mid' : 'band-low';
    return `<span class="band-pill ${cls}">${band.toFixed(1)}</span>`;
  }

  function renderCambridgeTab() {
    const camStats = getCambridgeStats();
    document.getElementById('camSummaryPills').innerHTML = `
      <span class="badge badge-phase">已刷 ${camStats.touchedTests} / 28 套</span>
      <span class="badge badge-cam">听力均分 ${camStats.avgL}</span>
      <span class="badge badge-cam">阅读均分 ${camStats.avgR}</span>
    `;

    const books = camBookFilter === 'all'
      ? DATA.CAMBRIDGE_BOOKS
      : DATA.CAMBRIDGE_BOOKS.filter((b) => String(b.book) === String(camBookFilter));

    const rows = [];
    books.forEach((b) => {
      b.tests.forEach((t) => {
        const rec = state.cambridgeLog[t.id] || { lRaw: '', rRaw: '', w1: false, w2: false, note: '' };
        const lBand = rec.lRaw !== '' && !isNaN(Number(rec.lRaw)) ? DATA.rawToListeningBand(rec.lRaw) : null;
        const rBand = rec.rRaw !== '' && !isNaN(Number(rec.rRaw)) ? DATA.rawToReadingBand(rec.rRaw) : null;
        rows.push(`
          <tr data-cam-id="${t.id}">
            <td><strong>${t.label}</strong></td>
            <td><span class="small-muted">${b.phaseHint}</span></td>
            <td><input type="number" class="cam-raw-input" data-cam-field="lRaw" min="0" max="40" placeholder="0-40" value="${escapeHtml(rec.lRaw)}" /></td>
            <td data-cam-lband="${t.id}">${bandPillHtml(lBand)}</td>
            <td><input type="number" class="cam-raw-input" data-cam-field="rRaw" min="0" max="40" placeholder="0-40" value="${escapeHtml(rec.rRaw)}" /></td>
            <td data-cam-rband="${t.id}">${bandPillHtml(rBand)}</td>
            <td><input type="checkbox" data-cam-field="w1" ${rec.w1 ? 'checked' : ''} aria-label="${t.label} Task 1" /></td>
            <td><input type="checkbox" data-cam-field="w2" ${rec.w2 ? 'checked' : ''} aria-label="${t.label} Task 2" /></td>
            <td><input type="text" class="cam-note-input" data-cam-field="note" placeholder="错题类型/生词..." value="${escapeHtml(rec.note || '')}" /></td>
          </tr>
        `);
      });
    });
    document.getElementById('cambridgeTableBody').innerHTML = rows.join('');

    const resGrid = document.getElementById('officialResourceGrid');
    if (!resGrid.innerHTML) {
      resGrid.innerHTML = DATA.OFFICIAL_RESOURCES.map(
        (r) => `
          <div class="resource-card">
            <a href="${r.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.name)} ↗</a>
            <p class="small-muted" style="margin:0;">${escapeHtml(r.desc)}</p>
          </div>
        `
      ).join('');
    }
  }

  // ---------- All-in-One In-App Study Studio ----------
  function openPracticeModule(drillName, idx) {
    stopAllActiveMedia();
    switchTab('practice');
    document.querySelectorAll('.drill-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.drill === drillName));
    document.querySelectorAll('.drill-pane').forEach((p) => p.classList.toggle('active', p.id === `drill-${drillName}`));

    if (idx !== undefined && idx !== '' && !isNaN(Number(idx))) {
      const n = Number(idx);
      if (drillName === 'reading') {
        const sel = document.getElementById('rdSelect');
        if (sel && n < LESSONS.READING_PASSAGES.length) { sel.value = String(n); sel.dispatchEvent(new Event('change')); }
      } else if (drillName === 'listening') {
        const sel = document.getElementById('lsSelect');
        if (sel && n < LESSONS.LISTENING_UNITS.length) { sel.value = String(n); sel.dispatchEvent(new Event('change')); }
      } else if (drillName === 'vocab') {
        const sel = document.getElementById('vcDeckSelect');
        if (sel && n < LESSONS.VOCAB_DECKS.length) { sel.value = String(n); sel.dispatchEvent(new Event('change')); }
      } else if (drillName === 'writing') {
        const sel = document.getElementById('wrPromptSelect');
        if (sel && n < LESSONS.WRITING_LESSONS.length) { sel.value = String(n); sel.dispatchEvent(new Event('change')); }
      } else if (drillName === 'speaking') {
        const sel = document.getElementById('sp2Select');
        if (sel && n < LESSONS.SPEAKING_2026.part2.length) { sel.value = String(n); sel.dispatchEvent(new Event('change')); }
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initPracticeStudio() {
    document.querySelectorAll('.drill-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => openPracticeModule(btn.dataset.drill));
    });

    setupReadingLab();
    setupListeningLab();
    setupVocabFlashcards();
    setupWritingStudio();
    setupSpeakingStudio();
    setupDictationStudio();
  }

  // Module 1: Split-Screen Academic Reading Lab
  function setupReadingLab() {
    const sel = document.getElementById('rdSelect');
    sel.innerHTML = LESSONS.READING_PASSAGES.map(
      (p, i) => `<option value="${i}">${escapeHtml(p.level)} · ${escapeHtml(p.topic)} (${state.completedLessons[p.id] ? '✓ 已练' : '8 题'})</option>`
    ).join('');

    let rdTimer = null;
    let rdRemain = 1080;

    function stopRdTimer() {
      if (rdTimer) { clearInterval(rdTimer); rdTimer = null; }
      document.getElementById('rdTimerBtn').textContent = '开始计时';
    }

    function renderReading() {
      stopRdTimer();
      const p = LESSONS.READING_PASSAGES[Number(sel.value)];
      rdRemain = p.timeMins * 60;
      document.getElementById('rdLevelBadge').textContent = p.level;
      document.getElementById('rdTimerReadout').textContent = formatMMSS(rdRemain);
      document.getElementById('rdTitle').textContent = p.title;
      document.getElementById('rdFeedback').innerHTML = '';
      document.getElementById('rdParaphraseBox').classList.add('hidden');

      document.getElementById('rdArticleBody').innerHTML = p.paragraphs
        .map((para) => `<div class="reading-para" data-rd-para="${para.label}"><span class="para-letter">${para.label}</span>${escapeHtml(para.text)}</div>`)
        .join('');

      document.getElementById('rdParaphraseList').innerHTML = p.paraphrases
        .map(([a, b]) => `<span class="para-chip">${escapeHtml(a)} ↔ ${escapeHtml(b)}</span>`)
        .join('');

      document.getElementById('rdQuestionsList').innerHTML = p.questions
        .map((q, qi) => {
          let inputHtml = '';
          if (q.type === 'tfng') {
            inputHtml = `<div class="rd-opts">${['TRUE', 'FALSE', 'NOT GIVEN']
              .map((opt) => `<label class="rd-opt-label"><input type="radio" name="rd-${p.id}-${qi}" value="${opt}" /> ${opt}</label>`)
              .join('')}</div>`;
          } else if (q.type === 'mcq') {
            inputHtml = `<div class="rd-mcq-opts">${q.options
              .map((opt) => `<label class="rd-opt-label"><input type="radio" name="rd-${p.id}-${qi}" value="${opt[0]}" /> ${escapeHtml(opt)}</label>`)
              .join('')}</div>`;
          } else {
            inputHtml = `<input type="text" class="dic-input" data-rd-fill="${qi}" placeholder="输入 1 个英文单词（ONE WORD ONLY）" autocomplete="off" spellcheck="false" />`;
          }
          return `
            <div class="rd-q-card" data-rd-qcard="${qi}">
              <div class="rd-q-text">${escapeHtml(q.text)}</div>
              ${inputHtml}
              <div class="rd-explain hidden" data-rd-exp="${qi}"></div>
            </div>
          `;
        })
        .join('');
    }

    sel.addEventListener('change', renderReading);

    document.getElementById('rdTimerBtn').addEventListener('click', () => {
      if (rdTimer) {
        stopRdTimer();
      } else {
        document.getElementById('rdTimerBtn').textContent = '暂停';
        rdTimer = setInterval(() => {
          rdRemain--;
          document.getElementById('rdTimerReadout').textContent = formatMMSS(rdRemain);
          if (rdRemain <= 0) {
            stopRdTimer();
            playChime();
            showToast('⏰ 本篇阅读建议时间到！点击提交看解析');
          }
        }, 1000);
      }
    });

    document.getElementById('rdQuestionsList').addEventListener('click', (e) => {
      const locBtn = e.target.closest('[data-locate-para]');
      if (!locBtn) return;
      const paraKey = locBtn.dataset.locatePara.split('/')[0];
      document.querySelectorAll('#rdArticleBody .reading-para').forEach((el) => el.classList.remove('highlighted'));
      const target = document.querySelector(`#rdArticleBody [data-rd-para="${paraKey}"]`);
      if (target) {
        target.classList.add('highlighted');
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    document.getElementById('rdSubmitBtn').addEventListener('click', () => {
      stopRdTimer();
      const p = LESSONS.READING_PASSAGES[Number(sel.value)];
      let ok = 0;

      p.questions.forEach((q, qi) => {
        const card = document.querySelector(`[data-rd-qcard="${qi}"]`);
        const exp = document.querySelector(`[data-rd-exp="${qi}"]`);
        let userAns = '';
        if (q.type === 'fill') {
          const inp = document.querySelector(`[data-rd-fill="${qi}"]`);
          userAns = inp ? inp.value.trim().toLowerCase() : '';
        } else {
          const checked = document.querySelector(`input[name="rd-${p.id}-${qi}"]:checked`);
          userAns = checked ? checked.value.trim().toLowerCase() : '';
        }
        const valid = [q.answer.toLowerCase(), ...(q.altAnswers || []).map((a) => a.toLowerCase())];
        const isOk = valid.includes(userAns);
        if (isOk) ok++;
        card.classList.remove('correct', 'wrong');
        card.classList.add(isOk ? 'correct' : 'wrong');
        exp.classList.remove('hidden');
        exp.innerHTML = `${isOk ? '✓ 答对' : `✗ 正确答案：<strong>${escapeHtml(q.answer)}</strong>`} · <button type="button" class="rd-locate-btn" data-locate-para="${q.para}">📍 高亮原文 ${q.para} 段</button><br/>${escapeHtml(q.explain)}`;
      });

      document.getElementById('rdParaphraseBox').classList.remove('hidden');
      const estBand = DATA.rawToReadingBand(Math.round((ok / p.questions.length) * 40));
      document.getElementById('rdFeedback').innerHTML =
        `<div class="fb-box ${ok >= 6 ? 'fb-ok' : 'fb-err'}">本篇答对 <strong>${ok} / ${p.questions.length}</strong> 题（折合 A 类阅读约 <strong>${estBand.toFixed(1)} 分</strong>）。点击任意解析中的「📍 高亮原文」即可直接精读定位句，下方已解锁本篇同义替换表！</div>`;

      if (!state.completedLessons[p.id]) {
        state.completedLessons[p.id] = true;
        grantRewardPoints(30, 30, `📖 完成站内阅读「${p.topic}」`);
        launchConfetti();
        saveState();
        renderHeaderAndKpis();
      }
    });

    document.getElementById('rdResetBtn').addEventListener('click', renderReading);
    renderReading();
  }

  // Module 2: Full Listening Simulation (Part 1–4 Continuous & Line-by-Line TTS)
  function setupListeningLab() {
    const sel = document.getElementById('lsSelect');
    sel.innerHTML = LESSONS.LISTENING_UNITS.map(
      (u, i) => `<option value="${i}">${escapeHtml(u.part)} · ${escapeHtml(u.title)}</option>`
    ).join('');

    let playQueueActive = false;

    function stopListeningAudio() {
      playQueueActive = false;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      document.querySelectorAll('.ls-line').forEach((el) => el.classList.remove('speaking-now'));
      const np = document.getElementById('lsNowPlaying');
      if (np) np.textContent = '已停止 · 可点击重新播放或点击原文单句精听';
    }
    stopListeningExternal = stopListeningAudio;

    function speakLine(unit, idx, continueChain) {
      if (!('speechSynthesis' in window)) {
        showToast('当前浏览器不支持语音合成，请点「显示精听原文」学习');
        return;
      }
      if (idx >= unit.script.length) {
        stopListeningAudio();
        document.getElementById('lsNowPlaying').textContent = '✓ 本段音频播放完毕！可以提交批改或点原文精听';
        return;
      }
      const line = unit.script[idx];
      document.querySelectorAll('.ls-line').forEach((el) => el.classList.remove('speaking-now'));
      const lineEl = document.querySelector(`[data-ls-line="${idx}"]`);
      if (lineEl) lineEl.classList.add('speaking-now');
      document.getElementById('lsNowPlaying').textContent = `🔊 正在播放第 ${idx + 1}/${unit.script.length} 句（${line.spk}）...`;

      const u = new SpeechSynthesisUtterance(line.text);
      u.lang = document.getElementById('lsAccentSelect').value || 'en-GB';
      u.rate = Number(document.getElementById('lsRateSelect').value) || 0.98;
      // Subtle pitch shift for multi-speaker dialogues
      u.pitch = line.spk === 'Student' ? 1.08 : 0.96;
      u.onend = () => {
        if (continueChain && playQueueActive) {
          setTimeout(() => { if (playQueueActive) speakLine(unit, idx + 1, true); }, 350);
        }
      };
      window.speechSynthesis.speak(u);
    }

    function renderListening() {
      stopListeningAudio();
      const unit = LESSONS.LISTENING_UNITS[Number(sel.value)];
      document.getElementById('lsTipText').textContent = `💡 答题技巧：${unit.tip}`;
      document.getElementById('lsNowPlaying').textContent = '准备就绪 · 点击「从头播放完整音频」边听边做题';
      document.getElementById('lsFeedback').innerHTML = '';
      document.getElementById('lsScriptPanel').classList.add('hidden');
      document.querySelector('.ls-grid').classList.remove('with-script');

      document.getElementById('lsScriptLines').innerHTML = unit.script
        .map((s, i) => `<div class="ls-line" data-ls-line="${i}"><span class="ls-spk">${escapeHtml(s.spk)}:</span>${escapeHtml(s.text)}</div>`)
        .join('');

      document.getElementById('lsQuestionsList').innerHTML = unit.questions
        .map((q, qi) => {
          const inpHtml = q.type === 'mcq'
            ? `<div class="rd-mcq-opts">${q.options.map((o) => `<label class="rd-opt-label"><input type="radio" name="ls-${unit.id}-${qi}" value="${o[0]}" /> ${escapeHtml(o)}</label>`).join('')}</div>`
            : `<input type="text" class="dic-input" data-ls-fill="${qi}" placeholder="边听边输入答案词 / 数字" autocomplete="off" spellcheck="false" />`;
          return `
            <div class="rd-q-card" data-ls-qcard="${qi}">
              <div class="rd-q-text">${escapeHtml(q.text)}</div>
              ${inpHtml}
              <div class="rd-explain hidden" data-ls-exp="${qi}"></div>
            </div>
          `;
        })
        .join('');
    }

    sel.addEventListener('change', renderListening);

    document.getElementById('lsPlayAllBtn').addEventListener('click', () => {
      stopListeningAudio();
      playQueueActive = true;
      const unit = LESSONS.LISTENING_UNITS[Number(sel.value)];
      speakLine(unit, 0, true);
    });

    document.getElementById('lsStopBtn').addEventListener('click', stopListeningAudio);

    document.getElementById('lsToggleScriptBtn').addEventListener('click', () => {
      const panel = document.getElementById('lsScriptPanel');
      const nowHidden = panel.classList.toggle('hidden');
      document.querySelector('.ls-grid').classList.toggle('with-script', !nowHidden);
    });

    document.getElementById('lsScriptLines').addEventListener('click', (e) => {
      const lineEl = e.target.closest('[data-ls-line]');
      if (!lineEl) return;
      stopListeningAudio();
      const unit = LESSONS.LISTENING_UNITS[Number(sel.value)];
      speakLine(unit, Number(lineEl.dataset.lsLine), false);
    });

    document.getElementById('lsSubmitBtn').addEventListener('click', () => {
      stopListeningAudio();
      const unit = LESSONS.LISTENING_UNITS[Number(sel.value)];
      let ok = 0;
      unit.questions.forEach((q, qi) => {
        const card = document.querySelector(`[data-ls-qcard="${qi}"]`);
        const exp = document.querySelector(`[data-ls-exp="${qi}"]`);
        let ans = '';
        if (q.type === 'mcq') {
          const chk = document.querySelector(`input[name="ls-${unit.id}-${qi}"]:checked`);
          ans = chk ? chk.value.trim().toLowerCase() : '';
        } else {
          const inp = document.querySelector(`[data-ls-fill="${qi}"]`);
          ans = inp ? inp.value.trim().toLowerCase() : '';
        }
        const isOk = ans === q.answer.toLowerCase();
        if (isOk) ok++;
        card.classList.remove('correct', 'wrong');
        card.classList.add(isOk ? 'correct' : 'wrong');
        exp.classList.remove('hidden');
        exp.innerHTML = `${isOk ? '✓ 正确' : `✗ 正确答案：<strong>${escapeHtml(q.answer)}</strong>`}<br/>${escapeHtml(q.explain)}`;
      });

      document.getElementById('lsScriptPanel').classList.remove('hidden');
      document.querySelector('.ls-grid').classList.add('with-script');
      document.getElementById('lsFeedback').innerHTML =
        `<div class="fb-box ${ok >= Math.ceil(unit.questions.length * 0.7) ? 'fb-ok' : 'fb-err'}">本套听力答对 <strong>${ok} / ${unit.questions.length}</strong> 题！右侧精听原文已展开，点击任意一句即可单句反复精听。</div>`;

      if (!state.completedLessons[unit.id]) {
        state.completedLessons[unit.id] = true;
        grantRewardPoints(30, 30, `🎧 完成站内听力精听「${unit.part}」`);
        launchConfetti();
        saveState();
        renderHeaderAndKpis();
      }
    });

    document.getElementById('lsResetBtn').addEventListener('click', renderListening);
    renderListening();
  }

  // Module 3: 120 Core Paraphrase Vocab Flashcards
  function setupVocabFlashcards() {
    const sel = document.getElementById('vcDeckSelect');
    sel.innerHTML = LESSONS.VOCAB_DECKS.map((d, i) => `<option value="${i}">${escapeHtml(d.title)}</option>`).join('');

    let vcIdx = 0;
    let reviewOnly = false;
    let flipped = false;

    function getActiveCards() {
      const deck = LESSONS.VOCAB_DECKS[Number(sel.value)];
      if (!reviewOnly) return deck.cards;
      const unmastered = deck.cards.filter((c) => !state.masteredVocab[`${deck.id}::${c.word}`]);
      return unmastered.length ? unmastered : deck.cards;
    }

    function renderCard() {
      const deck = LESSONS.VOCAB_DECKS[Number(sel.value)];
      const cards = getActiveCards();
      if (vcIdx >= cards.length) vcIdx = 0;
      if (vcIdx < 0) vcIdx = cards.length - 1;
      const card = cards[vcIdx];
      const masteredCount = deck.cards.filter((c) => state.masteredVocab[`${deck.id}::${c.word}`]).length;

      document.getElementById('vcProgressBadge').textContent = `${vcIdx + 1} / ${cards.length}`;
      document.getElementById('vcMasteredBadge').textContent = `已掌握 ${masteredCount}/${deck.cards.length}`;
      document.getElementById('vcPos').textContent = card.pos;
      document.getElementById('vcWord').textContent = card.word;
      document.getElementById('vcZh').textContent = card.zh;
      document.getElementById('vcSyn').textContent = card.syn;
      document.getElementById('vcEx').textContent = `例句：${card.ex}`;

      document.getElementById('vcBack').classList.toggle('hidden', !flipped);
      document.getElementById('vcTapHint').classList.toggle('hidden', flipped);
    }

    sel.addEventListener('change', () => { vcIdx = 0; flipped = false; renderCard(); });

    document.getElementById('vcCard').addEventListener('click', (e) => {
      if (e.target.closest('#vcSpeakBtn')) return;
      flipped = !flipped;
      renderCard();
    });

    document.getElementById('vcSpeakBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const cards = getActiveCards();
      if (cards[vcIdx]) speakText(cards[vcIdx].word, 'en-GB', 0.9);
    });

    document.getElementById('vcPrevBtn').addEventListener('click', () => { vcIdx--; flipped = false; renderCard(); });
    document.getElementById('vcNextBtn').addEventListener('click', () => { vcIdx++; flipped = false; renderCard(); });

    document.getElementById('vcAgainBtn').addEventListener('click', () => {
      const deck = LESSONS.VOCAB_DECKS[Number(sel.value)];
      const card = getActiveCards()[vcIdx];
      delete state.masteredVocab[`${deck.id}::${card.word}`];
      saveState();
      vcIdx++;
      flipped = false;
      renderCard();
    });

    document.getElementById('vcKnowBtn').addEventListener('click', () => {
      const deck = LESSONS.VOCAB_DECKS[Number(sel.value)];
      const card = getActiveCards()[vcIdx];
      const key = `${deck.id}::${card.word}`;
      if (!state.masteredVocab[key]) {
        state.masteredVocab[key] = true;
        grantRewardPoints(5, 5, `🧠 掌握核心词「${card.word}」`);
      }
      saveState();
      renderHeaderAndKpis();
      vcIdx++;
      flipped = false;
      renderCard();
    });

    document.getElementById('vcReviewOnlyBtn').addEventListener('click', (e) => {
      reviewOnly = !reviewOnly;
      e.target.textContent = reviewOnly ? '显示全部 20 词' : '只刷未掌握词';
      vcIdx = 0;
      flipped = false;
      renderCard();
    });

    document.getElementById('vcResetDeckBtn').addEventListener('click', () => {
      const deck = LESSONS.VOCAB_DECKS[Number(sel.value)];
      deck.cards.forEach((c) => delete state.masteredVocab[`${deck.id}::${c.word}`]);
      saveState();
      vcIdx = 0;
      flipped = false;
      renderCard();
      showToast('已重置本词包掌握记录');
    });

    renderCard();
  }

  // Module 6: Listening Dictation Studio (+ Auto Mistake Book!)
  function setupDictationStudio() {
    const sel = document.getElementById('dicSetSelect');
    let currentFocusIdx = 0;

    function getAllSets() {
      const base = DATA.DICTATION_SETS.slice();
      if (state.wrongDictationWords && state.wrongDictationWords.length) {
        base.unshift({
          id: 'dic-mistakes',
          title: `⭐ 我的专属错词本（待清零 ${state.wrongDictationWords.length} 词）`,
          words: state.wrongDictationWords
        });
      }
      return base;
    }

    function populateDicSelect(keepId) {
      const sets = getAllSets();
      sel.innerHTML = sets.map((s, i) => `<option value="${i}" data-set-id="${s.id}">${escapeHtml(s.title)}</option>`).join('');
      if (keepId) {
        const idx = sets.findIndex((s) => s.id === keepId);
        if (idx >= 0) sel.value = String(idx);
      }
    }

    function getAccent() {
      return document.getElementById('dicAccentSelect').value || 'en-GB';
    }

    function renderDic() {
      const sets = getAllSets();
      const set = sets[Number(sel.value)] || sets[0];
      currentFocusIdx = 0;
      document.getElementById('dicFeedback').innerHTML = '';
      document.getElementById('dicGrid').innerHTML = set.words
        .map(
          (w, i) => `
          <div class="dic-row" data-dic-row="${i}">
            <button type="button" class="dic-play-btn" data-dic-play="${i}" title="播放第 ${i + 1} 词">🔊</button>
            <div class="dic-input-wrap">
              <input type="text" class="dic-input" data-dic-idx="${i}" placeholder="第 ${i + 1} 词 (${w.part}) — 听音拼写" autocomplete="off" spellcheck="false" />
              <div class="dic-ans-hint hidden" data-dic-hint="${i}"><strong>${escapeHtml(w.word)}</strong> · ${escapeHtml(w.meaning)}</div>
            </div>
          </div>
        `
        )
        .join('');
    }

    populateDicSelect();
    sel.addEventListener('change', renderDic);

    document.getElementById('dicGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dic-play]');
      if (!btn) return;
      const idx = Number(btn.dataset.dicPlay);
      currentFocusIdx = idx;
      const set = getAllSets()[Number(sel.value)];
      speakText(set.words[idx].word, getAccent(), 0.9);
      const inp = document.querySelector(`.dic-input[data-dic-idx="${idx}"]`);
      if (inp) inp.focus();
    });

    document.getElementById('dicGrid').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const inp = e.target.closest('.dic-input');
      if (!inp) return;
      e.preventDefault();
      const set = getAllSets()[Number(sel.value)];
      const next = Number(inp.dataset.dicIdx) + 1;
      if (next < set.words.length) {
        currentFocusIdx = next;
        const nextInp = document.querySelector(`.dic-input[data-dic-idx="${next}"]`);
        if (nextInp) nextInp.focus();
        speakText(set.words[next].word, getAccent(), 0.9);
      }
    });

    document.getElementById('dicPlayCurrentBtn').addEventListener('click', () => {
      const set = getAllSets()[Number(sel.value)];
      speakText(set.words[currentFocusIdx].word, getAccent(), 0.9);
    });

    document.getElementById('dicCheckAllBtn').addEventListener('click', () => {
      const sets = getAllSets();
      const set = sets[Number(sel.value)];
      let ok = 0;
      const wrongList = [];
      if (!state.wrongDictationWords) state.wrongDictationWords = [];

      set.words.forEach((w, i) => {
        const inp = document.querySelector(`.dic-input[data-dic-idx="${i}"]`);
        const row = document.querySelector(`[data-dic-row="${i}"]`);
        const hint = document.querySelector(`[data-dic-hint="${i}"]`);
        row.classList.remove('correct', 'wrong');
        hint.classList.remove('hidden');
        if (inp.value.trim().toLowerCase() === w.word.toLowerCase()) {
          ok++;
          row.classList.add('correct');
          if (set.id === 'dic-mistakes') {
            state.wrongDictationWords = state.wrongDictationWords.filter((x) => x.word.toLowerCase() !== w.word.toLowerCase());
          }
        } else {
          row.classList.add('wrong');
          wrongList.push(w.word);
          if (!state.wrongDictationWords.some((x) => x.word.toLowerCase() === w.word.toLowerCase())) {
            state.wrongDictationWords.push({ ...w });
          }
        }
      });

      saveState();
      populateDicSelect(set.id);
      const fb = document.getElementById('dicFeedback');
      fb.innerHTML = ok === set.words.length
        ? `<div class="fb-box fb-ok">🎉 全对（${ok}/${set.words.length}）！这组雅思听力拼写陷阱彻底拿下了！</div>`
        : `<div class="fb-box fb-err">答对 <strong>${ok}/${set.words.length}</strong> 词。拼错的 <strong>${wrongList.length}</strong> 个词已自动加入下拉列表顶部「⭐ 我的专属错词本」，下次可以直接专门重测！</div>`;
    });

    document.getElementById('dicShowAnsBtn').addEventListener('click', () => {
      document.querySelectorAll('[data-dic-hint]').forEach((h) => h.classList.remove('hidden'));
    });

    document.getElementById('dicResetBtn').addEventListener('click', renderDic);
    renderDic();
  }

  // Module 5: 2026 Speaking Coach (Model Answers + Audio Read-Aloud + 1m/2m Timer)
  function setupSpeakingStudio() {
    const sp1Sel = document.getElementById('sp1Select');
    sp1Sel.innerHTML = LESSONS.SPEAKING_2026.part1.map((p, i) => `<option value="${i}">${escapeHtml(p.topic)}</option>`).join('');

    function renderSp1() {
      const p = LESSONS.SPEAKING_2026.part1[Number(sp1Sel.value)];
      document.getElementById('sp1List').innerHTML = p.items
        .map(
          (it, idx) => `
          <div class="sp1-item">
            <div class="sp1-q">
              <span>${idx + 1}. ${escapeHtml(it.q)}</span>
              <button type="button" class="btn btn-ghost btn-sm" data-sp1-play="${idx}" title="听示范回答">🔊 示范</button>
            </div>
            <div class="sp1-a"><strong>Band 7.0 参考：</strong>${escapeHtml(it.a)}</div>
          </div>
        `
        )
        .join('');
    }
    sp1Sel.addEventListener('change', renderSp1);

    document.getElementById('sp1List').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sp1-play]');
      if (!btn) return;
      const p = LESSONS.SPEAKING_2026.part1[Number(sp1Sel.value)];
      speakText(p.items[Number(btn.dataset.sp1Play)].a, 'en-GB', 0.95);
    });

    document.getElementById('sp1ReadBtn').addEventListener('click', () => {
      const p = LESSONS.SPEAKING_2026.part1[Number(sp1Sel.value)];
      const rand = p.items[Math.floor(Math.random() * p.items.length)];
      speakText(rand.q, 'en-GB', 0.95);
      showToast(`考官提问：${rand.q}`);
    });
    renderSp1();

    const sp2Sel = document.getElementById('sp2Select');
    sp2Sel.innerHTML = LESSONS.SPEAKING_2026.part2
      .map((c, i) => `<option value="${i}">题卡 ${i + 1} · ${escapeHtml(c.category)}</option>`)
      .join('');

    function renderSp2() {
      const c = LESSONS.SPEAKING_2026.part2[Number(sp2Sel.value)];
      document.getElementById('sp2CatBadge').textContent = c.category;
      document.getElementById('sp2CueCard').innerHTML = `
        <strong>${escapeHtml(c.title)}</strong>
        <div class="small-muted" style="margin-bottom:5px;">You should say:</div>
        <ul>${c.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
      `;
      document.getElementById('sp2StoryHint').textContent = `💡 CS 串题建议：${c.storyHint}`;
      document.getElementById('sp2ModelBox').textContent = c.modelAnswer;
      document.getElementById('sp2ModelBox').classList.add('hidden');
      document.getElementById('sp3List').innerHTML = c.part3
        .map((item) => `<li><strong>${escapeHtml(item.q)}</strong><br/><span class="small-muted">思路：${escapeHtml(item.tip)}</span></li>`)
        .join('');
    }
    sp2Sel.addEventListener('change', renderSp2);
    renderSp2();

    let spModelReading = false;
    document.getElementById('sp2ToggleModelBtn').addEventListener('click', () => {
      document.getElementById('sp2ModelBox').classList.toggle('hidden');
    });
    document.getElementById('sp2PlayModelBtn').addEventListener('click', () => {
      const btn = document.getElementById('sp2PlayModelBtn');
      if (spModelReading) {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        spModelReading = false;
        btn.textContent = '🔊 朗读示范稿跟读';
        return;
      }
      const c = LESSONS.SPEAKING_2026.part2[Number(sp2Sel.value)];
      if (!('speechSynthesis' in window)) {
        showToast('当前浏览器不支持朗读');
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(c.modelAnswer);
      u.lang = 'en-GB';
      u.rate = 0.94;
      spModelReading = true;
      btn.textContent = '⏹ 停止朗读';
      u.onend = u.onerror = () => {
        spModelReading = false;
        btn.textContent = '🔊 朗读示范稿跟读';
      };
      window.speechSynthesis.speak(u);
    });

    let spTimer = null;
    let spRemain = 60;
    let mediaRec = null;
    let mediaStream = null;
    let chunks = [];

    function stopSpeakingAll() {
      if (spTimer) { clearInterval(spTimer); spTimer = null; }
      if (mediaRec && mediaRec.state === 'recording') mediaRec.stop();
      if (mediaStream) { mediaStream.getTracks().forEach((tr) => tr.stop()); mediaStream = null; }
      if (spModelReading) {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        spModelReading = false;
        const pBtn = document.getElementById('sp2PlayModelBtn');
        if (pBtn) pBtn.textContent = '🔊 朗读示范稿跟读';
      }
      document.getElementById('sp2StageLabel').textContent = '待开始';
    }
    stopSpeakingExternal = stopSpeakingAll;

    async function startSpeakRecordingIfChecked() {
      if (!document.getElementById('sp2EnableRec').checked) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        mediaRec = new MediaRecorder(mediaStream);
        mediaRec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
        mediaRec.onstop = () => {
          const url = URL.createObjectURL(new Blob(chunks, { type: 'audio/webm' }));
          document.getElementById('sp2AudioBox').innerHTML = `<audio controls src="${url}" style="width:100%;margin-top:8px;"></audio>`;
        };
        mediaRec.start();
      } catch (_) {
        showToast('未获得麦克风权限，已按纯计时模式进行');
      }
    }

    function runSp2Speak() {
      stopSpeakingAll();
      spRemain = 120;
      document.getElementById('sp2StageLabel').textContent = '作答中 (2m)';
      document.getElementById('sp2TimerNum').textContent = '02:00';
      startSpeakRecordingIfChecked();
      playChime();
      spTimer = setInterval(() => {
        spRemain--;
        document.getElementById('sp2TimerNum').textContent = formatMMSS(spRemain);
        if (spRemain <= 0) {
          stopSpeakingAll();
          playChime();
          showToast('🎙️ 2 分钟时间到！可回听录音或点开示范稿对比表达');
        }
      }, 1000);
    }

    document.getElementById('sp2PrepBtn').addEventListener('click', () => {
      stopSpeakingAll();
      spRemain = 60;
      document.getElementById('sp2StageLabel').textContent = '准备中 (1m)';
      document.getElementById('sp2TimerNum').textContent = '01:00';
      spTimer = setInterval(() => {
        spRemain--;
        document.getElementById('sp2TimerNum').textContent = formatMMSS(spRemain);
        if (spRemain <= 0) {
          showToast('1 分钟准备结束，自动进入 2 分钟作答！');
          runSp2Speak();
        }
      }, 1000);
    });

    document.getElementById('sp2SpeakBtn').addEventListener('click', runSp2Speak);
    document.getElementById('sp2StopBtn').addEventListener('click', () => {
      stopSpeakingAll();
      document.getElementById('sp2TimerNum').textContent = '01:00';
    });
  }

  // Module 4: Writing Academy (Band 7.0 Model Essay + Sentence Upgrades + Timed Editor)
  function setupWritingStudio() {
    const sel = document.getElementById('wrPromptSelect');
    const ta = document.getElementById('wrTextarea');
    sel.innerHTML = LESSONS.WRITING_LESSONS.map((p, i) => `<option value="${i}">${escapeHtml(p.type)} · ${escapeHtml(p.title)}</option>`).join('');

    let wrTimer = null;
    let wrRemain = 2400;

    function updateWordCount() {
      const p = LESSONS.WRITING_LESSONS[Number(sel.value)];
      const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      const el = document.getElementById('wrWordCount');
      el.textContent = words;
      el.style.color = words >= p.minWords ? 'var(--success)' : 'var(--text)';
    }

    function stopWrTimer() {
      if (wrTimer) { clearInterval(wrTimer); wrTimer = null; }
      document.getElementById('wrTimerStartBtn').textContent = '开始限时写作';
    }

    function renderWriting() {
      stopWrTimer();
      const p = LESSONS.WRITING_LESSONS[Number(sel.value)];
      wrRemain = p.mins * 60;
      document.getElementById('wrTimerReadout').textContent = formatMMSS(wrRemain);
      document.getElementById('wrPromptCard').textContent = p.prompt;
      document.getElementById('wrOutlineCard').textContent = p.outline;
      document.getElementById('wrOutlineCard').classList.add('hidden');

      document.getElementById('wrModelCard').innerHTML = p.modelEssay
        .map(
          (m) => `
          <div class="wr-model-para">
            <strong>${escapeHtml(m.para)}</strong>
            <div class="wr-model-en">${escapeHtml(m.en)}</div>
            <div class="wr-model-cn">💡 ${escapeHtml(m.cn)}</div>
          </div>
        `
        )
        .join('');
      document.getElementById('wrModelCard').classList.add('hidden');

      document.getElementById('wrUpgradeCard').innerHTML = p.upgrades
        .map(
          (u) => `
          <div class="wr-up-item">
            <div class="wr-up-bad">${escapeHtml(u.bad)}</div>
            <div class="wr-up-good">✓ 6.5–7.0 升级：${escapeHtml(u.good)}</div>
            <div class="small-muted" style="margin-top:4px;">解析：${escapeHtml(u.why)}</div>
          </div>
        `
        )
        .join('');
      document.getElementById('wrUpgradeCard').classList.add('hidden');

      document.getElementById('wrWordTarget').textContent = `（至少 ${p.minWords} 词 · 建议 ${p.minWords + 20}–${p.minWords + 50} 词）`;
      ta.value = state.writingDrafts[p.id] || '';
      updateWordCount();
    }

    sel.addEventListener('change', renderWriting);

    ta.addEventListener('input', () => {
      const p = LESSONS.WRITING_LESSONS[Number(sel.value)];
      state.writingDrafts[p.id] = ta.value;
      saveState();
      updateWordCount();
      document.getElementById('wrSaveHint').textContent = '草稿已自动保存 ✓';
    });

    document.getElementById('wrToggleOutlineBtn').addEventListener('click', () => {
      document.getElementById('wrOutlineCard').classList.toggle('hidden');
    });
    document.getElementById('wrToggleModelBtn').addEventListener('click', () => {
      document.getElementById('wrModelCard').classList.toggle('hidden');
    });
    document.getElementById('wrToggleUpgradeBtn').addEventListener('click', () => {
      document.getElementById('wrUpgradeCard').classList.toggle('hidden');
    });

    document.getElementById('wrTimerStartBtn').addEventListener('click', () => {
      if (wrTimer) {
        stopWrTimer();
      } else {
        document.getElementById('wrTimerStartBtn').textContent = '暂停计时';
        wrTimer = setInterval(() => {
          wrRemain--;
          document.getElementById('wrTimerReadout').textContent = formatMMSS(wrRemain);
          if (wrRemain <= 0) {
            stopWrTimer();
            playChime();
            showToast('⏰ 写作时间到！请对照 Band 7.0 范文和自查表修改');
          }
        }, 1000);
      }
    });

    document.getElementById('wrTimerResetBtn').addEventListener('click', () => {
      const p = LESSONS.WRITING_LESSONS[Number(sel.value)];
      stopWrTimer();
      wrRemain = p.mins * 60;
      document.getElementById('wrTimerReadout').textContent = formatMMSS(wrRemain);
    });

    renderWriting();
  }

  // ---------- Scores & Mock Chart ----------
  function updateCalculator() {
    const L = Number(document.getElementById('calcL').value);
    const R = Number(document.getElementById('calcR').value);
    const W = Number(document.getElementById('calcW').value);
    const S = Number(document.getElementById('calcS').value);

    document.getElementById('calcLVal').textContent = L.toFixed(1);
    document.getElementById('calcRVal').textContent = R.toFixed(1);
    document.getElementById('calcWVal').textContent = W.toFixed(1);
    document.getElementById('calcSVal').textContent = S.toFixed(1);

    const exact = (L + R + W + S) / 4;
    const overall = ieltsRound(exact);
    const minSub = Math.min(L, R, W, S);

    document.getElementById('calcOverall').textContent = overall.toFixed(1);
    document.getElementById('calcExactAvg').textContent = `四科均分 ${exact.toFixed(2)}`;

    const checks = [
      { name: '港大 HKU CS (6.0 / 单项 5.5)', ok: overall >= 6.0 && minSub >= 5.5 },
      { name: '港中文 / 港科 / NTU CS (6.5 / 单项 5.5)', ok: overall >= 6.5 && minSub >= 5.5 },
      { name: '澳洲八大 CS & 签证 (6.5 / 单项 6.0)', ok: overall >= 6.5 && minSub >= 6.0 },
      { name: '英国 / 美国主流 QS100 CS (7.0 / 单项 6.5)', ok: overall >= 7.0 && minSub >= 6.5 }
    ];

    document.getElementById('calcSchoolChecks').innerHTML = checks
      .map((c) => `<div class="${c.ok ? 'school-ok' : 'school-no'}">${c.ok ? '✓ 已过线' : '○ 待冲刺'} · ${c.name}</div>`)
      .join('');
  }

  function renderScoreChart() {
    const box = document.getElementById('scoreChartBox');
    const logs = state.mockScores;
    if (!logs.length) {
      box.innerHTML = '<p class="small-muted">暂无记录，保存一次模考后将显示 5.0 → 6.5+ 提分曲线。</p>';
      return;
    }

    const W = 460, H = 175, padL = 36, padR = 18, padT = 18, padB = 28;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const minY = 4.0, maxY = 8.5;
    const mapY = (v) => padT + ((maxY - Math.max(minY, Math.min(maxY, v))) / (maxY - minY)) * plotH;
    const mapX = (i) => (logs.length === 1 ? padL + plotW / 2 : padL + (i / (logs.length - 1)) * plotW);

    const targetY = mapY(getTargetOverall());
    const grid = [4.5, 5.5, 6.5, 7.5, 8.5]
      .map((g) => `<line x1="${padL}" y1="${mapY(g)}" x2="${W - padR}" y2="${mapY(g)}" stroke="var(--border)" stroke-width="1" /><text x="${padL - 8}" y="${mapY(g) + 4}" text-anchor="end" font-size="10.5" fill="var(--text-soft)">${g.toFixed(1)}</text>`)
      .join('');

    const pts = logs.map((m, i) => `${mapX(i)},${mapY(m.overall)}`).join(' ');
    const dots = logs
      .map((m, i) => `
        <circle cx="${mapX(i)}" cy="${mapY(m.overall)}" r="5" fill="var(--primary)" stroke="var(--surface)" stroke-width="2" />
        <text x="${mapX(i)}" y="${mapY(m.overall) - 9}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">${m.overall.toFixed(1)}</text>
        <text x="${mapX(i)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--text-soft)">${escapeHtml(m.label.slice(0, 7))}</text>
      `)
      .join('');

    box.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" aria-label="雅思提分曲线">
        ${grid}
        <line x1="${padL}" y1="${targetY}" x2="${W - padR}" y2="${targetY}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="${W - padR}" y="${targetY - 5}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent)">目标 ${getTargetOverall().toFixed(1)}</text>
        ${logs.length > 1 ? `<polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points="${pts}" />` : ''}
        ${dots}
      </svg>
    `;
  }

  function renderScoresTab() {
    updateCalculator();
    renderScoreChart();
    const tbody = document.getElementById('mockLogBody');
    tbody.innerHTML = state.mockScores.length
      ? state.mockScores
          .map(
            (m) => `
          <tr>
            <td><strong>${escapeHtml(m.label)}</strong></td>
            <td>${escapeHtml(m.date)}</td>
            <td>${m.L.toFixed(1)}</td>
            <td>${m.R.toFixed(1)}</td>
            <td>${m.W.toFixed(1)}</td>
            <td>${m.S.toFixed(1)}</td>
            <td><strong style="color:var(--primary)">${m.overall.toFixed(1)}</strong></td>
            <td><button class="btn btn-ghost btn-sm" data-del-mock="${m.id}">删除</button></td>
          </tr>`
          )
          .join('')
      : '<tr><td colspan="8" class="small-muted" style="text-align:center;">暂无记录</td></tr>';
  }

  // ---------- Settings Tab ----------
  function populateTargetSelects() {
    ['setTargetL', 'setTargetR', 'setTargetW', 'setTargetS'].forEach((id) => {
      const sel = document.getElementById(id);
      if (sel.options.length) return;
      for (let v = 9.0; v >= 4.5; v -= 0.5) {
        const opt = document.createElement('option');
        opt.value = v.toFixed(1);
        opt.textContent = v.toFixed(1);
        sel.appendChild(opt);
      }
    });
  }

  function renderSettingsTab() {
    populateTargetSelects();
    document.getElementById('setPlanName').value = state.settings.planName;
    document.getElementById('setStartDate').value = state.settings.startDate;
    document.getElementById('setExamDate').value = state.settings.examDate || '';
    document.getElementById('setTargetL').value = Number(state.settings.targets.L).toFixed(1);
    document.getElementById('setTargetR').value = Number(state.settings.targets.R).toFixed(1);
    document.getElementById('setTargetW').value = Number(state.settings.targets.W).toFixed(1);
    document.getElementById('setTargetS').value = Number(state.settings.targets.S).toFixed(1);

    const cur = state.settings.targets;
    document.getElementById('targetPresetCards').innerHTML = DATA.PRESETS.map((p) => {
      const active =
        Number(cur.L) === p.targets.L &&
        Number(cur.R) === p.targets.R &&
        Number(cur.W) === p.targets.W &&
        Number(cur.S) === p.targets.S;
      return `
        <button type="button" class="preset-card ${active ? 'active' : ''}" data-preset-id="${p.id}">
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(p.desc)}（L ${p.targets.L} · R ${p.targets.R} · W ${p.targets.W} · S ${p.targets.S}）</span>
        </button>
      `;
    }).join('');
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('quickGoCamBtn').addEventListener('click', () => switchTab('cambridge'));
    document.getElementById('quickGoPracticeBtn').addEventListener('click', () => switchTab('practice'));
    document.getElementById('headerLevelPill').addEventListener('click', () => switchTab('rewards'));
    document.getElementById('headerCoinPill').addEventListener('click', () => switchTab('rewards'));
    document.getElementById('headerFreezePill').addEventListener('click', () => switchTab('rewards'));

    document.getElementById('toggleSingleFocusBtn').addEventListener('click', () => {
      state.gamification.singleFocusMode = !state.gamification.singleFocusMode;
      saveState();
      renderSingleFocusMode(state.activeDay);
    });
    document.getElementById('exitSingleFocusBtn').addEventListener('click', () => {
      state.gamification.singleFocusMode = false;
      saveState();
      renderSingleFocusMode(state.activeDay);
    });
    document.getElementById('singleFocusBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sf-complete]');
      if (!btn) return;
      const tid = btn.dataset.sfComplete;
      state.completedTasks[tid] = true;
      if (!state.gamification.awardedTasks[tid]) {
        state.gamification.awardedTasks[tid] = true;
        grantRewardPoints(20, 20, '✓ 完成 1 小步');
      }
      if (getDayCompletion(state.activeDay).isComplete && !state.gamification.awardedFullDays[state.activeDay]) {
        state.gamification.awardedFullDays[state.activeDay] = true;
        grantRewardPoints(50, 50, `🎉 Day ${state.activeDay} 全部通关`);
        launchConfetti();
      }
      playChime();
      saveState();
      renderActiveDay();
    });

    document.getElementById('useFreezeBtn').addEventListener('click', () => {
      const g = state.gamification;
      const d = state.activeDay;
      if (g.frozenDays[d]) return;
      if (g.freezeCards <= 0) {
        showToast('冰冻卡已用完！连续打卡 7 天可再获赠 1 张，或先用「2 分钟启动」保连胜');
        return;
      }
      if (!confirm(`确定消耗 1 张冰冻卡保护 Day ${d} 的连胜吗？（当前剩余 ${g.freezeCards} 张）`)) return;
      g.freezeCards -= 1;
      g.frozenDays[d] = true;
      saveState();
      renderActiveDay();
      showToast(`🧊 Day ${d} 已冰冻保护！放心休息，连胜不会断`);
    });

    document.getElementById('addRewardForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('newRewardTitle').value.trim();
      const cost = Math.max(20, Number(document.getElementById('newRewardCost').value) || 100);
      if (!title) return;
      state.gamification.rewards.push({ id: `rw-${Date.now()}`, icon: '🎁', title, cost, desc: '自定义现实奖励' });
      document.getElementById('newRewardTitle').value = '';
      saveState();
      renderRewardsTab();
      showToast(`已将「${title}」加入奖励柜`);
    });

    document.getElementById('rewardShopGrid').addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-reward]');
      if (del) {
        state.gamification.rewards = state.gamification.rewards.filter((r) => r.id !== del.dataset.delReward);
        saveState();
        renderRewardsTab();
        return;
      }
      const btn = e.target.closest('[data-redeem-id]');
      if (!btn) return;
      const rw = state.gamification.rewards.find((r) => r.id === btn.dataset.redeemId);
      if (!rw || state.gamification.coins < rw.cost) return;
      if (!confirm(`确定花 ${rw.cost} 学习币兑换「${rw.title}」吗？兑完就光明正大享受吧！`)) return;
      state.gamification.coins -= rw.cost;
      state.gamification.redeemLog.push({ title: rw.title, cost: rw.cost, date: todayISO() });
      checkAchievements();
      saveState();
      launchConfetti();
      playChime();
      renderRewardsTab();
      renderHeaderAndKpis();
      showToast(`🎉 兑换成功！快去享受：${rw.title}`);
    });

    // Day nav
    document.getElementById('prevDayBtn').addEventListener('click', () => {
      if (state.activeDay > 1) { state.activeDay--; saveState(); renderActiveDay(); }
    });
    document.getElementById('nextDayBtn').addEventListener('click', () => {
      if (state.activeDay < TOTAL_DAYS) { state.activeDay++; saveState(); renderActiveDay(); }
    });
    document.getElementById('jumpTodayBtn').addEventListener('click', () => {
      state.activeDay = getScheduledTodayDayNum();
      saveState();
      renderActiveDay();
      showToast(`已跳转到今天对应的 Day ${state.activeDay}`);
    });
    document.getElementById('weekJumpSelect').addEventListener('change', (e) => {
      state.activeDay = (Number(e.target.value) - 1) * 7 + 1;
      saveState();
      renderActiveDay();
    });
    document.getElementById('dayJumpSelect').addEventListener('change', (e) => {
      state.activeDay = Number(e.target.value);
      saveState();
      renderActiveDay();
    });

    // Checkboxes & custom tasks
    document.getElementById('tab-today').addEventListener('change', (e) => {
      const chk = e.target.closest('input[type="checkbox"][data-task-id]');
      if (!chk) return;
      const tid = chk.dataset.taskId;
      if (chk.checked) {
        state.completedTasks[tid] = true;
        if (!state.gamification.awardedTasks[tid]) {
          state.gamification.awardedTasks[tid] = true;
          grantRewardPoints(20, 20, '✓ 任务完成');
        }
      } else {
        delete state.completedTasks[tid];
      }
      if (getDayCompletion(state.activeDay).isComplete && chk.checked) {
        if (!state.gamification.awardedFullDays[state.activeDay]) {
          state.gamification.awardedFullDays[state.activeDay] = true;
          grantRewardPoints(50, 50, `🎉 Day ${state.activeDay} 全部完成！额外奖励`);
        }
        launchConfetti();
        playChime();
      }
      saveState();
      renderActiveDay();
    });

    document.getElementById('tab-today').addEventListener('click', (e) => {
      const goBtn = e.target.closest('[data-go-drill]');
      if (goBtn) {
        openPracticeModule(goBtn.dataset.goDrill, goBtn.dataset.goIndex);
        return;
      }
      const del = e.target.closest('[data-del-custom]');
      if (!del) return;
      const d = Number(del.dataset.day);
      state.customTasks[d] = (state.customTasks[d] || []).filter((t) => t.id !== del.dataset.delCustom);
      delete state.completedTasks[del.dataset.delCustom];
      saveState();
      renderActiveDay();
    });

    document.getElementById('completeDayBtn').addEventListener('click', () => {
      const { all } = getDayTasks(state.activeDay);
      if (getDayCompletion(state.activeDay).isComplete) {
        all.forEach((t) => delete state.completedTasks[t.id]);
        showToast(`已撤销 Day ${state.activeDay} 打卡`);
      } else {
        let addedTasks = 0;
        all.forEach((t) => {
          state.completedTasks[t.id] = true;
          if (!state.gamification.awardedTasks[t.id]) {
            state.gamification.awardedTasks[t.id] = true;
            addedTasks++;
          }
        });
        let bonus = addedTasks * 20;
        if (!state.gamification.awardedFullDays[state.activeDay]) {
          state.gamification.awardedFullDays[state.activeDay] = true;
          bonus += 50;
        }
        if (bonus > 0) grantRewardPoints(bonus, bonus, `🎉 Day ${state.activeDay} 打卡成功`);
        launchConfetti();
        playChime();
      }
      saveState();
      renderActiveDay();
    });

    document.getElementById('addCustomTaskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('customTaskInput');
      const mins = Number(document.getElementById('customTaskMins').value) || 15;
      if (!inp.value.trim()) return;
      const d = state.activeDay;
      if (!state.customTasks[d]) state.customTasks[d] = [];
      state.customTasks[d].push({ id: `c-${d}-${Date.now()}`, text: inp.value.trim(), mins, tag: '自定义' });
      inp.value = '';
      saveState();
      renderActiveDay();
    });

    document.getElementById('dayNoteTextarea').addEventListener('input', (e) => {
      state.notes[state.activeDay] = e.target.value;
      saveState();
      document.getElementById('noteSaveHint').textContent = '已自动保存 ✓';
    });

    // Roadmap filters & click jump
    document.querySelectorAll('.phase-filter-bar .filter-pill').forEach((p) => {
      p.addEventListener('click', () => {
        document.querySelectorAll('.phase-filter-bar .filter-pill').forEach((x) => x.classList.remove('active'));
        p.classList.add('active');
        roadmapPhaseFilter = p.dataset.phase;
        renderRoadmap();
      });
    });

    document.getElementById('tab-roadmap').addEventListener('click', (e) => {
      const el = e.target.closest('[data-jump-day]');
      if (!el) return;
      state.activeDay = Number(el.dataset.jumpDay);
      saveState();
      renderActiveDay();
      switchTab('today');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Cambridge 14-20 book filter & live score entry
    document.getElementById('camBookFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-book]');
      if (!btn) return;
      document.querySelectorAll('#camBookFilter .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      camBookFilter = btn.dataset.book;
      renderCambridgeTab();
    });

    function handleCamUpdate(e) {
      const tr = e.target.closest('tr[data-cam-id]');
      if (!tr) return;
      const id = tr.dataset.camId;
      const field = e.target.dataset.camField;
      if (!field) return;
      if (!state.cambridgeLog[id]) state.cambridgeLog[id] = { lRaw: '', rRaw: '', w1: false, w2: false, note: '' };

      if (field === 'w1' || field === 'w2') {
        state.cambridgeLog[id][field] = e.target.checked;
      } else if (field === 'lRaw' || field === 'rRaw') {
        let val = e.target.value;
        if (val !== '') {
          const n = Math.max(0, Math.min(40, Number(val)));
          val = String(n);
          e.target.value = val;
        }
        state.cambridgeLog[id][field] = val;
        if (field === 'lRaw') {
          const b = val !== '' ? DATA.rawToListeningBand(val) : null;
          document.querySelector(`[data-cam-lband="${id}"]`).innerHTML = bandPillHtml(b);
        } else {
          const b = val !== '' ? DATA.rawToReadingBand(val) : null;
          document.querySelector(`[data-cam-rband="${id}"]`).innerHTML = bandPillHtml(b);
        }
      } else {
        state.cambridgeLog[id][field] = e.target.value;
      }

      if ((field === 'lRaw' || field === 'rRaw') && e.target.value !== '' && !state.gamification.awardedCamTests[id]) {
        state.gamification.awardedCamTests[id] = true;
        grantRewardPoints(40, 40, '📘 剑雅真题录分奖励');
      } else {
        checkAchievements();
      }

      saveState();
      renderHeaderAndKpis();
      const camStats = getCambridgeStats();
      document.getElementById('camSummaryPills').innerHTML = `
        <span class="badge badge-phase">已刷 ${camStats.touchedTests} / 28 套</span>
        <span class="badge badge-cam">听力均分 ${camStats.avgL}</span>
        <span class="badge badge-cam">阅读均分 ${camStats.avgR}</span>
      `;
    }

    document.getElementById('cambridgeTableBody').addEventListener('input', handleCamUpdate);
    document.getElementById('cambridgeTableBody').addEventListener('change', handleCamUpdate);

    // Scores tab
    ['calcL', 'calcR', 'calcW', 'calcS'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateCalculator);
    });
    document.getElementById('mockDateInput').value = todayISO();

    document.getElementById('logMockForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const label = document.getElementById('mockLabelInput').value.trim();
      const date = document.getElementById('mockDateInput').value || todayISO();
      if (!label) return;
      const L = Number(document.getElementById('calcL').value);
      const R = Number(document.getElementById('calcR').value);
      const W = Number(document.getElementById('calcW').value);
      const S = Number(document.getElementById('calcS').value);
      const overall = ieltsRound((L + R + W + S) / 4);
      state.mockScores.push({ id: `m-${Date.now()}`, label, date, L, R, W, S, overall });
      saveState();
      document.getElementById('mockLabelInput').value = '';
      renderScoresTab();
      showToast(`已记录「${label}」雅思总分 ${overall.toFixed(1)}`);
    });

    document.getElementById('mockLogBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-mock]');
      if (!btn) return;
      state.mockScores = state.mockScores.filter((m) => m.id !== btn.dataset.delMock);
      saveState();
      renderScoresTab();
    });

    // Settings
    document.getElementById('targetPresetCards').addEventListener('click', (e) => {
      const card = e.target.closest('[data-preset-id]');
      if (!card) return;
      const p = DATA.PRESETS.find((x) => x.id === card.dataset.presetId);
      if (!p) return;
      document.getElementById('setTargetL').value = p.targets.L.toFixed(1);
      document.getElementById('setTargetR').value = p.targets.R.toFixed(1);
      document.getElementById('setTargetW').value = p.targets.W.toFixed(1);
      document.getElementById('setTargetS').value = p.targets.S.toFixed(1);
      document.querySelectorAll('.preset-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });

    document.getElementById('settingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.settings.planName = document.getElementById('setPlanName').value.trim() || '雅思 5.0 → 6.5 真题 16 周打卡计划';
      state.settings.startDate = document.getElementById('setStartDate').value || todayISO();
      state.settings.examDate = document.getElementById('setExamDate').value || '';
      state.settings.targets = {
        L: Number(document.getElementById('setTargetL').value),
        R: Number(document.getElementById('setTargetR').value),
        W: Number(document.getElementById('setTargetW').value),
        S: Number(document.getElementById('setTargetS').value)
      };
      saveState();
      renderActiveDay();
      renderSettingsTab();
      document.getElementById('settingsSavedMsg').textContent = '设置已保存 ✓';
      showToast('设置已保存，112 天日历已同步更新');
    });

    document.getElementById('exportDataBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ielts-65-backup-${todayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出完整 JSON 备份');
    });

    document.getElementById('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imp = JSON.parse(reader.result);
          if (!imp || typeof imp !== 'object' || !imp.settings) throw new Error('bad');
          state = { ...defaultState(), ...imp };
          saveState();
          applyTheme();
          renderActiveDay();
          renderCambridgeTab();
          renderScoresTab();
          renderSettingsTab();
          showToast('✓ 已成功恢复全部雅思备考数据');
        } catch (_) {
          showToast('文件格式不对，请选择本网站导出的 JSON 备份');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('startNewCycleBtn').addEventListener('click', () => {
      if (!confirm('开启新一轮 16 周打卡？\n将清空每日勾选并将 Day 1 设为今天，但保留你的剑雅分数记录和模考历史。')) return;
      state.completedTasks = {};
      state.activeDay = 1;
      state.settings.startDate = todayISO();
      saveState();
      renderActiveDay();
      showToast('已开启新一轮打卡！');
    });

    document.getElementById('hardResetBtn').addEventListener('click', () => {
      if (!confirm('确定彻底清空全部数据并恢复默认？此操作不可撤销。')) return;
      state = defaultState();
      saveState();
      applyTheme();
      renderActiveDay();
      renderCambridgeTab();
      renderScoresTab();
      renderSettingsTab();
      showToast('已恢复默认初始状态');
    });
  }

  // ---------- Native-Like App Auto-Updater & What's New Changelog ----------
  function compareSemver(a, b) {
    const pa = String(a || '0').split('.').map(Number);
    const pb = String(b || '0').split('.').map(Number);
    for (let i = 0; i < 3; i++) {
      const diff = (pa[i] || 0) - (pb[i] || 0);
      if (diff !== 0) return diff;
    }
    return 0;
  }

  function setupAppUpdater() {
    let remoteInfo = null;
    let swRegistration = null;

    document.getElementById('settingsCurVersion').textContent = `当前 v${APP_VERSION}`;
    document.getElementById('settingsRemoteVersion').textContent =
      location.protocol === 'http:' || location.protocol === 'https:' ? '线上版本：检测中...' : '本地离线模式';
    document.getElementById('clCurrentBadge').textContent = `当前版本 v${APP_VERSION}`;

    function renderChangelogList(entries, remoteVer) {
      const listEl = document.getElementById('changelogList');
      const items = entries && entries.length ? entries : FALLBACK_CHANGELOG;
      listEl.innerHTML = items
        .map((e, idx) => `
          <div class="cl-entry ${idx === 0 ? 'is-latest' : ''}">
            <div class="cl-entry-head">
              <div>
                <strong>v${escapeHtml(e.version)}</strong>
                ${e.tag ? `<span class="badge badge-phase" style="margin-left:6px;">${escapeHtml(e.tag)}</span>` : ''}
                ${remoteVer && e.version === remoteVer && compareSemver(remoteVer, APP_VERSION) > 0 ? '<span class="badge badge-cam" style="margin-left:4px;">🆕 可更新</span>' : ''}
              </div>
              <span class="small-muted">${escapeHtml(e.date || '')}</span>
            </div>
            <ul>${(e.items || []).map((it) => `<li>${escapeHtml(it)}</li>`).join('')}</ul>
          </div>
        `)
        .join('');
    }

    function openUpdatePromptModal(data) {
      const ver = data.version;
      const latestEntry = (data.changelog && data.changelog[0]) || { version: ver, date: data.date || '', items: [data.title || '优化体验与新功能'] };
      document.getElementById('upVersionBadge').textContent = `🆕 发现新版本 v${ver}`;
      document.getElementById('updatePromptTitle').textContent = data.title ? `新版本：${data.title}` : `发现新版本 v${ver}`;
      document.getElementById('upSubtitle').textContent = `当前版本 v${APP_VERSION} → 最新版本 v${ver}（更新会完整保留你的打卡数据与笔记）`;
      document.getElementById('upHeadline').textContent = `v${latestEntry.version} 更新了什么：`;
      document.getElementById('upDate').textContent = latestEntry.date || '';
      document.getElementById('upItemsList').innerHTML = (latestEntry.items || [])
        .map((it) => `<li>${escapeHtml(it)}</li>`)
        .join('');
      document.getElementById('upDontRemindChk').checked = false;
      document.getElementById('updatePromptModal').classList.remove('hidden');
    }

    function openChangelogModal() {
      const entries = remoteInfo && remoteInfo.changelog ? remoteInfo.changelog : FALLBACK_CHANGELOG;
      const remoteVer = remoteInfo ? remoteInfo.version : null;
      const hasNewer = remoteVer && compareSemver(remoteVer, APP_VERSION) > 0;
      renderChangelogList(entries, remoteVer);

      document.getElementById('clCurrentBadge').textContent = hasNewer
        ? `当前 v${APP_VERSION} → 线上最新版 v${remoteVer}`
        : `当前已是最新版 v${APP_VERSION}`;
      document.getElementById('clApplyUpdateBtn').classList.toggle('hidden', !hasNewer);
      document.getElementById('changelogModal').classList.remove('hidden');
    }

    async function applyUpdateNow() {
      showToast('正在彻底清除旧缓存并拉取最新版...');
      try {
        localStorage.removeItem(IGNORED_VER_KEY);
        if (remoteInfo && remoteInfo.version) {
          sessionStorage.setItem(JUST_UPDATED_KEY, remoteInfo.version);
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        // Force browser HTTP cache to refresh index.html before reloading
        await fetch('./index.html', { cache: 'reload' }).catch(() => {});
      } catch (_) {}
      const base = `${window.location.origin}${window.location.pathname}`;
      window.location.replace(`${base}?upd=${Date.now()}`);
    }

    async function checkRemoteVersion(manual) {
      if (location.protocol !== 'http:' && location.protocol !== 'https:') {
        if (manual) showToast(`当前为本地离线文件 (v${APP_VERSION})，在线版支持自动检测新版本弹窗`);
        return;
      }
      try {
        const resp = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        remoteInfo = data;
        const remoteVerEl = document.getElementById('settingsRemoteVersion');
        const applyBtn = document.getElementById('settingsApplyUpdateBtn');
        if (data && data.version && compareSemver(data.version, APP_VERSION) > 0) {
          remoteVerEl.textContent = `🆕 线上最新 v${data.version}`;
          remoteVerEl.className = 'badge badge-cam';
          applyBtn.classList.remove('hidden');
          document.getElementById('settingsUpdateStatus').textContent = `发现新版本 v${data.version}（${data.title || '新功能优化'}），点击「立即更新」即可原地升级！`;
          const ignoredVer = localStorage.getItem(IGNORED_VER_KEY);
          const justTriedVer = sessionStorage.getItem(JUST_UPDATED_KEY);
          if (!manual && justTriedVer === data.version) {
            showToast('GitHub 服务器正在同步缓存，请 1 分钟后再点「检查更新」即可生效');
            return;
          }
          if (manual || ignoredVer !== data.version) {
            openUpdatePromptModal(data);
          }
        } else {
          sessionStorage.removeItem(JUST_UPDATED_KEY);
          remoteVerEl.textContent = `线上最新 v${(data && data.version) || APP_VERSION}`;
          remoteVerEl.className = 'badge badge-soft';
          applyBtn.classList.add('hidden');
          document.getElementById('settingsUpdateStatus').textContent = `✓ 当前已是最新版本 (v${APP_VERSION})，无需更新。`;
          if (manual) showToast(`✓ 当前已是最新版本 v${APP_VERSION}`);
        }
      } catch (_) {
        if (manual) showToast('暂时无法连接更新服务器（可能处于离线状态）');
      }
    }

    // Update prompt modal buttons
    document.getElementById('upNowBtn').addEventListener('click', applyUpdateNow);
    document.getElementById('upLaterBtn').addEventListener('click', () => {
      const dontRemind = document.getElementById('upDontRemindChk').checked;
      if (dontRemind && remoteInfo && remoteInfo.version) {
        localStorage.setItem(IGNORED_VER_KEY, remoteInfo.version);
        showToast(`已设为不再提示 v${remoteInfo.version}（可在设置中手动更新）`);
      }
      document.getElementById('updatePromptModal').classList.add('hidden');
    });

    // Changelog & Settings buttons
    document.getElementById('openChangelogBtn').addEventListener('click', openChangelogModal);
    document.getElementById('closeChangelogBtn').addEventListener('click', () => document.getElementById('changelogModal').classList.add('hidden'));
    document.getElementById('clDoneBtn').addEventListener('click', () => document.getElementById('changelogModal').classList.add('hidden'));
    document.getElementById('changelogModal').addEventListener('click', (e) => {
      if (e.target.id === 'changelogModal') e.target.classList.add('hidden');
    });
    document.getElementById('clApplyUpdateBtn').addEventListener('click', applyUpdateNow);
    document.getElementById('settingsApplyUpdateBtn').addEventListener('click', applyUpdateNow);
    document.getElementById('checkUpdateNowBtn').addEventListener('click', () => checkRemoteVersion(true));
    document.getElementById('clCheckBtn').addEventListener('click', () => checkRemoteVersion(true));

    // Register Service Worker (cache-first for stability; user chooses when to update!)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        swRegistration = reg;
      }).catch(() => {});
    }

    // Check every time the user enters the App (respecting "不再提示此版本")
    setTimeout(() => checkRemoteVersion(false), 900);
  }

  function init() {
    applyTheme();
    bindEvents();
    setupStudyTimer();
    setupMicroStarter();
    initPracticeStudio();
    if (window.IELTS_AI_CHAT) {
      aiChatApi = window.IELTS_AI_CHAT.init({
        speakText,
        showToast,
        onReward: (xp, coins, msg) => {
          grantRewardPoints(xp, coins, msg);
          launchConfetti();
          saveState();
          renderHeaderAndKpis();
        }
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['microModal', 'changelogModal', 'updatePromptModal', 'micHelpModal'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.classList.add('hidden');
        });
      }
    });
    renderActiveDay();
    renderCambridgeTab();
    renderScoresTab();
    setupAppUpdater();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
