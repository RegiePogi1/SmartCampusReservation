import {transaction} from './pool.js';
export async function sweepExpired(){return transaction(async c=>{const changed=await c.query(`WITH moved AS (
 UPDATE reservations SET status=CASE WHEN status='Pending' THEN 'Rejected' ELSE 'Completed' END,updated_at=now()
 WHERE (status='Pending' AND starts_at<=now()) OR (status='Confirmed' AND ends_at<=now())
 RETURNING id,status
) SELECT * FROM moved`);for(const row of changed.rows){await c.query('DELETE FROM schedule_occupancy WHERE reservation_id=$1',[row.id]);await c.query('INSERT INTO reservation_status_history(reservation_id,previous_status,new_status) VALUES($1,$2,$3)',[row.id,row.status==='Rejected'?'Pending':'Confirmed',row.status])}return changed.rowCount})}
