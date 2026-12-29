const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
fs.writeFileSync("/output/" + name.replace(".in", ".out"), text.split("\n").map(line => line.replace(/([\s\S])([\s\S])/gu, "$2$1")).join("\n"));
