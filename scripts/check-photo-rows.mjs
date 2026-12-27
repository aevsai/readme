import assert from 'node:assert/strict';
import { photoRows } from '../src/photoRows.ts';

for (const columns of [2, 4]) {
	for (let count = 0; count <= 100; count++) {
		const rows = photoRows(count, columns);
		assert.equal(rows.length, Math.ceil(count / columns));
		assert.equal(rows.reduce((total, size) => total + size, 0), count);
		assert.ok(rows.every(size => size > 0 && size <= columns));
		assert.ok(Math.max(...rows) - Math.min(...rows) <= 1);
	}
}
