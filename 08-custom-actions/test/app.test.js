const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const actionPath = path.resolve(__dirname, '../../.github/actions/greet/index.js');

function runGreetingAction(name) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'greet-action-'));
  const outputPath = path.join(directory, 'output');
  fs.writeFileSync(outputPath, '');

  const env = { ...process.env, GITHUB_OUTPUT: outputPath };
  delete env.INPUT_NAME;
  if (name !== undefined) env.INPUT_NAME = name;

  const result = spawnSync(process.execPath, [actionPath], {
    encoding: 'utf8',
    env
  });
  const output = fs.readFileSync(outputPath, 'utf8');
  fs.rmSync(directory, { recursive: true, force: true });

  return { ...result, output };
}

test('addition works correctly', () => {
  assert.equal(2 + 3, 5);
});

test('string operations work correctly', () => {
  assert.equal('github'.toUpperCase(), 'GITHUB');
});

test('JavaScript action writes a greeting output', () => {
  const result = runGreetingAction('GitHub Actions');

  assert.equal(result.status, 0);
  assert.equal(result.output, 'greeting=Hello, GitHub Actions!\n');
});

test('JavaScript action rejects a missing, empty, or multiline name', () => {
  for (const name of [undefined, '', 'First line\nSecond line']) {
    const result = runGreetingAction(name);

    assert.equal(result.status, 1);
    assert.match(result.stderr, /single-line value/);
    assert.equal(result.output, '');
  }
});
