"use strict";

const factors = require("./factors.json");

// Units that do not convert with a single multiplier.
const SPECIAL = {
  Temperature: ["Celsius", "Fahrenheit", "Kelvin"],
  "Fuel Economy": [
    "Kilometer per liter",
    "Liter per 100 km",
    "Miles per US gallon",
    "Miles per Imperial gallon",
  ],
};

const categories = Object.assign(
  {},
  Object.fromEntries(Object.entries(factors).map(([c, f]) => [c, Object.keys(f)])),
  SPECIAL
);

// Short names and common spellings.
const ALIASES = {
  mm: "Millimeter", cm: "Centimeter", m: "Meter", km: "Kilometer",
  in: "Inch", inch: "Inch", inches: "Inch", ft: "Foot", foot: "Foot", feet: "Foot",
  yd: "Yard", yard: "Yard", yards: "Yard", mi: "Mile", mile: "Mile", miles: "Mile",
  mg: "Milligram", g: "Gram", kg: "Kilogram", lb: "Pounds (lbs)", lbs: "Pounds (lbs)",
  pound: "Pounds (lbs)", pounds: "Pounds (lbs)", oz: "Ounce (oz)", ounce: "Ounce (oz)",
  ounces: "Ounce (oz)", st: "Stone (st)", stone: "Stone (st)",
  c: "Celsius", "°c": "Celsius", f: "Fahrenheit", "°f": "Fahrenheit", k: "Kelvin",
  l: "Liter", liter: "Liter", liters: "Liter", litre: "Liter", litres: "Liter",
  ml: "Milliliter", gal: "Gallon", gallon: "Gallon", gallons: "Gallon",
  mph: "Mile/hour", kph: "Kilometer/hour", kmh: "Kilometer/hour", "km/h": "Kilometer/hour",
  "m/s": "Meter/second", knot: "Knot", knots: "Knot", kn: "Knot",
  s: "Second", sec: "Second", min: "Minute", h: "Hour", hr: "Hour",
  b: "Byte", kb: "KB", mb: "MB", gb: "GB", tb: "TB",
  w: "Watt", kw: "Kilowatt", mw: "Megawatt", j: "Joule", kj: "Kilojoule",
  kcal: "Kilocalorie", cal: "Calorie", wh: "Watt-hour", kwh: "Kilowatt-hour",
  pa: "Pascal", kpa: "Kilopascal", psi: "PSI", atm: "Atmosphere",
};

function normalize(name) {
  return String(name).trim().toLowerCase();
}

// Find the canonical unit name inside one category.
function resolve(unit, category) {
  const list = categories[category];
  const key = normalize(unit);
  const exact = list.find((u) => normalize(u) === key);
  if (exact) return exact;
  const alias = ALIASES[key];
  if (alias && list.includes(alias)) return alias;
  return null;
}

function findCategory(from, to) {
  for (const category of Object.keys(categories)) {
    if (resolve(from, category) && resolve(to, category)) return category;
  }
  return null;
}

function toKelvinFree(value, unit) {
  // Convert any temperature to Celsius first.
  if (unit === "Celsius") return value;
  if (unit === "Fahrenheit") return ((value - 32) * 5) / 9;
  return value - 273.15; // Kelvin
}

function convertTemperature(value, from, to) {
  const c = toKelvinFree(value, from);
  if (to === "Celsius") return c;
  if (to === "Fahrenheit") return (c * 9) / 5 + 32;
  return c + 273.15;
}

const MPG_US = 2.352145833; // miles per US gallon in 1 km/L
const MPG_IMP = 2.824809363; // miles per imperial gallon in 1 km/L

function convertFuel(value, from, to) {
  let kmPerLiter;
  if (from === "Liter per 100 km") kmPerLiter = 100 / value;
  else if (from === "Miles per US gallon") kmPerLiter = value / MPG_US;
  else if (from === "Miles per Imperial gallon") kmPerLiter = value / MPG_IMP;
  else kmPerLiter = value;
  if (to === "Liter per 100 km") return 100 / kmPerLiter;
  if (to === "Miles per US gallon") return kmPerLiter * MPG_US;
  if (to === "Miles per Imperial gallon") return kmPerLiter * MPG_IMP;
  return kmPerLiter;
}

/**
 * Convert a number between two units.
 * @param {number} value
 * @param {string} from  e.g. "lbs", "Fahrenheit", "mph"
 * @param {string} to    e.g. "kg", "Celsius", "km/h"
 * @param {string} [category] optional, e.g. "Weight"
 */
function convert(value, from, to, category) {
  const n = Number(value);
  if (!Number.isFinite(n)) throw new TypeError("value must be a finite number");
  const cat = category || findCategory(from, to);
  if (!cat || !categories[cat]) {
    throw new Error(`Cannot find a category that contains both "${from}" and "${to}"`);
  }
  const a = resolve(from, cat);
  const b = resolve(to, cat);
  if (!a || !b) throw new Error(`Unknown unit for category ${cat}`);
  if (cat === "Temperature") return convertTemperature(n, a, b);
  if (cat === "Fuel Economy") return convertFuel(n, a, b);
  return (n * factors[cat][a]) / factors[cat][b];
}

function units(category) {
  if (category) {
    if (!categories[category]) throw new Error(`Unknown category: ${category}`);
    return categories[category].slice();
  }
  return Object.assign({}, ...Object.entries(categories).map(([c, u]) => ({ [c]: u.slice() })));
}

module.exports = { convert, units, categories: () => Object.keys(categories), findCategory };
