// Compiles src/app.jsx (the Explorer's React source) into app.js, which index.html loads.
// Usage (from tools/build): npm install, then: node build-app.mjs
// Also sanity-checks that chemicals.js and map-data.js parse.
import {transformSync} from '@babel/core';import fs from 'fs';
const root='../../';
const src=fs.readFileSync(root+'src/app.jsx','utf8');
const {code}=transformSync(src,{presets:[['@babel/preset-react',{runtime:'classic'}]],babelrc:false,configFile:false,comments:false,compact:false,retainLines:false});
fs.writeFileSync(root+'app.js','// Generated from src/app.jsx by tools/build/build-app.mjs. Edit src/app.jsx, not this file.\n'+code+'\n');
for(const f of ['chemicals.js','map-data.js','molecules3d.js','molecule3d.js']){if(fs.existsSync(root+f)){try{new Function('window',fs.readFileSync(root+f,'utf8'));console.log('parses ok  ',f)}catch(e){console.log('PARSE ERROR',f,e.message);process.exitCode=1}}}
console.log('app.js written:',fs.statSync(root+'app.js').size,'bytes from',src.length,'chars of source');
