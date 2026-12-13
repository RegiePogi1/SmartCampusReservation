export const normalizeEmail=e=>String(e||'').trim().toLowerCase();
export const overlap=(a,b,c,d)=>a<d&&b>c;
export const canBook=(role,type,allowed)=>role==='Staff'||(allowed.includes(role)&&(role==='Instructor'||['Study Room','Laboratory Equipment'].includes(type)));
export const canTransition=(from,to)=>({Pending:['Confirmed','Rejected','Cancelled'],Confirmed:['Cancelled','Completed']}[from]||[]).includes(to);
export const campusParts=(date,timeZone)=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date);return Object.fromEntries(parts.map(p=>[p.type,p.value]))};
export const campusDate=(date,timeZone)=>{const p=campusParts(date,timeZone);return `${p.year}-${p.month}-${p.day}`};
export function localToUtc(date,time,zone){
 const wanted=Date.parse(`${date}T${time}:00Z`);if(!Number.isFinite(wanted))return null;
 let guess=wanted;
 for(let n=0;n<3;n++){const p=campusParts(new Date(guess),zone);const shown=Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`);guess+=wanted-shown}
 const p=campusParts(new Date(guess),zone);return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`===`${date} ${time}`?new Date(guess):null;
}
export function validateBooking(input,resource,role,now=new Date(),zone='Asia/Manila'){
 const errors={};const start=localToUtc(input.date,input.startTime,zone),end=localToUtc(input.date,input.endTime,zone);
 if(!start||!end||end<=start)errors.time='Choose a valid date and an end time after the start time.';
 if(!String(input.purpose||'').trim()||String(input.purpose).trim().length<3)errors.purpose='Enter a purpose of at least 3 characters.';
 if(!canBook(role,resource.type,resource.allowed_roles))errors.resource='Your role cannot reserve this resource.';
 if(resource.status!=='Active')errors.resource='This resource is unavailable.';
 if(start&&end){
  if(start<=now)errors.date='Choose a future start time.';
  const today=campusDate(now,zone),latest=new Date(localToUtc(today,'00:00',zone));latest.setUTCDate(latest.getUTCDate()+resource.booking_window_days+1);
  if(start>=latest)errors.date='Outside this resource’s booking window.';
  if((end-start)/60000>resource.max_duration_minutes)errors.time='Reservation exceeds the maximum duration.';
  if(input.startTime<resource.opens_at.slice(0,5)||input.endTime>resource.closes_at.slice(0,5))errors.time='Reservation must be within operating hours.';
 }
 return {errors,start,end};
}
export function freeAlternatives(occupancy,resource,date,start,end,now,zone){
 const duration=end-start,open=localToUtc(date,resource.opens_at.slice(0,5),zone),close=localToUtc(date,resource.closes_at.slice(0,5),zone);
 if(!open||!close)return [];
 const slots=[];
 for(let ms=open.getTime();ms+duration<=close.getTime();ms+=15*60000){const e=ms+duration;if(ms<=now.getTime()||occupancy.some(o=>overlap(ms,e,new Date(o.starts_at).getTime(),new Date(o.ends_at).getTime())))continue;slots.push({startsAt:new Date(ms).toISOString(),endsAt:new Date(e).toISOString()})}
 return slots.sort((a,b)=>Math.abs(new Date(a.startsAt)-start)-Math.abs(new Date(b.startsAt)-start)).slice(0,3);
}
