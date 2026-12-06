# unit-converter-js

A small, dependency-free JavaScript library for converting between units of length, weight, temperature, volume, speed, area, time, storage, data transfer, pressure, energy, power, cooking measures and fuel economy.

Works in Node.js. Result accuracy follows standard conversion factors.

**Live demo:** you can try the same conversions in your browser at [thekingconverter.com](https://thekingconverter.com).

## Install

Copy `index.js` and `factors.json` into your project, or clone this repository:

```bash
git clone https://github.com/aneeskhan009988-ux/unit-converter-js.git
cd unit-converter-js
npm test
```

## Usage

```js
const { convert, units, categories } = require("./index");

convert(150, "lbs", "kg");        // 68.0388555
convert(1, "mile", "km");         // 1.609344
convert(98.6, "F", "C");          // 37
convert(20, "knots", "mph");      // 23.0155889605
convert(30, "Miles per US gallon", "Liter per 100 km"); // 7.8404...

categories();        // ["Area", "Pressure", ...]
units("Weight");     // ["Kilogram", "Gram", ...]
```

Unit names are case-insensitive and many short forms work (`kg`, `lbs`, `mph`, `km/h`, `°C`, `ft`, `gal`, `kwh`). Some units appear in more than one category (for example liter and milliliter are in both Volume and Cooking). The first match is used, or you can pass the category as a fourth argument: `convert(1, "US cup", "ml")` or `convert(1, "liter", "ml", "Cooking")`.

## Supported units

| Category | Units |
|---|---|
| Area | Square meter, Square kilometer, Square foot, Acre, Hectare |
| Pressure | Pascal, Kilopascal, Bar, Millibar, PSI, Atmosphere, Torr |
| Data Transfer | Bit per second, Kilobit per second, Megabit per second, Gigabit per second, Byte per second, Kilobyte per second, Megabyte per second, Gigabyte per second |
| Storage | Byte, KB, MB, GB, TB |
| Energy | Joule, Kilojoule, Calorie, Kilocalorie, Watt-hour, Kilowatt-hour, Electronvolt |
| Length | Meter, Kilometer, Centimeter, Millimeter, Mile, Yard, Foot, Inch |
| Volume | Liter, Milliliter, Cubic meter, Gallon, Cup |
| Time | Second, Minute, Hour, Day, Week |
| Weight | Kilogram, Gram, Milligram, Pounds (lbs), Ounce (oz), Stone (st), US ton, Metric ton |
| Speed | Kilometer/hour, Mile/hour, Meter/second, Knot |
| Power | Watt, Kilowatt, Megawatt, Metric horsepower, Mechanical horsepower |
| Cooking | Milliliter, Liter, US teaspoon, US tablespoon, US cup, US fluid ounce, Metric cup |
| Temperature | Celsius, Fahrenheit, Kelvin |
| Fuel Economy | Kilometer per liter, Liter per 100 km, Miles per US gallon, Miles per Imperial gallon |

## Notes

- Storage uses decimal units: 1 KB = 1,000 bytes.
- Cups, gallons, teaspoons and fluid ounces follow US customary measures.
- Temperature and fuel economy use formulas instead of a single multiplier.

## Tests

```bash
npm test
```

## License

MIT
