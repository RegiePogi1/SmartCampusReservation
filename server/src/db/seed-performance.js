import 'dotenv/config';import bcrypt from 'bcryptjs';import {randomUUID} from 'node:crypto';import {pool,transaction} from './pool.js';
if(process.env.PERFORMANCE_SEED!=='true'||!process.env.DATABASE_TEST_URL||process.env.DATABASE_URL!==process.env.DATABASE_TEST_URL)throw new Error('Performance seed requires PERFORMANCE_SEED=true and DATABASE_URL exactly equal to DATABASE_TEST_URL.');
const zone=process.env.CAMPUS_TIMEZONE||'Asia/Manila',email=`perf.user@${process.env.CAMPUS_EMAIL_DOMAIN||'campus.edu.ph'}`;
try{await transaction(async c=>{const hash=await bcrypt.hash(randomUUID()+randomUUID(),12);const u=await c.query('INSERT INTO users(full_name,email,password_hash) VALUES($1,$2,$3) ON CONFLICT(email) DO UPDATE SET full_name=EXCLUDED.full_name RETURNING id',['Performance User',email,hash]);const userId=u.rows[0].id;
await c.query(`INSERT INTO resources(name,resource_type_id,description,location,capacity,status,opens_at,closes_at,max_duration_minutes,booking_window_days,requires_approval,allowed_roles)
 SELECT 'Perf Resource '||n,t.id,'Performance dataset','Test Campus',10,'Active','08:00','18:00',180,30,false,ARRAY['Student','Instructor']
 FROM generate_series(1,500) n CROSS JOIN resource_types t
 WHERE t.name='Study Room' AND NOT EXISTS(SELECT 1 FROM resources r WHERE r.name='Perf Resource '||n)`);
await c.query(`INSERT INTO reservations(reference,resource_id,user_id,creator_id,starts_at,ends_at,purpose,status)
 SELECT 'PERF-'||r.id||'-'||d,r.id,$1,$1,
 (((now() AT TIME ZONE $2)::date+d+time '09:00') AT TIME ZONE $2),
 (((now() AT TIME ZONE $2)::date+d+time '10:00') AT TIME ZONE $2),
 'Performance test','Confirmed'
 FROM resources r CROSS JOIN generate_series(1,20) d
 WHERE r.name LIKE 'Perf Resource %' AND NOT EXISTS(SELECT 1 FROM reservations v WHERE v.reference='PERF-'||r.id||'-'||d)
 LIMIT 10000`,[userId,zone]);
await c.query(`INSERT INTO schedule_occupancy(resource_id,reservation_id,starts_at,ends_at)
 SELECT v.resource_id,v.id,v.starts_at,v.ends_at FROM reservations v
 WHERE v.reference LIKE 'PERF-%' AND NOT EXISTS(SELECT 1 FROM schedule_occupancy o WHERE o.reservation_id=v.id)`);
});console.log('Performance dataset populated in isolated test database.')}finally{await pool.end()}
