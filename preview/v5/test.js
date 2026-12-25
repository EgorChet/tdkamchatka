export default async({open,ready,W,log,q})=>{
 const w=+(q.get('w')||390);let ok=0,bad=0
 const t=(n,c,x='')=>{c?ok++:bad++;if(!c||q.get('all'))log((c?'✓ ':'✗ ')+n+(c?'':' → '+x))}
 const i=await open('',w,800);await ready(i);let win=i.contentWindow,d=i.contentDocument
 const errs=[];const hook=()=>{win=i.contentWindow;d=i.contentDocument;win.addEventListener('error',e=>errs.push(e.message));win.addEventListener('unhandledrejection',e=>errs.push(String(e.reason)))};hook()
 const $=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)],T=s=>($(s)?.textContent||'').trim()
 const loc=()=>win.location.pathname.split(/preview\/v\d+/)[1]+win.location.search+win.location.hash
 const until=async(f,ms=4000)=>{const e=Date.now()+ms;while(Date.now()<e){try{if(f())return true}catch{}await W(50)}return false}
 const set=(e,v)=>{const P=e.tagName==='SELECT'?win.HTMLSelectElement:e.tagName==='TEXTAREA'?win.HTMLTextAreaElement:win.HTMLInputElement;Object.getOwnPropertyDescriptor(P.prototype,'value').set.call(e,v);e.dispatchEvent(new win.Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))}
 const go=async p=>{i.src=location.pathname.replace(/h\.html$/,'')+p;await new Promise(r=>i.addEventListener('load',r,{once:true}));await ready(i);hook();await W(200)}
 const field=n=>$$('.lead label').find(l=>l.querySelector('span')?.textContent.trim().startsWith(n))?.querySelector('input,textarea')
 const submit=()=>$('.lead button[type=submit]').click()
 win.sessionStorage.clear();await go('')
 // меню
 if(w<1080){$('.burger').click();await W(600);t('меню открыто',$('.mobile-menu').classList.contains('is-open')&&$('.burger').getAttribute('aria-expanded')==='true');t('страница под меню закрыта',$('#main').inert&&d.body.style.overflow==='hidden');
  $('.mobile-menu').scrollTop=9999;const l=$('.mm__foot p').getBoundingClientRect();t('низ меню доступен',l.bottom<=win.innerHeight+1,l.bottom)
  win.dispatchEvent(new win.KeyboardEvent('keydown',{key:'Escape'}));await W(500);t('Escape закрывает меню',!$('.mobile-menu').classList.contains('is-open')&&d.activeElement===$('.burger')&&!$('#main').inert)
  $('.burger').click();await W(300);$$('.mm__links a').find(a=>a.textContent==='Контакты').click();await until(()=>loc()==='/contacts');t('пункт меню ведёт в контакты',loc()==='/contacts'&&!$('.mobile-menu').classList.contains('is-open')&&d.body.style.overflow==='',loc());await W(200);t('фокус в начале новой страницы (меню)',d.activeElement?.id==='main',d.activeElement?.outerHTML.slice(0,60)+$('#main').inert)
  $('.burger').click();await W(300);$$('.mm__links a').find(a=>a.textContent==='Контакты').click();await W(400);t('пункт текущей страницы закрывает меню',!$('.mobile-menu').classList.contains('is-open'))
 }else{const s=$('.nav-drop summary');s.click();await W(200);t('подменю открылось',s.parentElement.open);s.parentElement.querySelector('a').focus();win.dispatchEvent(new win.KeyboardEvent('keydown',{key:'Escape'}));await W(100);t('Escape закрывает подменю',!s.parentElement.open&&d.activeElement===s);s.click();await W(100);d.body.click();await W(100);t('клик мимо закрывает подменю',!s.parentElement.open);$$('.nav>a').find(a=>a.textContent==='Контакты').click();await until(()=>loc()==='/contacts');t('пункт меню ведёт в контакты',loc()==='/contacts',loc())}
 if(w>=1080){await W(200);t('фокус в начале новой страницы',d.activeElement?.id==='main',d.activeElement?.outerHTML.slice(0,60))}
 // форма
 submit();await W(200);t('пустая форма: ошибки',$$('.field-err').length===2,$$('.field-err').map(e=>e.textContent).join('|'));t('фокус на первой ошибке',d.activeElement===field('Телефон'),d.activeElement?.outerHTML.slice(0,80))
 set(field('Телефон'),'123');set(field('Email'),'a@b');await W(100);t('неверные телефон и почта',$$('.field-err').length===3,$$('.field-err').map(e=>e.textContent).join('|'))
 set(field('Email'),'');set(field('Телефон'),'89001234567');field('Телефон').dispatchEvent(new win.FocusEvent('blur'));await W(100);t('телефон приведён к виду',field('Телефон').value==='+7 (900) 123-45-67',field('Телефон').value)
 set(field('Имя'),'Тест');t('ошибка согласия осталась',$$('.field-err').length===1)
 // каталог
 await go('catalog/');t('каталог 56 позиций',$$('.pcard').length===56,$$('.pcard').length)
 set($('.filters__q input'),'кета 2.5');await W(500);t('поиск «кета 2.5»',$$('.pcard').length>0&&$$('.pcard').every(e=>/кет/i.test(e.textContent)&&/2,5/.test(e.textContent)),$$('.pcard').length);t('поиск в адресе',loc().includes('q='),loc())
 set($('.filters__q input'),'ъъъ');await W(500);t('пустой результат',!!$('.empty')&&!$('.pgrid'));$('.empty button').click();await W(500);t('сброс',$$('.pcard').length===56&&!loc().includes('q='),loc())
 if($('.filters__btn')?.offsetParent){$('.filters__btn').click();await W(200)}
 const sel=$$('.filters__s select')[0];set(sel,'ukinsky');await W(400);const n=$$('.pcard').length;t('фильтр по производителю',n>0&&n<56&&loc().includes('producer=ukinsky'),n+loc())
 const card=$$('.pcard')[0],cn=card.querySelector('h3').textContent.trim();card.querySelector('.pcard__add').click();$$('.pcard')[1].querySelector('.pcard__add').click();await W(200);t('кнопка отмечает позицию',/В заявке/.test(card.querySelector('.pcard__add').textContent));t('плашка показывает 2',/позиций: 2/.test(T('.float-cta')),T('.float-cta'))
 card.querySelector('h3 a').click();await until(()=>/product/.test(loc()));await W(300);t('карточка товара открылась',T('h1')===cn,T('h1'));win.history.back();await until(()=>/catalog/.test(loc()));await W(500);t('«Назад» возвращает фильтр',$$('.pcard').length===n&&loc().includes('producer=ukinsky'),$$('.pcard').length+loc());win.history.forward();await until(()=>/product/.test(loc()));await W(400);t('«Вперёд»',/product/.test(loc())&&T('h1')===cn)
 // галерея
 const C=()=>T('.pdp__count');const c0=C();if(c0){$('.pdp__nav--n').click();await W(100);t('фото вперёд',C()!==c0,C());$('.pdp__nav--p').click();await W(100);t('фото назад',C()===c0,C());$$('.pdp__thumbs button')[2].click();await W(100);t('миниатюра',C().startsWith('3'),C())}
 // заявка с количеством
 set($('.lead__product .lead__qty'),'200 кг');t('вторая позиция в форме',$$('.lead__items li').length===1,$$('.lead__items li').length);set($('.lead__items .lead__qty'),'5 коробок');set(field('Имя'),'Тест');set(field('Телефон'),'+79001234567');set(field('Суть'),'Проверка');$('.lead__consent input').click();await W(100);submit();await until(()=>/thanks/.test(loc()));await W(300)
 const L=T('.thanks__text');t('страница последнего шага',T('h1')==='Остался один шаг',T('h1'));t('количество в письме',L.includes(' — 200 кг')&&L.includes(' — 5 коробок'),L);t('нет технических строк',!/source=|medium=|landing=|product-|direct/.test(L),L);t('список не очищен',$('.thanks__clear')!==null);t('письмо готовит mailto',$('.thanks__act a').href.startsWith('mailto:info@tdkamchatka.ru'));t('плашка скрыта на «спасибо»',$('.float-cta').classList.contains('is-hidden'));if(q.get('all'))log(L)
 win.history.back();await until(()=>/product/.test(loc()));await W(500);t('возврат: поля на месте',field('Имя').value==='Тест'&&field('Телефон').value.includes('900')&&field('Суть').value==='Проверка');t('возврат: согласие не проставлено',!$('.lead__consent input').checked);t('возврат: количество на месте',$('.lead__items .lead__qty')?.value==='5 коробок')
 win.history.forward();await until(()=>/thanks/.test(loc()));await W(300);$('.thanks__clear button').click();await W(200);t('очистка по кнопке',!$('.thanks__clear')&&win.sessionStorage.getItem('request_v1')==='[]')
 await go('thanks/');t('«спасибо» после перезагрузки',T('h1')==='Заявка ещё не готова'&&!$('.thanks__text'),T('h1'));$$('.thanks__act a')[0].click();await until(()=>/contacts/.test(loc()));t('ссылка на форму',loc()==='/contacts#lead',loc())
 // прайс-лист: обязательна почта
 await go('price-list/');submit();await W(200);t('прайс: нужна почта',/почт/i.test($$('.field-err').map(e=>e.textContent).join()));t('порядок заказа есть',$$('.terms__i').length===4);const dt=$$('.terms__i')[1];dt.querySelector('summary').click();await W(100);t('пункт раскрывается',dt.open)
 // языки
 await go('fish/keta/');$('.lang-switch').click();await until(()=>/^\/en/.test(loc()));await W(300);t('RU→EN категория',loc()==='/en/fish/keta'&&d.documentElement.lang==='en',loc()+d.documentElement.lang);t('EN заголовок',T('h1')==='Chum salmon',T('h1'));$('.lang-switch').click();await until(()=>!/^\/en/.test(loc()));t('EN→RU',loc()==='/fish/keta',loc());win.history.back();await until(()=>/^\/en/.test(loc()));t('«Назад» к EN',/^\/en/.test(loc()))
 await go('semi/steaks/');$('.lang-switch').click();await until(()=>/^\/en/.test(loc()));t('раздел без перевода → каталог EN',loc()==='/en/catalog',loc())
 for(const[p,h] of [['fish/nerka/','404'],['product/net/','404'],['en/semi/','404'],['en/product/x/','404'],['abc/','404']]){await go(p);await W(200);t('404 '+p,T('h1')===h&&(/^en/.test(p)?/not found — TD/.test(d.title):/не найдена — ТД/.test(d.title)),T('h1')+' '+d.title);t('404: смена языка на главную '+p,/\/(en\/)?$/.test($('.lang-switch').pathname)||/product/.test(p),$('.lang-switch').pathname)}
 await go('suppliers/#rusak');await W(500);const r=$('#rusak').getBoundingClientRect();t('якорь поставщика',r.top>=60&&r.top<300,r.top)
 await go('about/');$('.plogo').click();await until(()=>/suppliers/.test(loc()));await W(1200);const r2=$('#vostochny').getBoundingClientRect();t('логотип ведёт к поставщику',r2.top>=60&&r2.top<250,r2.top)
 if(w<900){await go('');const b=$('.site-footer__more');b.click();await W(100);t('подвал: категории раскрываются',b.getAttribute('aria-expanded')==='true'&&win.getComputedStyle($('.site-footer__cat ul')).display!=='none')}
 await go('privacy/');t('юртекст без кнопок сайта',!/Отправить|^ОК$/m.test(T('.legal'))&&!$$('.legal h2').some(h=>/^ОК$|@|Телефон/.test(h.textContent)),$$('.legal h2').map(h=>h.textContent).join('|'))
 t('ошибок JS нет',!errs.length,errs.join('|'));log(`ширина ${w}: пройдено ${ok}, не пройдено ${bad}`)
}
