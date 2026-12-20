import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
const h=api.history({title:'a'});h.commit({title:'b'});
assert.equal(h.undo().title,'a');h.commit({title:'c'});
assert.equal(h.redo().title,'c');h.read().title='x';
assert.equal(h.read().title,'c');
