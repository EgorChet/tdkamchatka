export default async({open,ready,W,log,q})=>{let n=0,bad=0 // поле с ошибкой и его подпись видны под шапкой после неудачной отправки
 for(const w of (q.get('w')||'320,390').split(','))for(const p of ['','contacts/','price-list/','catalog/','fish/','product/moloki/','en/contacts/','en/price-list/'])for(const h of [568,800]){
  const i=await open(p,+w,h);await ready(i);const d=i.contentDocument,v=i.contentWindow;d.documentElement.style.scrollBehavior='auto'
  const forms=[...d.querySelectorAll('form.lead')];for(const f of forms){const b=f.querySelector('button[type=submit]')
   for(const pos of ['start','center','end']){d.activeElement?.blur();b.scrollIntoView({block:pos});await W(120);b.click();await W(700)
    const e=d.activeElement,l=e.closest('label'),r=l.getBoundingClientRect(),hb=d.querySelector('.site-header').getBoundingClientRect().bottom,fc=d.querySelector('.float-cta'),cs=v.getComputedStyle(fc),lim=cs.visibility==='hidden'||cs.display==='none'?v.innerHeight:fc.getBoundingClientRect().top
    const ok=e.getAttribute('aria-invalid')==='true'&&r.top>=hb-1&&r.bottom<=lim+1;ok?n++:bad++;if(!ok)log('✗'+` ${w}x${h} /${p} ${pos}: подпись ${Math.round(r.top)}, шапка до ${Math.round(hb)}, низ ${Math.round(r.bottom)} из ${Math.round(lim)}`)}}
  i.remove()}
 log(`поле с подписью видно: ${n}, нет: ${bad}`)
}
