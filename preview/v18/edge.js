export default async({open,ready,W,log,q})=>{let n=0,bad=0,ex=[] // поле с ошибкой в момент отправки уже частично под шапкой
 for(const w of (q.get('w')||'320,390,768,1024,1440').split(','))for(const p of ['','contacts/','price-list/','catalog/','fish/','product/moloki/','suppliers/','about/','en/contacts/','en/price-list/','en/suppliers/']){let wb=0
  const i=await open(p,+w,+(q.get('h')||800));await ready(i);const d=i.contentDocument,v=i.contentWindow;d.documentElement.style.scrollBehavior='auto'
  for(const f of d.querySelectorAll('form.lead')){const b=f.querySelector('button[type=submit]');b.click();await W(250);const e=d.activeElement
   for(const off of [-60,-20,0,20,40,60,80,100]){d.activeElement?.blur();v.scrollBy(0,e.getBoundingClientRect().top-off);await W(60);b.click();await W(250)
    const a=d.activeElement,r=a.closest('label').getBoundingClientRect(),hb=d.querySelector('.site-header').getBoundingClientRect().bottom
    const ok=a===e&&r.top>=hb-1&&r.bottom<=v.innerHeight+1;ok?n++:(bad++,wb++);if(!ok&&ex.length<6)ex.push(`${w} /${p} поле на ${off}: подпись ${Math.round(r.top)}, шапка до ${Math.round(hb)}`)}}
  i.remove()}
 log(ex.join('\n'));log(`видно: ${n}, нет: ${bad}`)
}
