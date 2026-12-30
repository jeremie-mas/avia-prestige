// Rend les dessins en PNG : npm i --no-save three esbuild puppeteer-core, puis : node outils/dessins.mjs outils/dessins.js [nom]
// Les PNG (dossier dess/) sont ensuite rognés et convertis en webp dans public/dessins/.
import p from 'puppeteer-core';import fs from 'fs';import {buildSync} from 'esbuild';
const js=buildSync({entryPoints:[process.argv[2]],bundle:true,write:false,nodePaths:['./node_modules'],format:'iife'}).outputFiles[0].text;
const b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--enable-unsafe-swiftshader']});const g=(await b.pages())[0];g.on('pageerror',e=>console.log(e.message));g.on('console',m=>console.log(m.text()));
await g.addScriptTag({content:js});fs.mkdirSync('dess',{recursive:true});
for(const n of (await g.evaluate(()=>noms)).filter(n=>!process.argv[3]||n===process.argv[3])){const u=await g.evaluate(n=>draw(n),n);fs.writeFileSync(`dess/${n}.png`,Buffer.from(u.split(',')[1],'base64'))}
await b.close();
