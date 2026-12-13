import 'dotenv/config';import {app} from './app.js';import {sweepExpired} from './db/sweep.js';
const port=Number(process.env.PORT||3001);app.listen(port,()=>console.log(`API listening on ${port}`));
const sweep=()=>sweepExpired().catch(e=>console.error('Status sweep failed:',e.code||e.name));sweep();setInterval(sweep,60000).unref();
