export default async({log,q,W,B})=>{ // оживление разметки: сообщения Vue и сохранился ли исходный H1
 const x=await (await fetch(B+'sitemap.xml')).text();let ps=[...x.matchAll(/<loc>[^<]*?tdkamchatka(?:\.ru)?\/([^<]*)<\/loc>/g)].map(m=>m[1])
 ps.push('thanks/','en/thanks/','catalog/?producer=ukinsky&size=M','catalog/?q=кета','fish/?utm_source=x','contacts/#lead','zzz/','abc/','en/abc/','product/net/','en/product/x/');if(q.get('p'))ps=q.get('p').split(',')
 let n=0,kept=0,redrawn=[],bad=0;const F=document.getElementById('f');sessionStorage.setItem('splash-seen','1')
 if(q.get('items'))sessionStorage.setItem('request_v1',JSON.stringify([{id:'a',title:'Тест',qty:'5'}]));else sessionStorage.removeItem('request_v1')
 const one=async p=>{const i=document.createElement('iframe');i.width=q.get('w')||390;i.height=800;await new Promise(r=>{i.onload=r;i.src=B+p;F.append(i)});const w=i.contentWindow;for(let k=0;k<80&&!w.document.getElementById('app').__vue_app__;k++)await W(50);await W(250);n++
  const h=w.document.querySelector('h1');h===w.__h1?kept++:redrawn.push(p);if(w.__w.length){bad++;log('✗ '+p+' '+w.__w.slice(0,8).join(' ¦ ').slice(0,1500))}if(w.document.querySelectorAll('h1').length!==1)log('✗ h1 '+p);i.remove()}
 const Q=[...ps];await Promise.all([...Array(4)].map(async()=>{while(Q.length)await one(Q.shift())}))
 log(`страниц ${n}: разметка сохранена ${kept}, с сообщениями ${bad}; нарисованы заново: ${redrawn.join(', ')}`)
}
