// 萌爪训犬 v2.0 - 元宝专属极简闯关与如厕记录控制器
const STORAGE_KEY = 'mengzhua_yuanbao_v2';

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatTimeHHMM(ts) {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

class YuanBaoApp {
  constructor() {
    this.currentTab = 'home';
    this.activeLevelId = null;
    this.stepIndex = 0;
    this.showingPitfall = false;
    this.pottyKind = '尿尿';
    this.lastPottyFeedback = null; // 'hit' | 'miss' | null

    this.state = this.loadState();
    this.init();
  }

  getDefaultState() {
    // 兼容继承 v1 已上传的头像（如果有）
    let oldAvatar = '';
    try {
      const v1 = JSON.parse(localStorage.getItem('mengzhua_trainer_state_v1') || '{}');
      if (v1.dog && v1.dog.avatarDataUrl) oldAvatar = v1.dog.avatarDataUrl;
    } catch (_) {}

    return {
      guideDismissed: false,
      dog: Object.assign({}, window.YUANBAO_PRESET, {
        avatarDataUrl: oldAvatar || ''
      }),
      completedLevels: {}, // { lv1_potty: count }
      pottyLogs: [],
      weightLogs: [
        { id: Date.now(), date: getTodayStr(), weight: '', note: '元宝专属成长本开启（2026.10.07出生 · 疫苗及狂犬已齐）' }
      ]
    };
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this.getDefaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(this.getDefaultState(), parsed, {
        dog: Object.assign({}, window.YUANBAO_PRESET, parsed.dog || {})
      });
    } catch (_) {
      return this.getDefaultState();
    }
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (_) {}
  }

  init() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    this.renderAll();
    // 每分钟自动刷新“距离上次排尿多少分钟”的状态条
    setInterval(() => {
      if (this.currentTab === 'potty') this.renderPotty();
    }, 60000);
  }

  showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { el.style.display = 'none'; }, 2600);
  }

  switchTab(tab) {
    this.currentTab = tab;
    document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(`tab-${tab}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.renderAll();
  }

  renderAll() {
    this.renderHome();
    this.renderPotty();
    this.renderDog();
  }

  getCurrentFocusLevel() {
    // 找到第一门尚未通关的关卡；若全部通关则返回最后一关
    const next = window.LEVELS_DB.find(lv => !this.state.completedLevels[lv.id]);
    return next || window.LEVELS_DB[window.LEVELS_DB.length - 1];
  }

  // ==================== Tab 1: 极简闯关路线图 ====================
  renderHome() {
    const el = document.getElementById('tab-home');
    if (!el) return;
    const dog = this.state.dog;
    const ageStr = window.calcDogAgeText(dog.birthday);
    const focusLv = this.getCurrentFocusLevel();
    const doneCount = Object.keys(this.state.completedLevels).filter(k => this.state.completedLevels[k] > 0).length;

    const avatarHtml = dog.avatarDataUrl
      ? `<img src="${dog.avatarDataUrl}" alt="元宝" />`
      : `<span>🐶</span>`;

    el.innerHTML = `
      <!-- 顶部极简状态栏 -->
      <div class="top-dog-bar">
        <div class="dog-pill" onclick="app.switchTab('dog')">
          <div class="mini-avatar">${avatarHtml}</div>
          <div>
            <div style="font-weight:900;font-size:16px;">${escapeHtml(dog.name)} <span style="font-size:12px;color:var(--primary-dark);font-weight:700;">${escapeHtml(dog.gender)}</span></div>
            <div style="font-size:12px;color:var(--text-sub);">${escapeHtml(ageStr)}</div>
          </div>
        </div>
        <button class="btn-aid-pill" onclick="app.openFirstAidMenu()">🚑 问题急救</button>
      </div>

      <!-- 首次 10 秒看懂引导卡（可一键关闭） -->
      ${!this.state.guideDismissed ? `
        <div class="guide-box">
          <div style="font-size:13px;color:#92400E;">
            <div style="font-weight:900;margin-bottom:4px;">👋 怎么用最有效？（就 2 件事）</div>
            <div>1️⃣ 每天花 <b>3 分钟</b> 点下方橙色大卡片闯 1 关<br/>2️⃣ 元宝每次尿完，去底部<b>【如厕】</b>点一下尿对或尿偏</div>
          </div>
          <button onclick="app.dismissGuide()" style="border:none;background:none;color:#B45309;font-weight:900;font-size:13px;cursor:pointer;white-space:nowrap;">懂啦✕</button>
        </div>
      ` : ''}

      <!-- 首屏唯一焦点：当前主线关卡 -->
      <div class="focus-card">
        <div class="focus-badge">🎯 当前主线 · 第 ${focusLv.num} / ${window.LEVELS_DB.length} 关（已通 ${doneCount} 关）</div>
        <h1 class="focus-title">${focusLv.icon} ${escapeHtml(focusLv.title)}</h1>
        <p class="focus-goal">${escapeHtml(focusLv.goal)}</p>
        <button class="btn-start-focus" onclick="app.openLevel('${focusLv.id}')">
          ▶️ 开始看图学习（共 ${focusLv.steps.length} 步）
        </button>
      </div>

      <!-- 竖向连线闯关地图 -->
      ${window.ROADMAP_STAGES.map(st => {
        const stageLevels = window.LEVELS_DB.filter(l => l.stage === st.id);
        return `
          <div class="stage-block">
            <div class="stage-header">
              <span class="stage-name">${escapeHtml(st.title)}</span>
              <span class="stage-tag">${escapeHtml(st.tag)}</span>
            </div>
            <div class="roadmap-list">
              ${stageLevels.map(lv => {
                const isDone = !!this.state.completedLevels[lv.id];
                const isCurrent = lv.id === focusLv.id && !isDone;
                return `
                  <div class="level-node ${isDone ? 'done' : isCurrent ? 'current' : ''}" onclick="app.openLevel('${lv.id}')">
                    <div class="level-dot">${isDone ? '✓' : lv.num}</div>
                    <div class="level-icon">${lv.icon}</div>
                    <div style="flex:1;min-width:0;">
                      <div style="font-weight:800;font-size:15px;color:var(--text);">${escapeHtml(lv.title)}</div>
                      <div style="font-size:12.2px;color:var(--text-sub);margin-top:2px;">${escapeHtml(lv.goal)}</div>
                    </div>
                    <div style="font-size:13px;font-weight:800;color:${isDone ? 'var(--mint-dark)' : 'var(--primary)'};">
                      ${isDone ? '已掌握' : '去学 →'}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    `;
  }

  dismissGuide() {
    this.state.guideDismissed = true;
    this.saveState();
    this.renderHome();
  }

  // ==================== 一屏一步：课程闪卡弹窗 ====================
  openLevel(levelId) {
    const lv = window.LEVELS_DB.find(x => x.id === levelId);
    if (!lv) return;
    this.activeLevelId = levelId;
    this.stepIndex = 0;
    this.showingPitfall = false;
    this.renderLevelFlashcard();
    document.getElementById('flashModal').classList.add('open');
  }

  togglePitfallView() {
    this.showingPitfall = !this.showingPitfall;
    this.renderLevelFlashcard();
  }

  renderLevelFlashcard() {
    const lv = window.LEVELS_DB.find(x => x.id === this.activeLevelId);
    if (!lv) return;

    document.getElementById('modalTitle').textContent = `第 ${lv.num} 关：${lv.title}`;
    const pitBtn = document.getElementById('pitfallBtn');
    pitBtn.style.display = 'inline-block';
    pitBtn.textContent = this.showingPitfall ? '← 回步骤' : '💡 避坑';

    const body = document.getElementById('modalBody');
    const footer = document.getElementById('modalFooter');

    if (this.showingPitfall) {
      body.innerHTML = `
        <div class="flashcard-box" style="justify-content:flex-start;gap:14px;">
          <div style="font-size:18px;font-weight:900;">⚖️ 这一关千万注意：</div>
          <div style="background:#FFF1F2;border:1.5px solid #FECDD3;border-radius:16px;padding:15px;color:#9F1239;">
            <div style="font-weight:900;font-size:15px;margin-bottom:5px;">❌ 错误做法：</div>
            <div style="font-size:14.5px;">${escapeHtml(lv.pitfall.wrong)}</div>
          </div>
          <div style="background:#ECFDF5;border:1.5px solid #6EE7B7;border-radius:16px;padding:15px;color:#065F46;">
            <div style="font-weight:900;font-size:15px;margin-bottom:5px;">✅ 正确做法：</div>
            <div style="font-size:14.5px;">${escapeHtml(lv.pitfall.right)}</div>
          </div>
        </div>
      `;
      footer.innerHTML = `
        <button class="btn-nav btn-next" style="width:100%;" onclick="app.togglePitfallView()">返回步骤闪卡</button>
      `;
      return;
    }

    const step = lv.steps[this.stepIndex];
    const total = lv.steps.length;
    const svgDiagram = window.ILLUSTRATIONS[step.svg] || '';

    body.innerHTML = `
      <!-- 顶部步骤进度条 -->
      <div class="step-dots">
        ${lv.steps.map((_, idx) => `
          <div class="step-dot ${idx < this.stepIndex ? 'done' : idx === this.stepIndex ? 'active' : ''}"></div>
        `).join('')}
      </div>

      <!-- 一屏一步视觉闪卡 -->
      <div class="flashcard-box">
        <div>
          <div>${svgDiagram}</div>
          <h2 class="flash-headline">${escapeHtml(step.headline)}</h2>
          <div>
            ${step.bullets.map(b => `
              <div class="flash-bullet">
                <span style="color:var(--primary);font-weight:900;">●</span>
                <span>${escapeHtml(b)}</span>
              </div>
            `).join('')}
          </div>
        </div>
        ${step.tip ? `<div class="flash-tip">${escapeHtml(step.tip)}</div>` : ''}
      </div>
    `;

    const isLast = this.stepIndex === total - 1;
    footer.innerHTML = `
      <div class="btn-row">
        ${this.stepIndex > 0 ? `
          <button class="btn-nav btn-prev" onclick="app.prevStep()">← 上一步</button>
        ` : ''}
        ${!isLast ? `
          <button class="btn-nav btn-next" onclick="app.nextStep()">
            下一步 (${this.stepIndex + 1}/${total}) →
          </button>
        ` : `
          <button class="btn-nav btn-finish" onclick="app.completeCurrentLevel()">
            ✅ 学会啦！过关打卡
          </button>
        `}
      </div>
    `;
  }

  prevStep() {
    if (this.stepIndex > 0) {
      this.stepIndex--;
      this.renderLevelFlashcard();
    }
  }

  nextStep() {
    const lv = window.LEVELS_DB.find(x => x.id === this.activeLevelId);
    if (lv && this.stepIndex < lv.steps.length - 1) {
      this.stepIndex++;
      this.renderLevelFlashcard();
    }
  }

  completeCurrentLevel() {
    const lv = window.LEVELS_DB.find(x => x.id === this.activeLevelId);
    if (!lv) return;
    const wasDone = !!this.state.completedLevels[lv.id];
    this.state.completedLevels[lv.id] = (this.state.completedLevels[lv.id] || 0) + 1;
    this.saveState();
    this.closeModal();
    this.renderAll();

    if (!wasDone) {
      const stamp = window.PASSPORT_STAMPS.find(s => s.levelId === lv.id);
      this.showToast(stamp ? `🎉 恭喜过关！为元宝盖上【${stamp.name}】印章！` : `🎉 第 ${lv.num} 关打卡完成！已点亮下一关！`);
    } else {
      this.showToast(`✅ 复习打卡完成！元宝越来越棒啦！`);
    }
  }

  // ==================== 右上角：问题急救菜单与 3 步急救卡 ====================
  openFirstAidMenu() {
    this.activeLevelId = null;
    document.getElementById('modalTitle').textContent = '🚑 遇到状况点哪个？（3步解决）';
    document.getElementById('pitfallBtn').style.display = 'none';

    const body = document.getElementById('modalBody');
    const footer = document.getElementById('modalFooter');

    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:11px;">
        ${window.FIRST_AID_DB.map(item => `
          <div class="card" style="margin:0;display:flex;align-items:center;justify-content:space-between;cursor:pointer;" onclick="app.openFirstAidDetail('${item.id}')">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:28px;">${item.icon}</span>
              <div>
                <div style="font-weight:900;font-size:15.5px;">${escapeHtml(item.title)}</div>
                <div style="font-size:12.2px;color:var(--primary-dark);font-weight:700;margin-top:2px;">${escapeHtml(item.headline)}</div>
              </div>
            </div>
            <span style="color:var(--text-sub);font-weight:900;">→</span>
          </div>
        `).join('')}
      </div>
    `;
    footer.innerHTML = `
      <button class="btn-nav btn-prev" style="width:100%;" onclick="app.closeModal()">关闭</button>
    `;
    document.getElementById('flashModal').classList.add('open');
  }

  openFirstAidDetail(aidId) {
    const item = window.FIRST_AID_DB.find(x => x.id === aidId);
    if (!item) return;
    document.getElementById('modalTitle').textContent = `${item.icon} ${item.title}`;
    document.getElementById('pitfallBtn').style.display = 'none';

    const body = document.getElementById('modalBody');
    const footer = document.getElementById('modalFooter');
    const svg = window.ILLUSTRATIONS[item.svg] || '';

    body.innerHTML = `
      <div class="flashcard-box" style="justify-content:flex-start;">
        <div>${svg}</div>
        <h2 class="flash-headline" style="color:#BE123C;">${escapeHtml(item.headline)}</h2>
        <div>
          ${item.steps.map(s => `
            <div style="background:#FFF9F4;border-radius:13px;padding:11px 13px;margin-bottom:9px;font-size:14.2px;font-weight:600;color:var(--text);">
              ${escapeHtml(s)}
            </div>
          `).join('')}
        </div>
      </div>
    `;
    footer.innerHTML = `
      <div class="btn-row">
        <button class="btn-nav btn-prev" onclick="app.openFirstAidMenu()">← 其他问题</button>
        <button class="btn-nav btn-finish" onclick="app.closeModal()">懂啦，去处理</button>
      </div>
    `;
  }

  closeModal() {
    document.getElementById('flashModal').classList.remove('open');
  }

  // ==================== Tab 2: 傻瓜式尿垫记录页（零倒计时迷惑） ====================
  logPotty(hit) {
    this.state.pottyLogs.unshift({
      id: Date.now(),
      ts: Date.now(),
      date: getTodayStr(),
      hit: !!hit,
      kind: this.pottyKind
    });
    if (this.state.pottyLogs.length > 200) {
      this.state.pottyLogs = this.state.pottyLogs.slice(0, 200);
    }
    this.lastPottyFeedback = hit ? 'hit' : 'miss';
    this.saveState();
    this.renderPotty();

    if (hit) {
      this.showToast('🎉 太棒啦！快夸一句“元宝好乖”喂零食！');
    }
  }

  deletePottyLog(id) {
    this.state.pottyLogs = this.state.pottyLogs.filter(x => x.id !== id);
    this.saveState();
    this.renderPotty();
  }

  openPenDiagramModal() {
    document.getElementById('modalTitle').textContent = '📐 围栏摆放与抱去尿垫时机';
    document.getElementById('pitfallBtn').style.display = 'none';
    document.getElementById('modalBody').innerHTML = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="card" style="margin:0;">
          <div style="font-weight:900;font-size:15px;margin-bottom:8px;">1. 围栏“一室一卫”正确摆法：</div>
          ${window.ILLUSTRATIONS.pen_layout}
        </div>
        <div class="card" style="margin:0;">
          <div style="font-weight:900;font-size:15px;margin-bottom:8px;">2. 不用等，这 4 个时刻直接抱上尿垫：</div>
          ${window.ILLUSTRATIONS.potty_signals}
        </div>
      </div>
    `;
    document.getElementById('modalFooter').innerHTML = `
      <button class="btn-nav btn-next" style="width:100%;" onclick="app.closeModal()">看懂啦</button>
    `;
    document.getElementById('flashModal').classList.add('open');
  }

  renderPotty() {
    const el = document.getElementById('tab-potty');
    if (!el) return;

    const logs = this.state.pottyLogs;
    const today = getTodayStr();
    const todayLogs = logs.filter(x => x.date === today);
    const todayHits = todayLogs.filter(x => x.hit).length;
    const todayRate = todayLogs.length ? Math.round((todayHits / todayLogs.length) * 100) : null;

    // 根据距离上一泡尿的时间，自动给出清晰直白的膀胱安全期判断！
    let bladderClass = 'neutral';
    let bladderIcon = '🚽';
    let bladderTitle = '元宝刚刚拉尿了吗？点下方大按钮记一笔';
    let bladderSub = '帮你自动判断接下来能不能放心放她在客厅自由玩';

    if (logs.length > 0) {
      const minsAgo = Math.max(0, Math.floor((Date.now() - logs[0].ts) / 60000));
      if (minsAgo <= 40 && logs[0].hit) {
        bladderClass = 'safe';
        bladderIcon = '🟢';
        bladderTitle = `膀胱刚排空（${minsAgo === 0 ? '刚刚' : minsAgo + ' 分钟前'}）`;
        bladderSub = '现在是客厅自由玩耍安全期！暂时不会乱尿啦';
      } else if (minsAgo >= 60 && minsAgo < 180) {
        bladderClass = 'watch';
        bladderIcon = '🟡';
        bladderTitle = `距上次排泄已过 ${minsAgo} 分钟`;
        bladderSub = '2个月幼犬差不多又有尿意了，看到低头转圈闻地快抱上尿垫！';
      } else if (minsAgo < 60) {
        bladderClass = 'neutral';
        bladderIcon = '🕒';
        bladderTitle = `上次记录：${minsAgo === 0 ? '刚刚' : minsAgo + ' 分钟前'}`;
        bladderSub = '睡醒、吃完饭 10 分钟记得直接抱元宝去尿垫哦';
      }
    }

    // 近 7 天柱状图
    const days7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const ds = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const items = logs.filter(x => x.date === ds);
      const pct = items.length ? Math.round((items.filter(x => x.hit).length / items.length) * 100) : null;
      days7.push({ label: i === 0 ? '今天' : `${d.getMonth() + 1}/${d.getDate()}`, pct });
    }

    el.innerHTML = `
      <!-- 顶部实时膀胱安全期判断卡 -->
      <div class="bladder-status ${bladderClass}">
        <span style="font-size:28px;">${bladderIcon}</span>
        <div>
          <div style="font-weight:900;font-size:15px;">${escapeHtml(bladderTitle)}</div>
          <div style="font-size:12.5px;opacity:0.9;margin-top:2px;">${escapeHtml(bladderSub)}</div>
        </div>
      </div>

      <!-- 核心操作卡：只有两个傻瓜式大按钮 -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-weight:900;font-size:16px;">记录元宝刚刚这泡：</span>
          <div style="display:flex;gap:6px;">
            <button onclick="app.pottyKind='尿尿';app.renderPotty();" style="border:1px solid var(--border);background:${this.pottyKind === '尿尿' ? 'var(--primary-soft)' : '#fff'};color:${this.pottyKind === '尿尿' ? 'var(--primary-dark)' : 'var(--text-sub)'};border-radius:10px;padding:5px 10px;font-size:12.5px;font-weight:800;cursor:pointer;">💧 尿尿</button>
            <button onclick="app.pottyKind='便便';app.renderPotty();" style="border:1px solid var(--border);background:${this.pottyKind === '便便' ? 'var(--primary-soft)' : '#fff'};color:${this.pottyKind === '便便' ? 'var(--primary-dark)' : 'var(--text-sub)'};border-radius:10px;padding:5px 10px;font-size:12.5px;font-weight:800;cursor:pointer;">💩 便便</button>
          </div>
        </div>

        <div class="giant-potty-grid">
          <button class="giant-potty-btn hit" onclick="app.logPotty(true)">
            <span style="font-size:34px;">🎯</span>
            <span style="font-size:16.5px;font-weight:900;">尿在尿垫上了</span>
            <span style="font-size:11.5px;opacity:0.9;">夸“好！”+ 给零食</span>
          </button>
          <button class="giant-potty-btn miss" onclick="app.logPotty(false)">
            <span style="font-size:34px;">💦</span>
            <span style="font-size:16.5px;font-weight:900;">尿在地板上了</span>
            <span style="font-size:11.5px;opacity:0.85;">查看 3 步除味止损</span>
          </button>
        </div>

        <!-- 点击尿偏后，当场直接给出3句极简动作指导 -->
        ${this.lastPottyFeedback === 'miss' ? `
          <div style="background:#FFF1F2;border:1.5px solid #FECDD3;border-radius:14px;padding:12px;margin-top:8px;color:#9F1239;font-size:13.2px;">
            <div style="font-weight:900;margin-bottom:4px;">🚑 现在立刻做这 3 步：</div>
            <div>1. <b>闭嘴不骂</b>（骂她只会学会躲沙发底偷尿）</div>
            <div>2. <b>先把元宝抱进围栏</b>（别让她看你擦地）</div>
            <div>3. <b>喷生物酶除臭剂</b>静置 5 分钟分解味道（禁用84）</div>
          </div>
        ` : ''}

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);font-size:13px;">
          <span>今日共记 <b>${todayLogs.length}</b> 次（对 ${todayHits} 次）</span>
          <span>今日准确率：<b style="color:var(--mint-dark);font-size:15px;">${todayRate !== null ? todayRate + '%' : '--'}</b></span>
        </div>
      </div>

      <!-- 一键看摆法示意图 -->
      <div class="card" style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;background:#FFFBEB;border-color:#FDE68A;" onclick="app.openPenDiagramModal()">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:24px;">📐</span>
          <div>
            <div style="font-weight:900;font-size:14.5px;color:#92400E;">围栏尿垫怎么摆？什么时候抱她去？</div>
            <div style="font-size:12px;color:#B45309;">点此看 2 张直观平面示意图</div>
          </div>
        </div>
        <span style="font-weight:900;color:#B45309;">查看 →</span>
      </div>

      <!-- 近 7 天准确率 -->
      <div class="card">
        <div style="font-weight:900;font-size:15px;">📈 元宝近 7 天尿垫准确率</div>
        <div class="bar-chart">
          ${days7.map(d => `
            <div class="bar-col">
              <span class="bar-pct">${d.pct !== null ? d.pct + '%' : '-'}</span>
              <div class="bar-track">
                <div class="bar-val" style="height:${d.pct !== null ? Math.max(8, d.pct) : 0}%;"></div>
              </div>
              <span class="bar-day">${d.label}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 最近 5 条记录（可撤销误触） -->
      ${logs.length > 0 ? `
        <div class="card" style="padding:8px 15px;">
          ${logs.slice(0, 5).map(item => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--border);font-size:13.5px;">
              <div>
                <b style="color:${item.hit ? 'var(--mint-dark)' : '#E11D48'};">${item.hit ? '✅ 尿垫命中' : '💦 尿在外面'}</b>
                <span style="font-size:12px;color:var(--text-sub);margin-left:6px;">(${escapeHtml(item.kind)})</span>
              </div>
              <div style="font-size:12px;color:var(--text-sub);">
                ${escapeHtml(item.date.slice(5))} ${formatTimeHHMM(item.ts)}
                <button onclick="app.deletePottyLog(${item.id})" style="border:none;background:none;color:#9CA3AF;margin-left:8px;cursor:pointer;">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  // ==================== Tab 3: 元宝专属档案与印章页 ====================
  renderDog() {
    const el = document.getElementById('tab-dog');
    if (!el) return;
    const dog = this.state.dog;
    const ageStr = window.calcDogAgeText(dog.birthday);
    const stamps = window.PASSPORT_STAMPS.map(s => ({
      ...s,
      lit: !!this.state.completedLevels[s.levelId]
    }));
    const litCount = stamps.filter(s => s.lit).length;

    el.innerHTML = `
      <!-- 元宝专属身份证卡片 -->
      <div class="card" style="background:linear-gradient(135deg, #FFF7ED, #FFEDD5);border-color:#FDBA74;">
        <div style="display:flex;align-items:center;gap:14px;">
          <label style="cursor:pointer;text-align:center;">
            <div class="mini-avatar" style="width:66px;height:66px;border-radius:20px;font-size:34px;background:#fff;">
              ${dog.avatarDataUrl ? `<img src="${dog.avatarDataUrl}" />` : '🐶'}
            </div>
            <div style="font-size:11px;color:var(--primary-dark);font-weight:800;margin-top:4px;">点此换照片</div>
            <input type="file" accept="image/*" style="display:none;" onchange="app.onPickAvatar(this)" />
          </label>
          <div style="flex:1;">
            <div style="font-size:20px;font-weight:900;">${escapeHtml(dog.name)} <span style="font-size:13px;color:var(--primary-dark);">${escapeHtml(dog.gender)}</span></div>
            <div style="font-size:13px;color:#9A3412;margin-top:3px;">🐕 ${escapeHtml(dog.breedName)} · ${escapeHtml(ageStr)}</div>
            <div style="font-size:12px;color:#065F46;font-weight:700;margin-top:4px;">🎂 ${escapeHtml(dog.birthday)} · 🛡️ ${escapeHtml(dog.vaccineStatus)}</div>
          </div>
        </div>
      </div>

      <!-- 12枚闯关荣誉印章 -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-weight:900;font-size:15.5px;">🛂 元宝的闯关印章墙</span>
          <span style="font-size:12.5px;color:var(--primary-dark);font-weight:800;">已集齐 ${litCount} / ${stamps.length}</span>
        </div>
        <div class="stamp-grid">
          ${stamps.map(s => `
            <div class="stamp-box ${s.lit ? 'lit' : ''}" onclick="app.openLevel('${s.levelId}')">
              <div style="font-size:26px;">${s.icon}</div>
              <div style="font-size:12px;font-weight:800;margin-top:4px;">${escapeHtml(s.name)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 元宝体重成长小账本 -->
      <div class="card">
        <div style="font-weight:900;font-size:15.5px;margin-bottom:10px;">⚖️ 元宝成长与体重记录</div>
        <div style="display:flex;gap:8px;margin-bottom:12px;">
          <input id="wInput" type="number" step="0.1" class="form-input" placeholder="体重(kg)" style="width:105px;" />
          <input id="nInput" type="text" class="form-input" placeholder="记一句今天的小进步..." style="flex:1;" />
          <button onclick="app.addWeightNote()" style="border:none;background:var(--primary);color:#fff;font-weight:900;border-radius:13px;padding:0 15px;cursor:pointer;white-space:nowrap;">记一笔</button>
        </div>
        <div>
          ${(this.state.weightLogs || []).map(w => `
            <div style="padding:9px 0;border-top:1px solid var(--border);font-size:13.5px;display:flex;justify-content:space-between;align-items:center;">
              <div>
                ${w.weight ? `<b style="color:var(--primary-dark);margin-right:6px;">${escapeHtml(w.weight)} kg</b>` : ''}
                <span>${escapeHtml(w.note)}</span>
              </div>
              <span style="font-size:11.5px;color:var(--text-sub);white-space:nowrap;margin-left:8px;">${escapeHtml(w.date.slice(5))}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  onPickAvatar(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const sz = 180;
        canvas.width = sz;
        canvas.height = sz;
        const ctx = canvas.getContext('2d');
        const m = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, sz, sz);
        this.state.dog.avatarDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        this.saveState();
        this.renderAll();
        this.showToast('📸 已换上元宝的新头像！');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  addWeightNote() {
    const w = document.getElementById('wInput')?.value.trim() || '';
    const n = document.getElementById('nInput')?.value.trim() || '';
    if (!w && !n) {
      this.showToast('填一下体重或一句话吧');
      return;
    }
    this.state.weightLogs.unshift({
      id: Date.now(),
      date: getTodayStr(),
      weight: w,
      note: n || '日常称重打卡'
    });
    this.saveState();
    this.renderDog();
    this.showToast('📖 已记入元宝成长本！');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.app = new YuanBaoApp();
});
