import '../config.js';import pg from 'pg';
export const pool = new pg.Pool({connectionString:process.env.DATABASE_URL,max:20});
export const query=(sql,params=[])=>pool.query(sql,params);
export async function transaction(fn){const c=await pool.connect();try{await c.query('BEGIN');const value=await fn(c);await c.query('COMMIT');return value}catch(e){await c.query('ROLLBACK');throw e}finally{c.release()}}
