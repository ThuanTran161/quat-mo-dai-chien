import test from 'node:test';
import assert from 'node:assert/strict';
import {
  W, H, BALL_RADIUS, MAPS, PILLARS, createGame, stepGame, botInput,
} from '../shared/engine.mjs';

function rally(mapId = 'noel', extra = {}) {
  const game = createGame({ mapId, seed: 12, ...extra });
  game.phase = 'play';
  return game;
}

function sendGoal(game, scorer) {
  Object.assign(game.ball, { x: scorer === 0 ? W - 1 : 1, y: H / 2, vx: scorer === 0 ? 520 : -520, vy: 0, heldBy: -1 });
  stepGame(game);
}

test('timed trap retains a live ball, release redirects it, long hold slips', () => {
  const g = rally(), p = g.players[0];
  Object.assign(g.ball, { x: p.x + 52, y: p.y, vx: -530, vy: 0 });
  stepGame(g, [{ hold: true }]);
  assert.equal(g.ball.heldBy, 0);
  const copied = structuredClone(g);
  stepGame(g, [{ hold: false, aimX: 1, aimY: 0.4 }]);
  assert.equal(g.ball.heldBy, -1);
  assert.ok(g.ball.vx > 0 && g.ball.vy > 0);
  for (let i = 0; i < 36; i++) stepGame(copied, [{ hold: true }]);
  assert.equal(copied.ball.heldBy, -1);
  assert.ok(copied.events.some(e => e.type === 'slip'));
});

test('a tap shortly before the lantern enters reach still connects', () => {
  const g = rally(), p = g.players[0];
  Object.assign(g.ball, { x: p.x + 103, y: p.y, vx: -350, vy: 0 });
  stepGame(g, [{ tap: true }]);
  for (let i = 0; i < 6; i++) stepGame(g);
  assert.equal(g.ball.lastTouch, 0);
  assert.equal(g.events.filter(e => e.type === 'hit').length, 1);
});

test('late equalizer resets into neutral golden goal and the next point is final', () => {
  const g = rally();
  g.score = [2, 1];
  g.remaining = 0.001;
  stepGame(g);
  assert.equal(g.lastLight, true);
  sendGoal(g, 1);
  assert.equal(g.golden, true);
  assert.equal(g.phase, 'serve');
  for (let i = 0; i < 100; i++) stepGame(g);
  assert.deepEqual([g.ball.x, g.ball.y, g.ball.vx, g.ball.vy], [W/2, H/2, 0, 0]);
  sendGoal(g, 1);
  assert.equal(g.winner, 1);
  assert.deepEqual(g.score, [2, 3]);
  const done = structuredClone(g);
  stepGame(g, [{ tap: true }]);
  assert.deepEqual(g, done);
});

test('final five seconds close a match whose leader keeps the lead', () => {
  const g = rally();
  g.score = [0, 2];
  g.remaining = 0.001;
  for (let i = 0; i < 305; i++) stepGame(g);
  assert.equal(g.winner, 1);
  assert.equal(g.phase, 'finished');
});

test('drum takes effect only on its rail section and wind stays on the lantern map', () => {
  const bounce = (mapId, x) => {
    const g = rally(mapId);
    Object.assign(g.ball, { x, y: BALL_RADIUS + 1, vx: 200, vy: -330 });
    stepGame(g);
    return g;
  };
  assert.ok(bounce('dinh', W/2).ball.vx > 200);
  assert.equal(bounce('dinh', 50).ball.vx, 200);
  assert.equal(bounce('noel', W/2).ball.vx, 200);
  const wind = rally('denlong');
  wind.elapsed = 1;
  wind.ball.vx = 200;
  stepGame(wind);
  assert.notEqual(wind.ball.vy, 0);
});

test('seeded replay and JSON snapshot restore reach the same result on every map', () => {
  for (const map of MAPS) {
    const a = createGame({mapId: map.id, seed: 12});
    let b = createGame({mapId: map.id, seed: 12});
    for (let i = 0; i < 12000 && a.phase !== 'finished'; i++) {
      const frame = [botInput(a, 0), botInput(a, 1, 'easy')];
      if (i === 700) b = JSON.parse(JSON.stringify(b));
      stepGame(a, frame);
      stepGame(b, frame);
    }
    assert.ok(a.phase === 'finished', map.id);
    assert.deepEqual(a, b);
    assert.ok(a.events.length <= 32);
  }
});

test('non-finite move and aim values cannot poison authoritative state', () => {
  const g = rally();
  stepGame(g, [{ mx: Infinity, my: NaN, aimX: -Infinity, aimY: 0 }]);
  assert.ok(Number.isFinite(g.players[0].x));
  assert.equal(g.players[0].aimX, 1);
});

test('quick dash bursts movement, enters cooldown, and respects court bounds', () => {
  const g = rally(), p = g.players[0];
  const startY = p.y;
  stepGame(g, [{ mx: 0, my: 1, dash: true }]);
  assert.ok(p.dash > 0 && p.dashCd > 1);
  assert.ok(g.events.some(e => e.type === 'dash' && e.side === 0));
  for (let i = 0; i < 8; i++) stepGame(g, [{ mx: 0, my: 1 }]);
  assert.ok(p.y - startY > 75);
  // Cannot re-trigger while on cooldown
  const dashCount = g.events.filter(e => e.type === 'dash').length;
  stepGame(g, [{ mx: 0, my: -1, dash: true }]);
  assert.equal(g.events.filter(e => e.type === 'dash').length, dashCount);
});

test('lateral strafe fan adds deterministic curve spin and sweet-spot catch counters harder', () => {
  const g = rally(), p = g.players[0];
  p.vy = 260;
  Object.assign(g.ball, { x: p.x + 50, y: p.y, vx: -300, vy: 0 });
  stepGame(g, [{ mx: 0, my: 1, aimX: 1, aimY: 0, tap: true }]);
  assert.ok(Math.abs(g.ball.spin) > 0.2);
  const initialVy = g.ball.vy;
  for (let i = 0; i < 10; i++) stepGame(g);
  assert.notEqual(g.ball.vy, initialVy);

  // Sweet-spot counter release inside 0.08..0.36s pocket window
  const c = rally(), cp = c.players[0];
  Object.assign(c.ball, { x: cp.x + 52, y: cp.y, vx: -480, vy: 0 });
  stepGame(c, [{ hold: true }]);
  assert.equal(c.ball.heldBy, 0);
  for (let i = 0; i < 10; i++) stepGame(c, [{ hold: true }]);
  stepGame(c, [{ hold: false, aimX: 1, aimY: 0 }]);
  const hitEv = c.events.findLast(e => e.type === 'hit');
  assert.equal(hitEv.counter, true);
  assert.equal(c.stats.catches[0], 1);
  assert.equal(c.stats.powerHits[0], 1);
});

test('phaohoa map ignites firework ring shots and reflects off stone pillars', () => {
  const g = rally('phaohoa');
  // Cross center firework ring
  Object.assign(g.ball, { x: W / 2 - 4, y: g.ringY, vx: 420, vy: 0 });
  stepGame(g);
  assert.equal(g.ball.firework, true);
  assert.ok(g.ball.vx > 420);
  assert.ok(g.events.some(e => e.type === 'firework'));

  // Collide with top stone pillar
  const p = PILLARS[0];
  const g2 = rally('phaohoa');
  Object.assign(g2.ball, { x: p.x - p.r - BALL_RADIUS + 2, y: p.y, vx: 380, vy: 10 });
  stepGame(g2);
  assert.ok(g2.ball.vx < 0);
  assert.ok(g2.events.some(e => e.type === 'pillar'));
});

test('spirit gauge arms and fires batieu, phanthan decoy, and locxoay spin ultimates', () => {
  // Ba Tieu max-speed blast
  const g1 = rally('dinh', { ults: ['batieu', 'locxoay'] });
  g1.players[0].spirit = 100;
  Object.assign(g1.ball, { x: g1.players[0].x + 54, y: g1.players[0].y, vx: -200, vy: 0 });
  stepGame(g1, [{ ult: true, tap: true, aimX: 1, aimY: 0 }]);
  assert.equal(g1.players[0].spirit, 0);
  assert.ok(g1.ball.vx >= 880);
  assert.equal(g1.stats.ults[0], 1);

  // Phan Than spawns mirrored decoy
  const g2 = rally('dinh', { ults: ['phanthan', 'batieu'] });
  g2.players[0].spirit = 100;
  Object.assign(g2.ball, { x: g2.players[0].x + 54, y: g2.players[0].y, vx: -200, vy: 0 });
  stepGame(g2, [{ ult: true, tap: true, aimX: 1, aimY: 0.25 }]);
  assert.equal(g2.decoys.length, 1);
  assert.ok(g2.decoys[0].vx > 0 && Math.sign(g2.decoys[0].vy) === -Math.sign(g2.ball.vy));

  // Loc Xoay imparts massive curve spin
  const g3 = rally('dinh', { ults: ['locxoay', 'batieu'] });
  g3.players[0].spirit = 100;
  Object.assign(g3.ball, { x: g3.players[0].x + 54, y: g3.players[0].y, vx: -200, vy: 0 });
  stepGame(g3, [{ ult: true, tap: true, aimX: 1, aimY: 0.2 }]);
  assert.ok(Math.abs(g3.ball.spin) >= 2.0);
});

test('feint drop shot sends a soft decelerating lantern over the net', () => {
  const g = rally('noel'), p = g.players[0];
  Object.assign(g.ball, { x: p.x + 50, y: p.y, vx: -320, vy: 0 });
  stepGame(g, [{ feint: true, aimX: 1, aimY: 0.15 }]);
  assert.equal(g.ball.feint, true);
  assert.ok(g.ball.vx > 0 && g.ball.vx < 360);
  assert.equal(g.stats.feints[0], 1);
  const v0 = Math.hypot(g.ball.vx, g.ball.vy);
  for (let i = 0; i < 20; i++) stepGame(g);
  assert.ok(Math.hypot(g.ball.vx, g.ball.vy) < v0);
});

test('party modifiers doubleBall and draftBuffs work deterministically', () => {
  const g = createGame({ mapId: 'dinh', seed: 9, modifiers: { doubleBall: true, draftBuffs: true, targetScore: 5 } });
  // Step through 1.65s initial serve into play
  for (let i = 0; i < 105; i++) stepGame(g);
  assert.equal(g.phase, 'play');
  assert.equal(g.extraBalls.length, 1);
  assert.ok(Math.abs(g.extraBalls[0].vx) > 0);

  // Score a goal -> conceding team enters draft phase and picks a buff
  sendGoal(g, 0);
  assert.equal(g.phase, 'goal');
  for (let i = 0; i < 80; i++) stepGame(g);
  assert.equal(g.phase, 'draft');
  assert.equal(g.draft.team, 1);
  assert.equal(g.draft.choices.length, 3);
  const chosen = g.draft.choices[1];
  stepGame(g, [{}, { pick: 1 }]);
  assert.equal(g.phase, 'serve');
  assert.ok(g.players[1].buffs.includes(chosen));
});

test('2v2 mode supports 4 players, teammate pass combos, and deterministic replay', () => {
  const g = rally('dinh', { teamSize: 2 });
  assert.equal(g.players.length, 4);
  assert.equal(g.players[0].team, 0);
  assert.equal(g.players[2].team, 0);
  assert.equal(g.players[1].team, 1);
  assert.equal(g.players[3].team, 1);

  // Teammate pass combo: seat 0 touches ball, then seat 2 hits it (+145 bonus over base ~439)
  g.ball.lastTouch = 0;
  g.ball.lastTouchTeam = 0;
  Object.assign(g.ball, { x: g.players[2].x + 48, y: g.players[2].y, vx: 120, vy: 0 });
  stepGame(g, [{}, {}, { tap: true, aimX: 1, aimY: 0 }, {}]);
  const hitEv = g.events.findLast(e => e.type === 'hit');
  assert.equal(hitEv.passCombo, true);
  assert.ok(g.ball.vx > 560);

  // Deterministic 2v2 replay with snapshot restore
  const a = createGame({ mapId: 'phaohoa', seed: 27, teamSize: 2, modifiers: { draftBuffs: true } });
  let b = createGame({ mapId: 'phaohoa', seed: 27, teamSize: 2, modifiers: { draftBuffs: true } });
  for (let i = 0; i < 4000 && a.phase !== 'finished'; i++) {
    const frame = [botInput(a, 0, 'normal'), botInput(a, 1, 'easy'), botInput(a, 2, 'normal'), botInput(a, 3, 'easy')];
    if (i === 500) b = JSON.parse(JSON.stringify(b));
    stepGame(a, frame);
    stepGame(b, frame);
  }
  assert.deepEqual(a, b);
});
