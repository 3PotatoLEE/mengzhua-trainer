// 元宝专属预置档案、年龄动态计算与 12 枚闯关印章
window.YUANBAO_PRESET = {
  name: '元宝',
  gender: '妹妹 ♀',
  breedName: '杰克罗素梗',
  birthday: '2026-10-07',
  vaccineStatus: '核心疫苗 + 狂犬已打齐',
  pottyTarget: '室内尿垫定点',
  avatarDataUrl: ''
};

window.calcDogAgeText = function(birthdayStr) {
  if (!birthdayStr) return '约 2 个月大';
  const birth = new Date(birthdayStr + 'T00:00:00');
  const now = new Date();
  const diffDays = Math.max(1, Math.floor((now - birth) / (1000 * 60 * 60 * 24)));
  if (diffDays < 90) {
    const months = Math.floor(diffDays / 30);
    const remDays = diffDays % 30;
    return months > 0 ? `出生第 ${diffDays} 天 (${months}个月${remDays}天)` : `出生第 ${diffDays} 天`;
  }
  const m = Math.floor(diffDays / 30);
  const d = diffDays % 30;
  return `${m} 个月 ${d} 天`;
};

window.PASSPORT_STAMPS = [
  { id: 'lv1', levelId: 'lv1_potty', icon: '🧻', name: '尿垫安家章' },
  { id: 'lv2', levelId: 'lv2_name', icon: '👀', name: '唤名秒回章' },
  { id: 'lv3', levelId: 'lv3_crate', icon: '🏠', name: '安心小窝章' },
  { id: 'lv4', levelId: 'lv4_sit', icon: '🐾', name: '礼貌坐好章' },
  { id: 'lv5', levelId: 'lv5_wait', icon: '🥣', name: '饭碗等待章' },
  { id: 'lv6', levelId: 'lv6_calm', icon: '🧘', name: '安静小钢炮' },
  { id: 'lv7', levelId: 'lv7_drop', icon: '🦴', name: '乖乖松口章' },
  { id: 'lv8', levelId: 'lv8_door', icon: '🚪', name: '淡定出门章' },
  { id: 'lv9', levelId: 'lv9_recall_home', icon: '⚡', name: '闪电召回章' },
  { id: 'lv10', levelId: 'lv10_look_out', icon: '🌳', name: '抗干扰达人' },
  { id: 'lv11', levelId: 'lv11_walk', icon: '🦮', name: '优雅随行章' },
  { id: 'lv12', levelId: 'lv12_sniff', icon: '🎓', name: '全能毕业生' }
];
