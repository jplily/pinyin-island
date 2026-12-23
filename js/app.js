/**
 * 拼音冒险岛 - 主应用逻辑
 * 涵盖：闯关地图、3步阶梯弹窗、易混盲听PK、萌宠养成换装、每日连胜小火苗与本地存档
 */

(function () {
  const STORAGE_KEY = 'pinyin_island_state_v1';

  const todayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const defaultState = () => ({
    gems: 30,
    streak: 1,
    lastActiveDate: todayStr(),
    dailyTaskCount: 0,
    dailyChestDate: '',
    showJa: true,
    lessonStars: {}, // { lessonId: 1..3 }
    conqueredPinyin: [], // 兼容旧存档
    pinyinMastery: {}, // { py_a: 1(🥉听懂铜章) | 2(🥈开口银章) | 3(🥇播音金章) }
    petXp: 0,
    ownedAccessories: ['hat_none', 'bg_meadow'],
    equippedHat: 'hat_none',
    equippedBg: 'bg_meadow'
  });

  // 4-7岁心理学成长型具体表扬池（夸具体口型和努力策略，不空泛、无挫败）
  const PRAISE_POOL = {
    recorded: [
      '哇！小魔镜看到你的声波跳得好高，声音亮晶晶的！✨',
      '太勇敢啦！你大声把嘴张开读出来，快点绿按钮听听对比吧！🎧',
      '声音好响亮呀！魔镜已经帮你把刚才那句珍藏好啦，快来比一比！🌟'
    ],
    compared: [
      '小耳朵真灵！把老师和自己的声音连起来对比，这就是小播音员的秘密武器！👂',
      '你认真对比了老师和自己的声音，发现哪里最像了吗？再磨一遍就更准啦！💫',
      '一边听原声一边听自己，嘴巴一下子就记住这个口型啦！太会学了！🌈'
    ],
    bronze: [
      '🥉 拿到「听懂铜章」！小耳朵已经稳稳记住这个声音啦！',
      '🥉 听懂铜章点亮！现在对着小魔镜大声读一遍，就能冲 🥈 开口银章啦！'
    ],
    silver: [
      '🥈 太棒啦！你敢开口还听了对比，荣获「开口银章」！再磨一遍就能拿 🥇 金章哦！',
      '🥈 开口银章到手！你的发音越来越清晰啦，要不要再对着魔镜打磨一次冲金章？'
    ],
    gold: [
      '🥇 哇塞！！越磨越标准，荣获闪亮「播音金章」！小宠物都为你鼓掌啦！🎉',
      '🥇 金话筒小播音员诞生！你主动多练了一遍把口音磨得超纯正，太厉害了！👑'
    ]
  };

  function pickPraise(kind) {
    const arr = PRAISE_POOL[kind] || PRAISE_POOL.recorded;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function getMasteryTier(id) {
    const m = state.pinyinMastery || {};
    if (m[id]) return m[id];
    if ((state.conqueredPinyin || []).includes(id)) return 1;
    return 0;
  }

  function getMedalCounts() {
    const all = getAllAlphabetItems();
    let bronze = 0;
    let silver = 0;
    let gold = 0;
    all.forEach(it => {
      const t = getMasteryTier(it.id);
      if (t >= 1) bronze++;
      if (t >= 2) silver++;
      if (t >= 3) gold++;
    });
    return { bronze, silver, gold, total: all.length };
  }

  let state = loadState();
  let currentLesson = null;
  let lessonStep = 1;
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let labCombo = 0;
  let labCurrentQuestion = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = { ...defaultState(), ...JSON.parse(raw) };
      if (!parsed.pinyinMastery || typeof parsed.pinyinMastery !== 'object') {
        parsed.pinyinMastery = {};
      }
      // 无损兼容旧版 conqueredPinyin，自动映射为至少 1 级铜章
      (parsed.conqueredPinyin || []).forEach(id => {
        if (!parsed.pinyinMastery[id] || parsed.pinyinMastery[id] < 1) {
          parsed.pinyinMastery[id] = 1;
        }
      });
      const today = todayStr();
      if (parsed.lastActiveDate !== today) {
        const last = new Date(parsed.lastActiveDate + 'T00:00:00');
        const now = new Date(today + 'T00:00:00');
        const diffDays = Math.round((now - last) / 86400000);
        if (diffDays === 1) {
          parsed.streak = (parsed.streak || 1) + 1;
        } else if (diffDays > 1) {
          parsed.streak = 1;
        }
        parsed.lastActiveDate = today;
        parsed.dailyTaskCount = 0;
      }
      return parsed;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getTotalStars() {
    return Object.values(state.lessonStars).reduce((sum, n) => sum + n, 0);
  }

  function getCurrentPetStage() {
    const stages = window.PINYIN_DATA.petStages;
    let current = stages[0];
    for (const s of stages) {
      if (state.petXp >= s.minXp) current = s;
    }
    return current;
  }

  function getNextPetStage() {
    const stages = window.PINYIN_DATA.petStages;
    return stages.find(s => s.minXp > state.petXp) || null;
  }

  function recordDailyProgress(amount = 1) {
    state.dailyTaskCount = Math.min(3, (state.dailyTaskCount || 0) + amount);
    saveState();
    renderHeaderAndDaily();
  }

  // ==========================================
  // 纸屑特效
  // ==========================================
  function fireConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#FF7B54', '#FDE047', '#38BDF8', '#22C55E', '#EC4899', '#A855F7'];
    const pieces = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      r: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.7);
        ctx.restore();
      });
      frame++;
      if (frame < 95) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    tick();
  }

  // ==========================================
  // 顶栏与每日宝箱渲染
  // ==========================================
  function renderHeaderAndDaily() {
    document.getElementById('streakCount').textContent = state.streak;
    document.getElementById('gemCount').textContent = state.gems;
    document.getElementById('starCount').textContent = getTotalStars();

    const stage = getCurrentPetStage();
    document.getElementById('petLevelBadge').textContent = `Lv.${stage.level}`;
    const counts = getMedalCounts();
    const alphaBadge = document.getElementById('alphabetProgressBadge');
    if (alphaBadge) {
      alphaBadge.textContent = `${counts.bronze}/${counts.total}`;
    }
    const goldHeader = document.getElementById('goldMedalCount');
    if (goldHeader) {
      goldHeader.textContent = counts.gold;
    }

    document.body.classList.toggle('hide-ja', !state.showJa);
    const jaBtn = document.getElementById('jaToggleBtn');
    jaBtn.textContent = state.showJa ? '🇯🇵 日语辅助：开' : '🇨🇳 纯中文模式';

    const claimedToday = state.dailyChestDate === todayStr();
    const pct = Math.min(100, Math.round(((state.dailyTaskCount || 0) / 3) * 100));
    document.getElementById('dailyProgressFill').style.width = `${claimedToday ? 100 : pct}%`;

    const chestBtn = document.getElementById('claimDailyChestBtn');
    const goalText = document.getElementById('dailyGoalText');
    if (claimedToday) {
      chestBtn.disabled = true;
      chestBtn.classList.remove('ready');
      chestBtn.textContent = '✅ 今日已领';
      goalText.innerHTML = '太棒啦！今日小火苗已稳稳点亮，明天再来继续保持连胜哦！🔥';
    } else if (state.dailyTaskCount >= 3) {
      chestBtn.disabled = false;
      chestBtn.classList.add('ready');
      chestBtn.textContent = '🎁 领 +15💎';
      goalText.innerHTML = '今日打卡完成！快点右边按钮领取 <strong>+15💎</strong> 宝箱奖励！';
    } else {
      chestBtn.disabled = true;
      chestBtn.classList.remove('ready');
      chestBtn.textContent = `🎁 ${state.dailyTaskCount}/3`;
      goalText.innerHTML = '完成 1 个关卡或 3 题易混辨音，即可点亮今日小火苗并领取 <strong>+15💎</strong> 宝箱！';
    }
  }

  // ==========================================
  // Tab 1: 渲染 6 大难点岛
  // ==========================================
  function renderIslands() {
    const container = document.getElementById('islandsContainer');
    container.innerHTML = '';

    window.PINYIN_DATA.islands.forEach(island => {
      const doneCount = island.lessons.filter(l => (state.lessonStars[l.id] || 0) > 0).length;
      const card = document.createElement('div');
      card.className = 'island-card';
      card.style.borderTop = `6px solid ${island.themeColor}`;

      card.innerHTML = `
        <div class="island-header">
          <div class="island-title-wrap">
            <div class="island-icon" style="background: ${island.themeBg};">${island.icon}</div>
            <div>
              <h3>${island.title} <span class="ja-hint">(${island.titleJa})</span></h3>
              <p class="island-why">💡 ${island.whyFirst}</p>
              <p class="ja-hint">${island.whyFirstJa}</p>
            </div>
          </div>
          <div class="island-progress-pill" style="color: ${island.themeColor};">
            已通关 ${doneCount} / ${island.lessons.length}
          </div>
        </div>
        <div class="lessons-grid"></div>
      `;

      const grid = card.querySelector('.lessons-grid');
      island.lessons.forEach(lesson => {
        const stars = state.lessonStars[lesson.id] || 0;
        const starStr = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
        const node = document.createElement('div');
        node.className = `lesson-node ${stars > 0 ? 'completed' : ''}`;
        node.innerHTML = `
          <div>
            <div class="lesson-top-row">
              <span class="lesson-badge">${lesson.badge}</span>
              <span class="lesson-stars">${starStr}</span>
            </div>
            <div class="lesson-pinyin">${lesson.pinyin}</div>
            <div class="lesson-title">${lesson.title}</div>
            <div class="ja-hint">${lesson.titleJa}</div>
          </div>
          <div class="lesson-cta">
            <span>先练 → 辨音 → 拼读</span>
            <span>${stars > 0 ? '再练一遍 →' : '开始闯关 →'}</span>
          </div>
        `;
        node.addEventListener('click', () => {
          window.soundFX.click();
          openLessonModal(lesson);
        });
        grid.appendChild(node);
      });

      container.appendChild(card);
    });
  }

  // ==========================================
  // 闯关弹窗 (3 步闭环)
  // ==========================================
  function openLessonModal(lesson) {
    currentLesson = lesson;
    lessonStep = 1;
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    document.getElementById('lessonModal').classList.add('open');
    renderLessonStep();
  }

  function closeLessonModal() {
    if (window.echoMirror) window.echoMirror.clearRecording();
    window.voiceEngine.stop();
    document.getElementById('lessonModal').classList.remove('open');
    currentLesson = null;
  }

  // ==========================================
  // 通用组件：🪞 小回声魔镜（4-7岁大按钮录音 + 声波跳动 + 老师 vs 我 对比）
  // ==========================================
  function mountEchoMirrorWidget(container, {
    getTargetText,
    getTargetLabel,
    onRecorded,
    onCompared,
    onFallbackDone
  }) {
    if (!container) return null;
    if (window.echoMirror) window.echoMirror.clearRecording();

    const waveWeights = [0.45, 0.72, 0.92, 1.0, 0.9, 0.7, 0.48];
    let recordCount = 0;
    let compareCount = 0;
    let waveAnimTimer = null;

    container.innerHTML = `
      <div class="echo-mirror-card">
        <div class="echo-mirror-head">
          <div class="echo-mirror-title">🪞 小回声魔镜 <span class="ja-hint">｜まねっこエコーかがみ</span></div>
          <span class="echo-target-tag" data-role="targetTag">跟读：${getTargetLabel()}</span>
        </div>

        <div class="mirror-stage" data-role="stage">
          <div class="mirror-compare-lights">
            <span class="compare-lamp" data-role="lampTeacher">👩‍🏫 老师标准音</span>
            <span class="compare-lamp" data-role="lampChild">🌟 我的声音</span>
          </div>
          <div class="mirror-wave-bars" data-role="waveBars">
            ${waveWeights.map(() => '<span class="mirror-wave-bar"></span>').join('')}
          </div>
          <div class="mirror-status-msg" data-role="statusMsg">点橘色大麦克风，大声读给小魔镜听吧！🎙️</div>
        </div>

        <div class="mirror-actions">
          <button class="btn-mic-big" data-role="micBtn">🎙️ 点我录音读一遍</button>
          <button class="btn-compare-big" data-role="compareBtn" disabled>🔁 老师 vs 我（听对比）</button>
          <button class="btn-myvoice-mini" data-role="myBtn" disabled>🎧 只听我的</button>
        </div>

        <div data-role="praiseWrap"></div>
      </div>
    `;

    const targetTag = container.querySelector('[data-role="targetTag"]');
    const stageEl = container.querySelector('[data-role="stage"]');
    const lampTeacher = container.querySelector('[data-role="lampTeacher"]');
    const lampChild = container.querySelector('[data-role="lampChild"]');
    const bars = Array.from(container.querySelectorAll('.mirror-wave-bar'));
    const statusMsg = container.querySelector('[data-role="statusMsg"]');
    const micBtn = container.querySelector('[data-role="micBtn"]');
    const compareBtn = container.querySelector('[data-role="compareBtn"]');
    const myBtn = container.querySelector('[data-role="myBtn"]');
    const praiseWrap = container.querySelector('[data-role="praiseWrap"]');

    function setWaveLevel(level) {
      bars.forEach((bar, i) => {
        const jitter = 0.8 + Math.random() * 0.4;
        const h = Math.max(10, Math.min(44, Math.round(10 + level * 34 * waveWeights[i] * jitter)));
        bar.style.height = `${h}px`;
      });
    }

    function resetWave() {
      if (waveAnimTimer) {
        clearInterval(waveAnimTimer);
        waveAnimTimer = null;
      }
      bars.forEach(bar => {
        bar.style.height = '12px';
      });
    }

    function startFakeWave() {
      resetWave();
      waveAnimTimer = setInterval(() => {
        setWaveLevel(0.35 + Math.random() * 0.5);
      }, 110);
    }

    function showPraise(text, icon = '🌈') {
      praiseWrap.innerHTML = `
        <div class="praise-bubble">
          <span style="font-size:1.45rem;">${icon}</span>
          <span>${text}</span>
        </div>
      `;
    }

    function clearLamps() {
      lampTeacher.classList.remove('active-teacher');
      lampChild.classList.remove('active-child');
      stageEl.classList.remove('is-comparing');
    }

    micBtn.addEventListener('click', () => {
      if (!window.echoMirror) return;
      if (window.echoMirror.isRecording) {
        window.echoMirror.stopRecording();
        return;
      }
      clearLamps();
      window.soundFX.recordStart();
      window.echoMirror.startRecording({
        maxMs: 3600,
        onStart: () => {
          stageEl.classList.add('is-recording');
          micBtn.classList.add('recording');
          micBtn.textContent = '⏹️ 正在听你读… 点我停';
          compareBtn.classList.remove('highlight-pulse');
          statusMsg.textContent = `🎙️ 大声读出「${getTargetLabel()}」，看彩虹条跳起来！`;
        },
        onLevel: (lv) => setWaveLevel(lv),
        onTick: (remainSec) => {
          micBtn.textContent = `⏹️ 正在听你读 (${remainSec.toFixed(1)}s)`;
        },
        onStop: (info) => {
          stageEl.classList.remove('is-recording');
          micBtn.classList.remove('recording');
          resetWave();
          window.soundFX.recordStop();
          recordCount++;
          micBtn.textContent = recordCount >= 1 ? '🎙️ 再磨一遍读更准' : '🎙️ 点我录音读一遍';
          compareBtn.disabled = false;
          myBtn.disabled = false;
          compareBtn.classList.add('highlight-pulse');

          if (!info.hasVoice) {
            statusMsg.textContent = '声音有点轻轻的哦～ 点绿按钮听听看，或者凑近再大声读一遍！';
          } else {
            statusMsg.textContent = '✨ 录好啦！快点绿色大按钮，听听「老师 vs 我」有多像！';
          }
          showPraise(pickPraise('recorded'), '🎙️');
          if (onRecorded) onRecorded({ recordCount, compareCount, info });
        },
        onError: (code) => {
          stageEl.classList.remove('is-recording');
          micBtn.classList.remove('recording');
          resetWave();
          micBtn.textContent = '🎙️ 点我录音读一遍';
          const msg =
            code === 'PERMISSION_DENIED'
              ? '麦克风权限没打开哦～ 没关系！大声读给爸爸妈妈听，再点下面按钮也能领章！'
              : '当前设备暂未连上麦克风～ 没关系！大声跟读两遍，一样可以点下面按钮领奖章！';
          statusMsg.textContent = msg;
          showPraise('勇敢大声读出来给爸爸妈妈当小评委，也是超棒的练口音方法！👏', '💛');
          if (onFallbackDone) onFallbackDone(code);
        }
      });
    });

    compareBtn.addEventListener('click', () => {
      if (!window.echoMirror || !window.echoMirror.hasRecording()) return;
      compareBtn.classList.remove('highlight-pulse');
      stageEl.classList.add('is-comparing');
      window.echoMirror.playCompare(getTargetText(), false, {
        onPhase: (phase) => {
          if (phase === 'teacher') {
            lampTeacher.classList.add('active-teacher');
            lampChild.classList.remove('active-child');
            statusMsg.textContent = `👩‍🏫 先听晓晓老师读「${getTargetLabel()}」…`;
            startFakeWave();
          } else if (phase === 'gap') {
            lampTeacher.classList.remove('active-teacher');
            resetWave();
          } else if (phase === 'child') {
            lampTeacher.classList.remove('active-teacher');
            lampChild.classList.add('active-child');
            statusMsg.textContent = '🌟 现在听你自己刚才读的声音！像不像呀？';
            startFakeWave();
          }
        },
        onDone: () => {
          clearLamps();
          resetWave();
          compareCount++;
          window.soundFX.correct();
          statusMsg.textContent = '👏 对比听完啦！感觉哪里可以更像老师？再录一遍磨得更纯正！';
          showPraise(pickPraise('compared'), '👂');
          if (onCompared) onCompared({ recordCount, compareCount });
        }
      });
    });

    myBtn.addEventListener('click', () => {
      if (!window.echoMirror || !window.echoMirror.hasRecording()) return;
      clearLamps();
      stageEl.classList.add('is-comparing');
      lampChild.classList.add('active-child');
      statusMsg.textContent = '🎧 正在播放你自己的声音…';
      startFakeWave();
      window.echoMirror.playMyVoice(() => {
        clearLamps();
        resetWave();
        statusMsg.textContent = '✨ 这是你的专属声音！点绿色按钮可以和老师连着比一比哦！';
      });
    });

    let lastTargetText = getTargetText();
    return {
      refreshTarget() {
        const nextText = getTargetText();
        targetTag.textContent = `跟读：${getTargetLabel()}`;
        if (nextText !== lastTargetText) {
          lastTargetText = nextText;
          if (window.echoMirror) window.echoMirror.clearRecording();
          clearLamps();
          resetWave();
          compareBtn.disabled = true;
          compareBtn.classList.remove('highlight-pulse');
          myBtn.disabled = true;
          micBtn.textContent = '🎙️ 点我录音读一遍';
          statusMsg.textContent = `✨ 已切换跟读「${getTargetLabel()}」，点橘色大麦克风录一遍吧！`;
        }
      },
      showPraise
    };
  }

  function updateStepper() {
    [1, 2, 3].forEach(n => {
      const el = document.getElementById(`stepDot${n}`);
      el.classList.remove('active', 'done');
      if (n < lessonStep) el.classList.add('done');
      if (n === lessonStep) el.classList.add('active');
    });
  }

  function renderLessonStep() {
    if (!currentLesson) return;
    updateStepper();
    const body = document.getElementById('lessonModalBody');
    const L = currentLesson;

    if (lessonStep === 1) {
      // Step 1: 先练什么 + 发音秘籍
      body.innerHTML = `
        <div class="modal-hero-row">
          <div>
            <div class="modal-big-pinyin">${L.pinyin}</div>
            <div style="font-weight:800; color:#4B5563;">${L.title} <span class="ja-hint">｜${L.titleJa}</span></div>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn-3d btn-sky" id="demoPlayBtn">🔊 听标准音</button>
            <button class="btn-3d btn-purple" id="demoSlowBtn">🐢 慢速拆解</button>
          </div>
        </div>

        <div class="trap-box">
          ⚠️ 在日华裔避坑提醒：${L.jpTrap}
          <div class="ja-hint" style="color:#B91C1C; margin-top:3px;">${L.jpTrapJa}</div>
        </div>

        <h3 style="margin-bottom:10px; font-size:1.05rem;">🪜 先练什么才能发出正确的音？（按顺序点听）</h3>
        <div class="warmup-list">
          ${L.warmupSteps
            .map(
              (w, idx) => `
            <div class="warmup-item">
              <div>
                <h4>${w.step}</h4>
                <p>${w.desc}</p>
                <p class="ja-hint">${w.descJa}</p>
              </div>
              <div class="warmup-audio-btns">
                <button class="mini-play-btn" data-warm-idx="${idx}" data-slow="0">🔊 ${w.sampleLabel}</button>
                <button class="mini-play-btn slow" data-warm-idx="${idx}" data-slow="1">🐢 慢读</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="modal-footer-actions">
          <span style="font-size:0.86rem; color:#6B7280; font-weight:700;">热身听完啦？准备进入听音辨别小游戏！</span>
          <button class="btn-3d btn-orange" id="goStep2Btn">下一步：听音辨别挑战 →</button>
        </div>
      `;

      document.getElementById('demoPlayBtn').addEventListener('click', () => window.voiceEngine.speak(L.demoWord, false));
      document.getElementById('demoSlowBtn').addEventListener('click', () => window.voiceEngine.speak(L.demoWord, true));
      body.querySelectorAll('.mini-play-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.warmIdx);
          const slow = btn.dataset.slow === '1';
          window.voiceEngine.speak(L.warmupSteps[idx].sampleText, slow);
        });
      });
      document.getElementById('goStep2Btn').addEventListener('click', () => {
        window.soundFX.click();
        lessonStep = 2;
        quizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        renderLessonStep();
      });
      return;
    }

    if (lessonStep === 2) {
      // Step 2: 听音辨别挑战 (3 题)
      const q = L.quiz[quizIndex];
      body.innerHTML = `
        <div class="quiz-box">
          <div class="quiz-progress">听音辨别小游戏 · 第 ${quizIndex + 1} / ${L.quiz.length} 题</div>
          <div class="quiz-prompt">${q.prompt}</div>
          <div class="ja-hint" style="margin-bottom:14px;">${q.promptJa}</div>

          <div style="display:flex; justify-content:center; gap:10px; margin-bottom:10px;">
            <button class="btn-3d btn-sky" id="quizPlayBtn">🔊 播放考题声音</button>
            <button class="btn-3d btn-purple" id="quizSlowBtn">🐢 慢速再听一遍</button>
          </div>

          <div class="quiz-options-grid">
            ${q.options
              .map(
                (opt, i) => `
              <button class="quiz-opt-card" data-opt-idx="${i}">
                <div class="quiz-opt-py">${opt.label}</div>
                <div class="quiz-opt-sub">${opt.sub}</div>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="quiz-feedback-bar" id="quizFeedbackBar">先听声音，再点出你听到的拼音卡片！</div>

          <div class="modal-footer-actions">
            <button class="btn-3d btn-ghost" id="backStep1Btn">← 回去复习秘籍</button>
            <button class="btn-3d btn-green" id="quizNextBtn" style="display:none;">
              ${quizIndex + 1 < L.quiz.length ? '下一题 →' : '进入第3步：拼读通关 →'}
            </button>
          </div>
        </div>
      `;

      // 自动播放一遍考题声音
      setTimeout(() => window.voiceEngine.speak(q.targetText, false), 220);

      document.getElementById('quizPlayBtn').addEventListener('click', () => window.voiceEngine.speak(q.targetText, false));
      document.getElementById('quizSlowBtn').addEventListener('click', () => window.voiceEngine.speak(q.targetText, true));
      document.getElementById('backStep1Btn').addEventListener('click', () => {
        lessonStep = 1;
        renderLessonStep();
      });

      const fb = document.getElementById('quizFeedbackBar');
      const nextBtn = document.getElementById('quizNextBtn');

      body.querySelectorAll('.quiz-opt-card').forEach(card => {
        card.addEventListener('click', () => {
          if (quizAnswered) {
            // 答完后点击卡片可以继续对比听音
            const idx = Number(card.dataset.optIdx);
            window.voiceEngine.speak(q.options[idx].text, false);
            return;
          }
          const idx = Number(card.dataset.optIdx);
          const chosen = q.options[idx];
          if (chosen.text === q.targetText) {
            quizAnswered = true;
            quizScore++;
            card.classList.add('correct');
            window.soundFX.correct();
            fb.style.color = '#15803D';
            fb.textContent = '🎉 答对啦！耳朵超灵！(+5💎，可点击其他卡片对比试听)';
            state.gems += 5;
            saveState();
            renderHeaderAndDaily();
            nextBtn.style.display = 'inline-flex';
          } else {
            card.classList.add('wrong');
            window.soundFX.wrong();
            fb.style.color = '#B91C1C';
            fb.textContent = `差点就对啦！你点的是「${chosen.label}」，再点「慢速再听一遍」试试看！`;
            window.voiceEngine.speak(chosen.text, false);
          }
        });
      });

      nextBtn.addEventListener('click', () => {
        window.soundFX.click();
        if (quizIndex + 1 < L.quiz.length) {
          quizIndex++;
          quizAnswered = false;
          renderLessonStep();
        } else {
          lessonStep = 3;
          renderLessonStep();
        }
      });
      return;
    }

    if (lessonStep === 3) {
      // Step 3: 拼音积木拼读 & 跟读通关
      const b = L.blend;
      body.innerHTML = `
        <div class="blend-stage">
          <h3 style="margin-bottom:6px;">🧩 拼音积木大合体 & 开口跟读</h3>
          <p class="ja-hint">ブロックをタップして合体！声に出して読んでクリアしよう！</p>

          <div class="blocks-row">
            <div class="pinyin-block block-initial">${b.initial}</div>
            <span style="font-size:1.6rem; font-weight:900; color:#6B7280;">+</span>
            <div class="pinyin-block block-final">${b.final}</div>
            <span style="font-size:1.6rem; font-weight:900; color:#6B7280;">=</span>
            <div class="pinyin-block block-result" id="blendResultBlock" title="点我听拼读">${b.result} 🔊</div>
          </div>

          <div class="blend-word-card">
            <div class="blend-emoji">${b.emoji}</div>
            <div style="text-align:left;">
              <div style="font-size:1.4rem; font-weight:900;">${b.word}</div>
              <div style="font-size:1rem; font-weight:800; color:#EA580C;">${b.wordPinyin}</div>
            </div>
            <button class="btn-3d btn-sky" id="blendWordPlayBtn">🔊 听词组</button>
            <button class="btn-3d btn-purple" id="blendWordSlowBtn">🐢 慢读</button>
          </div>

          <div id="lessonMirrorSlot" style="text-align:left;"></div>

          <div style="margin-top:16px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button class="btn-3d btn-green btn-kid-cta" id="completeLessonBtn">⭐ 我大声对比读出来啦！领通关奖励</button>
          </div>
        </div>

        <div id="lessonRewardArea"></div>
      `;

      document.getElementById('blendResultBlock').addEventListener('click', () => window.voiceEngine.speak(b.word, false));
      document.getElementById('blendWordPlayBtn').addEventListener('click', () => window.voiceEngine.speak(b.word, false));
      document.getElementById('blendWordSlowBtn').addEventListener('click', () => window.voiceEngine.speak(b.word, true));

      mountEchoMirrorWidget(document.getElementById('lessonMirrorSlot'), {
        getTargetText: () => b.word,
        getTargetLabel: () => `${b.wordPinyin} (${b.word})`
      });

      document.getElementById('completeLessonBtn').addEventListener('click', () => {
        const earnedStars = Math.max(2, Math.min(3, quizScore >= 3 ? 3 : 2));
        const prevStars = state.lessonStars[L.id] || 0;
        if (earnedStars > prevStars) {
          state.lessonStars[L.id] = earnedStars;
        }
        const gemReward = 15;
        const xpReward = 25;
        state.gems += gemReward;
        state.petXp += xpReward;
        recordDailyProgress(3);
        saveState();

        window.soundFX.fanfare();
        fireConfetti();
        renderHeaderAndDaily();
        renderIslands();
        renderPet();

        document.getElementById('completeLessonBtn').disabled = true;
        document.getElementById('lessonRewardArea').innerHTML = `
          <div class="reward-banner">
            <h3 style="color:#EA580C; font-size:1.35rem;">🎉 闯关大成功！！</h3>
            <div class="reward-stars">${'⭐'.repeat(earnedStars)}</div>
            <p style="font-weight:800; color:#7C2D12; margin-bottom:14px;">
              获得 <strong>+${gemReward} 💎 宝石</strong> 与 <strong>+${xpReward} XP 宠物经验</strong>！快去萌宠小屋喂小宠物吧！
            </p>
            <button class="btn-3d btn-orange" id="finishAndCloseBtn">收下奖励，返回地图 🗺️</button>
          </div>
        `;
        document.getElementById('finishAndCloseBtn').addEventListener('click', closeLessonModal);
      });
    }
  }

  // ==========================================
  // Tab 1.5: 顺序学拼音（63个逐个攻破）
  // ==========================================
  function getAllAlphabetItems() {
    const list = [];
    (window.PINYIN_ALPHABET || []).forEach(g => {
      g.items.forEach(item => list.push({ ...item, groupTitle: g.title, groupColor: g.color }));
    });
    return list;
  }

  function getNextUnconqueredItem() {
    const all = getAllAlphabetItems();
    return (
      all.find(it => getMasteryTier(it.id) === 0) ||
      all.find(it => getMasteryTier(it.id) < 3) ||
      all[0]
    );
  }

  function renderAlphabet() {
    const container = document.getElementById('alphaGroupsContainer');
    if (!container) return;
    const all = getAllAlphabetItems();
    const counts = getMedalCounts();
    const nextItem = getNextUnconqueredItem();

    document.getElementById('alphaDoneCount').textContent = counts.bronze;
    const pct = Math.round((counts.bronze / Math.max(1, all.length)) * 100);
    document.getElementById('alphaProgressFill').style.width = `${pct}%`;

    const bEl = document.getElementById('bronzeCount');
    const sEl = document.getElementById('silverCount');
    const gEl = document.getElementById('goldCount');
    if (bEl) bEl.textContent = counts.bronze;
    if (sEl) sEl.textContent = counts.silver;
    if (gEl) gEl.textContent = counts.gold;

    const nextBtn = document.getElementById('startNextAlphaBtn');
    if (counts.gold >= all.length) {
      nextBtn.textContent = '👑 63个全金章小播音员！随机复习';
    } else if (counts.bronze >= all.length) {
      nextBtn.textContent = `🥇 继续打磨拿金章：${nextItem.symbol}`;
    } else {
      nextBtn.textContent = `🚀 立刻来玩：${nextItem.symbol}`;
    }

    const tierMeta = {
      0: { badge: '', status: '点我来学' },
      1: { badge: '🥉', status: '🥉 听懂铜章' },
      2: { badge: '🥈', status: '🥈 开口银章' },
      3: { badge: '🥇', status: '🥇 播音金章' }
    };

    container.innerHTML = '';
    (window.PINYIN_ALPHABET || []).forEach(group => {
      const gDone = group.items.filter(it => getMasteryTier(it.id) >= 1).length;
      const gGold = group.items.filter(it => getMasteryTier(it.id) >= 3).length;
      const card = document.createElement('div');
      card.className = 'alpha-group-card';
      card.style.borderTop = `5px solid ${group.color}`;
      card.innerHTML = `
        <div class="alpha-group-head">
          <div>
            <h3>${group.title} <span class="ja-hint">${group.titleJa}</span></h3>
            <p style="font-size:0.86rem; color:#4B5563; margin-top:3px;">${group.desc}</p>
            <p class="ja-hint">${group.descJa}</p>
          </div>
          <div class="island-progress-pill" style="color:${group.color};">点亮 ${gDone}/${group.items.length} · 🥇${gGold}</div>
        </div>
        <div class="alpha-grid"></div>
      `;

      const grid = card.querySelector('.alpha-grid');
      group.items.forEach(item => {
        const tier = getMasteryTier(item.id);
        const isNext = nextItem && nextItem.id === item.id && tier < 3;
        const meta = tierMeta[tier] || tierMeta[0];
        const tile = document.createElement('div');
        tile.className = `alpha-tile ${tier > 0 ? `tier-${tier}` : ''} ${isNext && tier === 0 ? 'next-target' : ''}`;
        tile.innerHTML = `
          ${meta.badge ? `<span class="alpha-medal-badge" title="${meta.status}">${meta.badge}</span>` : ''}
          ${item.jpHard ? '<span class="alpha-hard-dot" title="日语环境重点难点">🔥</span>' : ''}
          <div class="alpha-symbol">${item.symbol}</div>
          <div class="alpha-emoji">${item.emoji}</div>
          <div class="alpha-status">${tier === 0 && isNext ? '👉 下一个' : meta.status}</div>
        `;
        tile.addEventListener('click', () => {
          window.soundFX.click();
          openAlphabetModal({ ...item, groupTitle: group.title, groupColor: group.color });
        });
        grid.appendChild(tile);
      });

      container.appendChild(card);
    });
  }

  function openAlphabetModal(item) {
    const modal = document.getElementById('alphabetModal');
    document.getElementById('alphaModalGroupTitle').textContent = `${item.groupTitle} · 魔镜磨口音`;
    const body = document.getElementById('alphaModalBody');

    // 当前魔镜示范音（默认是字母本身，点四声或示范词时自动切换跟着练！）
    let activeTargetText = item.readText;
    let activeTargetLabel = item.symbol;
    let sessionRecords = 0;
    let sessionCompares = 0;
    let fallbackAllowed = false;

    const toneSection = item.tones
      ? `
        <div style="margin-top:12px;">
          <h4 style="font-size:0.94rem; margin-bottom:4px;">🎢 点听四声（点哪一个，小魔镜就陪你练哪一个！）</h4>
          <div class="tone-pad-grid">
            ${item.tones
              .map(
                (t, idx) => `
              <button class="tone-pad-btn" data-tone-idx="${idx}">
                <div class="tone-pad-label">${t.label}</div>
                <div class="tone-pad-sub">${t.text} 🔊</div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `
      : `
        <div style="margin-top:12px; background:#F0F9FF; border:2px solid #BAE6FD; border-radius:14px; padding:12px 14px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <div>
            <div style="font-size:0.84rem; font-weight:800; color:#0369A1;">🧩 拼读示范</div>
            <div style="font-size:1.1rem; font-weight:900; color:#0F172A;">${item.sampleBlend}</div>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn-3d btn-sky" id="alphaSamplePlayBtn" style="padding:9px 14px; font-size:0.88rem;">🔊 听示范词</button>
            <button class="btn-3d btn-purple" id="alphaSampleSlowBtn" style="padding:9px 14px; font-size:0.88rem;">🐢 慢读</button>
          </div>
        </div>
      `;

    body.innerHTML = `
      <div class="medal-ladder" id="alphaMedalLadder"></div>

      <div class="modal-hero-row">
        <div style="display:flex; align-items:center; gap:14px;">
          <div style="font-size:2.9rem;">${item.emoji}</div>
          <div>
            <div class="modal-big-pinyin">${item.symbol} ${item.jpHard ? '<span style="font-size:0.82rem; background:#FEE2E2; color:#B91C1C; padding:3px 8px; border-radius:999px; vertical-align:middle;">🔥 日华重点</span>' : ''}</div>
            <div style="font-weight:800; color:#4B5563;">${item.mnemonic} <span class="ja-hint">｜${item.mnemonicJa}</span></div>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn-3d btn-sky" id="alphaPlayBtn" style="padding:12px 18px; font-size:0.98rem;">🔊 听老师</button>
          <button class="btn-3d btn-purple" id="alphaSlowBtn" style="padding:12px 16px; font-size:0.96rem;">🐢 慢点听</button>
        </div>
      </div>

      <div style="background:#F8FAFC; border:2px solid #E2E8F0; border-radius:14px; padding:10px 14px; font-weight:800; color:#334155; font-size:0.92rem;">
        👄 小口诀：${item.tip}
      </div>

      ${toneSection}

      <div id="alphaMirrorSlot"></div>

      <div class="alpha-bottom-actions">
        <button class="btn-3d btn-green btn-upgrade-medal" id="conquerAlphaBtn"></button>
        <button class="btn-3d btn-orange btn-upgrade-medal" id="goNextAlphaModalBtn">➡️ 下一个拼音</button>
      </div>
    `;

    const ladderEl = document.getElementById('alphaMedalLadder');
    const claimBtn = document.getElementById('conquerAlphaBtn');

    function renderMedalLadderAndAction() {
      const curTier = getMasteryTier(item.id);
      ladderEl.innerHTML = `
        <div class="medal-step step-bronze ${curTier >= 1 ? 'earned' : 'current-goal'}">
          <span class="medal-step-icon">🥉</span>
          <span>1. 听懂铜章</span>
        </div>
        <div class="medal-step step-silver ${curTier >= 2 ? 'earned' : curTier === 1 ? 'current-goal' : ''}">
          <span class="medal-step-icon">🥈</span>
          <span>2. 开口银章</span>
        </div>
        <div class="medal-step step-gold ${curTier >= 3 ? 'earned' : curTier === 2 ? 'current-goal' : ''}">
          <span class="medal-step-icon">🥇</span>
          <span>3. 播音金章</span>
        </div>
      `;

      claimBtn.disabled = false;
      claimBtn.className = 'btn-3d btn-upgrade-medal';

      if (curTier === 0) {
        if (sessionCompares >= 1 || fallbackAllowed) {
          claimBtn.classList.add('btn-sky');
          claimBtn.textContent = '🥈 听完对比啦！直升开口银章 (+12💎)';
        } else {
          claimBtn.classList.add('btn-green');
          claimBtn.textContent = '🥉 我听懂啦！领听懂铜章 (+6💎)';
        }
      } else if (curTier === 1) {
        if (sessionCompares >= 1 || fallbackAllowed) {
          claimBtn.classList.add('btn-sky');
          claimBtn.textContent = '🥈 听完对比啦！升开口银章 (+10💎)';
        } else {
          claimBtn.classList.add('btn-ghost');
          claimBtn.textContent = '👆 先用魔镜录音+听对比，就能拿 🥈 银章！';
        }
      } else if (curTier === 2) {
        if (sessionRecords >= 2 || sessionCompares >= 2 || fallbackAllowed || (sessionRecords >= 1 && sessionCompares >= 1)) {
          claimBtn.classList.add('btn-gold');
          claimBtn.textContent = '🥇 越磨越准啦！领播音金章 (+15💎)';
        } else {
          claimBtn.classList.add('btn-ghost');
          claimBtn.textContent = '🎙️ 再对着魔镜打磨一遍，立刻升 🥇 金章！';
        }
      } else {
        claimBtn.classList.add('btn-gold');
        claimBtn.textContent = '🥇 已是金章播音员！复习打卡 (+3💎)';
      }
    }

    const mirrorWidget = mountEchoMirrorWidget(document.getElementById('alphaMirrorSlot'), {
      getTargetText: () => activeTargetText,
      getTargetLabel: () => activeTargetLabel,
      onRecorded: ({ recordCount, compareCount }) => {
        sessionRecords = recordCount;
        sessionCompares = compareCount;
        renderMedalLadderAndAction();
      },
      onCompared: ({ recordCount, compareCount }) => {
        sessionRecords = recordCount;
        sessionCompares = compareCount;
        renderMedalLadderAndAction();
      },
      onFallbackDone: () => {
        fallbackAllowed = true;
        renderMedalLadderAndAction();
      }
    });

    renderMedalLadderAndAction();
    modal.classList.add('open');
    setTimeout(() => window.voiceEngine.speak(item.readText, false), 180);

    document.getElementById('alphaPlayBtn').addEventListener('click', () => {
      activeTargetText = item.readText;
      activeTargetLabel = item.symbol;
      body.querySelectorAll('.tone-pad-btn').forEach(b => b.classList.remove('active-tone'));
      if (mirrorWidget) mirrorWidget.refreshTarget();
      window.voiceEngine.speak(item.readText, false);
    });
    document.getElementById('alphaSlowBtn').addEventListener('click', () => {
      window.voiceEngine.speak(activeTargetText, true);
    });

    if (item.tones) {
      body.querySelectorAll('.tone-pad-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.toneIdx);
          const toneObj = item.tones[idx];
          activeTargetText = toneObj.text;
          activeTargetLabel = `${toneObj.label} (${toneObj.text})`;
          body.querySelectorAll('.tone-pad-btn').forEach(b => b.classList.remove('active-tone'));
          btn.classList.add('active-tone');
          if (mirrorWidget) mirrorWidget.refreshTarget();
          window.voiceEngine.speak(toneObj.text, false);
        });
      });
    } else {
      const sp = document.getElementById('alphaSamplePlayBtn');
      const ss = document.getElementById('alphaSampleSlowBtn');
      if (sp) {
        sp.addEventListener('click', () => {
          activeTargetText = item.sampleWord;
          activeTargetLabel = item.sampleWord;
          if (mirrorWidget) mirrorWidget.refreshTarget();
          window.voiceEngine.speak(item.sampleWord, false);
        });
      }
      if (ss) ss.addEventListener('click', () => window.voiceEngine.speak(item.sampleWord, true));
    }

    claimBtn.addEventListener('click', () => {
      if (!state.pinyinMastery) state.pinyinMastery = {};
      if (!state.conqueredPinyin) state.conqueredPinyin = [];
      const curTier = getMasteryTier(item.id);
      let newTier = curTier;
      let gemAdd = 0;
      let xpAdd = 0;
      let praiseKind = 'bronze';
      let celebrate = false;

      if (curTier === 0) {
        if (sessionCompares >= 1 || fallbackAllowed) {
          newTier = 2;
          gemAdd = 12;
          xpAdd = 16;
          praiseKind = 'silver';
          celebrate = true;
        } else {
          newTier = 1;
          gemAdd = 6;
          xpAdd = 8;
          praiseKind = 'bronze';
        }
      } else if (curTier === 1) {
        if (sessionCompares >= 1 || fallbackAllowed) {
          newTier = 2;
          gemAdd = 10;
          xpAdd = 14;
          praiseKind = 'silver';
          celebrate = true;
        } else {
          // 温柔引导去点魔镜，不报错
          window.soundFX.click();
          if (mirrorWidget) {
            mirrorWidget.showPraise('先点上面的橘色大麦克风录一遍，再点绿色对比按钮，马上就能抱走 🥈 银章啦！', '🎙️');
          }
          return;
        }
      } else if (curTier === 2) {
        if (sessionRecords >= 2 || sessionCompares >= 2 || fallbackAllowed || (sessionRecords >= 1 && sessionCompares >= 1)) {
          newTier = 3;
          gemAdd = 15;
          xpAdd = 20;
          praiseKind = 'gold';
          celebrate = true;
        } else {
          window.soundFX.click();
          if (mirrorWidget) {
            mirrorWidget.showPraise('再点一次橘色麦克风磨一遍口音并听对比，闪亮 🥇 播音金章就是你的！', '✨');
          }
          return;
        }
      } else {
        gemAdd = 3;
        xpAdd = 5;
        praiseKind = 'gold';
      }

      if (newTier > curTier) {
        state.pinyinMastery[item.id] = newTier;
        if (!state.conqueredPinyin.includes(item.id)) {
          state.conqueredPinyin.push(item.id);
        }
      }
      state.gems += gemAdd;
      state.petXp += xpAdd;
      recordDailyProgress(1);
      saveState();

      window.soundFX.medal(newTier);
      if (celebrate) fireConfetti();
      renderHeaderAndDaily();
      renderAlphabet();
      renderPet();

      // 升级到银章后把本次 sessionRecords 重置为 0，引导再录一次冲金章（不刷同一条录音）
      if (curTier < 2 && newTier === 2) {
        sessionRecords = 0;
        sessionCompares = 0;
        fallbackAllowed = false;
      }

      renderMedalLadderAndAction();
      if (mirrorWidget) {
        const icon = newTier === 3 ? '🥇' : newTier === 2 ? '🥈' : '🥉';
        mirrorWidget.showPraise(`${pickPraise(praiseKind)}（+${gemAdd}💎 +${xpAdd}XP）`, icon);
      }
      if (curTier === 3) {
        claimBtn.disabled = true;
        claimBtn.textContent = '👑 金章复习打卡成功！点右边学下一个 →';
      }
    });

    document.getElementById('goNextAlphaModalBtn').addEventListener('click', () => {
      window.soundFX.click();
      const all = getAllAlphabetItems();
      const curIdx = all.findIndex(x => x.id === item.id);
      const next = all[(curIdx + 1) % all.length];
      openAlphabetModal(next);
    });
  }

  function closeAlphabetModal() {
    if (window.echoMirror) window.echoMirror.clearRecording();
    window.voiceEngine.stop();
    document.getElementById('alphabetModal').classList.remove('open');
  }

  // ==========================================
  // Tab 2: 易混 PK 实验室 & 盲听抽考
  // ==========================================
  function renderContrastLab() {
    const grid = document.getElementById('contrastGrid');
    grid.innerHTML = '';

    window.PINYIN_DATA.contrastPairs.forEach(pair => {
      const card = document.createElement('div');
      card.className = 'contrast-card';
      card.innerHTML = `
        <div class="contrast-head">
          <h4>${pair.title}</h4>
          <span class="contrast-tag">${pair.tag} <span class="ja-hint">/ ${pair.tagJa}</span></span>
        </div>
        <div class="contrast-sides">
          <button class="side-btn" data-text="${pair.left.char}">
            <div class="side-py">${pair.left.pinyin}</div>
            <div class="side-char">${pair.left.char} 🔊</div>
            <div class="side-hint">${pair.left.hint}</div>
          </button>
          <button class="side-btn" data-text="${pair.right.char}">
            <div class="side-py">${pair.right.pinyin}</div>
            <div class="side-char">${pair.right.char} 🔊</div>
            <div class="side-hint">${pair.right.hint}</div>
          </button>
        </div>
      `;
      card.querySelectorAll('.side-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          window.voiceEngine.speak(btn.dataset.text, false);
        });
      });
      grid.appendChild(card);
    });

    nextBlindQuestion(false);
  }

  function nextBlindQuestion(autoPlay = true) {
    const pairs = window.PINYIN_DATA.contrastPairs;
    const pair = pairs[Math.floor(Math.random() * pairs.length)];
    const isLeft = Math.random() < 0.5;
    const target = isLeft ? pair.left : pair.right;
    labCurrentQuestion = { pair, target, answered: false };

    const optsBox = document.getElementById('labOptionsContainer');
    optsBox.innerHTML = '';
    [pair.left, pair.right].forEach(side => {
      const btn = document.createElement('button');
      btn.className = 'blind-opt-btn';
      btn.innerHTML = `
        <div class="opt-py">${side.pinyin}</div>
        <div class="opt-ch">${side.char}（${side.hint}）</div>
      `;
      btn.addEventListener('click', () => {
        if (labCurrentQuestion.answered) {
          window.voiceEngine.speak(side.char, false);
          return;
        }
        const fb = document.getElementById('labFeedback');
        if (side.char === labCurrentQuestion.target.char) {
          labCurrentQuestion.answered = true;
          labCombo++;
          btn.classList.add('correct');
          window.soundFX.correct();
          state.gems += 5;
          state.petXp += 8;
          recordDailyProgress(1);
          saveState();
          renderHeaderAndDaily();
          renderPet();
          document.getElementById('labComboBadge').textContent = `连击 x${labCombo}`;
          fb.textContent = `🎯 听对了！正是「${side.pinyin} (${side.char})」+5💎！即将出下一题…`;
          setTimeout(() => nextBlindQuestion(true), 1200);
        } else {
          labCombo = 0;
          btn.classList.add('wrong');
          window.soundFX.wrong();
          document.getElementById('labComboBadge').textContent = `连击 x0`;
          fb.textContent = `再听一次哦！刚才你点的是「${side.pinyin}」，再点「播放考题音频」分辨一下！`;
          window.voiceEngine.speak(side.char, false);
        }
      });
      optsBox.appendChild(btn);
    });

    document.getElementById('labFeedback').textContent = `本组考题：${pair.title}（${pair.tag}）— 仔细听声音选出正确的一项！`;
    if (autoPlay) {
      setTimeout(() => window.voiceEngine.speak(target.char, false), 200);
    }
  }

  // ==========================================
  // Tab 3: 萌宠小屋（喂食升级 & 换装）
  // ==========================================
  function renderPet() {
    const stage = getCurrentPetStage();
    const nextStage = getNextPetStage();

    document.getElementById('petAvatarEmoji').textContent = stage.emoji;
    document.getElementById('petStageName').textContent = stage.name;
    document.getElementById('petStageNameJa').textContent = stage.nameJa;
    document.getElementById('petStageLevel').textContent = `Lv.${stage.level}`;
    document.getElementById('petStageDesc').textContent = stage.desc;
    document.getElementById('shopGemCount').textContent = state.gems;

    // 帽子与背景
    const hatAcc = window.PINYIN_DATA.petAccessories.find(a => a.id === state.equippedHat);
    document.getElementById('petHatDisplay').textContent =
      hatAcc && hatAcc.id !== 'hat_none' ? hatAcc.emoji : '';

    const bgAcc = window.PINYIN_DATA.petAccessories.find(a => a.id === state.equippedBg);
    const stageBgEl = document.getElementById('petStageBg');
    stageBgEl.className = `pet-stage ${bgAcc ? bgAcc.cssClass : 'pet-bg-meadow'}`;

    // XP 进度条
    if (nextStage) {
      const span = nextStage.minXp - stage.minXp;
      const cur = state.petXp - stage.minXp;
      const pct = Math.min(100, Math.round((cur / span) * 100));
      document.getElementById('petXpText').textContent = `${state.petXp} / ${nextStage.minXp} XP (下一阶：${nextStage.name})`;
      document.getElementById('petXpFill').style.width = `${pct}%`;
    } else {
      document.getElementById('petXpText').textContent = `${state.petXp} XP (已满级进化！👑)`;
      document.getElementById('petXpFill').style.width = '100%';
    }

    // 食物商店
    const foodGrid = document.getElementById('petFoodGrid');
    foodGrid.innerHTML = '';
    window.PINYIN_DATA.petFoods.forEach(food => {
      const item = document.createElement('div');
      item.className = 'food-item';
      item.innerHTML = `
        <div class="food-emoji">${food.emoji}</div>
        <div class="food-name">${food.name}</div>
        <div class="ja-hint">${food.nameJa}</div>
        <div class="food-xp">+${food.xp} XP</div>
        <button class="btn-3d btn-amber" style="padding:7px 12px; font-size:0.84rem;">喂食 (${food.cost}💎)</button>
      `;
      item.querySelector('button').addEventListener('click', () => {
        if (state.gems < food.cost) {
          document.getElementById('petSpeechBubble').textContent = '宝石还不够哦，快去闯关或易混PK台赚宝石吧！💎';
          window.soundFX.wrong();
          return;
        }
        const prevLv = getCurrentPetStage().level;
        state.gems -= food.cost;
        state.petXp += food.xp;
        saveState();

        const newStage = getCurrentPetStage();
        const avatar = document.getElementById('petAvatarEmoji');
        avatar.classList.remove('happy-jump');
        void avatar.offsetWidth;
        avatar.classList.add('happy-jump');

        if (newStage.level > prevLv) {
          window.soundFX.fanfare();
          fireConfetti();
          document.getElementById('petSpeechBubble').textContent = `✨ 哇！！我进化成「${newStage.name}」啦！！`;
        } else {
          window.soundFX.feed();
          document.getElementById('petSpeechBubble').textContent = food.msg;
        }
        renderHeaderAndDaily();
        renderPet();
      });
      foodGrid.appendChild(item);
    });

    // 装扮衣橱
    const accGrid = document.getElementById('petAccessoryGrid');
    accGrid.innerHTML = '';
    window.PINYIN_DATA.petAccessories.forEach(acc => {
      const owned = state.ownedAccessories.includes(acc.id);
      const equipped =
        (acc.slot === 'hat' && state.equippedHat === acc.id) ||
        (acc.slot === 'bg' && state.equippedBg === acc.id);
      const item = document.createElement('div');
      item.className = `acc-item ${equipped ? 'equipped' : ''}`;
      item.innerHTML = `
        <div class="acc-emoji">${acc.emoji}</div>
        <div class="acc-name">${acc.name}</div>
        <button class="btn-3d ${equipped ? 'btn-green' : owned ? 'btn-sky' : 'btn-purple'}" style="padding:6px 10px; font-size:0.8rem;">
          ${equipped ? '已穿戴 ✓' : owned ? '换上' : `解锁 ${acc.cost}💎`}
        </button>
      `;
      item.querySelector('button').addEventListener('click', () => {
        if (!owned) {
          if (state.gems < acc.cost) {
            document.getElementById('petSpeechBubble').textContent = '宝石不够解锁这个装扮，去闯一关就够啦！💎';
            window.soundFX.wrong();
            return;
          }
          state.gems -= acc.cost;
          state.ownedAccessories.push(acc.id);
          window.soundFX.fanfare();
        } else {
          window.soundFX.click();
        }
        if (acc.slot === 'hat') state.equippedHat = acc.id;
        if (acc.slot === 'bg') state.equippedBg = acc.id;
        saveState();
        renderHeaderAndDaily();
        renderPet();
        document.getElementById('petSpeechBubble').textContent = `换上「${acc.name}」好好看呀！✨`;
      });
      accGrid.appendChild(item);
    });
  }

  // ==========================================
  // 初始化事件绑定
  // ==========================================
  function init() {
    // 主 Tab 切换
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.soundFX.click();
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
      });
    });

    // 日语辅助开关
    document.getElementById('jaToggleBtn').addEventListener('click', () => {
      window.soundFX.click();
      state.showJa = !state.showJa;
      saveState();
      renderHeaderAndDaily();
    });

    // 顶部 Logo 点击问候
    document.getElementById('brandLogo').addEventListener('click', () => {
      window.voiceEngine.speak('欢迎来到拼音冒险岛！', false);
    });

    // 每日宝箱领取
    document.getElementById('claimDailyChestBtn').addEventListener('click', () => {
      if (state.dailyTaskCount < 3 || state.dailyChestDate === todayStr()) return;
      state.dailyChestDate = todayStr();
      state.gems += 15;
      state.petXp += 20;
      saveState();
      window.soundFX.fanfare();
      fireConfetti();
      renderHeaderAndDaily();
      renderPet();
    });

    // 易混实验室播放考题
    document.getElementById('labPlayAudioBtn').addEventListener('click', () => {
      if (labCurrentQuestion) {
        window.voiceEngine.speak(labCurrentQuestion.target.char, false);
      }
    });

    // 宠物点击互动
    document.getElementById('petAvatarEmoji').addEventListener('click', () => {
      const stage = getCurrentPetStage();
      const avatar = document.getElementById('petAvatarEmoji');
      avatar.classList.remove('happy-jump');
      void avatar.offsetWidth;
      avatar.classList.add('happy-jump');
      window.soundFX.feed();
      document.getElementById('petSpeechBubble').textContent = stage.speech;
    });

    // 关闭弹窗
    document.getElementById('closeLessonBtn').addEventListener('click', closeLessonModal);
    document.getElementById('lessonModal').addEventListener('click', (e) => {
      if (e.target.id === 'lessonModal') closeLessonModal();
    });
    document.getElementById('closeAlphaBtn').addEventListener('click', closeAlphabetModal);
    document.getElementById('alphabetModal').addEventListener('click', (e) => {
      if (e.target.id === 'alphabetModal') closeAlphabetModal();
    });
    document.getElementById('startNextAlphaBtn').addEventListener('click', () => {
      window.soundFX.click();
      openAlphabetModal(getNextUnconqueredItem());
    });

    renderHeaderAndDaily();
    renderIslands();
    renderAlphabet();
    renderContrastLab();
    renderPet();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
