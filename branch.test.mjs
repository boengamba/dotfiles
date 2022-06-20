import assert from 'node:assert/strict';
import { summarize } from './tool.mjs';
assert.deepEqual(summarize('## release'), { branch: 'release', changes: 0 });
assert.deepEqual(summarize(''), { branch: null, changes: 0 });
