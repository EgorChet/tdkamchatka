# TD Kamchatka — Site Audit for Vue Redesign

Audited 2026-12-04 with curl + browser (Cursor IDE browser).
Sites: **RU** https://tdkamchatka.ru/ · **EN** https://en.tdkamchatka.ru/

Supporting files:
- `_audit/data/media-urls.txt` — absolute media URLs (Tilda CDN originals, ~260)
- `_audit/data/raw/` — raw HTML, sitemaps, robots, `catalog.json` (full product dump from Tilda Store API), `img-dims.txt`
- `_audit/screens/ru-home-hero.png`, `en-home-hero.png`

---

## 1. Tech summary

| | RU | EN |
|---|---|---|
| Platform | **Tilda** (project 1975788; page 8987112) | **Tilda** (separate project 2471831; page 11383851) |
| Protection | DDoS-Guard (`server: ddos-guard`) | same. *Note:* the first curl without a browser UA got `403 nginx` on EN; browser UA works |
| Hosting IP | 176.57.67.28 (Tilda) | same |
| Fonts | FuturaPT (Tilda-hosted), Arial fallback | same |
| Analytics / pixels | **None detected** (no ym/gtag/GTM) | none |
| Maps | None embedded (only Tilda map lib loaded) | none |
| Socials / messengers | **None** | none (only credit link "Made by **fishlook**" → https://fishlook.ru/) |
| Structured data | none (no JSON-LD) | none |
| Video | **None** on either site | none |
| Last modified | home 2026-12-04; most pages 2025-02-26 | 2025-03-17 |

Both sites are one-page landings + Tilda Store catalog pages. The two sites are **independent Tilda projects** with divergent content/structure (not a translation mirror).

---

## 2. All pages / URLs

### RU (`https://tdkamchatka.ru`) — in sitemap.xml
| URL | Title / purpose | Notes |
|---|---|---|
| `/` | Купить красную рыбу и икру оптом в Москве - ТД Камчатка | Landing: hero, about, 2 product tiles, partners, contacts, forms |
| `/riba` | Рыба свежезамороженная | Hub: Горбуша, Кета, Камбала, Треска, Навага, Молоки и фарш (30 cards through parts) |
| `/gorbusha` | Горбуша (5 SKUs) | |
| `/keta` | Кета (6) | |
| `/kijuch` | Кижуч (2) | **only category with prices in text** (see §9) |
| `/kambala` | Камбала (6) | |
| `/treska` | Треска (4) | |
| `/navaga` | Навага (3) | |
| `/golets` | Голец | **serves the `/supovoinabor` store (4 SKUs)** |
| `/supovoinabor` | Суповой набор (4 SKUs = same Голец items) | duplicate content; not in nav |
| `/farsch-moloki` | Лососевые молоки и фарш (6) | |
| `/farsh` | Рыбный фарш | **empty page** (0 products), in sitemap |
| `/pf` | Полуфабрикаты (hub) | |
| `/shtuchka` | Штучка (вакуум) (3) | |
| `/steiki` | Стейки (3) | |
| `/pfrozn` | Лососевые молоки и Фарш (3) | overlaps `/farsch-moloki`, duplicate nav label |
| `/ikra` | Икра (hub) | |
| `/ikrasolenaya` | Икра соленая фасованная (4) | |
| `/ikramorojenaya` | Икра соленая мороженая без консервантов (5) | |
| `/ikravpodarok` | Подарочные наборы (4) | |
| `/page33134832.html` | "Blank page" | **junk page in sitemap** |
| `/cookie` | Политика использования файлов cookie | legal |
| `/politika-pd` | Политика в отношении обработки персональных данных | legal |
| `/rules` | Правила пользования Сайтом | legal |
| `/oferta` | Публичная оферта | legal; **`Disallow` in robots, absent from sitemap, but linked in footer** |
| `/<category>/tproduct/<id>-<slug>` | ~56 product detail URLs (listed in `/sitemap-store.xml`) | e.g. `/gorbusha/tproduct/155500709-660389145353-gorbusha-pbg-morozh-bloch-zamorozki-sort` |
| `/tproduct/1-407049265962-nerka` | orphan product (Нерка) | in store sitemap, no category |

Other: `/sitemap.xml`, `/sitemap-store.xml`, `/robots.txt`. Old staging `td-kamchatka.tilda.ws/*` 301 → prod. `http→https` and `www→apex` 301 OK. 404 page is the default Tilda 404 ("Tilda" logo).

### EN (`https://en.tdkamchatka.ru`) — sitemap.xml
| URL | Title | Notes |
|---|---|---|
| `/` | TD Kamchatka - wholesale wild salmon and russian caviar (red caviar, salmon roe) | landing |
| `/products` | Our Products | hub, 21 cards |
| `/products/fish` | Wild Kamchatka Salmon and Cod fish | 15 SKUs |
| `/products/caviar` | Salmon Caviar | 6 SKUs |
| `/products/semi` | Semi-finished products & other | **in sitemap; 0 products (empty)**; not reachable from nav |
| `/products/<cat>/tproduct/...` | 21 product pages (`/sitemap-store.xml`) | fish under `/products/fish/tproduct/…`, caviar under `/products/tproduct/…` (inconsistent) |

**EN has NO legal pages** (no privacy/cookie/terms) despite collecting personal data via form.

---

## 3. Navigation

### RU header (desktop, fixed, bg `#f2f8fd`)
Logo (→`/`) · О КОМПАНИИ (`/#about`) · РЫБА ▾ · ИКРА ▾ · ПОЛУФАБРИКАТЫ ▾ · ПОСТАВЩИКИ (`/#partners`) · КОНТАКТЫ (`/#contacts`) · **ПРАЙС ЛИСТ** (popup `#popup:myform2`) · phone `+7 (495) 128 97 99` (tel link) · `En` → https://en.tdkamchatka.ru

Dropdowns (Tilda tooltip menus):
- **РЫБА**: Вся рыба `/riba` · Горбуша `/gorbusha` · Кета `/keta` · Камбала `/kambala` · Треска `/treska` · Навага `/navaga` · Голец `/golets` · Лососевые молоки и Фарш `/farsch-moloki`
- **ПОЛУФАБРИКАТЫ**: Все полуфабрикаты `/pf` · Штучка (вакуум) `/shtuchka` · Стейки `/steiki` · Лососевые молоки и Фарш `/pfrozn`
- **ИКРА**: Вся икра `/ikra` · Икра соленая фасованная `/ikrasolenaya` · Икра соленая мороженая без консервантов `/ikramorojenaya` · Подарочные наборы `/ikravpodarok`
- Mobile menu: same + "ТД «КАМЧАТКА»" title, "switch to ENG".
- Hero CTA tiles: "Рыба свежезамороженная — ЗАКАЗАТЬ" / "Икра лососевая — ЗАКАЗАТЬ" (link targets: `/riba`, `/ikra` category hubs)

### EN header (bg `#f2f8fd`)
Logo · ABOUT US · OUR PRODUCTS ▾ (All products `/products`, Wild Fish `/products/fish`, Salmon Caviar `/products/caviar`) · PARTNERS · CONTACTS · PRICES (popup `myform2`) · phone · **Contact me!** (button, popup `myform`) · `Ru` → https://tdkamchatka.ru/
- Mobile menu has FISH / CAVIAR / **SEMI-FINISHED** entries which open submenus; SEMI-FINISHED has **no submenu target** (dead) and `/products/semi` is empty.

### Footer
- RU: bank-style block: hours, legal entity, product link columns (**Голец, Горбуша, Кета, Кижуч, Молоки** / **Икра соленая фасованная, Икра солено-мороженая ×2 (duplicate)**), legal links (политика ПД, правила, оферта). Product links point to `http://td-kamchatka.tilda.ws/...` (staging host!), where `/golec` and `/moloki` redirect to **404** pages.
- EN: hours, legal entity, "Made by fishlook", tagline "Touch the wild".

Brand taglines: RU H1 "ДИКИЙ КАМЧАТСКИЙ ЛОСОСЬ И КРАСНАЯ ИКРА / напрямую от производителя"; EN H1 "Kamchatka wild salmon and caviar / simple, natural, good".

---

## 4. Contacts (canonical data)

| Office | Address (RU) | Phone | Email |
|---|---|---|---|
| **Москва (head)** | Россия, **111673**, г. Москва, ул. Салтыковская, д. 8 | **+7 (495) 128-97-99** (`tel:+74951289799`) | **info@tdkamchatka.ru** |
| Санкт-Петербург | 195273, Пискаревский пр., д.131, стр.1, офис 413 | +7 (812) 602-63-13 (`tel:+78126026313`) | info@tdkamchatka.ru |
| Владивосток | **690077**, ул. Аксаковская, д. 3, офис 24 | +7 (423) 227-63-29 | **rk@tdkamchatka.ru** |

- Hours: **Пн–Пт 09:00–18:00**; orders via site form 24/7 ("Прием заказов через форму на сайте: 7 дней в неделю, 24 часа в сутки"). EN: "Mon-Fri 09:00-18:00 / send your requests through website 24/7".
- Legal entity: **ООО «ТД Камчатка»**, ОГРН **1177746760740**, ИНН **7704438107** (EN: "TD Kamchatka, LLC", PSRN / Tax ID same). No КПП/bank details/license numbers shown.
- Description: "московское представительство рыбодобывающего и перерабатывающего холдинга Камчатки".

### Data inconsistencies (RU vs EN) — decide the single source of truth
| Item | RU | EN |
|---|---|---|
| Moscow ZIP | **111673** | **121357** |
| Vladivostok ZIP | **690077** | **690012** |
| Header phone | text 495-128-97-99 / tel `+74951289799` | **text** `+7 (495) 128 97 99` (hero) but mobile menu text `+7 (499) 290 75 37` and **tel link `+74992907537`** — mismatch: click-to-call dials the 499 number |
| Years in business | "более 25 лет" | "More than 20 years" |
| Vladivostok phone link | `tel:` absent (plain text) | `+74232276329` without `tel:` prefix → **broken link** |
| Partners | 3 (Восточный берег, РПЗ Максимовский, Колхоз им. Бекерева) | 5 (adds Ukinskiy Liman, RUSAK) |

---

## 5. Forms

All forms are Tilda (`js-form-proccess`), `action=''`, POST via Tilda's JS to Tilda's form service (`formservices[]`); recipients are configured server-side (not visible). No CAPTCHA/honeypot visible, no reCAPTCHA.

| # | Site | Where | Fields (required*) | Notes |
|---|---|---|---|---|
| 1 | RU | **Contact form** (rec 580040438, section after Contacts) | Email*, Имя*, Телефон* (tel, `pattern=[0-9]*`), Суть обращения* | consent text + link to `/politika-pd`; button "Отправить"; header "Мы обязательно свяжемся с вами"; callback `t690_onSuccess` |
| 2 | RU | **Price-list popup** `#popup:myform2` (rec 171397396) | **Email*** only | title "Получить прайс лист / Оставьте свои данные и мы обязательно Вам ответим!"; button "ПОЛУЧИТЬ ПРАЙС ЛИСТ"; `t702_onSuccess` |
| 3 | EN | **Popups** `#popup:myform` ("Contact me!") and `#popup:myform2` ("PRICES") — one shared form block (rec 198389048) | E-mail*, Name*, Phone (optional) | title "We will contact you. Just type your contacts"; success: "Ok, now we have got your contacts. Please wait for an answer." |
| 4 | RU+EN | Product cards: button **«Узнать цены»** (opens `popup:myform2`), "Подробнее" opens product popup | — | See §8 |

Cookie banner (RU only): text + "ОК" button; policy `/cookie`. EN has no cookie banner.

---

## 6. Socials / external links
- **None.** No VK, Telegram, WhatsApp, Instagram, YouTube, Facebook, Ozon/WB links.
- Only: `https://fishlook.ru/` (web studio credit, EN footer), `http://td-kamchatka.tilda.ws/*` (staging, RU footer).

---

## 7. Legal pages
RU: `/politika-pd` (152-ФЗ policy), `/rules` (site rules), `/oferta` (public offer), `/cookie`. All Tilda zero-block text pages (large HTML 78–116 KB). EN: none (see §2).
Form consent copy references ФЗ-152 («Нажимая на кнопку…»).

---

## 8. Product categories & catalog

Source: Tilda Store API (`store.tildaapi.com/api/getproductslist/?storepartuid=…&recid=…`). Full dump in `data/raw/catalog.json`. ~**56 unique SKUs RU**, **21 EN**. Every card shows `price: null` + button **«Узнать цены»**.

Naming pattern: `<Species> <ПБГ/НР/Ж/П/Б/Б> морож. <блоч./шт.> заморозки <сорт/размер S/M/L> (<Producer>)`. Filters on category pages: Штучная / Блочная (charact). "Load more" pagination (size 36).

### Рыба свежезамороженная (fish) — RU
- **Горбуша** (pink salmon, 5): ПБГ block/IQF, сорт 1/УМЗ; producers Восточный Берег, Укинский Лиман, Колхоз им. Бекерева
- **Кета** (chum, 6): S ≤1.8 кг, M 1.8–2.5, L ≥2.5; Восточный Берег / РПЗ Максимовский
- **Кижуч** (coho, 2): S сорт 1, M сорт 2, РПЗ Максимовский — **prices in text: 345 / 350 ₽/кг**
- **Камбала** (flounder, 6): Ж/П, Б/Б, 18+/20+/21+ см, Укинский Лиман
- **Треска** (cod, 4): block/IQF S/M/L, Укинский Лиман
- **Навага** (navaga, 3): 17–20 / 20–25 см
- **Голец** (Arctic char, 4; page `/golets`, store `Суповой набор`): S/M/L НР IQF, РПЗ Максимовский / Восточный Берег
- **Лососевые молоки и фарш** (milt & minced fish, 6): молоки (Восточный Берег, Максимовский), фарш горбуши/кеты, батон 0.5/0.9 кг

### Полуфабрикаты (semi-finished) — RU
- **Штучка (вакуум)** (3): горбуша/кета IQF vacuum, филе кеты б/к порц. 0.65 кг
- **Стейки** (3): "Дикий Лосось Камчатка" — горбуша / кета / нерка, 500 г
- **Молоки и фарш** (`/pfrozn`, 3) — overlaps fish category

### Икра (caviar) — RU (producer brand «Восточный берег», banks ам/б 125 г ×36 or 240 г ×24)
- **Икра соленая фасованная** (4): горбуша 125/240 г, кета, нерка
- **Икра соленая мороженая без консервантов** (5): горбуша/кета/нерка 125 г, горбуша/кета 240 г
- **Подарочные наборы** (4): 3 банки ×125 г (горбуша/кета, солёная и солёно-мороженая)

### EN catalog
- `/products/fish` (15): Pink salmon (gorbuscha) HG BQF/IQF S/M, Chum salmon (keta) S/M/L, Arctic charr (kamchatka malma), Pacific cod S/M/L — Vostochny Bereg / Maksimovskiy / Ukinskij Liman / Kolkhoz Bekereva
- `/products/caviar` (6): salted & no-preservative salted-frozen caviar, pink/chum/sockeye, 125 g aluminium can (36 pcs/box)
- Semi-finished: **none** (empty).
- EN has a different product set (no flounder, navaga, steaks, fillets, gift sets, minced).

### Product page structure
Card: gallery (1–6 imgs, often `1.jpg…6.jpg` 1024–1280 px), title, characteristics (Блочная/Штучная), "Подробнее"/"Узнать цены". Product page `<title>` = `<product> - <producer>` (e.g. "Горбуша … - Восточный Берег"), canonical set, og:image = first gallery image; **meta description empty**. Tilda product popup mode (`btnLink1:'popup'`, `btnLink2:'order'`).

---

## 9. Price-list behavior
- **No public prices**; every SKU is "Узнать цены" (price = null). Exception: **Кижуч** SKUs have a text line "Цена за килограмм: 345 руб." / "350 руб." (inconsistent).
- **ПРАЙС ЛИСТ** (nav, RU) opens popup → **single email field** → submission goes to Tilda form service (recipient hidden) → success message only. **No downloadable file** (no PDF/XLS link found anywhere); price list is delivered manually/offline.
- EN "PRICES" popup is the generic contact form (E-mail, Name, Phone optional).
- Redesign implication: needs a backend endpoint (email + optional lead capture), anti-spam, and consent checkbox; consider "request a quote" flow per-SKU (pre-fill product name).

---

## 10. Suppliers / partners (RU home "НАШИ ПАРТНЕРЫ", EN "Our Partners")

| Partner | Details | Logo (media) |
|---|---|---|
| **ООО «Восточный берег» / Vostochny Bereg, LLC** | Founded 1998; Karaginsky Gulf, Bering Sea; MSC, ISO 2000, "HAASP?" (typo for HACCP; ISO claim vague) certified; up to 350 t/day; own salted caviar brand "Восточный берег" (awarded); cold store ~6000 t (EN) | `partner1.png` |
| **ООО «РПЗ Максимовский» / RPZ Maksimovsky, LLC** | Ivashka, Karaginsky district; 2019 modernization, >1.1 bn ₽, 345–350 jobs | `__.jpg` (МАКСИМОВСКИЙ logo) |
| **АО «Колхоз имени Бекерева» / Kolkhoz Bekereva, JSC** | >80 years; 3 plants: РПК Хайлюлинский, РПК Укинский, РПЗ Ивашкинский; brand "Колхоз имени Бекерева" | `pictures.jpg` (sprite with 3 logos) |
| **Укинский лиман / Ukinskiy Liman, LLC** | North Kamchatka, Uka river mouth; Japanese tech, shock freezing (EN text only; RU only as a producer in SKUs) | `pictures.jpg` sprite |
| **РУСАК / RUSAK, LLC** | Ivashka/Dranka/Rusakova rivers; fresh-frozen, salted caviar (EN only) | `pictures.jpg` sprite |

Partner logos are visually inconsistent (one JPG sprite with 3 logos; EN uses 3 separate `photo.png` + 1 `.png`). Recommend re-exporting individual logos (SVG ideally).

---

## 11. Brand & visual design

### Colors (from computed styles + CSS)
| Role | Hex |
|---|---|
| Primary / navy (CTA button, phone, borders, store button) | **`#052555`** |
| Header / menu bg & tooltip bg (very light blue) | **`#f2f8fd`** |
| Text / dark bg (hero over black + 50% black overlay, buttons, borders) | `#000000` |
| White (text on hero/buttons) | `#ffffff` |
| Neutrals | `#111111`, `#292929`, `#555555`, `#999999`, `#c9c9c9`, `#eeeeee`, `#f7f7f7` |
| Link accent in cookie text (orange) | ≈ `#ff8562` (Tilda default accent) |
| Store badge | `#ff4a4a` on `#ffffff` |
| Partner brand colors (logos) | blue gradient `#3aa7e2 → #1a3a7a` (Восточный берег) |

### Typography
FuturaPT (400/500/600/700 via Tilda fonts), fallback Arial. H1 hero 72 px/600 desktop (inline 40 px custom style on RU), uppercase nav ~12–14 px.

### Layout/visual notes
- Fixed light-blue header (≈ 32–50 px), logo left (100×100 round emblem), nav centered, phone right.
- Hero: 80vh cover; centered logo (max 300 px), H1, descr, arrow.
- Sections: About (text left + 2–3 overlapping photos right), two product CTA tiles (photos), partners (card list with logo), contacts (3 columns), contact form (black button), footer.
- Mood: cold ocean blues, white/black, wild-nature photography; **no brand color beyond navy**; emblem = round badge with mountains, pines, bear, salmon.

### Logos
| Asset | URL | Size |
|---|---|---|
| **RU hero logo** (white PNG on transparent) | https://static.tildacdn.com/tild6437-3265-4632-b831-663564343536/Kamchatka_Logo_3.png | 800×800 |
| **EN hero logo** (white, "TD KAMCHATKA") | https://static.tildacdn.com/tild6131-6534-4032-a665-383737396362/logo_eng.png | 600×600 |
| RU header/footer logo (small) | https://static.tildacdn.com/tild3161-3232-4436-b762-613962376533/Kamchatka_Logo_small.png | 100×100 |
| EN header logo (white) | https://static.tildacdn.com/tild3265-6234-4736-b933-616436386439/log_w100.png | 100×100 |
| EN footer logo (black) | https://static.tildacdn.com/tild6162-6637-4137-b365-393731313138/log_b100.png | 100×100 |
| RU favicon | https://static.tildacdn.com/tild3165-3832-4130-b833-663335663831/tdkamchatka.ico | ico |
| EN favicon | `https://static.tildacdn.com/img/tildafavicon.ico` (**Tilda default — missing brand favicon**) | |

**Logos are raster only** (no SVG), small (100 px) in headers → blurry on retina; ask client for vector source. Note the hero logos are *white on transparent* — they only work over dark/photographic backgrounds.

### Hero media
| Site | Hero | URL | Size |
|---|---|---|---|
| **RU** | Background = same white logo PNG (salmon/waves emblem watermark) on **solid black** + 50% black gradient overlay; foreground logo (same file) | **https://static.tildacdn.com/tild6437-3265-4632-b831-663564343536/Kamchatka_Logo_3.png** | 800×800 PNG |
| **EN** | Photo: fishing vessel & sun on the sea + same style overlay 50% black; foreground EN logo | **https://static.tildacdn.com/tild3632-6130-4463-b463-363865613037/31.JPG** | 1620×1077 JPG |

**No hero video on either site.** Recommendation: use the EN ship photo (or better, new photography) for both languages; RU hero is visually weak (upscaled logo as background).

### Home page photos (shared RU+EN)
- `62.JPG` (800×532), `01409561-d67d-4c9b-9.JPG` (533×800), `TUL03913.jpg` (800×1000) — About collage
- `TUL04484.jpg` (970×647) fish tile, `TUL05732.jpg` (970×646) caviar tile; **also the OG image** (`tild3533…/TUL05732.jpg`)
- See `data/media-urls.txt` for 250+ product photos.

Images served by Tilda CDN: originals at `https://static.tildacdn.com/<tild-id>/<file>`; resized by suffix `/-/resize/WxH/`, `/-/format/webp/`; thumbnails/blur placeholders from `thb.tildacdn.com` (ignore); optimized webp via `optim.tildacdn.com`. Hotlinking originals works (HTTP 200) but **download and self-host** for the Vue build (Tilda may delete assets once the plan lapses).

---

## 12. Content notes for rebuild (RU home)
- About: "Торговый дом Камчатка – московское представительство рыбодобывающего и перерабатывающего холдинга Камчатки… более 25 лет… по всей России, СНГ и дальнему зарубежью… купить красную рыбу свежемороженую, красную икру оптом в Москве с нашего склада."
- Slogan: "ТД Камчатка – только самое лучшее с камчатки!"
- EN adds: "We produce genuine salmon caviar within four hours after the fish has been caught… supply to Russia, CIS countries and the EU."
- Typos: "HAASP?" (should be HACCP), "камчатки" lowercase, RU "1 млрд и 100 млн рублей", "ISO 2000" (ambiguous), EN "build a high-tech", "Ukinskiy / Ukinsky / Ukinskij" inconsistent transliteration.

---

## 13. SEO issues

**Critical / high**
1. **Staging links in footer**: `http://td-kamchatka.tilda.ws/{golec,gorbusha,keta,kijuch,moloki,…}` — 301 to prod, but `/golec` and `/moloki` → **404**. Fix targets: `/golets`, `/farsch-moloki`.
2. `robots.txt` blocks `/oferta` while it's a linked legal page; sitemap lacks it. Also lists disallowed utility pages (`/page8990669.html`, `/page9015620.html`, `/page47851717.html`, `/header`, `/footer`).
3. Junk/empty pages in sitemap: RU `/page33134832.html` ("Blank page"), `/farsh` (empty), `/supovoinabor` (duplicate of Голец); EN `/products/semi` (empty).
4. **No hreflang** between RU and EN; no `<html lang>` attribute on either (both `<html>` bare). Language switcher links to root only (no page-to-page mapping).
5. **No analytics** (no Yandex.Metrika/GA) — cannot measure leads. Add Metrika + goals for forms.
6. Duplicate content across overlapping categories: `/farsch-moloki` vs `/pfrozn`; Голец as `/golets` + `/supovoinabor`; same SKUs under multiple URLs (product URL uses first category path). Duplicate nav label "Лососевые молоки и Фарш" in both Рыба and Полуфабрикаты.
7. Trailing-slash duplicates return 200 (`/riba/`) — canonical present, no redirect.

**Medium**
8. **Product pages have empty meta description**; product titles are suffixed with a supplier ("… - Восточный Берег") instead of brand; category titles inconsistent ("… | Торговый дом Камчатка" vs "… | TD Kamchatka").
9. **Home RU title** is long/commercial but fine; EN title packed with keywords ("wholesale wild salmon and russian caviar (red caviar, salmon roe)").
10. No structured data (Organization, LocalBusiness ×3, Product, BreadcrumbList, FAQ).
11. All catalog content is **loaded via JS from Tilda Store API** (client-rendered) — product cards are not in static HTML (SEO + SSR needed for redesign). Hubs (`/riba`, `/ikra`, `/pf`) also load via API.
12. Headings: home has only an H1 (hero) — all section titles are non-semantic (`div`/`span`); no H2–H6. Category pages use `<h1 class='tn-atom'>` in Zero blocks.
13. Images: 5–6 `alt=""` on home; no alt on product/partner images; no image dimension attributes; JPG up to 470 KB, PNG logos (113 KB, 155 KB).
14. EN favicon = Tilda default; OG image = same TUL05732.jpg on both sites and not localized; no Twitter card tags.
15. EN: no legal pages/cookie banner (GDPR risk for EU claims); phone mismatch & broken tel link (§4).
16. Cookie banner exists only on RU.
17. Default Tilda 404 page with Tilda branding.
18. Product URL slugs transliterated and truncated (`…-sort`, `…-s-do-18-kg`) — brittle; EN products under mixed paths.

**Low**
19. Anchors: nav "О КОМПАНИИ" → `/#about` (hash only); on subpages loads whole home.
20. Phone "+7 (495) 128 97 99" in nav shows split across lines in snapshot (`128 97` / `99`) — wrap issue; mobile "En" label differs ("En" vs "EN").
21. DDoS-Guard challenge may block bots/curl without UA (EN returned 403 to plain curl) — verify crawler access (Googlebot/Yandex).

---

## 14. Redesign recommendations (Vue)

- **IA**: Home · Catalog (Рыба / Икра / Полуфабрикаты → species/sub-categories) · Product detail · Partners/Producers · Contacts · Price request · Legal (4 pages) · EN mirror with hreflang.
- Normalize categories: merge `/pfrozn`+`/farsch-moloki`, drop `/supovoinabor`, `/farsh` (or populate), remove blank page.
- **Data model** from `catalog.json`: `{ id, slug, category, species, form(block|IQF), size, producer, packaging, images[], price|null }` — prepare i18n (RU/EN) with unified contacts.
- **Forms**: contact (email, name, phone, message, consent), price list (email + consent), per-SKU quote. Backend (email/CRM/Telegram bot) + captcha (Yandex SmartCaptcha).
- **Contacts source of truth**: confirm ZIPs (Moscow 111673 vs 121357; Vladivostok 690077 vs 690012) and the 499 290-75-37 number with client.
- **Assets**: request vector logo, individual partner logos, hero video/photos; self-host current images (list in `media-urls.txt`).
- **Colors/typography tokens**: `--c-primary:#052555; --c-header:#f2f8fd; --c-black:#000; --c-white:#fff;` Font FuturaPT (licensed? verify) → consider Jost/Futura-like web font.
- Add analytics, JSON-LD (Organization + 3 LocalBusiness + Product), SSR/SSG (Nuxt) for crawlability, redirects from all legacy URLs (esp. `/golets`, `/riba`, `/tproduct/...`).
