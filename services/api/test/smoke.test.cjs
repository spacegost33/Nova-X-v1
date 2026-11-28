const test=require('node:test');const assert=require('node:assert/strict');test('migration exists',()=>assert.ok(require('node:fs').existsSync('prisma/migrations/202611280001_init/migration.sql')));
