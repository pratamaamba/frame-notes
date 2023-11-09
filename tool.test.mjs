import assert from 'node:assert/strict';
import { validate, order } from './tool.mjs';

assert.deepEqual(order([{sleeve:'B2',frame:3},{sleeve:'B2',frame:1}]).map(x=>x.frame),[1,3]);
assert.throws(()=>validate([{sleeve:'B2',frame:1},{sleeve:'B2',frame:1}]));
