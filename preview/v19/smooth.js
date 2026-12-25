export default async({open,ready,W,log,q})=>{let n=0,bad=0,ex=[] // плавная прокрутка включена, «Отправить» нажато, пока страница ещё едет
 for(const w of (q.get('w')||'390,1024,1440').split(','))for(const p of (q.get('p')||'suppliers/,contacts/,price-list/,catalog/').split(',')){
  const i=await open(p,+w,+(q.get('h')||800));await ready(i);const d=i.contentDocument,v=i.contentWindow
  for(const f of d.querySelectorAll('form.lead')){const b=f.querySelector('button[type=submit]');b.click();await W(1200);const e=d.activeElement
   for(const block of ['start','center','end'])for(const from of [-700,700])for(const ms of [0,80,200,400]){d.activeElement?.blur()
    v.scrollTo({top:f.getBoundingClientRect().top+v.scrollY+from,behavior:'instant'});await W(80);b.scrollIntoView({block,behavior:'smooth'});await W(ms);b.focus({preventScroll:true});b.click();await W(1700)
    const a=d.activeElement,r=a.closest('label').getBoundingClientRect(),hb=d.querySelector('.site-header').getBoundingClientRect().bottom
    const ok=a===e&&r.top>=hb-1&&r.bottom<=v.innerHeight+1;ok?n++:bad++;if(!ok&&ex.length<6)ex.push(`${w} /${p} ${block} ${from} через ${ms} мс: подпись ${Math.round(r.top)}, шапка до ${Math.round(hb)}`)}}
  i.remove()}
 log(ex.join('\n'));log(`видно: ${n}, нет: ${bad}`)
}
