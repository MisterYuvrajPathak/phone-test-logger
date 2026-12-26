const assert=require('assert'); const c=require('../js/core.js');
let good={title:'Flight ad listening test',start:'2026-12-24',end:'2026-12-26',claimedDays:2,conditions:'Home WiFi, no flight search, same account',result:'No flight ad appeared'};
assert.strictEqual(c.daysBetween(good.start,good.end),2);
assert.ok(c.validateClaim(good).honest);
let bad={...good,claimedDays:7}; assert.ok(!c.validateClaim(bad).honest);
assert.ok(c.scriptLine(good).includes('2 din'));
assert.ok(c.proofCard(good).includes('PASS'));
assert.ok(c.proofCard(bad).includes('FAIL'));
console.log('phone-test-logger tests pass');
