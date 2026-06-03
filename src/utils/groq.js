const KEY_STORAGE = 'era_groq_key';

export function getGroqKey() {
  return localStorage.getItem(KEY_STORAGE) || '';
}
export function saveGroqKey(key) {
  localStorage.setItem(KEY_STORAGE, key);
}

async function callGroq(prompt) {
  const key = getGroqKey();
  if (!key) throw new Error('請先設定 Groq API Key');

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.75,
      max_tokens: 1500,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq 錯誤 ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  const text = data.choices[0].message.content;
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('AI 回應格式錯誤，請重試');
  return JSON.parse(match[0]);
}

export async function generateNextEvent({ faction, eraName, history, eventIndex }) {
  const totalEvents = 5;
  const isFirst = eventIndex === 0;
  const isLast = eventIndex === totalEvents - 1;

  const historyText = history.length > 0
    ? history.map((h, i) =>
        `第${i + 1}件：選擇了「${h.choiceLabel}」→ ${h.outcome || '影響：' + Object.entries(h.delta).filter(([,v]) => v !== 0).map(([k, v]) => `${k}${v > 0 ? '+' : ''}${v}`).join('、')}`
      ).join('\n')
    : '（無）';

  const prompt = `你是《時代大逃殺》遊戲的歷史事件設計師。請用繁體中文回答。

背景：${eraName}
玩家陣營：${faction.name}（${faction.desc}）
當前事件：第 ${eventIndex + 1} 件（共 ${totalEvents} 件）${isLast ? '，這是最終事件' : ''}

玩家至今的選擇記錄：
${historyText}

任務：根據玩家的歷史選擇，生成第 ${eventIndex + 1} 個歷史事件。
${isFirst ? '這是開局事件，設定時代背景與初始困境。' : ''}
${isLast ? '這是最終事件，決定玩家的歷史定位，張力要最強。' : ''}
事件描述必須呼應玩家之前的選擇帶來的後果（如果選了投靠外國人，之後的事件應出現相關後果）。

規則：
- 事件符合真實歷史脈絡
- 選擇符合「${faction.name}」的身份視角
- delta 範圍 -35 到 +35，通常有得必有失
- outcome 要有歷史感（15-30字）

回傳單一事件的純 JSON（直接從 { 開始）：
{
  "id": "event-${eventIndex + 1}",
  "title": "事件標題（10字以內）",
  "desc": "事件描述（50-80字，要呼應玩家之前的選擇）",
  "choices": [
    {
      "label": "選項名稱（6字以內）",
      "desc": "選項說明（15-25字）",
      "outcome": "結果描述（15-30字）",
      "delta": { "財富": 0, "影響力": 0, "人脈": 0, "聲望": 0 }
    }
  ]
}

共5個選擇。`;

  return callGroq(prompt);
}
