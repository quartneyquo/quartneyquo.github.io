const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const fs = require('node:fs');
const path = require('node:path');

// Run the shipped PeerJS adapter and lobby without booting the WebGL renderer.
const { compileFunction } = require('node:vm');
const file = path.resolve(__dirname, '../public/arcade/games/island-rally/index.html');
const html = fs.readFileSync(file, 'utf8');

// Anchor the slice on the room alphabet and the public lobby return value.
// The room prefix, minified identifiers and module initializers change between builds.
const start = html.search(/\bvar\s+[\w$]+\s*=\s*["']ABCDEFGHJKLMNPQRSTUVWXYZ23456789["']/);
const end = /get\s+match\(\)\s*\{[^}]*\}\s*,\s*get\s+live\(\)\s*\{[^}]*\}\s*\}\s*\}/.exec(html.slice(start));
assert.ok(start >= 0 && end, 'Missing Island Rally lobby in ' + file);
const code = html.slice(start, start + end.index + end[0].length);
function binding(pattern, source = code) {
  const match = pattern.exec(source);
  assert.ok(match, 'Missing lobby dependency ' + pattern + ' in ' + file);
  return match[1];
}
const lobby = binding(/([\w$]+)\(\{\s*profile:\s*\(\)\s*=>\s*\(\{\s*driver:/, html);
const peer = binding(/\bnew\s+([\w$]+)\([^;]*?["']guest-["']/);
const ice = { iceServers: [] };
const empty = () => '';
const drivers = Array(9);
const dependencies = {
  [binding(/([\w$]+)(?:\.defaultConfig)?\.iceServers\.map\(/)]: { ...ice, defaultConfig: ice },
  [binding(/%\s*([\w$]+)\.length/)]: drivers,
  [binding(/([\w$]+)\([\w$]+\.driver\)/)]: i => Number.isInteger(i) && i >= 0 && i < drivers.length,
  [binding(/([\w$]+)\[[\w$]+\]\.name/)]: [{ name: 'Track' }],
  [binding(/src="'\s*\+\s*([\w$]+)\[/)]: [''],
  [binding(/([\w$]+)\(["']close["']\)/)]: empty,
  [binding(/([\w$]+)\(0\)\s*\+\s*["']<b>VS/)]: empty,
  [binding(/([\w$]+)\([\w$]+\.driver,\s*[\w$]+\)/)]: empty,
};
// Only stub the zero-argument module initializers between the adapter and lockstep.
const init = code.match(/\}\s*((?:[\w$]+\(\);\s*)+)(?=var\s)/)?.[1] || '';
for (const [name] of init.matchAll(/[\w$]+(?=\(\);)/g)) dependencies[name] = empty;
const loadLobby = compileFunction(code + '\nreturn ' + lobby + ';',
  [...Object.keys(dependencies), peer, 'document'], { filename: file })
  .bind(null, ...Object.values(dependencies));

function room(t, size) {
  t.mock.timers.enable({ apis: ['Date', 'setInterval', 'setTimeout'] });
  function advance(ms = 0) {
    // Step the clock so heartbeats and connection attempts see elapsed time in order.
    for (; ms > 0; ms -= 250) t.mock.timers.tick(Math.min(ms, 250));
    t.mock.timers.tick(0);
  }

  const peers = new Map();
  const network = { attempts: [], drop: () => false, stallNext: false, unavailableUntil: 0 };
  class Channel extends EventEmitter {
    send(message) {
      if (!this.open || network.drop(message)) return;
      const data = structuredClone(message);
      setTimeout(() => this.remote.emit('data', data), 0);
    }
    close() {
      for (const end of [this, this.remote]) {
        if (end.open) {
          end.open = false;
          end.emit('close');
        }
      }
    }
  }

  class Peer extends EventEmitter {
    constructor(id) {
      super();
      this.id = id;
      peers.set(id, this);
      setTimeout(() => this.emit('open', id), 0);
    }
    connect(id, options) {
      const host = peers.get(id);
      const guestEnd = Object.assign(new Channel(), options, { peer: id });
      const hostEnd = Object.assign(new Channel(), options, { peer: this.id });
      guestEnd.remote = hostEnd;
      hostEnd.remote = guestEnd;
      network.attempts.push(guestEnd);
      if (Date.now() < network.unavailableUntil) {
        setTimeout(() => this.emit('error', { type: 'peer-unavailable' }), 0);
      } else if (network.stallNext) network.stallNext = false;
      else setTimeout(() => {
        host.emit('connection', hostEnd);
        hostEnd.open = guestEnd.open = true;
        hostEnd.emit('open');
        guestEnd.emit('open');
      }, 0);
      return guestEnd;
    }
    destroy() { peers.delete(this.id); }
  }

  function player() {
    const ui = {
      status: {},
      panel: { querySelector: () => ui.status },
      createRoom: { querySelector: () => ({}) },
      roomMsg: { classList: { add() {} } },
      morePlayers: { focus() {} },
    };
    const choice = { dataset: { players: size }, setAttribute() {} };
    const createLobby = loadLobby(Peer, {
      getElementById: id => ui[id] ??= {},
      querySelectorAll: selector => selector === '[data-players]' ? [choice] : [],
    });
    const lobby = createLobby({
      show() {},
      profile: () => ({ driver: 0, map: 0, cc: 100 }),
      begin: race => { ui.race = race; },
    });
    lobby.open();
    ui.lobby = lobby;
    return { ui, choice };
  }

  const { ui: host, choice } = player();
  choice.onclick();
  host.createRoom.onclick();
  advance();
  const code = host.panel.innerHTML.match(/id="roomCode">([^<]+)/)[1];
  function join() {
    const { ui } = player();
    ui.code.value = code;
    ui.joinForm.onsubmit({ preventDefault() {} });
    return ui;
  }
  return { host, join, advance, network };
}

for (const size of [2, 3, 6]) {
  test(`${size} players join concurrently, respect capacity and start with distinct drivers`, t => {
    const { host, join, advance } = room(t, size);
    const guests = Array.from({ length: size - 1 }, join);
    advance();
    const extra = join();
    advance();
    assert.match(extra.roomMsg.textContent, /room is full/i);
    for (const guest of guests) guest.roomAction.onclick();
    advance();
    host.roomAction.onclick();
    advance();
    assert.equal(new Set(host.race.choices).size, size);
    const racers = [host, ...guests];
    assert.equal(new Set(racers.map(ui => ui.race.seat)).size, size);
    for (const ui of racers) assert.deepEqual(ui.race.choices, host.race.choices);
  });
}

test('a third player can retry the same code when the host adds a seat', t => {
  const { host, join, advance } = room(t, 2);
  const first = join();
  advance();
  const second = join();
  advance();
  assert.match(second.roomMsg.textContent, /tap \+/);
  host.morePlayers.onclick();
  advance();
  second.joinForm.onsubmit({ preventDefault() {} });
  advance();
  for (const ui of [host, first, second]) assert.match(ui.panel.innerHTML, /3\/3/);
});

test('closing a guest channel frees a seat immediately, even during the lobby grace period', t => {
  const { host, join, advance, network } = room(t, 3);
  join();
  const staying = join();
  advance();
  network.attempts[0].close();
  advance();
  assert.match(host.panel.innerHTML, /2\/3/);
  const replacement = join();
  advance();
  for (const ui of [host, staying, replacement]) assert.match(ui.panel.innerHTML, /3\/3/);
});

test('a 25-second heartbeat gap while sharing an invite preserves the lobby', t => {
  const { host, join, advance, network } = room(t, 3);
  const first = join();
  advance();
  network.drop = msg => msg.k === 'ping';
  advance(25000);
  network.drop = () => false;
  const second = join();
  advance(5000);
  for (const ui of [host, first, second]) assert.match(ui.panel.innerHTML, /3\/3/);
});

test('waiting for a slow third device and the countdown do not use up the driving timeout', t => {
  const { host, join, advance, network } = room(t, 3);
  const first = join();
  const second = join();
  advance();
  first.roomAction.onclick();
  second.roomAction.onclick();
  advance();
  host.roomAction.onclick();
  advance();
  host.lobby.match.ready();
  first.lobby.match.ready();
  advance(12000);
  second.lobby.match.ready();
  advance(3000);
  assert.ok(host.lobby.match.loaded);

  // The host finishes the countdown slightly before either guest.
  const race = { cars: [], step() {} };
  host.lobby.match.run(0.04, race);
  advance(1500);
  assert.ok(network.attempts.every(channel => channel.open));
  first.lobby.match.run(0.04, race);
  second.lobby.match.run(0.04, race);
  advance();
  assert.ok(host.lobby.match.received(1) > 0);
  assert.ok(host.lobby.match.received(2) > 0);
});

test('a stalled third connection retries and late callbacks cannot evict its replacement', t => {
  const { host, join, advance, network } = room(t, 3);
  const first = join();
  advance();
  network.stallNext = true;
  const second = join();
  advance(15000);
  assert.equal(network.attempts.length, 3);
  const stale = network.attempts[1];
  stale.emit('open');
  stale.emit('close');
  advance(5000);
  for (const ui of [host, first, second]) assert.match(ui.panel.innerHTML, /3\/3/);
});

test('the third guest can join while the host reconnects to the signaling service', t => {
  const { host, join, advance, network } = room(t, 3);
  const first = join();
  advance();
  network.unavailableUntil = Date.now() + 6500;
  const second = join();
  advance(5000);
  assert.match(second.status.textContent, /trying again/i);
  assert.match(host.panel.innerHTML, /2\/3/);
  advance(90000);
  for (const ui of [host, first, second]) assert.match(ui.panel.innerHTML, /3\/3/);
});

test('a third player can join after the host is unreachable for 75 seconds', t => {
  const { host, join, advance, network } = room(t, 3);
  const first = join();
  advance();
  network.unavailableUntil = Date.now() + 75000;
  const second = join();
  advance(74000);
  assert.match(host.panel.innerHTML, /2\/3/);
  assert.equal(second.roomMsg.textContent, '');
  advance(8000);
  for (const ui of [host, first, second]) assert.match(ui.panel.innerHTML, /3\/3/);
});

test('a guest retries if the channel opens but closes before the roster arrives', t => {
  const { host, join, advance, network } = room(t, 3);
  const first = join();
  advance();
  network.drop = msg => msg.k === 'room' && msg.self === 2;
  const second = join();
  advance();
  network.attempts[1].close();
  advance(5000);
  for (const ui of [host, first, second]) assert.match(ui.panel.innerHTML, /3\/3/);
});

test('an unreachable host times out after 90 seconds, preserves the code and stops retrying', t => {
  const { join, advance, network } = room(t, 3);
  network.unavailableUntil = Infinity;
  const guest = join();
  const code = guest.code.value;
  advance(89999);
  assert.equal(guest.roomMsg.textContent, '');
  advance(1);
  assert.match(guest.roomMsg.textContent, /Room not found/);
  assert.equal(guest.code.value, code);
  const attempts = network.attempts.length;
  advance(15000);
  assert.equal(network.attempts.length, attempts);
});

test('canceling a join stops retries even if the room comes back', t => {
  const { host, join, advance, network } = room(t, 3);
  network.unavailableUntil = Date.now() + 6500;
  const guest = join();
  advance(4000);
  guest.cancelConnect.onclick();
  const attempts = network.attempts.length;
  advance(90000);
  assert.equal(network.attempts.length, attempts);
  assert.match(host.panel.innerHTML, /1\/3/);
  assert.equal(guest.roomMsg.textContent, '');
});

for (const kind of ['hello', 'room']) {
  test(`lost initial ${kind} message recovers without taking two seats`, t => {
    const { host, join, advance, network } = room(t, 3);
    const first = join();
    advance();
    let lost = false;
    network.drop = msg => {
      if (lost || msg.k !== kind || (kind === 'room' && msg.self !== 2)) return false;
      lost = true;
      return true;
    };
    const second = join();
    advance(10000);
    assert.ok(lost);
    for (const ui of [host, first, second]) assert.match(ui.panel.innerHTML, /3\/3/);
  });
}
