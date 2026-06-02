const DIRECTIONS = {
  north: "北",
  northeast: "北東",
  east: "東",
  southeast: "南東",
  south: "南",
  southwest: "南西",
  west: "西",
  northwest: "北西",
};

const THEMES = {
  love: "恋愛運",
  work: "仕事運",
  money: "金運",
  health: "健康運",
  healing: "癒やし",
  reset: "リセット",
  family: "家族運",
  challenge: "挑戦",
};

const TRANSPORT = {
  train: "電車",
  car: "車",
  flight: "飛行機",
  bus: "バス",
  walk: "徒歩・近場",
  auto: "おまかせ",
};

const CITY_COORDS = {
  "東京駅": { name: "東京駅", lat: 35.681236, lng: 139.767125 },
  "東京": { name: "東京", lat: 35.681236, lng: 139.767125 },
  "横浜": { name: "横浜", lat: 35.443708, lng: 139.638026 },
  "大阪": { name: "大阪", lat: 34.693737, lng: 135.502165 },
  "京都": { name: "京都", lat: 35.011636, lng: 135.768029 },
  "名古屋": { name: "名古屋", lat: 35.181446, lng: 136.906398 },
  "福岡": { name: "福岡", lat: 33.590355, lng: 130.401716 },
  "札幌": { name: "札幌", lat: 43.061771, lng: 141.354451 },
  "仙台": { name: "仙台", lat: 38.268215, lng: 140.869356 },
};

const DESTINATIONS = [
  { id:"nikko", name:"日光", prefecture:"栃木県", city:"日光市", lat:36.7198, lng:139.6982, category:"歴史・神社", themes:["reset","health","family"], minBudget:18000, maxBudget:50000, transport:["train","car","bus","auto"], affiliateUrl:"https://example.com/affiliate/nikko" },
  { id:"nasu", name:"那須", prefecture:"栃木県", city:"那須町", lat:37.0190, lng:140.1210, category:"高原・温泉", themes:["healing","family","health"], minBudget:22000, maxBudget:60000, transport:["train","car","auto"], affiliateUrl:"https://example.com/affiliate/nasu" },
  { id:"tsukuba", name:"つくば", prefecture:"茨城県", city:"つくば市", lat:36.0835, lng:140.0764, category:"研究都市・山", themes:["work","challenge","reset"], minBudget:12000, maxBudget:35000, transport:["train","car","bus","auto"], affiliateUrl:"https://example.com/affiliate/tsukuba" },
  { id:"narita", name:"成田", prefecture:"千葉県", city:"成田市", lat:35.7767, lng:140.3183, category:"寺社・街歩き", themes:["work","money","reset"], minBudget:10000, maxBudget:30000, transport:["train","car","bus","auto"], affiliateUrl:"https://example.com/affiliate/narita" },
  { id:"choshi", name:"銚子", prefecture:"千葉県", city:"銚子市", lat:35.7346, lng:140.8267, category:"海・朝日", themes:["work","challenge","healing"], minBudget:18000, maxBudget:42000, transport:["train","car","auto"], affiliateUrl:"https://example.com/affiliate/choshi" },
  { id:"kujukuri", name:"九十九里", prefecture:"千葉県", city:"九十九里町", lat:35.5350, lng:140.4400, category:"海・散策", themes:["healing","love","challenge"], minBudget:15000, maxBudget:40000, transport:["car","bus","auto"], affiliateUrl:"https://example.com/affiliate/kujukuri" },
  { id:"boso", name:"房総", prefecture:"千葉県", city:"南房総市", lat:35.0433, lng:139.8400, category:"海・温泉", themes:["love","healing","family"], minBudget:20000, maxBudget:55000, transport:["train","car","bus","auto"], affiliateUrl:"https://example.com/affiliate/boso" },
  { id:"katsuura", name:"勝浦", prefecture:"千葉県", city:"勝浦市", lat:35.1523, lng:140.3210, category:"海・朝市", themes:["money","healing","family"], minBudget:18000, maxBudget:48000, transport:["train","car","auto"], affiliateUrl:"https://example.com/affiliate/katsuura" },
  { id:"kamogawa", name:"鴨川", prefecture:"千葉県", city:"鴨川市", lat:35.1140, lng:140.0989, category:"海・リゾート", themes:["love","family","healing"], minBudget:22000, maxBudget:65000, transport:["train","car","bus","auto"], affiliateUrl:"https://example.com/affiliate/kamogawa" },
  { id:"yokosuka", name:"横須賀", prefecture:"神奈川県", city:"横須賀市", lat:35.2813, lng:139.6722, category:"港町・散策", themes:["challenge","work","love"], minBudget:8000, maxBudget:30000, transport:["train","car","auto"], affiliateUrl:"https://example.com/affiliate/yokosuka" },
  { id:"miura", name:"三浦", prefecture:"神奈川県", city:"三浦市", lat:35.1440, lng:139.6207, category:"海・グルメ", themes:["love","money","healing"], minBudget:12000, maxBudget:36000, transport:["train","car","bus","auto"], affiliateUrl:"https://example.com/affiliate/miura" },
  { id:"hakone", name:"箱根", prefecture:"神奈川県", city:"箱根町", lat:35.2324, lng:139.1069, category:"温泉・美術館", themes:["healing","reset","love"], minBudget:25000, maxBudget:80000, transport:["train","car","bus","auto"], affiliateUrl:"https://example.com/affiliate/hakone" },
  { id:"izu", name:"伊豆", prefecture:"静岡県", city:"伊豆市", lat:34.9769, lng:138.9469, category:"温泉・海", themes:["healing","love","health"], minBudget:26000, maxBudget:85000, transport:["train","car","auto"], affiliateUrl:"https://example.com/affiliate/izu" },
  { id:"takao", name:"高尾", prefecture:"東京都", city:"八王子市", lat:35.6254, lng:139.2436, category:"山・日帰り", themes:["health","reset","challenge"], minBudget:3000, maxBudget:15000, transport:["train","car","walk","auto"], affiliateUrl:"https://example.com/affiliate/takao" },
  { id:"chichibu", name:"秩父", prefecture:"埼玉県", city:"秩父市", lat:35.9917, lng:139.0854, category:"神社・自然", themes:["money","reset","family"], minBudget:12000, maxBudget:45000, transport:["train","car","auto"], affiliateUrl:"https://example.com/affiliate/chichibu" },
  { id:"karuizawa", name:"軽井沢", prefecture:"長野県", city:"軽井沢町", lat:36.3480, lng:138.5960, category:"高原・街歩き", themes:["love","work","healing"], minBudget:25000, maxBudget:90000, transport:["train","car","bus","auto"], affiliateUrl:"https://example.com/affiliate/karuizawa" }
];

function save(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
function load(key, fallback=null){ try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }

function showView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  document.getElementById(`view-${name}`).classList.add("active");
  if(name === "saved") renderSaved();
  window.scrollTo({top:0, behavior:"smooth"});
}

document.querySelectorAll("[data-view]").forEach(btn => {
  btn.addEventListener("click", () => showView(btn.dataset.view));
});

function calculateMainStar(birthDate){
  const year = new Date(birthDate).getFullYear();
  const stars = ["一白水星","二黒土星","三碧木星","四緑木星","五黄土星","六白金星","七赤金星","八白土星","九紫火星"];
  const index = ((11 - (year % 9)) % 9);
  return stars[index];
}

function hashString(str){
  let h = 0;
  for(let i=0;i<str.length;i++) h = Math.imul(31,h) + str.charCodeAt(i) | 0;
  return Math.abs(h);
}

function calculateFortuneDirections({ birthDate, mainStar, favoritePlanet, startDateTime, theme }){
  const all = ["north","northeast","east","southeast","south","southwest","west","northwest"];
  const themeBoost = {
    love:["southeast","west"],
    work:["east","northwest"],
    money:["west","northwest"],
    health:["southwest","north"],
    healing:["north","southwest"],
    reset:["northeast","north"],
    family:["southwest","south"],
    challenge:["east","south"]
  };
  const scores = Object.fromEntries(all.map(d => [d, 40]));
  themeBoost[theme].forEach((d,i)=> scores[d] += i === 0 ? 35 : 24);
  const seed = hashString(`${birthDate}-${mainStar}-${favoritePlanet || ""}-${startDateTime}-${theme}`);
  all.forEach((d,i)=> scores[d] += (seed >> (i % 8)) % 13);
  const hour = new Date(startDateTime).getHours();
  if(hour < 11) scores.east += 8;
  if(hour >= 17) scores.west += 8;
  const ranked = all.sort((a,b)=>scores[b]-scores[a]);
  const fortuneScore = Math.min(98, Math.max(55, Math.round(scores[ranked[0]])));
  return {
    bestDirection: ranked[0],
    secondDirection: ranked[1],
    avoidDirection: ranked[ranked.length-1],
    fortuneScore,
    reason: `${THEMES[theme]}のテーマでは${DIRECTIONS[ranked[0]]}方面が比較的相性のよい傾向です。${mainStar}の星タイプと旅行日時を参考に、気分を整えやすい方位として提案しています。`
  };
}

function calculateBearing(fromLat, fromLng, toLat, toLng){
  const toRad = d => d * Math.PI / 180;
  const toDeg = r => r * 180 / Math.PI;
  const φ1 = toRad(fromLat), φ2 = toRad(toLat);
  const Δλ = toRad(toLng - fromLng);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1)*Math.sin(φ2) - Math.sin(φ1)*Math.cos(φ2)*Math.cos(Δλ);
  return (toDeg(Math.atan2(y,x)) + 360) % 360;
}

function classifyDirection(bearing){
  if(bearing >= 337.5 || bearing < 22.5) return "north";
  if(bearing < 67.5) return "northeast";
  if(bearing < 112.5) return "east";
  if(bearing < 157.5) return "southeast";
  if(bearing < 202.5) return "south";
  if(bearing < 247.5) return "southwest";
  if(bearing < 292.5) return "west";
  return "northwest";
}

function findDestinations(input){
  return DESTINATIONS.map(d => {
    const bearing = calculateBearing(input.departure.lat, input.departure.lng, d.lat, d.lng);
    const direction = classifyDirection(bearing);
    let score = 0;
    if(direction === input.bestDirection) score += 50;
    if(direction === input.secondDirection) score += 35;
    if(d.themes.includes(input.theme)) score += 25;
    if(d.transport.includes(input.transportMethod) || input.transportMethod === "auto" || d.transport.includes("auto")) score += 15;
    if(input.budget >= d.minBudget) score += 10;
    if(input.budget > d.maxBudget) score -= 5;
    return { ...d, bearing, direction, score };
  }).filter(d =>
    [input.bestDirection, input.secondDirection].includes(d.direction) &&
    d.themes.includes(input.theme) &&
    (d.transport.includes(input.transportMethod) || input.transportMethod === "auto" || d.transport.includes("auto")) &&
    input.budget >= d.minBudget
  ).sort((a,b)=>b.score-a.score).slice(0,3);
}

function generateTravelPlan({ destination, startDateTime, endDateTime, transportMethod, budget, theme, direction }){
  const date = new Date(startDateTime);
  const startHour = date.getHours().toString().padStart(2,"0");
  const title = `${DIRECTIONS[direction]}の風に乗る${THEMES[theme]}の開運旅`;
  const luckyColors = {
    love:"ピンク", work:"青", money:"ゴールド", health:"グリーン",
    healing:"水色", reset:"白", family:"ベージュ", challenge:"赤"
  };
  const luckyActions = {
    love:"旅先で花や水辺の写真を撮る",
    work:"朝のうちに新しい目標を1つメモする",
    money:"地元の名物を楽しみ、感謝して支払う",
    health:"自然の中で深呼吸する",
    healing:"温かい飲み物を飲みながらゆっくり過ごす",
    reset:"神社や静かな場所で気持ちを整理する",
    family:"一緒に食事を楽しむ時間を大切にする",
    challenge:"初めての道や体験を1つ選ぶ"
  };
  return {
    title,
    summary: `${destination.name}は${DIRECTIONS[direction]}方面にあり、${THEMES[theme]}を意識した旅先として提案できます。${destination.category}を楽しみながら、無理のない予算で過ごすプランです。`,
    itinerary: [
      { time:`${startHour}:00`, activity:`${TRANSPORT[transportMethod]}で出発` },
      { time:"11:30", activity:`${destination.name}周辺に到着、街歩きや軽い散策` },
      { time:"12:30", activity:"地元の食事を楽しむ" },
      { time:"14:00", activity:`${destination.category}に合うスポットを巡る` },
      { time:"16:30", activity:luckyActions[theme] },
      { time:"18:00", activity:"宿泊または帰路へ。外部サイトで最新の交通・営業情報を確認してください。" }
    ],
    luckyAction: luckyActions[theme],
    luckyColor: luckyColors[theme],
    recommendationReason: `${THEMES[theme]}と${DIRECTIONS[direction]}方面の相性、予算、移動方法を総合して選びました。`,
    affiliateUrl: destination.affiliateUrl
  };
}

document.getElementById("profileForm").addEventListener("submit", (e)=>{
  e.preventDefault();
  const form = new FormData(e.target);
  const profile = Object.fromEntries(form.entries());
  profile.defaultBudget = Number(profile.defaultBudget);
  profile.mainStar = calculateMainStar(profile.birthDate);
  save("profile", profile);
  document.getElementById("profileMessage").textContent = `保存しました。あなたの星タイプは「${profile.mainStar}」です。`;
});

document.getElementById("tripForm").addEventListener("submit", (e)=>{
  e.preventDefault();
  const form = new FormData(e.target);
  const trip = Object.fromEntries(form.entries());
  trip.budget = Number(trip.budget);

  if(new Date(trip.endDateTime) <= new Date(trip.startDateTime)){
    document.getElementById("tripMessage").textContent = "帰宅日時は出発日時より後にしてください。";
    return;
  }

  const profile = load("profile");
  if(!profile){
    document.getElementById("tripMessage").textContent = "先にプロフィールを登録してください。";
    showView("profile");
    return;
  }

  const departure = CITY_COORDS[trip.departureName] || CITY_COORDS["東京駅"];
  const mainStar = calculateMainStar(profile.birthDate);
  const fortune = calculateFortuneDirections({
    birthDate: profile.birthDate,
    mainStar,
    favoritePlanet: profile.favoritePlanet,
    startDateTime: trip.startDateTime,
    theme: trip.theme
  });

  const destinations = findDestinations({
    departure,
    bestDirection: fortune.bestDirection,
    secondDirection: fortune.secondDirection,
    transportMethod: trip.transportMethod,
    budget: trip.budget,
    theme: trip.theme
  });

  const recommendations = destinations.map(d => ({
    destination: d,
    plan: generateTravelPlan({
      destination: d,
      startDateTime: trip.startDateTime,
      endDateTime: trip.endDateTime,
      transportMethod: trip.transportMethod,
      budget: trip.budget,
      theme: trip.theme,
      direction: d.direction
    })
  }));

  const result = {
    id: `trip-${Date.now()}`,
    profile: { mainStar, favoritePlanet: profile.favoritePlanet },
    trip,
    departure,
    fortune,
    recommendations,
    createdAt: new Date().toISOString()
  };
  save("latestResult", result);
  renderResult(result);
  showView("result");
});

function renderResult(result){
  const mount = document.getElementById("resultMount");
  const { fortune, trip, recommendations, profile } = result;

  const recHtml = recommendations.length ? recommendations.map(({destination, plan}, index) => `
    <div class="destination-card">
      <div>
        <span class="badge">${DIRECTIONS[destination.direction]}方面</span>
        <span class="badge">${destination.prefecture}</span>
      </div>
      <h3>${index+1}. ${destination.name}</h3>
      <p>${destination.category} / ${destination.city}</p>
      <p>${plan.recommendationReason}</p>
      <div class="plan">
        <strong>${plan.title}</strong>
        <p>${plan.summary}</p>
        <ol>${plan.itinerary.map(i=>`<li><strong>${i.time}</strong> ${i.activity}</li>`).join("")}</ol>
        <p><strong>ラッキーアクション：</strong>${plan.luckyAction}</p>
        <p><strong>ラッキーカラー：</strong>${plan.luckyColor}</p>
      </div>
      <p class="small">このリンクにはアフィリエイト広告が含まれます。料金・営業状況・予約条件は外部サイトで確認してください。</p>
      <a class="affiliate" href="${plan.affiliateUrl}" target="_blank" rel="noopener noreferrer" data-affiliate="${destination.id}">この方面の宿を探す</a>
    </div>
  `).join("") : `
    <div class="card">
      <h3>条件に合う旅行先が見つかりませんでした</h3>
      <p>予算、移動方法、テーマを少し広げて再診断してみてください。</p>
      <button class="primary" data-view="trip">条件を変える</button>
    </div>
  `;

  mount.innerHTML = `
    <div class="section-head">
      <p class="eyebrow">Diagnosis Result</p>
      <h2>診断結果</h2>
      <p>診断はエンタメ・旅行先選びの参考情報です。</p>
    </div>
    <div class="result-grid">
      <div class="fortune-card">
        <p class="eyebrow">Best Direction</p>
        <h2>${DIRECTIONS[fortune.bestDirection]}方面</h2>
        <p>サブおすすめ：${DIRECTIONS[fortune.secondDirection]} / 避けたい方位の参考：${DIRECTIONS[fortune.avoidDirection]}</p>
        <div class="score">${fortune.fortuneScore}</div>
        <p>方位スコア</p>
        <p>${fortune.reason}</p>
        <p>星タイプ：${profile.mainStar}</p>
        <p>テーマ：${THEMES[trip.theme]}</p>
        <button id="savePlan" class="primary">この診断を保存する</button>
      </div>
      <div>
        <div class="ad-slot">広告：${DIRECTIONS[fortune.bestDirection]}方面の人気宿泊プランを見る</div>
        <div class="destination-list">${recHtml}</div>
      </div>
    </div>
  `;
  document.getElementById("savePlan")?.addEventListener("click", ()=>{
    const saved = load("savedPlans", []);
    saved.unshift(result);
    save("savedPlans", saved);
    alert("保存しました。");
  });
  document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click",()=>showView(btn.dataset.view)));
  document.querySelectorAll("[data-affiliate]").forEach(a => {
    a.addEventListener("click", () => {
      const logs = load("affiliateClicks", []);
      logs.push({ destinationId: a.dataset.affiliate, clickedAt: new Date().toISOString() });
      save("affiliateClicks", logs);
    });
  });
}

function renderSaved(){
  const mount = document.getElementById("savedMount");
  const saved = load("savedPlans", []);
  if(!saved.length){
    mount.innerHTML = `<div class="card"><h3>保存済みの旅行プランはまだありません</h3><p>最初の開運旅行プランを作ってみましょう。</p><button class="primary" data-view="trip">旅行プランを作る</button></div>`;
    document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click",()=>showView(btn.dataset.view)));
    return;
  }
  mount.innerHTML = `<div class="saved-grid">${saved.map((r,i)=>`
    <div class="card">
      <span class="badge">${DIRECTIONS[r.fortune.bestDirection]}方面</span>
      <h3>${r.recommendations[0]?.plan.title || "開運旅行プラン"}</h3>
      <p>出発日：${new Date(r.trip.startDateTime).toLocaleString("ja-JP")}</p>
      <p>旅行先：${r.recommendations.map(x=>x.destination.name).join("、") || "候補なし"}</p>
      <p>テーマ：${THEMES[r.trip.theme]}</p>
      <p>方位スコア：${r.fortune.fortuneScore}</p>
      <button class="secondary view-saved-result" data-index="${i}">詳細を見る</button>
      <button class="danger delete-saved" data-index="${i}">削除</button>
    </div>
  `).join("")}</div>`;
  document.querySelectorAll(".view-saved-result").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const current = load("savedPlans", [])[Number(btn.dataset.index)];
      renderResult(current);
      showView("result");
    });
  });
  document.querySelectorAll(".delete-saved").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      if(!confirm("この保存済みプランを削除しますか？")) return;
      const current = load("savedPlans", []);
      current.splice(Number(btn.dataset.index),1);
      save("savedPlans", current);
      renderSaved();
    });
  });
}

(function initDefaults(){
  const now = new Date();
  const start = new Date(now.getTime() + 7*24*60*60*1000);
  const end = new Date(start.getTime() + 30*60*60*1000);
  const toLocal = d => new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,16);
  document.querySelector('[name="startDateTime"]').value = toLocal(start);
  document.querySelector('[name="endDateTime"]').value = toLocal(end);
  const profile = load("profile");
  if(profile){
    const form = document.getElementById("profileForm");
    Object.entries(profile).forEach(([k,v])=>{
      if(form.elements[k]) form.elements[k].value = v;
    });
  }
})();
