"use strict";
const assert = require("assert");
const { convert, units, categories, findCategory } = require("./index");

const close = (a, b, eps = 1e-6) => assert(Math.abs(a - b) < eps, `${a} is not close to ${b}`);

close(convert(150, "lbs", "kg"), 68.0388555);
close(convert(1, "inch", "cm"), 2.54);
close(convert(1, "mile", "km"), 1.609344);
close(convert(10, "feet", "m"), 3.048);
close(convert(98.6, "F", "C"), 37);
close(convert(0, "C", "K"), 273.15);
close(convert(20, "knots", "mph"), 23.0155889605, 1e-4);
close(convert(1, "kg", "g"), 1000);
close(convert(30, "Miles per US gallon", "Liter per 100 km"), 7.84049, 1e-4);
close(convert(1, "US cup", "ml"), 236.588236, 1e-3);
close(convert(1, "liter", "ml", "Cooking"), 1000);
assert.strictEqual(findCategory("lbs", "kg"), "Weight");
assert(categories().includes("Length"));
assert(units("Temperature").includes("Kelvin"));
assert.throws(() => convert("abc", "kg", "g"), TypeError);
assert.throws(() => convert(1, "kg", "celsius"), /Cannot find a category/);

console.log("All tests passed");
