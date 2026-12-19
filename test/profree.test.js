'use strict';
// While Pokr is play money, everyone has Pro Pass (PRO_FOR_ALL is on unless set to 0).
delete process.env.PRO_FOR_ALL;
const assert = require('assert');
const shop = require('../server/shop');
const u = { id: 'x', bankroll: 100000 };
shop.ensure(u);
assert.strictEqual(u.club.active, true, 'everyone has Pro Pass');
assert.strictEqual(u.club.free, true);
assert.match(shop.club(u, 'cancel').error, /free for everyone/, 'free Pro Pass cannot be canceled');
assert.ok(shop.publicEconomy(u).club.free, 'the client is told it is free');
process.env.PRO_FOR_ALL = '0';
const v = { id: 'y' }; shop.ensure(v);
assert.strictEqual(v.club.active, false, 'PRO_FOR_ALL=0 turns it off');
console.log('pro-for-all test passed: free Pro Pass for everyone, switch works');
