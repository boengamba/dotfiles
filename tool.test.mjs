import assert from 'node:assert/strict';
import { checkout, summarize } from './tool.mjs';

assert.deepEqual(summarize('## main\n M file'), { branch: 'main', changes: 1 });
