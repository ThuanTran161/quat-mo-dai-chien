/**
 * Court coordinates are identical on both clients and the server; the display
 * may mirror them. All time values are in seconds. Only the caller owns a clock.
 */
export const W = 1000;
export const H = 560;
export const GOAL_HALF = 90;
export const TICK_RATE = 60;
export const RULESET = 2;

export const MAPS = Object.freeze([
  { id: 'noel', name: 'Đêm Noel', theme: 'winter', description: 'Sân tuyết phủ dày. Quạt xéo bật biên mở góc gôn.' },
  { id: 'dinh', name: 'Sân đình đêm hội', theme: 'festival', description: 'Chạm mặt trống hai bên biên ngang để bật lực cực mạnh.' },
  { id: 'denlong', name: 'Phố đèn lồng', theme: 'lantern', description: 'Luồng gió dọc giữa sân uốn cong đường đèn. Đọc chiều cờ gió trước khi hất.' },
  { id: 'phaohoa', name: 'Hội Pháo Hoa', theme: 'firework', description: 'Xuyên vòng lửa giữa sân kích hoạt Đèn Pháo, bật trụ đèn đá mở góc hiểm.' },
  { id: 'tramsen', name: 'Đầm Sen Trăng Vàng', theme: 'lotus', description: 'Hai lá sen đàn hồi trên mặt hồ bật nảy đèn tăng tốc đầy bất ngờ.' },
  { id: 'dinhmay', name: 'Đỉnh Mây Thần Gió', theme: 'cloud', description: 'Hai mắt lốc xoáy giữa đỉnh mây bẻ cong đường đèn theo quỹ đạo xoắn.' },
]);

export const ULTS = Object.freeze([
  { id: 'batieu', name: 'Quạt Ba Tiêu', short: 'Ba Tiêu', desc: 'Quạt bão lửa đạt tốc độ tối đa với tầm đón rộng hơn.' },
  { id: 'phanthan', name: 'Phân Thân Đèn', short: 'Phân Thân', desc: 'Tạo thêm 1 quả đèn ảo ảnh bay đối xứng đánh lừa đối thủ.' },
  { id: 'locxoay', name: 'Cơn Lốc Xoáy', short: 'Lốc Xoáy', desc: 'Truyền độ xoáy cực đại làm đèn bẻ ngoặt quỹ đạo giữa sân.' },
]);

export const BUFF_CARDS = Object.freeze([
  { id: 'wideFan', name: 'Quạt Đại Bàng', desc: '+18% tầm với quạt' },
  { id: 'fastDash', name: 'Thần Hành Bộ', desc: '-35% hồi Lướt & +14% tốc chạy' },
  { id: 'superSpin', name: 'Xoáy Long Quyển', desc: '+65% lực xoáy & +22% tụ lực' },
  { id: 'quickSpirit', name: 'Tụ Khí Thần Tốc', desc: '+50% tốc độ nạp Khí Thế' },
]);

export const ARCADE_STAGES = Object.freeze([
  {
    stage: 1, id: 'ch1', title: 'Chương 1 · Trống Hội Khai Xuân', name: 'Lân Con Tinh Nghịch',
    mapId: 'dinh', difficulty: 'easy', ult: 'batieu', targetScore: 3, draftBuffs: false,
    subtitle: 'Đòi lại mảnh gió đầu tiên bên trống đình làng',
    bossOutfit: { coat: 'lac', fan: 'tre', hat: 'mu-hoi' },
    intro: 'Đêm rằm khai hội, Ngọc Quạt Trấn Phong bị bão tố xé thành 6 mảnh. Lân Con nhặt được mảnh đầu tiên bên sân đình và cười vang: "Chú em cầm quạt mo mà dám thách đấu ta sao? Đỡ thử cú bật trống này!"',
    victory: 'Lân Con gãi đầu bái phục, trao lại Mảnh Gió Lửa đầu tiên: "Quạt tay cứng đấy! Nhưng phía Bắc tuyết rơi đang có kiếm khách đợi ngươi!"',
    mission: { id: 'power1', text: 'Tung ít nhất 1 cú Quạt Mạnh', bonusCoins: 20 },
    rewardCoins: 25,
  },
  {
    stage: 2, id: 'ch2', title: 'Chương 2 · Đêm Tuyết Phương Bắc', name: 'Lãng Khách Tuyết Sơn',
    mapId: 'noel', difficulty: 'normal', ult: 'locxoay', targetScore: 3, draftBuffs: false,
    subtitle: 'Thử thách bộ pháp trên mặt băng tuyết phủ dày',
    bossOutfit: { coat: 'kiem-khach', fan: 'bang', hat: 'mu-kiem-si', aura: 'hao-quang-tuyet' },
    intro: 'Tuyết rơi trắng xóa khắp sân đá cổ. Vị lãng khách đội nón tre xoay chiếc quạt băng lam, lạnh lùng nói: "Mảnh Gió Băng chỉ thuộc về kẻ đứng vững giữa giá rét."',
    victory: 'Lãng khách cúi nón kính nể, mảnh gió thứ hai nhập vào quạt mo của bạn. Xa xa, ánh trăng vàng đang chiếu rọi xuống Đầm Sen.',
    mission: { id: 'catch2', text: 'Đón Gọn thành công 2 lần', bonusCoins: 25 },
    rewardCoins: 30,
  },
  {
    stage: 3, id: 'ch3', title: 'Chương 3 · Bến Hoa Ánh Trăng', name: 'Hồ Ly Cửu Vĩ',
    mapId: 'tramsen', difficulty: 'normal', ult: 'phanthan', targetScore: 3, draftBuffs: false,
    subtitle: 'Coi chừng lá sen bật nảy và những cú bỏ nhỏ ma mị',
    bossOutfit: { coat: 'ho-ly', fan: 'sen', hat: 'tai-cao', aura: 'hao-quang-hoa' },
    intro: 'Trên mặt đầm sen lấp lánh ánh trăng, Hồ Ly vẫy chiếc quạt cánh sen, ba chiếc đuôi trắng phe phẩy: "Đừng để bóng đèn trên lá sen làm hoa mắt nhé khách qua đường..."',
    victory: 'Hồ Ly bật cười duyên dáng, hóa cánh hoa đào tan vào sương đêm, để lại Mảnh Gió Trăng và lời hẹn ở Phố Đèn Lồng.',
    mission: { id: 'rally5', text: 'Đạt chuỗi chạm (rally) từ 5 trở lên', bonusCoins: 30 },
    rewardCoins: 35,
  },
  {
    stage: 4, id: 'ch4', title: 'Chương 4 · Phố Đêm Ngược Gió', name: 'Ông Địa Gió Lốc',
    mapId: 'denlong', difficulty: 'hard', ult: 'locxoay', targetScore: 3, draftBuffs: false,
    subtitle: 'Đọc vị luồng gió dọc bẻ cong đường bay của đèn lồng',
    bossOutfit: { coat: 'ngoc', fan: 'kim', hat: 'mu-trung-thu' },
    intro: 'Phố cổ treo kín đèn lồng đỏ rực. Ông Địa phe phẩy quạt kim ngân cười sảng khoái: "Hô hô! Muốn lấy Mảnh Gió Phố thì phải biết nương theo chiều gió mà đánh!"',
    victory: 'Ông Địa vỗ bụng khen nức nở: "Giỏi lắm! Đi thẳng ra bờ hồ pháo hoa, Long Tướng đang giữ cửa lên Đỉnh Mây đấy!"',
    mission: { id: 'ult1', text: 'Tung Tuyệt Chiêu ít nhất 1 lần', bonusCoins: 35 },
    rewardCoins: 45,
  },
  {
    stage: 5, id: 'ch5', title: 'Chương 5 · Đêm Hội Pháo Trời', name: 'Long Tướng Kim Giáp',
    mapId: 'phaohoa', difficulty: 'hard', ult: 'batieu', targetScore: 3, draftBuffs: true,
    subtitle: 'Vòng lửa bùng nổ, trụ đá đổi góc và thẻ Đột Biến',
    bossOutfit: { coat: 'giap-rong', fan: 'ba-tieu', hat: 'sung-rong', aura: 'hao-quang-lua' },
    intro: 'Pháo hoa rợp trời đêm. Vị tướng khoác chiến giáp vàng cầm Quạt Ba Tiêu rực lửa chắn trước cầu mây: "Vượt qua lửa pháo và trụ đá của ta, ngươi mới xứng đối mặt Thần Gió!"',
    victory: 'Long Tướng thu giáo chắp tay: "Hảo công phu! Năm mảnh gió đã quy tụ — bậc thang lên Đỉnh Mây Thần Gió đã mở!"',
    mission: { id: 'concede1', text: 'Thắng và không để thủng quá 1 bàn', bonusCoins: 45 },
    rewardCoins: 55,
  },
  {
    stage: 6, id: 'ch6', title: 'Chương 6 · Quyết Chiến Đỉnh Mây', name: 'Thần Gió Cổ Đại',
    mapId: 'dinhmay', difficulty: 'boss', ult: 'locxoay', targetScore: 5, draftBuffs: true,
    subtitle: 'Trận chiến cuối cùng giữa hai mắt lốc xoáy tầng mây',
    bossOutfit: { coat: 'may', fan: 'phong-than', hat: 'mu-lan-vang', aura: 'hao-quang-rong' },
    intro: 'Giữa biển mây hoàng hôn và hai vòng lốc xoáy gầm rú, Thần Gió mở rộng quạt Phong Thần: "Ngươi đã vượt qua năm cõi. Hãy cho ta thấy chiếc quạt mo phàm trần có thể khuất phục thiên phong hay không!"',
    victory: 'Ngọc Quạt Trấn Phong hợp nhất tỏa hào quang khắp bầu trời! Bão tố lặng im, hội đèn rằm bừng sáng — bạn chính thức trở thành Truyền Nhân Trấn Phong!',
    mission: { id: 'power3', text: 'Tung ít nhất 3 cú Quạt Mạnh', bonusCoins: 60 },
    rewardCoins: 100,
  },
]);
export const STORY_CHAPTERS = ARCADE_STAGES;

export const DRUM_LEFT = 330;
export const DRUM_RIGHT = 670;
export const WIND_HALF = 115;
export const BALL_RADIUS = 11;
export const FAN_REACH = 84;
export const DASH_COOLDOWN = 1.35;
export const RING_HALF = 46;
export const PILLARS = Object.freeze([
  { x: W / 2, y: 92, r: 15 },
  { x: W / 2, y: H - 92, r: 15 },
]);
export const LOTUS_PADS = Object.freeze([
  { x: 345, y: 132, r: 22 },
  { x: 655, y: 428, r: 22 },
]);
export const CYCLONES = Object.freeze([
  { x: W / 2, y: 150, r: 80, dir: 1 },
  { x: W / 2, y: H - 150, r: 80, dir: -1 },
]);

const MOVE_SPEED = 330;
const DASH_SPEED = 740;
const DASH_DURATION = 0.14;
const MATCH_LENGTH = 90;
const FINAL_RALLY = 5;
const MAX_SHOT = 920;
const LOOK_AHEAD = 0.12;

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const finite = (x, fallback = 0) => typeof x === 'number' && Number.isFinite(x) ? x : fallback;
const facing = (team) => team === 0 ? 1 : -1;
const validUlt = (id) => ULTS.some(u => u.id === id) ? id : 'batieu';

function rand(state) {
  state.rng = (Math.imul(state.rng, 1664525) + 1013904223) >>> 0;
  return state.rng / 4294967296;
}

function sanitizeModifiers(m = {}) {
  const scaleRaw = Number(m?.ballScale);
  const ballScale = scaleRaw === 0.68 || scaleRaw === 1.55 ? scaleRaw : 1;
  const targetRaw = Number(m?.targetScore);
  const targetScore = targetRaw === 5 ? 5 : 3;
  return {
    doubleBall: m?.doubleBall === true,
    ballScale,
    targetScore,
    draftBuffs: m?.draftBuffs === true,
  };
}

function hasBuff(p, id) {
  return Array.isArray(p.buffs) && p.buffs.includes(id);
}

function makeBall(x = W / 2, y = H / 2) {
  return {
    x, y, vx: 0, vy: 0, spin: 0,
    heldBy: -1, lastTouch: -1, lastTouchTeam: -1,
    firework: false, feint: false, ult: null,
  };
}

function startPos(index, teamSize) {
  const team = index % 2;
  if (teamSize <= 1) return { x: team === 0 ? 200 : 800, y: H / 2 };
  const back = Math.floor(index / 2) === 1;
  const x = team === 0 ? (back ? 145 : 310) : (back ? 855 : 690);
  const y = back ? 365 : 195;
  return { x, y };
}

function newPlayer(index, teamSize = 1, ultType = 'batieu', prev = null) {
  const team = index % 2;
  const { x, y } = startPos(index, teamSize);
  return {
    index, side: team, team, slot: Math.floor(index / 2),
    x, y, vx: 0, vy: 0, aimX: facing(team), aimY: 0,
    charge: 0, holding: false, swing: 0, cooldown: 0,
    wasHolding: false, heldTime: 0, pocketTime: 0, buffered: 0, bufferedPower: 0, bufferedFeint: false,
    dash: 0, dashCd: 0, dashX: 0, dashY: 0,
    spirit: prev ? prev.spirit : 0,
    ultType: prev ? prev.ultType : validUlt(ultType),
    ultArmed: false,
    buffs: prev ? [...prev.buffs] : [],
  };
}

function emit(state, type, side = -1, x = state.ball.x, y = state.ball.y, extra = null) {
  const id = ++state.eventId;
  const ev = extra
    ? { id, type, side, x, y, tick: state.tick, ...extra }
    : { id, type, side, x, y, tick: state.tick };
  state.events.push(ev);
  if (state.events.length > 32) state.events.shift();
}

function addSpirit(p, amount) {
  const mult = hasBuff(p, 'quickSpirit') ? 1.5 : 1;
  p.spirit = clamp((p.spirit || 0) + amount * mult, 0, 100);
}

function ballRadius(state) {
  return BALL_RADIUS * (state.modifiers?.ballScale || 1);
}

function allBalls(state) {
  return state.extraBalls?.length ? [state.ball, ...state.extraBalls] : [state.ball];
}

export function createGame({ mapId = 'noel', seed = 1, teamSize = 1, modifiers = {}, ults = [] } = {}) {
  const originalSeed = finite(seed, 1) >>> 0;
  const ts = teamSize === 2 ? 2 : 1;
  const count = ts * 2;
  const mods = sanitizeModifiers(modifiers);
  const validMap = MAPS.some(m => m.id === mapId) ? mapId : 'noel';
  const players = Array.from({ length: count }, (_, i) => newPlayer(i, ts, ults[i] || 'batieu'));
  return {
    ruleset: RULESET, seed: originalSeed, rng: originalSeed, tick: 0, elapsed: 0,
    mapId: validMap,
    teamSize: ts,
    modifiers: mods,
    score: [0, 0],
    players,
    ball: makeBall(),
    extraBalls: mods.doubleBall ? [makeBall(W / 2, H / 2)] : [],
    decoys: [],
    phase: 'serve', phaseTime: 1.65, remaining: MATCH_LENGTH, lastLight: false,
    finalRemaining: 0, golden: false, winner: null, serveTo: originalSeed % 2,
    rally: 0, lastScorer: -1, events: [], eventId: 0,
    wind: validMap === 'denlong' ? Math.sin(originalSeed % 4) : 0,
    ringY: validMap === 'phaohoa' ? H / 2 + Math.sin(originalSeed % 5) * 95 : H / 2,
    draft: null,
    stats: { maxRally: 0, catches: [0, 0], powerHits: [0, 0], ults: [0, 0], feints: [0, 0], maxSpeed: 0 },
  };
}

function resetForServe(state, time) {
  state.phase = 'serve';
  state.phaseTime = time;
  state.rally = 0;
  state.draft = null;
  state.decoys = [];
  state.players = state.players.map((p, i) => newPlayer(i, state.teamSize || 1, p.ultType, p));
  Object.assign(state.ball, makeBall(W / 2, state.modifiers?.doubleBall ? H / 2 - 42 : H / 2));
  state.extraBalls = state.modifiers?.doubleBall ? [makeBall(W / 2, H / 2 + 42)] : [];
}

function beginRally(state) {
  state.phase = 'play';
  state.phaseTime = 0;
  if (state.golden) {
    state.ball.vx = 0;
    state.ball.vy = 0;
    if (state.extraBalls?.length) {
      state.extraBalls[0].vx = 0;
      state.extraBalls[0].vy = 0;
    }
  } else {
    state.ball.vx = -facing(state.serveTo) * 285;
    state.ball.vy = (rand(state) - 0.5) * 140;
    if (state.extraBalls?.length) {
      state.extraBalls[0].vx = facing(state.serveTo) * 265;
      state.extraBalls[0].vy = (rand(state) - 0.5) * 140;
    }
  }
  state.ball.spin = 0;
  emit(state, 'serve', state.golden ? -1 : state.serveTo);
}

function finish(state, winner) {
  state.phase = 'finished';
  state.phaseTime = 0;
  state.winner = winner;
  state.draft = null;
  for (const b of allBalls(state)) {
    b.vx = b.vy = b.spin = 0;
    b.heldBy = -1;
  }
  emit(state, 'finish', winner);
}

function decideClock(state) {
  if (state.score[0] !== state.score[1]) {
    finish(state, state.score[0] > state.score[1] ? 0 : 1);
  } else {
    state.golden = true;
    state.lastLight = false;
    state.finalRemaining = 0;
    emit(state, 'overtime');
    resetForServe(state, 1.45);
  }
}

function startDraft(state, team) {
  const pool = [...BUFF_CARDS];
  const choices = [];
  while (choices.length < 3 && pool.length) {
    const idx = Math.floor(rand(state) * pool.length);
    choices.push(pool.splice(idx, 1)[0].id);
  }
  state.phase = 'draft';
  state.phaseTime = 6.0;
  state.draft = { team, choices };
  emit(state, 'draft', team);
}

function applyDraft(state, choiceIdx) {
  if (!state.draft) return;
  const idx = clamp(Number.isInteger(choiceIdx) ? choiceIdx : 0, 0, state.draft.choices.length - 1);
  const buffId = state.draft.choices[idx];
  for (const p of state.players) {
    if (p.team === state.draft.team && !p.buffs.includes(buffId)) p.buffs.push(buffId);
  }
  emit(state, 'buff', state.draft.team, W / 2, H / 2, { buffId });
  resetForServe(state, 0.95);
}

function goal(state, scoringTeam) {
  state.score[scoringTeam]++;
  state.lastScorer = scoringTeam;
  // Comeback spirit boost for conceding team
  for (const p of state.players) {
    if (p.team !== scoringTeam) addSpirit(p, 30);
  }
  emit(state, 'goal', scoringTeam);
  const target = state.modifiers?.targetScore || 3;
  if (state.golden || state.score[scoringTeam] >= target) {
    finish(state, scoringTeam);
  } else if (state.lastLight || state.remaining <= 0) {
    decideClock(state);
  } else {
    state.serveTo = 1 - scoringTeam;
    state.phase = 'goal';
    state.phaseTime = 1.05;
    for (const b of allBalls(state)) b.vx = b.vy = b.spin = 0;
  }
}

function movePlayer(p, input, dt, carrying, state) {
  let mx = clamp(finite(input.mx), -1, 1), my = clamp(finite(input.my), -1, 1);
  const length = Math.hypot(mx, my);
  if (length > 1) { mx /= length; my /= length; }
  p.dashCd = Math.max(0, (p.dashCd || 0) - dt);
  p.dash = Math.max(0, (p.dash || 0) - dt);
  if (input.dash === true && p.dashCd === 0 && !carrying && state && state.phase === 'play') {
    let dx = mx, dy = my;
    const dl = Math.hypot(dx, dy);
    if (dl > 0.1) {
      dx /= dl; dy /= dl;
    } else {
      const vl = Math.hypot(p.vx, p.vy);
      if (vl > 40) { dx = p.vx / vl; dy = p.vy / vl; }
      else { dx = facing(p.team); dy = 0; }
    }
    p.dash = DASH_DURATION;
    p.dashCd = DASH_COOLDOWN * (hasBuff(p, 'fastDash') ? 0.65 : 1);
    p.dashX = dx;
    p.dashY = dy;
    // Reward aggressive dash near live ball with small spirit gain
    if (Math.hypot(state.ball.x - p.x, state.ball.y - p.y) < 190) addSpirit(p, 8);
    emit(state, 'dash', p.team, p.x, p.y, { actor: p.index });
  }
  if (p.dash > 0) {
    p.vx = p.dashX * DASH_SPEED;
    p.vy = p.dashY * DASH_SPEED;
  } else {
    const buffSpeed = hasBuff(p, 'fastDash') ? 1.14 : 1;
    const speed = MOVE_SPEED * buffSpeed * (p.holding || carrying ? 0.58 : 1);
    const smooth = Math.min(1, dt * 19);
    p.vx += (mx * speed - p.vx) * smooth;
    p.vy += (my * speed - p.vy) * smooth;
  }
  const minX = p.team === 0 ? 24 : W / 2 + 16;
  const maxX = p.team === 0 ? W / 2 - 16 : W - 24;
  p.x = clamp(p.x + p.vx * dt, minX, maxX);
  p.y = clamp(p.y + p.vy * dt, 24, H - 24);
  const dx = finite(input.aimX), dy = finite(input.aimY);
  if (Math.hypot(dx, dy) > 0.04) {
    const angle = clamp(Math.atan2(dy, dx * facing(p.team)), -1.32, 1.32);
    p.aimX = Math.cos(angle) * facing(p.team);
    p.aimY = Math.sin(angle);
  }
}

function fanReach(p) {
  let r = FAN_REACH;
  if (hasBuff(p, 'wideFan')) r *= 1.18;
  if (p.ultArmed && p.ultType === 'batieu') r *= 1.34;
  return r;
}

function inReach(p, b, state) {
  const dx = b.x - p.x, dy = b.y - p.y;
  const reach = fanReach(p) + (ballRadius(state) - BALL_RADIUS);
  return dx * facing(p.team) >= -26 && dx * dx + dy * dy <= reach * reach;
}

function bufferedStroke(state, p, power, feint = false) {
  p.buffered = LOOK_AHEAD;
  p.bufferedPower = feint ? 0 : power;
  p.bufferedFeint = feint;
  p.charge = 0;
  p.swing = 1;
  emit(state, 'swing', p.team, p.x, p.y, { feint, actor: p.index });
}

function updateGesture(state, p, input, dt) {
  const held = input.hold === true;
  const released = !held && p.wasHolding;
  p.cooldown = Math.max(0, p.cooldown - dt);
  p.swing = Math.max(0, p.swing - dt * 4.4);
  if (input.ult === true && p.spirit >= 100 && !p.ultArmed) {
    p.spirit = 0;
    p.ultArmed = true;
    if (state.stats) state.stats.ults[p.team]++;
    emit(state, 'ult', p.team, p.x, p.y, { ultType: p.ultType, actor: p.index });
    // If a live ball is already within extended reach, trigger an instant strike!
    if (allBalls(state).some(b => b.heldBy === -1 && inReach(p, b, state))) {
      p.cooldown = 0;
      bufferedStroke(state, p, 1, false);
    }
  }
  if (p.buffered > 0) {
    p.buffered = Math.max(0, p.buffered - dt);
    if (p.buffered === 0) {
      p.cooldown = 0.14;
      p.bufferedFeint = false;
      emit(state, 'miss', p.team, p.x, p.y);
    }
  }
  p.heldTime = held ? p.heldTime + dt : 0;
  p.holding = held && p.cooldown === 0;
  const chargeRate = hasBuff(p, 'superSpin') ? 0.78 / 1.22 : 0.78;
  if (p.holding) p.charge = clamp(p.charge + dt / chargeRate, 0, 1);

  if (p.cooldown === 0 && input.feint === true && p.buffered === 0) {
    bufferedStroke(state, p, 0, true);
    p.holding = false;
  } else if (p.cooldown === 0 && (released || input.tap === true) && p.buffered === 0) {
    bufferedStroke(state, p, p.charge, false);
  } else if (!held) {
    p.charge = 0;
  }
  p.wasHolding = held;
}

function fire(state, p, b, caught) {
  const incoming = Math.hypot(b.vx, b.vy);
  const feint = p.bufferedFeint === true;
  const power = feint ? 0 : p.bufferedPower;
  const ultUsed = !feint && p.ultArmed ? p.ultType : null;
  const counter = !feint && caught && p.pocketTime >= 0.08 && p.pocketTime <= 0.36;
  const passCombo = !feint && (state.teamSize || 1) > 1 && b.lastTouchTeam === p.team && b.lastTouch !== p.index;

  let speed;
  if (feint) {
    speed = 248;
  } else if (ultUsed === 'batieu') {
    speed = MAX_SHOT;
  } else {
    const counterBonus = counter ? 115 : 0;
    const passBonus = passCombo ? 145 : 0;
    speed = clamp((caught ? 330 : 410) + Math.min(170, incoming * 0.24)
      + (caught ? 405 : 355) * power + counterBonus + passBonus, 300, MAX_SHOT);
  }

  const spinMult = hasBuff(p, 'superSpin') ? 1.65 : 1;
  const lateral = -p.aimY * p.vx + p.aimX * p.vy;
  if (ultUsed === 'locxoay') {
    const sign = Math.abs(lateral) > 10 ? Math.sign(lateral) : (p.y < H / 2 ? 1 : -1);
    b.spin = sign * 2.35;
  } else if (feint) {
    b.spin = clamp(lateral / 260, -1, 1) * 0.45;
  } else {
    b.spin = Math.abs(lateral) > 45 ? clamp(lateral / 260, -1, 1) * (0.45 + 0.55 * power) * spinMult : 0;
  }

  const r = ballRadius(state);
  b.x = clamp(p.x + p.aimX * 44, r, W - r);
  b.y = clamp(p.y + p.aimY * 44, r + 1, H - r - 1);
  b.vx = p.aimX * speed;
  b.vy = p.aimY * speed;
  b.heldBy = -1;
  b.lastTouch = p.index;
  b.lastTouchTeam = p.team;
  b.feint = feint;
  b.ult = ultUsed;
  if (ultUsed === 'batieu') b.firework = true;
  else if (feint) b.firework = false;

  if (ultUsed === 'phanthan') {
    const mirrorY = Math.abs(p.aimY) > 0.14 ? -p.aimY : (p.y < H / 2 ? 0.42 : -0.42);
    const dlen = Math.hypot(p.aimX, mirrorY) || 1;
    state.decoys.push({
      x: b.x, y: b.y,
      vx: (p.aimX / dlen) * speed * 0.96,
      vy: (mirrorY / dlen) * speed * 0.96,
      ttl: 0.68, maxTtl: 0.68, ownerTeam: p.team,
    });
    if (state.decoys.length > 4) state.decoys.shift();
  }

  p.ultArmed = false;
  p.swing = 1;
  p.cooldown = feint ? 0.20 : caught ? 0.28 : 0.23;
  p.buffered = p.charge = p.heldTime = 0;
  p.bufferedFeint = false;
  state.rally++;

  if (!ultUsed) addSpirit(p, counter ? 26 : passCombo ? 20 : feint ? 10 : 14);
  if (state.stats) {
    state.stats.maxRally = Math.max(state.stats.maxRally, state.rally);
    state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(speed));
    if (power >= 0.65 || counter || ultUsed) state.stats.powerHits[p.team]++;
    if (feint) state.stats.feints[p.team]++;
  }
  emit(state, 'hit', p.team, b.x, b.y, {
    power: Math.round(power * 100) / 100,
    counter,
    feint,
    ult: ultUsed,
    passCombo,
    speed: Math.round(speed),
  });
}

function resolveBallFans(state, b, dt) {
  if (b.heldBy !== -1) {
    const p = state.players[b.heldBy];
    b.x = p.x + facing(p.team) * 32;
    b.y = p.y - 5;
    p.pocketTime += dt;
    if (p.buffered > 0) {
      fire(state, p, b, true);
    } else if (p.pocketTime >= 0.52) {
      b.heldBy = -1;
      b.vx = facing(p.team) * 155;
      b.vy = 95;
      b.spin = 0;
      p.cooldown = 0.28;
      p.charge = 0;
      emit(state, 'slip', p.team, b.x, b.y);
    }
    return;
  }
  const candidates = state.players.filter(p => p.cooldown === 0 && inReach(p, b, state)
    && (p.buffered > 0 || (p.holding && p.heldTime <= 0.17 && b.vx * facing(p.team) < -30)));
  candidates.sort((a, c) => Math.hypot(a.x - b.x, a.y - b.y) - Math.hypot(c.x - b.x, c.y - b.y)
    || (state.tick % 2 ? a.index - c.index : c.index - a.index));
  const p = candidates[0];
  if (!p) return;
  if (p.buffered > 0) {
    fire(state, p, b, false);
  } else {
    b.heldBy = p.index;
    b.lastTouch = p.index;
    b.lastTouchTeam = p.team;
    b.vx = b.vy = b.spin = 0;
    b.feint = false;
    p.pocketTime = p.charge = 0;
    addSpirit(p, 22);
    if (state.stats) state.stats.catches[p.team]++;
    emit(state, 'catch', p.team, b.x, b.y);
  }
}

function advanceSingleBall(state, b, dt) {
  if (b.heldBy !== -1) return false;
  const r = ballRadius(state);
  const prevX = b.x;

  if (state.mapId === 'denlong' && Math.abs(b.x - W / 2) < WIND_HALF && Math.abs(b.vx) > 0) {
    b.vy += state.wind * 160 * dt;
  }
  if (b.feint) {
    const drag = Math.max(0, 1 - dt * 1.15);
    b.vx *= drag;
    b.vy *= drag;
    if (Math.hypot(b.vx, b.vy) < 165) b.feint = false;
  }
  const spd = Math.hypot(b.vx, b.vy);
  if (Math.abs(b.spin || 0) > 0.001 && spd > 40) {
    const nx = -b.vy / spd, ny = b.vx / spd;
    const curve = b.spin * 155 * dt;
    b.vx += nx * curve;
    b.vy += ny * curve;
    b.spin *= Math.max(0, 1 - dt * 1.35);
    if (Math.abs(b.spin) < 0.01) b.spin = 0;
  }

  b.x += b.vx * dt;
  b.y += b.vy * dt;

  // Map 4 (Hội Pháo Hoa): Firework Ring boost & Stone Lantern Pillars
  if (state.mapId === 'phaohoa') {
    const crossedMid = (prevX < W / 2 && b.x >= W / 2) || (prevX > W / 2 && b.x <= W / 2);
    if (crossedMid && Math.abs(b.y - state.ringY) <= RING_HALF + r * 0.5 && Math.hypot(b.vx, b.vy) > 60) {
      const boost = Math.min(1.25, MAX_SHOT / Math.max(1, Math.hypot(b.vx, b.vy)));
      b.vx *= boost;
      b.vy *= boost;
      b.firework = true;
      if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
      emit(state, 'firework', b.lastTouchTeam, W / 2, b.y);
    }
    for (const pil of PILLARS) {
      const dx = b.x - pil.x, dy = b.y - pil.y;
      const dist = Math.hypot(dx, dy);
      const minD = pil.r + r;
      if (dist > 0.001 && dist < minD) {
        const nx = dx / dist, ny = dy / dist;
        b.x = pil.x + nx * minD;
        b.y = pil.y + ny * minD;
        const dot = b.vx * nx + b.vy * ny;
        if (dot < 0) {
          b.vx = (b.vx - 2 * dot * nx) * 1.06;
          b.vy = (b.vy - 2 * dot * ny) * 1.06;
          const ns = Math.hypot(b.vx, b.vy);
          if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
          b.spin = (b.spin || 0) * -0.5;
          emit(state, 'pillar', b.lastTouchTeam, pil.x, pil.y);
        }
      }
    }
  }

  // Map 5 (Đầm Sen Trăng Vàng): Elastic bouncing lotus pads
  if (state.mapId === 'tramsen') {
    for (const pad of LOTUS_PADS) {
      const dx = b.x - pad.x, dy = b.y - pad.y;
      const dist = Math.hypot(dx, dy);
      const minD = pad.r + r;
      if (dist > 0.001 && dist < minD) {
        const nx = dx / dist, ny = dy / dist;
        b.x = pad.x + nx * minD;
        b.y = pad.y + ny * minD;
        const dot = b.vx * nx + b.vy * ny;
        if (dot < 0) {
          b.vx = (b.vx - 2 * dot * nx) * 1.15;
          b.vy = (b.vy - 2 * dot * ny) * 1.15;
          const ns = Math.hypot(b.vx, b.vy);
          if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
          else if (ns < 340) { b.vx *= 340 / Math.max(1, ns); b.vy *= 340 / Math.max(1, ns); }
          b.spin = clamp((b.spin || 0) + (ny > 0 ? 0.35 : -0.35), -1.8, 1.8);
          if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
          emit(state, 'lotus', b.lastTouchTeam, pad.x, pad.y);
        }
      }
    }
  }

  // Map 6 (Đỉnh Mây Thần Gió): Twin swirling sky-cyclone vortices
  if (state.mapId === 'dinhmay' && Math.hypot(b.vx, b.vy) > 40) {
    for (const cyc of CYCLONES) {
      const dx = b.x - cyc.x, dy = b.y - cyc.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6 && dist < cyc.r) {
        const nx = dx / dist, ny = dy / dist;
        const strength = (1 - dist / cyc.r);
        const tx = -ny * cyc.dir, ty = nx * cyc.dir;
        b.vx += tx * 620 * strength * dt;
        b.vy += ty * 620 * strength * dt;
        const ns = Math.hypot(b.vx, b.vy);
        if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
        b.spin = clamp((b.spin || 0) + cyc.dir * 3.8 * strength * dt, -2.0, 2.0);
        if (state.tick % 12 === 0) emit(state, 'cyclone', b.lastTouchTeam, cyc.x, cyc.y);
      }
    }
  }

  if ((b.y < r && b.vy < 0) || (b.y > H - r && b.vy > 0)) {
    b.y = b.y < r ? 2 * r - b.y : 2 * (H - r) - b.y;
    b.vy *= -1;
    b.spin = (b.spin || 0) * -0.5;
    const drum = state.mapId === 'dinh' && b.x >= DRUM_LEFT && b.x <= DRUM_RIGHT;
    if (drum) {
      const boost = Math.min(1.24, MAX_SHOT / Math.max(1, Math.hypot(b.vx, b.vy)));
      b.vx *= boost;
      b.vy *= boost;
      if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
    }
    emit(state, drum ? 'drum' : 'wall', b.lastTouchTeam, b.x, b.y, b.firework ? { firework: true } : null);
    b.firework = false;
  }

  if ((b.x <= r && b.vx < 0) || (b.x >= W - r && b.vx > 0)) {
    if (Math.abs(b.y - H / 2) <= GOAL_HALF - Math.min(r, 14)) {
      if (b.x <= 0 || b.x >= W) {
        goal(state, b.x <= 0 ? 1 : 0);
        return true;
      }
    } else {
      b.x = clamp(b.x, r, W - r);
      b.vx *= -1;
      b.spin = (b.spin || 0) * -0.5;
      emit(state, 'wall', b.lastTouchTeam, b.x, b.y, b.firework ? { firework: true } : null);
      b.firework = false;
    }
  }
  return false;
}

const idle = Object.freeze({});
function advance(state, inputs, dt) {
  state.tick++;
  state.elapsed += dt;
  state.wind = state.mapId === 'denlong' ? Math.sin(state.elapsed * 0.83 + state.seed % 4) : 0;
  state.ringY = state.mapId === 'phaohoa' ? H / 2 + Math.sin(state.elapsed * 1.15 + state.seed % 5) * 95 : H / 2;

  if (state.phase === 'draft') {
    for (const p of state.players) {
      if (p.team === state.draft?.team) {
        const pick = inputs[p.index]?.pick;
        if (pick === 0 || pick === 1 || pick === 2) {
          applyDraft(state, pick);
          return;
        }
      }
    }
    state.phaseTime = Math.max(0, state.phaseTime - dt);
    if (state.phaseTime === 0) applyDraft(state, 0);
    return;
  }

  if (state.phase !== 'play') {
    for (const p of state.players) {
      p.swing = Math.max(0, p.swing - dt * 4.4);
      if (state.phase === 'serve') movePlayer(p, inputs[p.index] || idle, dt, false, state);
    }
    state.phaseTime = Math.max(0, state.phaseTime - dt);
    if (state.phaseTime === 0) {
      if (state.phase === 'goal') {
        if (state.modifiers?.draftBuffs) startDraft(state, 1 - state.lastScorer);
        else resetForServe(state, 0.95);
      } else if (state.phase === 'serve') {
        beginRally(state);
      }
    }
    return;
  }

  for (const p of state.players) {
    const input = inputs[p.index] || idle;
    const carrying = allBalls(state).some(b => b.heldBy === p.index);
    movePlayer(p, input, dt, carrying, state);
    updateGesture(state, p, input, dt);
  }

  for (const b of allBalls(state)) resolveBallFans(state, b, dt);

  if (!state.golden) {
    if (state.remaining > 0) {
      state.remaining = Math.max(0, state.remaining - dt);
      if (state.remaining === 0) {
        if (allBalls(state).some(b => b.heldBy !== -1)) { decideClock(state); return; }
        state.lastLight = true;
        state.finalRemaining = FINAL_RALLY;
        emit(state, 'lastLight');
      }
    } else if (state.lastLight) {
      state.finalRemaining = Math.max(0, state.finalRemaining - dt);
    }
  }

  // Advance visual decoys deterministically
  if (state.decoys?.length) {
    for (const d of state.decoys) {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y < BALL_RADIUS || d.y > H - BALL_RADIUS) d.vy *= -1;
      d.ttl -= dt;
    }
    state.decoys = state.decoys.filter(d => d.ttl > 0);
  }

  for (const b of allBalls(state)) {
    if (advanceSingleBall(state, b, dt)) return;
  }

  if (state.phase === 'play' && state.lastLight && state.finalRemaining === 0) decideClock(state);
}

/** For reproducible replays call once per fixed tick with the recorded input. */
export function stepGame(state, inputs = [], dt = 1 / TICK_RATE) {
  const duration = clamp(finite(dt), 0, 0.1);
  if (duration === 0 || state.phase === 'finished') return state;
  const steps = Math.ceil(duration * TICK_RATE - 1e-9);
  for (let i = 0; i < steps && state.phase !== 'finished'; i++) {
    const current = i === 0 ? inputs : inputs.map(input =>
      (input?.tap || input?.dash || input?.feint || input?.ult || input?.pick !== undefined)
        ? { ...input, tap: false, dash: false, feint: false, ult: false, pick: undefined }
        : input);
    advance(state, current, duration / steps);
  }
  return state;
}

function reflectY(y) {
  const span = H - 2 * BALL_RADIUS;
  const t = ((y - BALL_RADIUS) % (2 * span) + 2 * span) % (2 * span);
  return BALL_RADIUS + Math.min(t, 2 * span - t);
}

/** Deterministic rival / 2v2 teammate with finite movement and timing. */
export function botInput(state, index = 1, difficulty = 'normal') {
  const p = state.players[index];
  if (!p) return {};
  if (state.phase === 'draft' && state.draft?.team === p.team) {
    return { pick: state.seed % state.draft.choices.length };
  }

  const team = p.team;
  const dir = facing(team);
  const rivals = state.players.filter(x => x.team !== team);
  const rival = rivals[0] || state.players[1 - index];
  const boss = difficulty === 'boss' || difficulty === 'thangio';
  const expert = boss || difficulty === 'hard' || difficulty === 'ongdia';
  const novice = difficulty === 'easy' || difficulty === 'lancon';

  // Pick the most urgent live ball (handles doubleBall cleanly)
  const balls = allBalls(state);
  let b = balls[0];
  if (balls.length > 1) {
    b = balls.slice().sort((a, c) => {
      const aThreat = (a.vx * dir < 0 ? 0 : 400) + Math.hypot(a.x - p.x, a.y - p.y);
      const cThreat = (c.vx * dir < 0 ? 0 : 400) + Math.hypot(c.x - p.x, c.y - p.y);
      return aThreat - cThreat;
    })[0];
  }

  const is2v2 = (state.teamSize || 1) > 1;
  const backSlot = is2v2 && p.slot === 1;
  const frontSlot = is2v2 && p.slot === 0;
  const approachLine = backSlot ? 115 : frontSlot ? 320 : (expert && state.rally % 4 === 2 ? 300 : 175);
  const homeX = team === 0 ? approachLine : W - approachLine;
  const approaching = b.vx * dir < 0;
  const neutral = b.vx === 0 && b.heldBy === -1 && state.phase === 'play';
  const distance = Math.hypot(p.x - b.x, p.y - b.y);
  let destX = homeX, destY = H / 2 + (b.y - H / 2) * (backSlot ? 0.55 : 0.38);

  if (neutral && !backSlot) {
    destX = b.x; destY = b.y;
  } else if (approaching || b.heldBy === index) {
    const horizon = boss ? 0.95 : expert ? 0.85 : novice ? 0.34 : 0.64;
    const intercept = clamp((homeX - b.x) / (b.vx || 1), 0, horizon);
    destY = reflectY(b.y + b.vy * intercept);
    const lastStrike = state.events.findLast(e => e.type === 'hit');
    if (lastStrike && lastStrike.side !== team) {
      const variation = ((Math.imul(lastStrike.tick + state.seed + index * 31, 2654435761) >>> 0) % 1000) / 1000;
      const mistakeChance = novice ? 0.37 : boss ? 0.03 : expert ? 0.07 : 0.20;
      if (variation < mistakeChance) {
        const remainingDistance = Math.abs(b.x - homeX);
        if (remainingDistance > (expert ? 150 : 65)) {
          destY = H / 2 + (destY < H / 2 ? 108 : -108);
        }
      }
    }
    if (Math.abs(homeX - b.x) < 130) destX = b.x - dir * 28;
  }

  const wobble = novice ? 34 : boss ? 1.5 : expert ? 3 : 13;
  destY += wobble * Math.sin(2.7 * state.elapsed + 0.7 * state.seed + index);
  const offset = destY - p.y;
  const mx = clamp((destX - p.x) / 42, -1, 1), my = clamp(offset / 35, -1, 1);
  const pattern = (state.rally + state.score[team] * 2 + state.seed + index) % 5;

  let targetY = rival.y <= H / 2 ? H / 2 + GOAL_HALF - 19 : H / 2 - GOAL_HALF + 19;
  if (state.mapId === 'phaohoa' && pattern === 1 && !novice) {
    targetY = state.ringY; // Actively aim through the Firework Ring!
  } else if (pattern === 0 || (expert && pattern === 2)) {
    targetY = -targetY + 2 * BALL_RADIUS;
  }
  const aimX = dir * Math.max(100, team === 0 ? W - p.x : p.x);
  const aimY = targetY - p.y + wobble * Math.cos(state.elapsed);
  const dash = expert && state.phase === 'play' && approaching && (p.dashCd || 0) === 0
    && Math.abs(offset) > 105 && Math.abs(homeX - b.x) < 275;
  const ult = state.phase === 'play' && p.spirit >= 100 && !p.ultArmed && distance < 140 && (approaching || b.heldBy === index);
  const input = { mx, my, aimX, aimY, hold: false, tap: false, dash, feint: false, ult };

  if (state.phase !== 'play' || p.cooldown > 0 || p.buffered > 0) return input;
  const rivalDeep = team === 0 ? rival.x > 760 : rival.x < 240;
  if (b.heldBy === index) {
    if (expert && rivalDeep && pattern === 3 && p.pocketTime >= 0.14) {
      input.feint = true;
    } else {
      input.hold = p.pocketTime < (pattern % 2 === 0 ? 0.16 : 0.30);
    }
  } else if (p.wasHolding) {
    input.hold = p.heldTime < 0.22 && distance > FAN_REACH * 0.72;
  } else if (approaching && pattern % 3 === 1 && distance < 112 && !novice) {
    input.hold = true;
  } else if ((approaching || neutral || b.lastTouchTeam !== team) && distance < FAN_REACH - (novice ? 19 : 4)) {
    if (boss && rivalDeep && pattern === 4) input.feint = true;
    else input.tap = true;
  }
  return input;
}
