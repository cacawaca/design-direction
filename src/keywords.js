// Words that speak for or against a direction. `subject` counts 3, `mood` 2, `against` -4.
// ё is written as е. A trailing * matches any ending, which Russian needs; without it the whole word must match.
export const KEYWORDS = {
  timetable: {
    subject: 'timetable schedule* booking* bus buses train* station stations departure* deliver* courier* shipping transport* opening-hours conference* agenda status programme расписани* распорядок запись записи записаться автобус* поезд* электричк* вокзал* достав* курьер* транспорт* бронирован* статус* мероприят* конференц*',
    mood: 'fast quick* clear practical urgent быстр* понятн* срочн* практичн*',
    against: 'luxury atmospher* dreamy роскош* атмосферн*',
  },
  ledger: {
    subject: 'accounting accountant* invoice* tax taxes budget* ledger bank* finance* fintech payroll expense* pricing бухгалт* счет* налог* бюджет* банк* финанс* зарплат* расход* смет*',
    mood: 'trust* exact precise serious sober надежн* точн* серьезн* строг*',
    against: 'playful kids children fun детск* весел* игрив*',
  },
  'field-guide': {
    subject: 'nature botan* plant* garden* bird* museum* farm* honey tea coffee species insect* mushroom* flower* природ* ботаник* растен* сад садов* птиц* музе* ферм* мед чай кофе гриб* цветы цветочн* насеком*',
    mood: 'curious educational natural careful познавательн* натуральн* естественн*',
    against: 'software saas neon неон*',
  },
  'workshop-manual': {
    subject: 'hardware tool* repair* spare parts* machine* install* assembl* industrial manufactur* factory engineer* mechanic* cli sdk ремонт* запчаст* инструмент* станок станк* монтаж* сборк* завод* производств* инженер* механик* автосервис* мастерск*',
    mood: 'technical rugged robust practical sturdy техническ* прочн* практичн* основательн*',
    against: 'gentle delicate romantic нежн* романтич*',
  },
  'one-word-poster': {
    subject: 'concert* launch* festival* agency campaign* countdown premiere* party announcement концерт* запуск* фестивал* агентств* кампани* премьер* вечеринк* анонс* афиш*',
    mood: 'bold loud daring striking provocative смел* громк* дерзк* ярк* броск*',
    against: 'calm dashboard* form forms спокойн* форма анкет*',
  },
  darkroom: {
    subject: 'photo* film* cinema* movie* gallery portfolio* architect* director* фото* кино* фильм* галере* портфолио архитект* режиссер* съемк*',
    mood: 'dark moody cinematic visual темн* кинематографич* визуальн*',
    against: 'kids children text-heavy light детск* светл*',
  },
  teletext: {
    subject: 'game* gaming retro hackathon* radio pixel* arcade* hobby 404 игра игры игру игре игров* ретро хакатон* радио пиксел* хобби аркад*',
    mood: 'funny nerdy weird ironic quirky смешн* гик* странн* ироничн*',
    against: 'health medical bank* finance* serious elderly медицин* банк* финанс* серьезн* пожил*',
  },
  'two-ink-menu': {
    subject: 'restaurant* menu* wine* wedding* hotel* theatre* theater* invitation* bistro cafe café bar bakery ресторан* меню вино вина вин винн* свадьб* свадеб* отел* гостиниц* театр* приглашен* кафе кофейн* бистро пекарн* бар',
    mood: 'elegant intimate classic festive refined элегантн* камерн* классическ* праздничн* изысканн* уютн*',
    against: 'marketplace catalog* filter* маркетплейс* каталог* фильтр*',
  },
  'wooden-blocks': {
    subject: 'kid kids child children* toy* kindergarten* playground* family toddler* дети детей детям детск* ребен* малыш* игрушк* садик* дошкольн* семья семьи семей*',
    mood: 'playful fun cheerful joyful весел* игрив* радостн* озорн*',
    against: 'serious luxury corporate b2b серьезн* роскош* корпоратив*',
  },
  'quiet-clinic': {
    subject: 'clinic* health* medical doctor* dentist* therap* patient* insurance elderly care hospital* psycholog* клиник* здоров* медицин* врач* стоматолог* терап* пациент* страхов* пожил* больниц* психолог*',
    mood: 'calm gentle reassuring kind accessible спокойн* мягк* бережн* доброжелательн* доступн*',
    against: 'loud aggressive provocative громк* агрессивн* дерзк*',
  },
  'one-ink-index': {
    subject: 'archive* librar* index list lists directory collection* bookmarks catalog* архив* библиотек* указател* список списк* коллекци* каталог* справочник* подборк*',
    mood: 'minimal* plain simple dry strict минимал* простой простая простое простые лаконичн* строг*',
    against: 'playful emotional игрив* эмоциональн*',
  },
  'two-drum-zine': {
    subject: 'zine* communit* music* band bands indie independent newsletter* student* activis* culture* record-label зин зина зины сообществ* музык* независим* рассылк* студен* активис* культур* лейбл*',
    mood: 'handmade raw friendly warm rebellious самодельн* живой живое дружелюбн* бунтарск* тепл*',
    against: 'corporate enterprise bank* корпоратив* банк*',
  },
  'night-instrument': {
    subject: 'monitor* metric* telemetry science* scientif* weather energy sensor* analytics dashboard* observability audio server* мониторинг* метрик* телеметри* наук* научн* погод* энергия энергии энергет* датчик* аналитик* дашборд* сервер* наблюден*',
    mood: 'dark precise technical focused темн* точн* техническ*',
    against: 'wedding* kids children restaurant* свадьб* детск* ресторан*',
  },
  showroom: {
    subject: 'fashion furniture* jewel* perfume* watch watches ceramic* cloth* мода моды моду модн* мебел* ювелир* украшен* парфюм* наручн* керамик* одежд*',
    mood: 'luxury luxurious premium quiet elegant expensive minimal* роскош* премиальн* премиум тих* элегантн* дорогой дорогая дорогие минимал*',
    against: 'cheap discount* sale urgent дешев* скидк* распродаж* срочн*',
  },
  'map-room': {
    subject: 'travel* map maps tour tours hiking trail* route* city cities neighbourhood* neighborhood* property real-estate realty local place places tourism путешеств* карта карты карте картой картограф* тур туры поход* маршрут* город* район* недвижимост* квартир* местн* туризм* экскурс*',
    mood: 'outdoor adventurous exploring приключен* активн*',
    against: '',
  },
  pitch: {
    subject: 'sport* football soccer basketball tennis hockey gym* fitness tournament* league* team-ranking esports cybersport match matches athlete* club спорт* футбол* баскетбол* теннис* хокке* фитнес* турнир* лига лиги киберспорт* матч* тренировк* тренажер*',
    mood: 'energetic competitive powerful энергичн* азартн* мощн* соревнователь*',
    against: 'yoga meditation calm relax* йог* медитац* спокойн* расслаб*',
  },
  'popular-science': {
    subject: 'podcast* explain* course* learn* lesson* school* blog* science* magazine* lecture* teach* подкаст* курс* обучен* урок* школ* блог* наук* научн* журнал* лекци* учеб*',
    mood: 'curious witty retro friendly smart любопытн* остроумн* ретро умн* познавательн*',
    against: 'luxury corporate роскош* корпоратив*',
  },
  'service-desk': {
    subject: 'form forms application* government* public-service* checkout* onboarding universit* internal registration permit* форма формы анкет* заявк* заявлен* госуслуг* государствен* оформлен* университет* внутренн* регистрац*',
    mood: 'accessible clear plain simple доступн* понятн* простой простая простое простые',
    against: 'provocative luxury дерзк* роскош*',
  },
  'marked-manuscript': {
    subject: 'writer* law lawyer* legal journalis* investigat* research* essay* email* letter letters edit* text texts book* author* code-review documentation писател* юрист* юридическ* право права правов* журналист* расследован* исследован* эссе письмо письма писем редактор* текст* книг* автор* документац*',
    mood: 'thoughtful intellectual serious literary вдумчив* интеллектуальн* серьезн* литературн*',
    against: '',
  },
  'control-desk': {
    subject: 'editor* admin* settings configurator* console software crm erp tool* video-editing audio daw backoffice редактор* админк* админ* настройк* конфигуратор* консол* программ* панел*',
    mood: 'dense efficient professional functional плотн* эффективн* профессиональн* функциональн*',
    against: 'landing* лендинг*',
  },
};
