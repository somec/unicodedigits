"use strict";

var assert = require('assert');
var digits = require('./index');
var ascii = '0123456789';

assert.strictEqual(digits.classes.length, 77);
digits.classes.forEach(function (name) {
  var encoded = digits.replaceDigits(ascii, name);
  assert.strictEqual(digits.replaceDigits(encoded), ascii, name);
});

// Check non-aligned zeroes independently of the table and round trips.
assert.strictEqual(digits.replaceDigits('𑛙𑛚𑛣 𞗱𞗺'), '909 09');
assert.strictEqual(digits.replaceDigits('၀၁ ဝ 23', 'MYANMAR PAO'), '𑛐𑛑 ဝ 𑛒𑛓');
