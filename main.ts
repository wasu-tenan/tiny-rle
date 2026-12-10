import fs from"fs"
let d=fs.readdirSync("/input")[0]
fs.writeFileSync(`/output/${d.slice(0,-2)}out`,fs.readFileSync("/input/"+d,"utf8").replace(/^\d+\n|([A-Z])\1*/g,(m,c)=>c?m.length+c:""))
