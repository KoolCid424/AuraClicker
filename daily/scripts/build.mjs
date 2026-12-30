import { mkdir, writeFile, copyFile, readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { shrimp, fish, squid, angler } from './pixel-art.mjs';
import { siClaude, siPerplexity, siGooglegemini } from 'simple-icons';
import { documents } from '../src/docs.mjs';
import { SITE } from '../src/config.mjs';
import { homePage } from '../src/html.mjs';

await mkdir('public/assets',{recursive:true});
const sprite=await readFile('public/assets/crystal.svg','utf8');
for(const[name,svg]of Object.entries({'krill':sprite,'krill-gold':await readFile('public/assets/crystal-gold.svg','utf8'),'evil':await readFile('public/assets/crystal-void.svg','utf8'),'schooler':await readFile('public/assets/crystal-jade.svg','utf8'),'tooclever':await readFile('public/assets/crystal-jade.svg','utf8'),'rare':await readFile('public/assets/crystal-ruby.svg','utf8'),'deepcut':await readFile('public/assets/crystal-amethyst.svg','utf8')}))await writeFile('public/assets/'+name+'.svg',svg);
await copyFile('node_modules/@fontsource/vt323/files/vt323-latin-400-normal.woff2','public/assets/vt323-latin-400-normal.woff2');
await copyFile('node_modules/@fontsource/vt323/LICENSE','public/assets/VT323-LICENSE.txt');
for(const[name,icon]of [['claude',siClaude],['perplexity',siPerplexity],['gemini',siGooglegemini]])await writeFile(`public/assets/${name}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>${icon.title}</title><path fill="currentColor" d="${icon.path}"/></svg>`);
for(const name of ['chatgpt','grok']){const text=await readFile(`public/assets/${name}.svg`,'utf8');if(!text.includes('<svg')||/<script|\bonload\s*=|\bonerror\s*=/.test(text))throw new Error('Invalid local icon: '+name);}
for(const[size,name]of [[32,'favicon.png'],[180,'apple-touch-icon.png'],[256,'icon.png']]){
  const bg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size/6}" fill="#09192b"/></svg>`);
  await sharp(bg).composite([{input:await sharp(Buffer.from(sprite)).resize(Math.floor(size*.8),Math.floor(size*.8),{kernel:'nearest'}).png().toBuffer(),gravity:'centre'}]).png().toFile('public/assets/'+name);
}
const og=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="cave" x2="0" y2="1"><stop stop-color="#30164d"/><stop offset="1" stop-color="#090713"/></linearGradient><linearGradient id="crystal" x2="0" y2="1"><stop stop-color="#f5edff"/><stop offset=".45" stop-color="#b86bff"/><stop offset="1" stop-color="#60319a"/></linearGradient></defs><rect width="1200" height="630" fill="url(#cave)"/><path fill="#160d27" d="M0 0h170l60 130-30 500H0zm1200 0h-170l-60 130 30 500h200z"/><g fill="#3a205c"><path d="M0 420h180v24H0zm1020 0h180v24h-180zM0 520h210v18H0zm990 0h210v18H990z"/></g><g fill="url(#crystal)" shape-rendering="crispEdges"><path d="M170 470l26-120 55-80 62 82 20 118-48 50h-72zM880 500l25-110 48-68 55 70 16 108-42 45h-61zM490 590l28-140 58-88 58 91 20 137-50 40h-65z"/></g><text x="600" y="190" text-anchor="middle" font-family="monospace" font-size="82" font-weight="bold" letter-spacing="5" fill="#f5edff">AURA MINES</text><text x="600" y="245" text-anchor="middle" font-family="monospace" font-size="27" letter-spacing="7" fill="#b86bff">AURACLICKER DAILY</text><text x="600" y="365" text-anchor="middle" font-family="monospace" font-size="25" fill="#d9c5f0">7 prompts · 25 seconds · rare answers dig deeper</text><rect x="300" y="430" width="600" height="72" fill="#211238" stroke="#b86bff" stroke-width="4"/><text x="600" y="477" text-anchor="middle" font-family="monospace" font-size="29" letter-spacing="5" fill="#f5edff">✦ START MINING ✦</text><text x="600" y="580" text-anchor="middle" font-family="monospace" font-size="18" letter-spacing="3" fill="#a18bb9">auraclicker.online</text></svg>`;
await sharp(Buffer.from(og)).png().toFile('public/assets/og.png');
// Build snapshots document drift; HTTP routes use the same renderers and configuration.
await mkdir('docs/generated',{recursive:true});
for(const[path,body]of Object.entries(documents()))await writeFile('docs/generated/'+path.slice(1),body);
const text=homePage().replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<[^>]+>/g,' '),words=text.match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g)||[],count=words.filter(w=>w.toLowerCase()==='auraclicker').length;
await writeFile('docs/build-report.json',JSON.stringify({name:SITE.name,words:words.length,krillion:count,density:count/words.length*100,documents:Object.keys(documents()),languages:SITE.languages},null,2)+'\n');
console.log(`Built Aura Mines crystal sprites, font and five local AI icons. Homepage: ${words.length} words; AuraClicker ${count} (${(100*count/words.length).toFixed(2)}%). Four documents synchronized.`);
if(words.length<=1500||count/words.length<=.03)throw new Error('Homepage word count or AuraClicker brand density below requested threshold');
