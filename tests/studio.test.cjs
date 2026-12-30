const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

let challenges, testPlan;
before(async () => {
  // Load the stand-alone browser module as ESM even on Node 20 in a CJS project.
  const cases = readFileSync(path.join(__dirname, '../public/pacaverse/studio-cases.js'));
  ({ challenges, testPlan } = await import('data:text/javascript;base64,' + cases.toString('base64')));
});

const run = (id, values) => testPlan(challenges[id], { values });

test('empty, partial, invalid or repeated choices do not reach a scenario', () => {
  for (const c of Object.values(challenges)) {
    assert.equal(testPlan(c, { values: {} }), null);
    assert.equal(testPlan(c, { write: true, text: '  \n ' }), null);
  }
  assert.equal(run('pearle', { unit: 'day' }), null);
  assert.equal(run('pearle', { unit: 'day', editor: 'nobody' }), null);
  for (const rooms of [['teams'], ['mentor', 'mentor'], ['workshop', 'teams', 'build'], ['teams', 'other']]) {
    assert.equal(run('valley', { rooms, remote: 'live' }), null);
  }
  for (const seats of ['', '0', '01', '3.1', '-1', '1e2', '1000', 'abc']) {
    assert.equal(run('nvidia', { seats, months: '24', missing: 'ask' }), null);
  }
});

test('written plans get their own prompts without guessing what a visitor meant', () => {
  const text = 'Try a <draft> first & ask the team.';
  const prompts = new Set();
  for (const c of Object.values(challenges)) {
    const response = testPlan(c, { write: true, text, values: {} });
    assert.deepEqual(response, { summary: text, questions: c.reflect });
    assert.equal(response.questions.length, 2);
    prompts.add(response.questions[0]);
  }
  assert.equal(prompts.size, 5);
});

test('every guided combination gives a distinct plan, three observations and two comparisons', () => {
  const totals = {};
  for (const [id, c] of Object.entries(challenges)) {
    let attempts = [{}];
    for (const { numbers, key, options, pick } of c.groups) {
      let variants;
      if (numbers) {
        variants = [{ seats: '12', months: '24' }, { seats: '7', months: '1' }];
      } else {
        const ids = options.map(([value]) => value);
        const choices = pick === 2 ? ids.flatMap((v, i) => ids.slice(i + 1).map(w => [v, w])) : ids;
        variants = choices.map(value => ({ [key]: value }));
      }
      attempts = attempts.flatMap(a => variants.map(v => ({ ...a, ...v })));
    }
    const summaries = new Set();
    for (const values of attempts) {
      const response = run(id, values);
      assert.ok(response, JSON.stringify(values));
      assert.equal(response.trace.length, 3);
      assert.equal(response.effects.length, 2);
      assert.equal(response.comparison.length, 2);
      assert.doesNotMatch(JSON.stringify(response), /undefined|null|NaN/);
      summaries.add(response.summary);
    }
    totals[id] = summaries.size;
  }
  assert.deepEqual(totals, { pearle: 6, nvidia: 6, valley: 12, village: 6, sketchbook: 6 });
});

test('a museum swap and organizer availability affect different parts of the trip', () => {
  const a = run('pearle', { unit: 'day', editor: 'lead' });
  const b = run('pearle', { unit: 'stops', editor: 'lead' });
  const c = run('pearle', { unit: 'stops', editor: 'all' });
  assert.notEqual(a.trace[1][1], b.trace[1][1]);
  assert.match(b.trace[1][1], /12:30/);
  assert.equal(b.trace[2][1], 'Organizer offline');
  assert.equal(c.trace[2][1], 'Any friend');
  assert.deepEqual(b.trace.slice(0, 2), c.trace.slice(0, 2));
});

test('order feedback checks both inputs and distinguishes guesses from confirmation', () => {
  const renewal = { seats: '12', months: '24' };
  assert.match(run('nvidia', { ...renewal, missing: 'last' }).trace[2][1], /24 months/);
  assert.match(run('nvidia', { ...renewal, missing: 'year' }).trace[2][1], /12 months/);
  const attempt = run('nvidia', { seats: '7', months: '2', missing: 'ask' });
  assert.match(attempt.effects[0][1], /12.*24 months/);
  assert.equal(attempt.trace[2][1], 'Needs confirmation');
});

test('the workshop, build tables and virtual room reach different builders', () => {
  const trace = (rooms, remote) => run('valley', { rooms, remote }).trace.map(row => row[1]);
  assert.deepEqual(trace(['workshop', 'build'], 'live'), ['Guided workshop', '30 minutes to code', 'Live room']);
  assert.deepEqual(trace(['mentor', 'teams'], 'recap'), ['One-on-one help', 'No build table yet', 'Recording later']);
});

test('a broken walkthrough only blocks a link that depends on it', () => {
  const preview = (items, link) => run('village', { items, link }).trace;
  const motion = ['motion', 'image'];
  assert.deepEqual(preview(motion, 'anytime').map(row => row[1]), ['Sample budget', 'Couldn’t load', 'Available immediately']);
  assert.match(preview(motion, 'after')[2][1], /Waiting/);
  assert.doesNotMatch(preview(['text', 'image'], 'after')[2][1], /Waiting/);
});

test('the trail catches consecutive repeats, later visits and overnight resets', () => {
  const route = (rule, save = 'browser') => run('sketchbook', { rule, save }).trace.map(row => row[1]);
  assert.deepEqual(route('each'), ['7 stamps · 5 places', 'Unlocked at Bakes', '8 stamps']);
  assert.deepEqual(route('change'), ['6 stamps · 5 places', 'Unlocked at Village', '7 stamps']);
  assert.deepEqual(route('unique'), ['5 stamps · 5 places', 'Still waiting', '6 stamps']);
  assert.equal(route('unique', 'page')[2], '1 stamp');
});
