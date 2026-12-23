# design-direction

![design-direction: заставляет ИИ выбрать стиль до кода](docs/cover.svg)

**Попросите ИИ сделать страницу, и получите такую же, как у всех. Этот скилл заставляет сначала выбрать конкретное визуальное направление и только потом писать код.**

[English version](README.md)

Это скилл для Claude Code: короткий порядок работы и библиотека из двадцати направлений. К нему есть небольшая команда для поиска по библиотеке:

```console
$ npx github:cacawaca/design-direction suggest "Сайт стоматологической клиники для пожилых, спокойный"
quiet-clinic  11
  One question at a time in very readable type. The page behaves like a calm nurse, not like a brochure.
  Why:   клиники +3, стоматологической +3, пожилых +3, спокойный +2
  Fonts: Golos Text (with Cyrillic)
  Color: bg #EDF5F7  text #102F3A  accent #0A6478

Next: design-direction show quiet-clinic
```

## Установка в Claude Code

```
/plugin marketplace add cacawaca/design-direction
/plugin install design-direction@design-direction
```

Можно скопировать только сам скилл, в один проект или с `--user` сразу для всех:

```bash
npx github:cacawaca/design-direction install
```

Дальше просите страницу как обычно или наберите `/design-direction`. Перед кодом должна появиться короткая записка: направление и почему именно оно, шрифты, цвета, композиция и от чего решено отказаться. Node.js 20 или новее нужен только для команды, сам скилл это обычный текст. Скилл и библиотека написаны на английском, отвечать ассистент будет на вашем языке.

## Что делает скилл

1. Определяет предмет: с чем люди имеют дело на странице, кто они, как выглядит мир этого предмета.
2. Отбрасывает первую идею: фиолетовые градиенты, кремовый фон с антиквой, почти чёрный фон с одним кислотным цветом, карточки по три.
3. Выбирает одно смелое решение и записывает, почему.
4. Берёт отправную точку из библиотеки и подгоняет её под задачу.
5. Решает, какими будут шрифты, цвет, композиция и движение, и говорит, чего на странице не будет.
6. Проверяет результат. Например: закройте логотип, понятно ли ещё, о чём страница?

Если в проекте уже есть дизайн-система или вы сами описали желаемый вид, скилл не вмешивается.

## Библиотека

`timetable`, `ledger`, `field-guide`, `workshop-manual`, `one-word-poster`, `darkroom`, `teletext`, `two-ink-menu`, `wooden-blocks`, `quiet-clinic`, `one-ink-index`, `two-drum-zine`, `night-instrument`, `showroom`, `map-room`, `pitch`, `popular-science`, `service-desk`, `marked-manuscript`, `control-desk`

Направления отличаются устройством страницы, а не только цветом. У каждого написано, когда оно подходит и когда нет, есть шрифты, палитра, композиция, одна запоминающаяся деталь и типичные ошибки. [Все направления](skills/design-direction/references/directions.md).

- Шрифты бесплатные, с Google Fonts. Если в шрифте нет кириллицы, указана замена.
- Текст, второстепенный текст, ссылки и надписи на кнопках имеют контраст не ниже 4.5:1. Каждую пару проверяет тест.

## Команды

| Команда | Что делает |
| :- | :- |
| `suggest "<описание>"` | подбирает направления по описанию на русском или английском, `--top <n>` покажет больше |
| `list` | все направления, по строке на каждое |
| `show <id>` | одно направление целиком и палитра в виде переменных CSS |
| `install` | копирует скилл в `./.claude/skills`, с `--user` в `~/.claude/skills`, `--force` перезаписывает |

`--json` работает с первыми тремя. Коды возврата: 0 всё хорошо, 1 ни одно слово не подошло, 2 ошибка в параметрах.

## Ограничения

- `suggest` просто считает слова: +3 за предмет, +2 за настроение, -4 за слово против направления. Он показывает, что посчитал, и больше ничего не понимает. «Лендинг для SaaS» не найдёт ничего, потому что не сказано, о чём продукт.
- Направления это мнение. Не согласны, правьте файл: команда читает тот же Markdown.
- Скилл это совет модели, а не гарантия. Насколько точно она ему следует, не измерялось.
- Если все возьмут направление без изменений, оно станет новым шаблоном. Поэтому в порядке работы и есть четвёртый шаг.

Похожее: [impeccable](https://github.com/pbakaus/impeccable), гораздо более крупный набор для дизайна с командами для доработки и разбора готового интерфейса. Берите его, если нужен весь процесс. Здесь только решение до первой строки кода.

## Лицензия

<!-- family -->
## Другие инструменты

Маленькие, без зависимостей, каждый делает одно дело.

| | |
| :- | :- |
| **Экономия токенов** | [bigreads](https://github.com/cacawaca/bigreads) · [cachebreak](https://github.com/cacawaca/cachebreak) · [codeskim](https://github.com/cacawaca/codeskim) · [ctxbill](https://github.com/cacawaca/ctxbill) · [jsonslim](https://github.com/cacawaca/jsonslim) · [schemabrief](https://github.com/cacawaca/schemabrief) · [abbench](https://github.com/cacawaca/abbench) |
| **Дизайн** | [a11ypeek](https://github.com/cacawaca/a11ypeek) · [contrastfix](https://github.com/cacawaca/contrastfix) · [darkgap](https://github.com/cacawaca/darkgap) · [huekit](https://github.com/cacawaca/huekit) · [offgrid](https://github.com/cacawaca/offgrid) · [sloplook](https://github.com/cacawaca/sloplook) · [spriteproof](https://github.com/cacawaca/spriteproof) |
| **Безопасность** | [hiddenink](https://github.com/cacawaca/hiddenink) · [redactpipe](https://github.com/cacawaca/redactpipe) · [skillguard](https://github.com/cacawaca/skillguard) · [staylane](https://github.com/cacawaca/staylane) |
| **Код и агенты** | [shiftbook](https://github.com/cacawaca/shiftbook) · [agentsync](https://github.com/cacawaca/agentsync) · [diffdesk](https://github.com/cacawaca/diffdesk) · [envgap](https://github.com/cacawaca/envgap) · [ghostimport](https://github.com/cacawaca/ghostimport) · [handoff](https://github.com/cacawaca/handoff) · [lazyscan](https://github.com/cacawaca/lazyscan) · [realapi](https://github.com/cacawaca/realapi) · [truexit](https://github.com/cacawaca/truexit) · [winwise](https://github.com/cacawaca/winwise) |
| **Разработка ИИ-приложений** | [anytoken](https://github.com/cacawaca/anytoken) · [fakellm](https://github.com/cacawaca/fakellm) · [jsonmend](https://github.com/cacawaca/jsonmend) · [mcpcheck](https://github.com/cacawaca/mcpcheck) · [mdchunk](https://github.com/cacawaca/mdchunk) · [minieval](https://github.com/cacawaca/minieval) · [sturdyfetch](https://github.com/cacawaca/sturdyfetch) |
| **Тексты и данные** | [csvpeek](https://github.com/cacawaca/csvpeek) · [deslop](https://github.com/cacawaca/deslop) · [i18ngap](https://github.com/cacawaca/i18ngap) · [keepaccents](https://github.com/cacawaca/keepaccents) · [readmeproof](https://github.com/cacawaca/readmeproof) · [texttraps](https://github.com/cacawaca/texttraps) · [srtcheck](https://github.com/cacawaca/srtcheck) |
<!-- /family -->

MIT
