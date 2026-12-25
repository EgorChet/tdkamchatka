# ТД Камчатка — сайт

Vue 3 + Vite + vite-ssg (RU + EN). GitHub Pages.

```bash
npm install
node scripts/process-assets.mjs
npm run dev
npm run build
```

Данные: `src/data/site.js`, `content.js`, `products.json`.

Variables: `CUSTOM_DOMAIN`, `FORM_ENDPOINT`, `YM_ID`.

TODO: полные юртексты, координаты, сверка ZIP RU/EN, тёмный логотип для шапки на светлом фоне при необходимости.

## Запуск: поисковики, нейросети, метрики

Всё подготовлено в коде, счётчики и теги **не подключены** (появятся только после задания переменных ниже).

**Что уже сделано**
- `sitemap.xml`, `robots.txt` (на боевом домене явно разрешены ИИ-краулеры: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Yandex Additional), `llms.txt` (краткое описание для ИИ, шаблон — `scripts/llms.txt`, править при изменении фактов).
- Каждая страница: `canonical`, `hreflang` (где есть EN), Open Graph, JSON-LD (Organization/LocalBusiness, хлебные крошки, товары/списки).
- Источник визита (`utm_*`, `yclid`, реферер: Яндекс/Google/ИИ-сервисы) запоминается на время сессии и **попадает в текст заявки** и в параметры целей, чтобы видеть «Директ / кампания / ключ» по каждой заявке.
- Цели Метрики и клики по контактам — см. «Цели Метрики».

**Переменные репозитория** (Settings → Secrets and variables → Actions → Variables)

| Переменная | Что делает |
|---|---|
| `CUSTOM_DOMAIN` | боевой домен: открывает индексацию, включает `llms.txt` и разрешения для ИИ-ботов |
| `YM_ID` | номер счётчика Яндекс Метрики — подключит счётчик и цели |
| `YANDEX_VERIFICATION` | код из Яндекс Вебмастера (вставится как `<meta name="yandex-verification">`) |
| `GOOGLE_VERIFICATION` | код из Google Search Console |
| `BING_VERIFICATION` | код из Bing Webmaster Tools (понадобится и для части ИИ-поиска) |

**Порядок после переезда на домен**
1. Задать `CUSTOM_DOMAIN`, дождаться деплоя, проверить `/robots.txt`, `/sitemap.xml`, `/llms.txt`.
2. Яндекс Вебмастер: добавить сайт → код в `YANDEX_VERIFICATION` → отправить sitemap, задать регион, проверить «Качество сайта» и «Диагностику». Google Search Console и Bing — то же самое.
3. Создать счётчик Метрики → `YM_ID` → завести цели из таблицы ниже (тип «JavaScript-событие») → включить «Вебвизор» только после баннера cookies и обновления политики.
4. Яндекс Директ: привязать счётчик к кампаниям (включится автометка `yclid`). Шаблон отслеживания ссылок для объявлений:
   `utm_source=yandex&utm_medium=cpc&utm_campaign={campaign_id}&utm_content={ad_id}&utm_term={keyword}`
   Визиты из Директа смотреть в Метрике: «Источники, сводка → Директ» и «Отчёты → Источники → Метки UTM»; конверсии — по цели «Спасибо за заявку».
5. Оценка в поиске и ИИ: Вебмастер → «Поисковые запросы» и «Страницы в поиске»; Search Console → «Эффективность»; ссылки из ИИ-сервисов видны в Метрике как источник «Переходы по ссылкам на сайтах» (подтипы chatgpt.com, perplexity.ai и т.д.).

## Готовая разметка
Страницы собираются заранее, и Vue их оживляет, а не рисует второй раз (`hydration` в `src/main.js`). Исключение: `404.html`, его рисуем заново.
Данные из адреса, `sessionStorage` и размеров окна читаем только в `onMounted`, а лишние пробелы у краёв тегов и перед `<br>` не оставляем: минификатор их срежет.
Проверка: `HYDRATION_DETAILS=1 npm run build`, затем `npx vite preview`; в консоли браузера не должно быть «Hydration … mismatch».
