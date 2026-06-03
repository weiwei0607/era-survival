export const STAT_KEYS = ['財富', '影響力', '人脈', '聲望'];

export function createGameState(eraId, faction) {
  return {
    eraId,
    faction,
    stats: { ...faction.stats },
    currentEventIndex: 0,
    history: [],
    ended: false,
    result: null,
    deadStat: null,
  };
}

export function applyChoice(gameState, choice) {
  const next = {
    ...gameState,
    stats: { ...gameState.stats },
    history: [...gameState.history],
  };

  for (const [key, delta] of Object.entries(choice.delta)) {
    if (next.stats[key] !== undefined) {
      next.stats[key] += delta;
    }
  }

  next.history.push({
    eventIndex: next.currentEventIndex,
    choiceLabel: choice.label,
    delta: choice.delta,
  });

  next.currentEventIndex += 1;

  // Check end conditions
  const check = checkEndCondition(next.stats);
  if (check.ended) {
    next.ended = true;
    next.result = check.result;
    next.deadStat = check.deadStat;
  } else if (next.currentEventIndex >= 5) {
    // Events exhausted
    next.ended = true;
    next.result = judgeEnding(next.stats);
  }

  return next;
}

export function checkEndCondition(stats) {
  for (const key of STAT_KEYS) {
    if (stats[key] <= 0) {
      return { ended: true, result: 'defeat', deadStat: key };
    }
  }
  if (STAT_KEYS.every(k => stats[k] > 80)) {
    return { ended: true, result: 'victory', deadStat: null };
  }
  return { ended: false, result: null, deadStat: null };
}

export function judgeEnding(stats) {
  const avg = STAT_KEYS.reduce((s, k) => s + stats[k], 0) / STAT_KEYS.length;
  if (avg >= 70) return 'great';
  if (avg >= 50) return 'good';
  if (avg >= 30) return 'neutral';
  return 'bad';
}

export function getDeathText(stat) {
  const map = {
    '財富': '破產流亡，餓死街頭',
    '影響力': '權勢崩塌，被政敵清算',
    '人脈': '眾叛親離，無人相救',
    '聲望': '被民眾出賣，死於非命',
  };
  return map[stat] || '隕落於亂世';
}

export function getEndingText(result) {
  const map = {
    'victory': { title: '時代勝利者', desc: '你在亂世中不僅存活，更成為時代的弄潮兒。' },
    'great': { title: '亂世梟雄', desc: '雖未登峰造極，但你已在歷史中留下濃墨重彩的一筆。' },
    'good': { title: '倖存者', desc: '風雨飄搖中你保住了根基，未來仍有機會。' },
    'neutral': { title: '苟延殘喘', desc: '你活下來了，但付出了慘痛代價。' },
    'bad': { title: '歷史塵埃', desc: '時代的巨輪輾過，你終究只是洪流中的一粒沙。' },
  };
  return map[result] || map['bad'];
}
