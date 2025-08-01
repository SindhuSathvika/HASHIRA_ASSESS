const fs = require('fs');

// read and parse the json input file
const rawData = fs.readFileSync('input2.json');
const data = JSON.parse(rawData);

console.log("Parsed Input:");
console.log(JSON.stringify(data, null, 4));

// Decode Y values
const decodedY = [];

function parseBigIntFromBase(valueStr, base) {
    let result = 0n;
    const baseBigInt = BigInt(base);

    for (const char of valueStr.toLowerCase()) {
        let digit = parseInt(char, 36);

        if (isNaN(digit) || digit >= base) {
            throw new Error(`Invalid digit '${char}' for base ${base}`);
        }

        result = result * baseBigInt + BigInt(digit);
    }

    return result;
}


for (const key in data) {
    if (key === "keys") continue;

    const base = parseInt(data[key]["base"]);
    const value = data[key]["value"];

    const decimalValue = parseBigIntFromBase(value, base);

    console.log(`Key ${key}: ${value} (base ${base}) → ${decimalValue}n`);

    decodedY.push({ x: BigInt(key), y: decimalValue });
}

function lagrangeInterpolationAtZero(points) {
    let secret = 0n;

    for (let i = 0; i < points.length; i++) {
        let xi = points[i].x;
        let yi = points[i].y;

        let num = 1n;
        let den = 1n;

        for (let j = 0; j < points.length; j++) {
            if (j === i) continue;

            let xj = points[j].x;
            num *= -xj;
            den *= (xi - xj);
        }

        const term = yi * num / den;
        secret += term;
    }

    return secret;
}

const secret = lagrangeInterpolationAtZero(decodedY);
console.log("Secret:", secret.toString());

const outputData = { secret: secret.toString() };
fs.writeFileSync('output.json', JSON.stringify(outputData, null, 4));
console.log("Secret written to output.json");
