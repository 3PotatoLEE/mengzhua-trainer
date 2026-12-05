// 看图秒懂 SVG 视觉图解库（替代枯燥长文字，一屏一张直观图）
window.ILLUSTRATIONS = {
  // 1. 围栏一室一卫平面摆放图
  pen_layout: `
    <svg viewBox="0 0 320 165" width="100%" height="155">
      <rect x="12" y="12" width="296" height="141" rx="16" fill="#FFFBEB" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 5"/>
      <text x="160" y="31" text-anchor="middle" font-size="12" font-weight="bold" fill="#B45309">1.5m × 1.5m 围栏俯视平面图</text>
      <!-- 左侧休息吃饭区 -->
      <rect x="26" y="42" width="112" height="96" rx="12" fill="#FEF3C7" stroke="#FBBF24" stroke-width="1.5"/>
      <text x="82" y="75" text-anchor="middle" font-size="26">🛏️ 🥣</text>
      <text x="82" y="102" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">睡窝 + 水碗</text>
      <text x="82" y="121" text-anchor="middle" font-size="11" fill="#B45309">天性不在窝边尿</text>
      <!-- 中间过道 -->
      <text x="158" y="95" text-anchor="middle" font-size="18" fill="#D97706">↔️</text>
      <!-- 右侧网格尿垫区 -->
      <rect x="178" y="42" width="116" height="96" rx="12" fill="#DBEAFE" stroke="#60A5FA" stroke-width="2"/>
      <text x="236" y="75" text-anchor="middle" font-size="26">🧻</text>
      <text x="236" y="102" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">网格狗厕所</text>
      <text x="236" y="121" text-anchor="middle" font-size="11" fill="#2563EB">卡住尿垫防撕咬</text>
    </svg>
  `,

  // 2. 四大排泄信号图
  potty_signals: `
    <svg viewBox="0 0 320 155" width="100%" height="150">
      <rect x="10" y="10" width="300" height="135" rx="16" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
      <text x="160" y="33" text-anchor="middle" font-size="13" font-weight="bold" fill="#065F46">这 4 个时刻 ➔ 直接抱元宝站上尿垫</text>
      <g transform="translate(22, 48)">
        <rect width="62" height="80" rx="10" fill="#FFF"/>
        <text x="31" y="36" text-anchor="middle" font-size="24">😴</text>
        <text x="31" y="62" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1F2937">刚睡醒</text>
      </g>
      <g transform="translate(93, 48)">
        <rect width="62" height="80" rx="10" fill="#FFF"/>
        <text x="31" y="36" text-anchor="middle" font-size="24">🥣</text>
        <text x="31" y="62" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1F2937">饭后10分</text>
      </g>
      <g transform="translate(164, 48)">
        <rect width="62" height="80" rx="10" fill="#FFF"/>
        <text x="31" y="36" text-anchor="middle" font-size="24">👃</text>
        <text x="31" y="62" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1F2937">转圈闻地</text>
      </g>
      <g transform="translate(235, 48)">
        <rect width="62" height="80" rx="10" fill="#FFF"/>
        <text x="31" y="36" text-anchor="middle" font-size="24">🎾</text>
        <text x="31" y="62" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1F2937">疯玩刚停</text>
      </g>
    </svg>
  `,

  // 3. 黄金1秒口头表扬 + 零食图
  praise_1sec: `
    <svg viewBox="0 0 320 155" width="100%" height="150">
      <rect x="10" y="10" width="300" height="135" rx="16" fill="#FFF7ED" stroke="#FDBA74" stroke-width="2"/>
      <circle cx="68" cy="78" r="38" fill="#FFEDD5"/>
      <text x="68" y="74" text-anchor="middle" font-size="28">🐶</text>
      <text x="68" y="98" text-anchor="middle" font-size="11" font-weight="bold" fill="#9A3412">做对动作</text>

      <text x="124" y="75" text-anchor="middle" font-size="18" font-weight="bold" fill="#EA580C">⚡1秒内➔</text>

      <circle cx="182" cy="78" r="36" fill="#FEF3C7"/>
      <text x="182" y="74" text-anchor="middle" font-size="24">🗣️</text>
      <text x="182" y="98" text-anchor="middle" font-size="12" font-weight="bold" fill="#B45309">夸“好！”</text>

      <text x="229" y="78" text-anchor="middle" font-size="18" font-weight="bold" fill="#EA580C">➕</text>

      <circle cx="270" cy="78" r="34" fill="#DCFCE7"/>
      <text x="270" y="74" text-anchor="middle" font-size="24">🍖</text>
      <text x="270" y="98" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">秒喂零食</text>
    </svg>
  `,

  // 4. 尿对才放出来玩闭环图
  free_play_unlock: `
    <svg viewBox="0 0 320 150" width="100%" height="145">
      <rect x="10" y="10" width="300" height="130" rx="16" fill="#F0FDF4" stroke="#86EFAC" stroke-width="2"/>
      <g transform="translate(26, 35)">
        <rect width="110" height="80" rx="12" fill="#FFF" stroke="#34D399"/>
        <text x="55" y="36" text-anchor="middle" font-size="26">🧻✅</text>
        <text x="55" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#065F46">尿垫排空膀胱</text>
      </g>
      <text x="160" y="80" text-anchor="middle" font-size="22" font-weight="bold" fill="#10B981">➔</text>
      <g transform="translate(184, 35)">
        <rect width="110" height="80" rx="12" fill="#FFF" stroke="#34D399"/>
        <text x="55" y="36" text-anchor="middle" font-size="26">🔓🐕</text>
        <text x="55" y="60" text-anchor="middle" font-size="12" font-weight="bold" fill="#065F46">客厅爽玩30分</text>
      </g>
    </svg>
  `,

  // 5. 唤名对视眼神图
  eye_look: `
    <svg viewBox="0 0 320 150" width="100%" height="145">
      <rect x="10" y="10" width="300" height="130" rx="16" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2"/>
      <text x="68" y="82" text-anchor="middle" font-size="40">🐶</text>
      <text x="68" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E40AF">转头看你眼睛</text>
      <line x1="102" y1="68" x2="212" y2="55" stroke="#3B82F6" stroke-width="3" stroke-dasharray="6 4"/>
      <text x="158" y="48" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">👀 视线连线</text>
      <text x="248" y="75" text-anchor="middle" font-size="38">😊</text>
      <text x="248" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E40AF">只喊1声“元宝”</text>
    </svg>
  `,

  // 6. 诱导坐下手势图
  sit_lure: `
    <svg viewBox="0 0 320 150" width="100%" height="145">
      <rect x="10" y="10" width="300" height="130" rx="16" fill="#FFFBEB" stroke="#FCD34D" stroke-width="2"/>
      <text x="105" y="95" text-anchor="middle" font-size="42">🐕</text>
      <path d="M 80 55 Q 105 32 132 42" fill="none" stroke="#F97316" stroke-width="3.5"/>
      <text x="72" y="48" font-size="22">🍖</text>
      <text x="218" y="64" text-anchor="middle" font-size="13" font-weight="bold" fill="#9A3412">零食贴鼻尖往头顶移</text>
      <text x="218" y="88" text-anchor="middle" font-size="12" fill="#B45309">一抬头 ➔ 屁股自然落地</text>
      <text x="218" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">❌ 绝不用手按屁股</text>
    </svg>
  `,

  // 7. 饭碗升降电梯（等待自控）
  bowl_elevator: `
    <svg viewBox="0 0 320 155" width="100%" height="150">
      <rect x="10" y="10" width="300" height="135" rx="16" fill="#FFF7ED" stroke="#FDBA74" stroke-width="2"/>
      <g transform="translate(22, 24)">
        <rect width="128" height="106" rx="12" fill="#FFF1F2" stroke="#FDA4AF"/>
        <text x="64" y="38" text-anchor="middle" font-size="24">🥣⬆️</text>
        <text x="64" y="66" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#9F1239">屁股离开地面扑抢</text>
        <text x="64" y="88" text-anchor="middle" font-size="12" fill="#BE123C">碗立刻端回胸口</text>
      </g>
      <g transform="translate(170, 24)">
        <rect width="128" height="106" rx="12" fill="#ECFDF5" stroke="#6EE7B7"/>
        <text x="64" y="38" text-anchor="middle" font-size="24">🥣⬇️</text>
        <text x="64" y="66" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#065F46">乖乖坐稳等 2 秒</text>
        <text x="64" y="88" text-anchor="middle" font-size="12" fill="#047857">说“吃吧”再开动</text>
      </g>
    </svg>
  `,

  // 8. 出门门槛冷静图
  door_calm: `
    <svg viewBox="0 0 320 150" width="100%" height="145">
      <rect x="10" y="10" width="300" height="130" rx="16" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2"/>
      <text x="68" y="82" text-anchor="middle" font-size="42">🚪</text>
      <text x="132" y="82" text-anchor="middle" font-size="34">🐶</text>
      <text x="232" y="58" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">挤门缝 ➔ 立刻关门</text>
      <text x="232" y="84" text-anchor="middle" font-size="13" font-weight="bold" fill="#059669">坐稳看你 ➔ 才开门</text>
      <text x="232" y="110" text-anchor="middle" font-size="11.5" fill="#6B7280">平静出门才不会疯跑</text>
    </svg>
  `,

  // 9. 后退跑闪电召回图
  recall_bolt: `
    <svg viewBox="0 0 320 155" width="100%" height="150">
      <rect x="10" y="10" width="300" height="135" rx="16" fill="#FEF3C7" stroke="#FBBF24" stroke-width="2"/>
      <text x="58" y="82" text-anchor="middle" font-size="36">🐕💨</text>
      <text x="148" y="68" text-anchor="middle" font-size="14" font-weight="bold" fill="#D97706">⚡ 飞奔追你 ➔</text>
      <text x="148" y="94" text-anchor="middle" font-size="11.5" fill="#92400E">摸一下胸背再喂5颗肉</text>
      <text x="252" y="76" text-anchor="middle" font-size="36">🏃‍♀️</text>
      <text x="252" y="108" text-anchor="middle" font-size="12" font-weight="bold" fill="#9A3412">喊“元宝来”后退跑</text>
      <text x="160" y="132" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#059669">9次喂完放她继续玩 · 绝不召回就关起来！</text>
    </svg>
  `,

  // 10. 5米长拖绳与防爆冲图
  long_leash: `
    <svg viewBox="0 0 320 150" width="100%" height="145">
      <rect x="10" y="10" width="300" height="130" rx="16" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
      <text x="64" y="78" text-anchor="middle" font-size="34">🐶</text>
      <path d="M 88 74 Q 155 115 228 68" fill="none" stroke="#059669" stroke-width="4"/>
      <text x="158" y="64" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#065F46">5米长绳保持微笑松弛弧度</text>
      <text x="254" y="78" text-anchor="middle" font-size="34">🚶‍♀️</text>
      <text x="160" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#B45309">她猛冲拉紧 ➔ 你立刻停下变木头人或转身走</text>
    </svg>
  `,

  // 11. 尿偏三步除味急救图
  accident_clean: `
    <svg viewBox="0 0 320 155" width="100%" height="150">
      <rect x="10" y="10" width="300" height="135" rx="16" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="2"/>
      <g transform="translate(20, 32)">
        <rect width="84" height="92" rx="10" fill="#FFF"/>
        <text x="42" y="36" text-anchor="middle" font-size="24">🤫</text>
        <text x="42" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#9F1239">1. 闭嘴不骂</text>
        <text x="42" y="80" text-anchor="middle" font-size="10.5" fill="#6B7280">按头会躲着尿</text>
      </g>
      <g transform="translate(118, 32)">
        <rect width="84" height="92" rx="10" fill="#FFF"/>
        <text x="42" y="36" text-anchor="middle" font-size="24">🏠</text>
        <text x="42" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#9F1239">2. 抱开元宝</text>
        <text x="42" y="80" text-anchor="middle" font-size="10.5" fill="#6B7280">别让她看擦地</text>
      </g>
      <g transform="translate(216, 32)">
        <rect width="84" height="92" rx="10" fill="#FFF"/>
        <text x="42" y="36" text-anchor="middle" font-size="24">🧪</text>
        <text x="42" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">3. 喷生物酶</text>
        <text x="42" y="80" text-anchor="middle" font-size="10.5" fill="#6B7280">静置5分钟擦</text>
      </g>
    </svg>
  `,

  // 12. 咬手转移与撤离图
  bite_swap: `
    <svg viewBox="0 0 320 150" width="100%" height="145">
      <rect x="10" y="10" width="300" height="130" rx="16" fill="#FFFBEB" stroke="#FCD34D" stroke-width="2"/>
      <g transform="translate(22, 28)">
        <rect width="128" height="94" rx="12" fill="#FFF"/>
        <text x="64" y="36" text-anchor="middle" font-size="24">✋➔🪢</text>
        <text x="64" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400E">轻咬：手静止别晃</text>
        <text x="64" y="80" text-anchor="middle" font-size="11" fill="#6B7280">塞长结绳玩具替代</text>
      </g>
      <g transform="translate(170, 28)">
        <rect width="128" height="94" rx="12" fill="#FFF"/>
        <text x="64" y="36" text-anchor="middle" font-size="24">💔🚶‍♀️</text>
        <text x="64" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#BE123C">咬痛：喊“嘶”转身走</text>
        <text x="64" y="80" text-anchor="middle" font-size="11" fill="#6B7280">冷落20秒中止游戏</text>
      </g>
    </svg>
  `,

  // 13. 毛巾藏食脑力放电图
  towel_sniff: `
    <svg viewBox="0 0 320 150" width="100%" height="145">
      <rect x="10" y="10" width="300" height="130" rx="16" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="2"/>
      <text x="66" y="75" text-anchor="middle" font-size="32">🧣🍖</text>
      <text x="66" y="105" text-anchor="middle" font-size="12" font-weight="bold" fill="#5B21B6">旧毛巾铺平撒粮</text>
      <text x="155" y="78" text-anchor="middle" font-size="20" fill="#7C3AED">➔</text>
      <text x="242" y="75" text-anchor="middle" font-size="32">🌯🐶</text>
      <text x="242" y="105" text-anchor="middle" font-size="12" font-weight="bold" fill="#5B21B6">卷成筒让元宝拱开</text>
      <text x="160" y="130" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#059669">动鼻子嗅闻 15 分钟 = 出门狂奔 1 小时！</text>
    </svg>
  `
};
