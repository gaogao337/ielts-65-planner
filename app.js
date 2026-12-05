// IELTS Academic 5.0 -> 6.5/7.0 Real-Exam Planner (Cambridge 14–20)
(function () {
  'use strict';

  const STORAGE_KEY = 'ielts_65_cambridge_planner_v1';
  const DATA = window.IELTS_DATA;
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

  // ---------- Practice Studio (Dictation + Speaking + Writing) ----------
  function initPracticeStudio() {
    document.querySelectorAll('.drill-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.drill-tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.drill-pane').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`drill-${btn.dataset.drill}`).classList.add('active');
      });
    });

    setupDictationStudio();
    setupSpeakingStudio();
    setupWritingStudio();
  }

  // 1. Listening Dictation Studio
  function setupDictationStudio() {
    const sel = document.getElementById('dicSetSelect');
    sel.innerHTML = DATA.DICTATION_SETS.map((s, i) => `<option value="${i}">${escapeHtml(s.title)}</option>`).join('');
    let currentFocusIdx = 0;

    function getAccent() {
      return document.getElementById('dicAccentSelect').value || 'en-GB';
    }

    function renderDic() {
      const set = DATA.DICTATION_SETS[Number(sel.value)];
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

    sel.addEventListener('change', renderDic);

    document.getElementById('dicGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dic-play]');
      if (!btn) return;
      const idx = Number(btn.dataset.dicPlay);
      currentFocusIdx = idx;
      const set = DATA.DICTATION_SETS[Number(sel.value)];
      speakText(set.words[idx].word, getAccent(), 0.9);
      const inp = document.querySelector(`.dic-input[data-dic-idx="${idx}"]`);
      if (inp) inp.focus();
    });

    document.getElementById('dicGrid').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const inp = e.target.closest('.dic-input');
      if (!inp) return;
      e.preventDefault();
      const set = DATA.DICTATION_SETS[Number(sel.value)];
      const next = Number(inp.dataset.dicIdx) + 1;
      if (next < set.words.length) {
        currentFocusIdx = next;
        const nextInp = document.querySelector(`.dic-input[data-dic-idx="${next}"]`);
        if (nextInp) nextInp.focus();
        speakText(set.words[next].word, getAccent(), 0.9);
      }
    });

    document.getElementById('dicPlayCurrentBtn').addEventListener('click', () => {
      const set = DATA.DICTATION_SETS[Number(sel.value)];
      speakText(set.words[currentFocusIdx].word, getAccent(), 0.9);
    });

    document.getElementById('dicCheckAllBtn').addEventListener('click', () => {
      const set = DATA.DICTATION_SETS[Number(sel.value)];
      let ok = 0;
      const wrongList = [];
      set.words.forEach((w, i) => {
        const inp = document.querySelector(`.dic-input[data-dic-idx="${i}"]`);
        const row = document.querySelector(`[data-dic-row="${i}"]`);
        const hint = document.querySelector(`[data-dic-hint="${i}"]`);
        row.classList.remove('correct', 'wrong');
        hint.classList.remove('hidden');
        if (inp.value.trim().toLowerCase() === w.word.toLowerCase()) {
          ok++;
          row.classList.add('correct');
        } else {
          row.classList.add('wrong');
          wrongList.push(w.word);
        }
      });
      const fb = document.getElementById('dicFeedback');
      fb.innerHTML = ok === set.words.length
        ? `<div class="fb-box fb-ok">🎉 全对（${ok}/${set.words.length}）！这组雅思听力拼写陷阱彻底拿下了！</div>`
        : `<div class="fb-box fb-err">答对 <strong>${ok}/${set.words.length}</strong> 词。建议把拼错的词复制到今日复盘笔记：<code>${wrongList.join(', ')}</code></div>`;
    });

    document.getElementById('dicShowAnsBtn').addEventListener('click', () => {
      document.querySelectorAll('[data-dic-hint]').forEach((h) => h.classList.remove('hidden'));
    });

    document.getElementById('dicResetBtn').addEventListener('click', renderDic);
    renderDic();
  }

  // 2. Speaking Studio (Part 1 + Part 2 1m+2m Timer + Recording + Part 3)
  function setupSpeakingStudio() {
    const sp1Sel = document.getElementById('sp1Select');
    sp1Sel.innerHTML = DATA.SPEAKING_TOPICS.part1.map((p, i) => `<option value="${i}">${escapeHtml(p.topic)}</option>`).join('');

    function renderSp1() {
      const p = DATA.SPEAKING_TOPICS.part1[Number(sp1Sel.value)];
      document.getElementById('sp1List').innerHTML = p.qs.map((q) => `<li>${escapeHtml(q)}</li>`).join('');
    }
    sp1Sel.addEventListener('change', renderSp1);
    document.getElementById('sp1ReadBtn').addEventListener('click', () => {
      const p = DATA.SPEAKING_TOPICS.part1[Number(sp1Sel.value)];
      const randQ = p.qs[Math.floor(Math.random() * p.qs.length)];
      speakText(randQ, 'en-GB', 0.95);
      showToast(`考官随机提问：${randQ}`);
    });
    renderSp1();

    const sp2Sel = document.getElementById('sp2Select');
    sp2Sel.innerHTML = DATA.SPEAKING_TOPICS.part2
      .map((c, i) => `<option value="${i}">题卡 ${i + 1} · ${escapeHtml(c.category)}</option>`)
      .join('');

    function renderSp2() {
      const c = DATA.SPEAKING_TOPICS.part2[Number(sp2Sel.value)];
      document.getElementById('sp2CatBadge').textContent = c.category;
      document.getElementById('sp2CueCard').innerHTML = `
        <strong>${escapeHtml(c.title)}</strong>
        <div class="small-muted" style="margin-bottom:5px;">You should say:</div>
        <ul>${c.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
      `;
      document.getElementById('sp2StoryHint').textContent = `💡 CS 串题建议：${c.storyHint}`;
      document.getElementById('sp3List').innerHTML = c.part3.map((q) => `<li>${escapeHtml(q)}</li>`).join('');
    }
    sp2Sel.addEventListener('change', renderSp2);
    renderSp2();

    let spTimer = null;
    let spRemain = 60;
    let mediaRec = null;
    let mediaStream = null;
    let chunks = [];

    function stopSpeakingAll() {
      if (spTimer) { clearInterval(spTimer); spTimer = null; }
      if (mediaRec && mediaRec.state === 'recording') mediaRec.stop();
      if (mediaStream) { mediaStream.getTracks().forEach((tr) => tr.stop()); mediaStream = null; }
      document.getElementById('sp2StageLabel').textContent = '待开始';
    }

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
          showToast('🎙️ 2 分钟时间到！可回听录音或继续练 Part 3 追问');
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

  // 3. Computer-Delivered Writing Studio
  function setupWritingStudio() {
    const sel = document.getElementById('wrPromptSelect');
    const ta = document.getElementById('wrTextarea');
    sel.innerHTML = DATA.WRITING_PROMPTS.map((p, i) => `<option value="${i}">${escapeHtml(p.title)}</option>`).join('');

    let wrTimer = null;
    let wrRemain = 2400;

    function updateWordCount() {
      const p = DATA.WRITING_PROMPTS[Number(sel.value)];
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
      const p = DATA.WRITING_PROMPTS[Number(sel.value)];
      wrRemain = p.mins * 60;
      document.getElementById('wrTimerReadout').textContent = formatMMSS(wrRemain);
      document.getElementById('wrPromptCard').textContent = p.prompt;
      document.getElementById('wrOutlineCard').textContent = p.outline;
      document.getElementById('wrOutlineCard').classList.add('hidden');
      document.getElementById('wrWordTarget').textContent = `（至少 ${p.minWords} 词 · 建议 ${p.minWords + 20}–${p.minWords + 50} 词）`;
      ta.value = state.writingDrafts[p.id] || '';
      updateWordCount();
    }

    sel.addEventListener('change', renderWriting);

    ta.addEventListener('input', () => {
      const p = DATA.WRITING_PROMPTS[Number(sel.value)];
      state.writingDrafts[p.id] = ta.value;
      saveState();
      updateWordCount();
      document.getElementById('wrSaveHint').textContent = '草稿已自动保存 ✓';
    });

    document.getElementById('wrToggleOutlineBtn').addEventListener('click', () => {
      document.getElementById('wrOutlineCard').classList.toggle('hidden');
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
            showToast('⏰ 写作时间到！请用下方 6.5 四项自查表通读检查语法');
          }
        }, 1000);
      }
    });

    document.getElementById('wrTimerResetBtn').addEventListener('click', () => {
      const p = DATA.WRITING_PROMPTS[Number(sel.value)];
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

  function init() {
    applyTheme();
    bindEvents();
    setupStudyTimer();
    setupMicroStarter();
    initPracticeStudio();
    renderActiveDay();
    renderCambridgeTab();
    renderScoresTab();
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
