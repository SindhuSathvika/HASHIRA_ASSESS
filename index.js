const fs = require('fs');

// Step 1: Read and parse input.json
const rawData = fs.readFileSync('input2.json');
const data = JSON.parse(rawData);

console.log("Parsed Input:");
console.log(JSON.stringify(data, null, 4));

// Step 2: Decode Y values
const decodedY = [];

function parseBigIntFromBase(valueStr, base) {
    let result = 0n;
    const baseBigInt = BigInt(base);

    for (const char of valueStr) {
        const digit = BigInt(parseInt(char, 36)); // 0-9, a-z
        result = result * baseBigInt + digit;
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
// Step 3: Calculate the secret using Lagrange interpolation
const secret = lagrangeInterpolationAtZero(decodedY);
console.log("Secret:", secret.toString());
// Step 4: Write the secret to output.json
const outputData = { secret: secret.toString() };
fs.writeFileSync('output.json', JSON.stringify(outputData, null, 4));
console.log("Secret written to output.json");
