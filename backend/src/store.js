import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
const here = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(here, '..', 'data.json');
const seed = [
 {id:'f-1001',title:'Fresh vegetable meal boxes',category:'Prepared meals',quantity:24,unit:'boxes',expiry:'2026-12-05',pickup:'Sai Nagar Community Kitchen, Mumbai',donor:'Green Bowl Cafe',status:'Available',notes:'Packed today, vegetarian meals. Keep refrigerated.',createdAt:new Date().toISOString()},
 {id:'f-1002',title:'Bananas and seasonal fruit',category:'Fruits',quantity:18,unit:'kg',expiry:'2026-12-05',pickup:'Andheri Market, Mumbai',donor:'FreshMart Supermarket',status:'Available',notes:'Ripe fruit, suitable for immediate distribution.',createdAt:new Date().toISOString()},
 {id:'f-1003',title:'Bakery bread assortment',category:'Bakery',quantity:35,unit:'packs',expiry:'2026-12-04',pickup:'Powai Central, Mumbai',donor:'Daily Crust Bakery',status:'Reserved',notes:'Individually packed. Contains wheat.',createdAt:new Date().toISOString()},
 {id:'f-1004',title:'Rice and dal lunch trays',category:'Prepared meals',quantity:40,unit:'trays',expiry:'2026-12-06',pickup:'Bandra East, Mumbai',donor:'Community Tiffin Hub',status:'Available',notes:'Vegetarian lunch trays. Prepared this afternoon.',createdAt:new Date().toISOString()}
];
function read(){try{return JSON.parse(fs.readFileSync(file,'utf8'))}catch{fs.writeFileSync(file,JSON.stringify(seed,null,2));return seed}}
export function all(){return read()}
export function add(item){const rows=read();const row={id:randomUUID(),status:'Available',createdAt:new Date().toISOString(),...item};rows.unshift(row);fs.writeFileSync(file,JSON.stringify(rows,null,2));return row}
export function update(id,patch){const rows=read();const i=rows.findIndex(x=>x.id===id);if(i<0)return null;rows[i]={...rows[i],...patch};fs.writeFileSync(file,JSON.stringify(rows,null,2));return rows[i]}
