const KEY_STORAGE = 'era_groq_key';

export function getGroqKey() {
  return localStorage.getItem(KEY_STORAGE) || '';
}
export function saveGroqKey(key) {
  localStorage.setItem(KEY_STORAGE, key);
}

export async function generateEvents(faction, eraName) {
  const key = getGroqKey();
  if (!key) throw new Error('請先設定 Groq API Key');

  const prompt = `你是《時代大逃殺》遊戲的歷史事件設計師。請用繁體中文回答。

背景時代：${eraName}
玩家陣營：${faction.name}（${faction.desc}）
初始數值：財富${faction.stats['財富']}、影響力${faction.stats['影響力']}、人脈${faction.stats['人脈']}、聲望${faction.stats['聲望']}

任務：生成5個歷史事件，每個事件有5個選擇，呈現玩家在這個時代的生存困境。

規則：
- 事件要符合真實歷史脈絡，按時間順序發展
- 選擇要符合「${faction.name}」的身份視角與處境
- 每個選擇的 delta 範圍：-35 到 +35，通常有得必有失
- 數值影響要有邏輯（賄賂消耗財富、結交提升人脈等）
- outcome 文字要有歷史感，15-30個中文字

回傳純 JSON 陣列（直接從 [ 開始，不要 markdown 或說明）：
[{
  "id": "event-1",
  "title": "事件標題（10字以內）",
  "desc": "事件描述，說明玩家面臨的選擇情境（50-80字）",
  "choices": [
    {
      "label": "選項名稱（6字以內）",
      "desc": "選項說明（15-25字）",
      "outcome": "選擇後的結果（15-30字）",
      "delta": { "財富": 0, "影響力": 0, "人脈": 0, "聲望": 0 }
    }
  ]
}]

共5個事件，每個事件5個選擇。`;

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 6000,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq 錯誤 ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  const text = data.choices[0].message.content;
  const match = text.match(/\[[\s\S]*\]/);
  if (!match) throw new Error('AI 回應格式錯誤，請重試');

  return JSON.parse(match[0]);
}
