// обход всех страниц на заданной ширине: сдвиг вбок, зоны нажатия, мелкий текст, контраст, поля, картинки, h1, ошибки, внутренние ссылки
export default async({open,W,log,B,F,q})=>{
 const sm=await(await fetch('sitemap.xml')).text();const site=q.get('site')
 let P=[...sm.matchAll(/<loc>([^<]+)/g)].map(m=>new URL(m[1]).pathname.replace(B,'').replace(/^\/tdkamchatka\//,''))
 P.push('thanks/','en/thanks/','404-x/','en/404-x/');if(q.get('only'))P=P.filter(p=>new RegExp(q.get('only')).test(p));if(q.get('skipp'))P=P.filter((p,i)=>!/product\//.test(p)||i%5===0)
 const w=+(q.get('w')||390),agg={},links=new Set(),add=(k,p)=>{(agg[k]??=[]).push(p)}
 const one=async p=>{const i=await open(p,w,800);const win=i.contentWindow,d=i.contentDocument;const errs=[];win.addEventListener('error',e=>errs.push(e.message));win.addEventListener('unhandledrejection',e=>errs.push(String(e.reason)))
  for(let k=0;k<50&&d.getElementById('loader');k++)await W(100)
  d.querySelectorAll('.reveal-pending').forEach(e=>e.classList.add('is-in'));await W(900)
  const st=d.createElement('style');st.textContent='::-webkit-scrollbar{display:none}';d.head.append(st);const cs=e=>win.getComputedStyle(e),vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})}
  const nm=e=>e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/)[0]:'')+'<'+(e.parentElement?.className||'').toString().split(' ')[0]
  const DW=d.documentElement.clientWidth
  if(d.documentElement.scrollWidth>DW)add('ШИРИНА '+d.documentElement.scrollWidth+'>'+DW,p)
  for(const e of d.querySelectorAll('main *, footer *')){const r=e.getBoundingClientRect();if(r.right>DW+1&&vis(e)){let a=e,c=0;while(a=a.parentElement)if(cs(a).overflowX!=='visible'&&a!==d.body&&a!==d.documentElement){c=1;break}if(!c)add('ЗА КРАЕМ '+nm(e),p)}}
  if(w<900)for(const e of d.querySelectorAll('a[href],button,select,input:not(.hp),summary')){if(!vis(e))continue;const r=(e.closest('label')||e).getBoundingClientRect();if(r.height<43.5||r.width<30){if(cs(e).display==='inline'&&e.closest('p,label'))continue;add('НАЖАТИЕ '+nm(e)+' '+Math.round(r.width)+'x'+Math.round(r.height),p)}}
  const P4=c=>{const m=c.match(/[\d.]+/g).map(Number);return[m[0],m[1],m[2],m[3]??1]},L=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])}
  const tw=d.createTreeWalker(d.body,4),seen=new Set();let n;while(n=tw.nextNode()){const e=n.parentElement;if(n.nodeValue.trim().length<2||seen.has(e)||!vis(e)||e.closest('script,style'))continue;seen.add(e);const s=cs(e),fs=parseFloat(s.fontSize);if(fs<12)add('МЕЛКО '+nm(e)+' '+fs,p)
   let bg=null;for(let x=e;x;x=x.parentElement){const t=cs(x);if(t.backgroundImage!=='none'){bg=null;break}const c=P4(t.backgroundColor);if(c[3]>=1){bg=c;break}if(c[3]>0){bg=null;break}}
   if(!bg||e.closest('.hero,.page-hero,.gtile,.site-header,.float-cta,.pcard__media'))continue;const f=P4(s.color),c=[0,1,2].map(i=>f[i]*f[3]+bg[i]*(1-f[3])),a=L(c),b=L(bg),cr=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(cr<((fs>=24||fs>=18.66&&s.fontWeight>=700)?3:4.5))add('КОНТРАСТ '+nm(e)+' '+cr.toFixed(2),p)}
  for(const e of d.querySelectorAll('input:not([type=checkbox]):not(.hp),select,textarea'))if(vis(e)&&parseFloat(cs(e).fontSize)<16)add('ПОЛЕ<16 '+nm(e),p)
  for(const e of d.images){if(e.complete&&!e.naturalWidth)add('БИТАЯ '+e.src.split('/').pop(),p);if(!e.hasAttribute('alt'))add('БЕЗ ALT',p)}
  const h=[...d.querySelectorAll('h1')].filter(vis).length;if(h!==1)add('H1='+h,p)
  const ids=[...d.querySelectorAll('[id]')].map(e=>e.id);if(new Set(ids).size!==ids.length)add('ДУБЛЬ ID',p)
  if(!d.title||!d.querySelector('meta[name=description]')?.content)add('НЕТ TITLE/DESC',p)
  add('_t '+d.title,p)
  for(const e of d.querySelectorAll('a[href]')){const u=new URL(e.href);if(u.pathname.startsWith(B))links.add(u.pathname.slice(B.length).replace(/\/?$/,'/').replace(/^\/$/,'')+(u.hash||''))}
  for(const x of errs)add('ОШИБКА '+x,p);i.remove()}
 let k=0;const N=+(q.get('n')||4);await Promise.all(Array.from({length:N},async()=>{while(k<P.length){const p=P[k++];try{await one(p)}catch(e){add('СБОЙ '+e.message,p)}log.length;document.title=k+'/'+P.length}}))
 log(`страниц ${P.length}, ширина ${w}`)
 for(const[a,v]of Object.entries(agg).sort((a,b)=>b[1].length-a[1].length))if(!a.startsWith('_t'))log(`${a} ×${v.length} (${[...new Set(v)].slice(0,3).join(', ')})`);else if(v.length>1)log('ПОВТОР TITLE '+a+' '+v.join(', '))
 const have=new Set(P);const dead=[...links].filter(l=>!have.has(l.split('#')[0]));log('внутренних ссылок '+links.size+', без страницы: '+(dead.join(', ')||'нет'))
}
