import 'dotenv/config';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {pool} from './pool.js';
const sql=readFileSync(fileURLToPath(new URL('./schema.sql',import.meta.url)),'utf8');
try{await pool.query(sql);console.log('Migration applied')}finally{await pool.end()}
