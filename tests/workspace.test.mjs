import test from 'node:test';
import assert from 'node:assert/strict';
import { describeWorkspace } from '../src/workspace.mjs';

test('development diagnostics have stable keys and do not expose credentials', () => {
  const actual = describeWorkspace();
  assert.ok(actual.node);
  assert.ok(actual.logicalCpus >= 1);
  assert.ok(actual.totalMemoryMiB > 0);
  assert.deepEqual(Object.keys(actual), ['platform', 'architecture', 'node', 'logicalCpus', 'totalMemoryMiB']);
});
test('returns predictable values with a mock runtime', () => {
  let info = describeWorkspace({platform:()=> 'linux',arch:()=> 'x64',cpus:()=>[{},{}],totalmem:()=>8*1024**3},{node:'24.0.0'});
  assert.deepEqual(info,{platform:'linux',architecture:'x64',node:'24.0.0',logicalCpus:2,totalMemoryMiB:8192});
});
