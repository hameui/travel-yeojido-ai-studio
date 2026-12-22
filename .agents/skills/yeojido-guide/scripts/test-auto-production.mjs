import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, readFile, readdir, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const input = path.resolve(scriptDir, '..', 'production', 'jeongseon', 'content-package-11.json');
const engine = path.join(scriptDir, 'auto-production.mjs');
const root = await mkdtemp(path.join(os.tmpdir(), 'yeojido-automation-scenarios-'));
const focus = process.argv[2] ?? 'all';
const run = (out, scenario, extra = []) => spawnSync(process.execPath, [engine, '--input', input, '--output', out, '--mode', 'mock', ...(scenario ? ['--mock-scenario', scenario] : []), ...extra], { encoding: 'utf8', windowsHide: true, maxBuffer: 2_000_000 });
async function state(out) { return JSON.parse(await readFile(path.join(out, 'run-state.json'), 'utf8')); }
async function resultZip(out, n) { const p = path.join(out, `jeongseon-11-mock-${n}-passed.zip`); await stat(p); return p; }
try {
  if (focus === 'all' || focus === 'writing-style') {
    const writingRuleTest = spawnSync(process.execPath, [engine, '--self-test-writing-style'], { encoding: 'utf8', windowsHide: true });
    assert.equal(writingRuleTest.status, 0, writingRuleTest.stderr || writingRuleTest.stdout);
  }

  if (focus === 'all' || focus === 'visual') {
    const ruleTest = spawnSync(process.execPath, [engine, '--self-test-visual-qa'], { encoding: 'utf8', windowsHide: true });
    assert.equal(ruleTest.status, 0, ruleTest.stderr || ruleTest.stdout);
  }

  if (focus === 'all' || focus === 'visual') {
  const normalDir = path.join(root, 'normal');
  const normal = run(normalDir, 'normal');
  assert.equal(normal.status, 0, normal.stderr || normal.stdout);
  const normalState = await state(normalDir);
  assert.equal(Object.values(normalState.attractions).filter(x => x.status === 'passed').length, 11);
  assert.equal(Object.values(normalState.jobs).filter(x => x.status === 'completed').length, 22);
  await resultZip(normalDir, 11);

  const badDir = path.join(root, 'bad-image');
  const bad = run(badDir, 'bad-image');
  assert.equal(bad.status, 0, bad.stderr || bad.stdout);
  const badState = await state(badDir);
  assert.equal(badState.jobs['01-mindungsan:photo1-space'].attempts, 2);
  assert.equal(badState.jobs['01-mindungsan:photo1-space'].status, 'completed');
  await resultZip(badDir, 11);

  const duplicateDir = path.join(root, 'duplicate');
  const duplicate = run(duplicateDir, 'duplicate');
  assert.equal(duplicate.status, 0, duplicate.stderr || duplicate.stdout);
  const duplicateState = await state(duplicateDir);
  assert.equal(duplicateState.jobs['01-mindungsan:photo2-detail'].attempts, 2);
  assert.equal(duplicateState.jobs['01-mindungsan:photo2-detail'].status, 'completed');
  assert.notEqual(duplicateState.jobs['01-mindungsan:photo1-space'].digest, duplicateState.jobs['01-mindungsan:photo2-detail'].digest);

  for (const scenario of ['wrong-facility', 'fake-building', 'text-watermark', 'split-image']) {
    const dir = path.join(root, scenario);
    const res = run(dir, scenario);
    assert.equal(res.status, 0, `${scenario}: ${res.stderr || res.stdout}`);
    const s = await state(dir);
    assert.equal(s.jobs['01-mindungsan:photo1-space'].attempts, 2, `${scenario} did not trigger one retry`);
    assert.equal(s.jobs['01-mindungsan:photo1-space'].status, 'completed');
  }

  const quarantineDir = path.join(root, 'repeated-failure');
  const quarantine = run(quarantineDir, 'repeat-failure');
  assert.equal(quarantine.status, 0, quarantine.stderr || quarantine.stdout);
  const quarantineState = await state(quarantineDir);
  assert.equal(quarantineState.attractions['01-mindungsan'].status, 'quarantined');
  assert.equal(Object.values(quarantineState.attractions).filter(x => x.status === 'passed').length, 10);
  await resultZip(quarantineDir, 10);

  const interruptedDir = path.join(root, 'interrupted');
  const interruption = run(interruptedDir, 'interrupt-after-4');
  assert.equal(interruption.status, 75, interruption.stderr || interruption.stdout);
  const partialState = await state(interruptedDir);
  assert.equal(Object.values(partialState.attractions).filter(x => x.status === 'passed').length, 4);
  const checkpoint = path.join(root, 'uploaded-artifact-simulation');
  await cp(interruptedDir, checkpoint, { recursive: true });
  await rm(interruptedDir, { recursive: true, force: true });
  await cp(checkpoint, interruptedDir, { recursive: true });
  const resumed = run(interruptedDir, 'normal');
  assert.equal(resumed.status, 0, resumed.stderr || resumed.stdout);
  const resumedState = await state(interruptedDir);
  assert.equal(Object.values(resumedState.attractions).filter(x => x.status === 'passed').length, 11);
  for (const placeId of Object.keys(partialState.composed)) {
    assert.equal(resumedState.composed[placeId].status, 'structural_qa_pass');
  }
  await resultZip(interruptedDir, 11);

  }

  if (focus === 'all' || focus === 'budget' || focus === 'uncertain') {
  const uncertainDir = path.join(root, 'uncertain-generation');
  const uncertain = run(uncertainDir, 'uncertain-generation');
  assert.equal(uncertain.status, 1, 'uncertain request must stop the run');
  let uncertainState = await state(uncertainDir);
  assert.equal(uncertainState.jobs['01-mindungsan:photo1-space'].status, 'unknown_cost');
  assert.equal(uncertainState.jobs['01-mindungsan:photo1-space'].attempts, 1);
  const uncertainResume = run(uncertainDir, 'normal');
  assert.equal(uncertainResume.status, 1, 'resume must not retransmit an uncertain request');
  uncertainState = await state(uncertainDir);
  assert.equal(uncertainState.jobs['01-mindungsan:photo1-space'].attempts, 1);
  }

  if (focus === 'all' || focus === 'budget') {
  const budgetDir = path.join(root, 'budget-overrun');
  const budget = run(budgetDir, 'budget-overrun', ['--max-spend-usd', '0.06']);
  assert.equal(budget.status, 1, 'budget simulation should stop before a second charge');
  const budgetState = await state(budgetDir);
  assert.ok(Math.abs(budgetState.spentUsd - 0.035) < 1e-9);
  assert.equal(Object.values(budgetState.jobs).filter(x => x.status === 'completed').length, 1);
  assert.equal(Object.values(budgetState.jobs).filter(x => x.status === 'budget_blocked').length, 1);
  }

  if (focus === 'all' || focus === 'resume') {
    const interruptedDir = path.join(root, 'resume-only');
    const interruption = run(interruptedDir, 'interrupt-after-4');
    assert.equal(interruption.status, 75, interruption.stderr || interruption.stdout);
    const before = await state(interruptedDir);
    assert.equal(Object.values(before.attractions).filter(x => x.status === 'passed').length, 4);
    const checkpoint = path.join(root, 'uploaded-artifact-simulation');
    await cp(interruptedDir, checkpoint, { recursive: true });
    await rm(interruptedDir, { recursive: true, force: true });
    await cp(checkpoint, interruptedDir, { recursive: true });
    const resumed = run(interruptedDir, 'normal');
    assert.equal(resumed.status, 0, resumed.stderr || resumed.stdout);
    const after = await state(interruptedDir);
    assert.equal(Object.values(after.attractions).filter(x => x.status === 'passed').length, 11);
    for (const [id, value] of Object.entries(before.jobs)) assert.deepEqual(after.jobs[id], value, `resume altered already completed photo job ${id}`);
    await resultZip(interruptedDir, 11);
  }

  if (focus === 'all') console.log('SCENARIO_TESTS_PASS all visual fixtures, 11-place quarantine flow, artifact-copy interruption resume, and budget-overrun guard.');
  else console.log(`SCENARIO_TESTS_PASS focus=${focus}`);
} catch (error) {
  console.error(`SCENARIO_TESTS_FAILED: ${error.message}`);
  process.exitCode = 1;
} finally {
  await rm(root, { recursive: true, force: true });
}
