import fs from 'fs';
import {animals} from '../src/data/animals.js';
fs.mkdirSync('public/images/animals',{recursive:true});
for(const a of animals){const r=await fetch(a.fallback);fs.writeFileSync(`public/images/animals/animal-${a.id}.jpg`,Buffer.from(await r.arrayBuffer()));console.log(`Скачано ${a.id}/25 — ${a.name.ru}`)}
