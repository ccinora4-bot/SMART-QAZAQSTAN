

// ==========================================
// SMART QAZAQSTAN — MAIN JAVASCRIPT
// KK / RU / EN
// ==========================================

// 1. TRANSLATIONS

const translations = {
  kk: {
    navHome:"Басты бет", navExplore:"Бағыттар", navPlanner:"Маршрут",
    navMap:"Карта", navServices:"Мүмкіндіктер", navHelp:"Көмек",
    heroEyebrow:"ҚАЗАҚСТАН • ЖАҢА КӨЗҚАРАС",
    heroTitle:"Қазақстанды<br><span>жаңа қырынан</span><br>таныңыз",
    heroText:"Бір платформа. Шексіз бағыттар. Ақылды саяхат.",
    heroButton:"Саяхатты бастау",
    introEyebrow:"БІЗДІҢ ЖОБА",
    introTitle:"Туризмнің <span>цифрлық болашағы</span>",
    introText:"SMART QAZAQSTAN — Қазақстанның туристік әлеуетін заманауи цифрлық технологиялар арқылы таныстыратын бірыңғай платформа. Мұнда саяхат бағытын таңдауға, картадан орындарды табуға және сапарды жоспарлауға болады.",
    exploreEyebrow:"БІР ЕЛ — КӨП МҮМКІНДІК",
    exploreTitle:"Қазақстанды <span>зерттеңіз</span>",
    exploreText:"Өзіңізге ұнайтын бағытты таңдаңыз.",
    filterAll:"Барлығы", filterCity:"Қалалық",
    filterNature:"Табиғи", filterCulture:"Тарихи",
    almatyText:"Таулар, қала өмірі және ерекше табиғат.",
    astanaText:"Заманауи сәулет пен мәдениет орталығы.",
    burabayText:"Көлдер, ормандар және таза ауа.",
    turkistanText:"Тарихи мұра мен рухани мәдениет.",
    mangystauText:"Ерекше ландшафттар мен кең дала.",
    discover:"Толығырақ ↗",
    plannerEyebrow:"SMART PLANNING",
    plannerTitle:"Саяхатыңызды <span>жоспарлаңыз</span>",
    plannerText:"Бірнеше параметрді таңдаңыз — платформа сізге саяхат жоспарын ұсынады.",
    choosePlace:"Бағытты таңдаңыз", tripDays:"Сапар ұзақтығы",
    tripInterest:"Саяхат түрі", interestNature:"Табиғат",
    interestCulture:"Мәдениет", interestCity:"Қала",
    generatePlan:"Маршрут құру",
    mapTitle:"Қазақстан <span>картасы</span>",
    mapText:"Бес туристік бағыттың орналасуын картадан қараңыз.",
    servicesEyebrow:"DIGITAL EXPERIENCE",
    servicesTitle:"Ақылды <span>мүмкіндіктер</span>",
    guideText:"Туристік орындар туралы ақпарат пен QR-код.",
    passportText:"Саяхаттарыңызға цифрлық белгілер жинаңыз.",
    monitoringText:"Әлем елдеріндегі ақылды туризмді салыстыру.",
    ecoText:"Табиғи бағыттар және жауапты саяхат.",
    weatherText:"Туристік қалалардағы ауа райын тексеру.",
    budgetText:"Сапар шығындарын есептеу.",
    virtualText:"Қазақстанның көрікті жерлерін виртуалды көру.",
    communityText:"Саяхатшылардың пікірлері мен ұсыныстары.",
    helpText:"Туристерге арналған пайдалы ақпарат.",
    openService:"Ашу ↗",
    guideTitle:"Цифрлық <span>гид</span>",
    guideChoose:"Бағытты таңдаңыз",
    listenGuide:"Аудиогидті тыңдау",
    passportTitle:"Сіздің саяхат <span>паспортыңыз</span>",
    passportLead:"Барған бағыттарыңызды белгілеп, жеке коллекцияңызды жинаңыз.",
    resetPassport:"Паспортты тазалау",
    monitoringTitle:"Әлемдік <span>тәжірибе</span>",
    monitoringLead:"Ақылды туризм бағытындағы бес елдің технологиялық мысалдары.",
    countryLabel:"Ел", exampleLabel:"Мысал",
    kazExample:"Цифрлық туристік сервистер",
    chinaExample:"Мобильді төлемдер және цифрлық платформалар",
    spainExample:"Ақылды туристік бағыттар",
    koreaExample:"Цифрлық қалалық сервистер",
    singaporeExample:"Smart Nation технологиялары",
    monitoringNote:"Бұл — технологиялық мысалдар кестесі, ресми рейтинг немесе сандық көрсеткіштер емес.",
    ecoTitle:"Табиғатты <span>аялайық</span>",
    ecoSubtitle:"Жауапты саяхат — ортақ міндет",
    ecoDescription:"Табиғи аумақтарды таза сақтау, белгіленген маршруттармен жүру және қоршаған ортаға зиян келтірмеу — экотуризмнің негізгі қағидалары.",
    ecoTip1:"Қоқысты табиғатта қалдырмаңыз.",
    ecoTip2:"Өсімдіктер мен жануарларға зиян келтірмеңіз.",
    ecoTip3:"Белгіленген туристік соқпақтарды пайдаланыңыз.",
    weatherTitle:"Саяхат алдындағы <span>ауа райы</span>",
    weatherChoose:"Қаланы таңдаңыз",
    checkWeather:"Ауа райын тексеру",
    budgetTitle:"Сапар <span>бюджеті</span>",
    peopleCount:"Адам саны", daysCount:"Күн саны",
    transportCost:"Көлік шығыны (₸)",
    hotelCost:"Тұру (₸ / адам / күн)",
    foodCost:"Тамақ (₸ / адам / күн)",
    activityCost:"Экскурсия (₸ / адам)",
    calculateBudget:"Есептеу",
    virtualTitle:"Қазақстанға <span>виртуалды саяхат</span>",
    virtualLead:"Қазақстанның көрікті жерлеріне виртуалды саяхат жасаңыз.",
    communityTitle:"Саяхатшылар <span>пікірі</span>",
    yourName:"Есіміңіз", yourReview:"Пікіріңіз",
    addReview:"Пікір қалдыру",
    reviewNote:"Пікірлер осы браузерде ғана сақталады және жария түрде жіберілмейді.",
    helpTitle:"Саяхатшыға <span>көмек</span>",
    helpEmergency:"Төтенше жағдай",
    helpDocuments:"Құжаттар",
    helpDocumentsText:"Жеке құжаттарыңызды және қажет брондау мәліметтерін өзіңізбен бірге ұстаңыз.",
    helpSafety:"Қауіпсіздік",
    helpSafetyText:"Сапар алдында ауа райын, маршрутты және жергілікті ережелерді тексеріңіз.",
    finalTitle:"Қазақстанды бірге <span>ашайық</span>",
    footerText:"Қазақстанның цифрлық туристік платформасы.",
    planResult:"Сіздің саяхат жоспарыңыз",
    day:"күн", stop:"Ұсынылатын орындар",
    passportVisited:"Белгіленді",
    passportNotVisited:"Әлі бармадыңыз",
    passportCount:"5 бағыттың ішінен белгіленгені",
    passportConfirm:"Осы бағытты бардым деп белгілейсіз бе?",
    passportResetConfirm:"Барлық белгілерді өшіргіңіз келе ме?",
    weatherLoading:"Ауа райы жүктелуде...",
    weatherError:"Ауа райы деректерін алу мүмкін болмады. Интернет байланысын тексеріңіз.",
    feelsLike:"Сезіледі", humidity:"Ылғалдылық",
    wind:"Жел жылдамдығы", weatherNow:"Қазіргі ауа райы",
    weatherClear:"Ашық", weatherCloud:"Бұлтты",
    weatherRain:"Жаңбыр", weatherSnow:"Қар",
    weatherStorm:"Найзағай", weatherFog:"Тұман",
    budgetTotal:"Жалпы шығын", budgetPerson:"Бір адамға",
    budgetInvalid:"Барлық мән нөлден үлкен немесе оған тең болуы керек.",
    reviewEmpty:"Әзірге пікір жоқ. Алғашқы пікірді сіз қалдырыңыз!",
    reviewInvalid:"Есім мен пікірді толтырыңыз.",
    reviewSaved:"Пікір осы браузерде сақталды.",
    guideAudioUnavailable:"Бұл браузерде аудиогид қолжетімсіз.",
    guideTextAudio:"Қазақстанның туристік бағыты",
    destinationDetails:"Бағыт туралы",
    almatyDetail:"Алматы — Іле Алатауының бөктерінде орналасқан туристік орталық. Қалада Медеу, Шымбұлақ және Көктөбе сияқты танымал орындар бар.",
    astanaDetail:"Астана — Қазақстанның елордасы. Қала заманауи сәулетімен, Бәйтерек монументімен және EXPO аумағымен танымал.",
    burabayDetail:"Бурабай — көлдерімен, қарағайлы ормандарымен және көркем жартастарымен танымал табиғи демалыс аймағы.",
    turkistanDetail:"Түркістан — Қазақстанның тарихи және рухани орталықтарының бірі. Қаланың басты ескерткіші — Қожа Ахмет Ясауи кесенесі.",
    mangystauDetail:"Маңғыстау — Бозжыра шатқалы, Шерқала тауы және жерасты мешіттерімен танымал ерекше өңір."
  },

  ru: {
    navHome:"Главная", navExplore:"Направления",
    navPlanner:"Маршрут", navMap:"Карта",
    navServices:"Возможности", navHelp:"Помощь",
    heroEyebrow:"КАЗАХСТАН • НОВЫЙ ВЗГЛЯД",
    heroTitle:"Откройте<br><span>Казахстан</span><br>по-новому",
    heroText:"Одна платформа. Множество направлений. Умные путешествия.",
    heroButton:"Начать путешествие",
    introEyebrow:"О ПРОЕКТЕ",
    introTitle:"Цифровое <span>будущее туризма</span>",
    introText:"SMART QAZAQSTAN — единая платформа, представляющая туристический потенциал Казахстана с помощью современных цифровых технологий. Здесь можно выбрать направление, найти интересные места на карте и спланировать поездку.",
    exploreEyebrow:"ОДНА СТРАНА — МНОГО ВОЗМОЖНОСТЕЙ",
    exploreTitle:"Исследуйте <span>Казахстан</span>",
    exploreText:"Выберите направление по душе.",
    filterAll:"Все", filterCity:"Городской",
    filterNature:"Природа", filterCulture:"История",
    almatyText:"Горы, городская жизнь и удивительная природа.",
    astanaText:"Центр современной архитектуры и культуры.",
    burabayText:"Озёра, леса и чистый воздух.",
    turkistanText:"Историческое наследие и духовная культура.",
    mangystauText:"Необычные ландшафты и бескрайние просторы.",
    discover:"Подробнее ↗",
    plannerEyebrow:"УМНОЕ ПЛАНИРОВАНИЕ",
    plannerTitle:"Планируйте <span>путешествие</span>",
    plannerText:"Выберите несколько параметров — платформа предложит план поездки.",
    choosePlace:"Выберите направление",
    tripDays:"Продолжительность",
    tripInterest:"Тип путешествия",
    interestNature:"Природа", interestCulture:"Культура",
    interestCity:"Город", generatePlan:"Создать маршрут",
    mapTitle:"Карта <span>Казахстана</span>",
    mapText:"Посмотрите расположение пяти туристических направлений.",
    servicesEyebrow:"ЦИФРОВЫЕ ВОЗМОЖНОСТИ",
    servicesTitle:"Умные <span>сервисы</span>",
    guideText:"Информация о туристических местах и QR-коды.",
    passportText:"Собирайте цифровые отметки о путешествиях.",
    monitoringText:"Сравнение умного туризма в разных странах.",
    ecoText:"Природные направления и ответственные путешествия.",
    weatherText:"Проверка погоды в туристических городах.",
    budgetText:"Расчёт расходов на поездку.",
    virtualText:"Виртуальное знакомство с достопримечательностями Казахстана.",
    communityText:"Отзывы и рекомендации путешественников.",
    helpText:"Полезная информация для туристов.",
    openService:"Открыть ↗",
    guideTitle:"Цифровой <span>гид</span>",
    guideChoose:"Выберите направление",
    listenGuide:"Прослушать аудиогид",
    passportTitle:"Ваш туристический <span>паспорт</span>",
    passportLead:"Отмечайте посещённые направления и собирайте свою коллекцию.",
    resetPassport:"Очистить паспорт",
    monitoringTitle:"Мировой <span>опыт</span>",
    monitoringLead:"Технологические примеры пяти стран в сфере умного туризма.",
    countryLabel:"Страна", exampleLabel:"Пример",
    kazExample:"Цифровые туристические сервисы",
    chinaExample:"Мобильные платежи и цифровые платформы",
    spainExample:"Умные туристические направления",
    koreaExample:"Цифровые городские сервисы",
    singaporeExample:"Технологии Smart Nation",
    monitoringNote:"Это таблица технологических примеров, а не официальный рейтинг или набор статистических показателей.",
    ecoTitle:"Сохраним <span>природу</span>",
    ecoSubtitle:"Ответственные путешествия — наша общая задача",
    ecoDescription:"Сохранение чистоты природных территорий, движение по обозначенным маршрутам и бережное отношение к окружающей среде — основные принципы экотуризма.",
    ecoTip1:"Не оставляйте мусор на природе.",
    ecoTip2:"Не вредите растениям и животным.",
    ecoTip3:"Пользуйтесь обозначенными туристическими тропами.",
    weatherTitle:"Погода перед <span>путешествием</span>",
    weatherChoose:"Выберите город",
    checkWeather:"Проверить погоду",
    budgetTitle:"Бюджет <span>поездки</span>",
    peopleCount:"Количество человек",
    daysCount:"Количество дней",
    transportCost:"Транспорт (₸)",
    hotelCost:"Проживание (₸ / чел. / день)",
    foodCost:"Питание (₸ / чел. / день)",
    activityCost:"Экскурсии (₸ / чел.)",
    calculateBudget:"Рассчитать",
    virtualTitle:"Виртуальное <span>путешествие по Казахстану</span>",
    virtualLead:"Пейзажи природы и городов Казахстана.",
    communityTitle:"Отзывы <span>путешественников</span>",
    yourName:"Ваше имя", yourReview:"Ваш отзыв",
    addReview:"Оставить отзыв",
    reviewNote:"Отзывы сохраняются только в этом браузере и не отправляются публично.",
    helpTitle:"Помощь <span>туристам</span>",
    helpEmergency:"Экстренная помощь",
    helpDocuments:"Документы",
    helpDocumentsText:"Держите при себе документы и необходимые данные бронирования.",
    helpSafety:"Безопасность",
    helpSafetyText:"Перед поездкой проверьте погоду, маршрут и местные правила.",
    finalTitle:"Откроем Казахстан <span>вместе</span>",
    footerText:"Цифровая туристическая платформа Казахстана.",
    planResult:"Ваш план путешествия",
    day:"дн.", stop:"Рекомендуемые места",
    passportVisited:"Посещено",
    passportNotVisited:"Ещё не посещено",
    passportCount:"Отмечено из 5 направлений",
    passportConfirm:"Отметить это направление как посещённое?",
    passportResetConfirm:"Удалить все отметки?",
    weatherLoading:"Загружаем погоду...",
    weatherError:"Не удалось получить данные о погоде. Проверьте подключение к интернету.",
    feelsLike:"Ощущается как", humidity:"Влажность",
    wind:"Скорость ветра", weatherNow:"Текущая погода",
    weatherClear:"Ясно", weatherCloud:"Облачно",
    weatherRain:"Дождь", weatherSnow:"Снег",
    weatherStorm:"Гроза", weatherFog:"Туман",
    budgetTotal:"Общие расходы", budgetPerson:"На одного человека",
    budgetInvalid:"Все значения должны быть равны нулю или больше.",
    reviewEmpty:"Пока отзывов нет. Оставьте первый!",
    reviewInvalid:"Заполните имя и отзыв.",
    reviewSaved:"Отзыв сохранён в этом браузере.",
    guideAudioUnavailable:"Аудиогид недоступен в этом браузере.",
    guideTextAudio:"Туристическое направление Казахстана",
    destinationDetails:"О направлении",
    almatyDetail:"Алматы — крупный культурный и туристический центр у подножия Заилийского Алатау. Среди известных мест — Кок-Тобе, Медеу и Шымбулак.",
    astanaDetail:"Астана — столица Казахстана. Город известен современной архитектурой, монументом Байтерек и территорией EXPO.",
    burabayDetail:"Бурабай — природная зона отдыха в Акмолинской области. Он известен озёрами, сосновыми лесами и живописными скалами.",
    turkistanDetail:"Туркестан — один из исторических и духовных центров Казахстана. Главная достопримечательность — мавзолей Ходжи Ахмеда Ясави.",
    mangystauDetail:"Мангистау — регион с необычным рельефом. Туристов привлекают урочище Бозжыра, гора Шеркала и подземные мечети."
  },

  en: {
    navHome:"Home", navExplore:"Destinations",
    navPlanner:"Planner", navMap:"Map",
    navServices:"Services", navHelp:"Help",
    heroEyebrow:"KAZAKHSTAN • A NEW PERSPECTIVE",
    heroTitle:"Discover<br><span>Kazakhstan</span><br>in a new way",
    heroText:"One platform. Endless destinations. Smarter travel.",
    heroButton:"Start exploring",
    introEyebrow:"ABOUT THE PROJECT",
    introTitle:"The <span>digital future</span> of tourism",
    introText:"SMART QAZAQSTAN is a unified platform presenting Kazakhstan's tourism potential through modern digital technologies. Visitors can choose destinations, discover places on the map and plan their trips.",
    exploreEyebrow:"ONE COUNTRY — MANY POSSIBILITIES",
    exploreTitle:"Explore <span>Kazakhstan</span>",
    exploreText:"Choose a destination that inspires you.",
    filterAll:"All", filterCity:"City",
    filterNature:"Nature", filterCulture:"Culture",
    almatyText:"Mountains, city life and remarkable nature.",
    astanaText:"A centre of modern architecture and culture.",
    burabayText:"Lakes, forests and fresh air.",
    turkistanText:"Historical heritage and spiritual culture.",
    mangystauText:"Unusual landscapes and vast open spaces.",
    discover:"Discover more ↗",
    plannerEyebrow:"SMART PLANNING",
    plannerTitle:"Plan your <span>journey</span>",
    plannerText:"Choose a few preferences and the platform will suggest a trip plan.",
    choosePlace:"Choose a destination",
    tripDays:"Trip duration",
    tripInterest:"Travel style",
    interestNature:"Nature", interestCulture:"Culture",
    interestCity:"City", generatePlan:"Create itinerary",
    mapTitle:"Map of <span>Kazakhstan</span>",
    mapText:"Explore the locations of five tourist destinations.",
    servicesEyebrow:"DIGITAL EXPERIENCE",
    servicesTitle:"Smart <span>services</span>",
    guideText:"Tourist information and QR codes.",
    passportText:"Collect digital stamps for your travels.",
    monitoringText:"Compare smart tourism around the world.",
    ecoText:"Nature destinations and responsible travel.",
    weatherText:"Check the weather in tourist cities.",
    budgetText:"Calculate your travel expenses.",
    virtualText:"Explore Kazakhstan's attractions virtually.",
    communityText:"Traveller reviews and recommendations.",
    helpText:"Useful information for tourists.",
    openService:"Open ↗",
    guideTitle:"Digital <span>guide</span>",
    guideChoose:"Choose a destination",
    listenGuide:"Listen to the audio guide",
    passportTitle:"Your travel <span>passport</span>",
    passportLead:"Mark the destinations you have visited and build your collection.",
    resetPassport:"Reset passport",
    monitoringTitle:"Global <span>experience</span>",
    monitoringLead:"Technology examples from five countries in smart tourism.",
    countryLabel:"Country", exampleLabel:"Example",
    kazExample:"Digital tourism services",
    chinaExample:"Mobile payments and digital platforms",
    spainExample:"Smart tourism destinations",
    koreaExample:"Digital urban services",
    singaporeExample:"Smart Nation technologies",
    monitoringNote:"This is a table of technology examples, not an official ranking or statistical dataset.",
    ecoTitle:"Protect <span>nature</span>",
    ecoSubtitle:"Responsible travel is everyone's responsibility",
    ecoDescription:"Keeping natural areas clean, following marked routes and respecting the environment are key principles of ecotourism.",
    ecoTip1:"Do not leave litter in nature.",
    ecoTip2:"Do not harm plants or animals.",
    ecoTip3:"Use designated tourist trails.",
    weatherTitle:"Check the <span>weather</span>",
    weatherChoose:"Choose a city",
    checkWeather:"Check weather",
    budgetTitle:"Travel <span>budget</span>",
    peopleCount:"Number of people",
    daysCount:"Number of days",
    transportCost:"Transport cost (₸)",
    hotelCost:"Accommodation (₸ / person / day)",
    foodCost:"Food (₸ / person / day)",
    activityCost:"Activities (₸ / person)",
    calculateBudget:"Calculate",
    virtualTitle:"Virtual <span>Kazakhstan</span>",
    virtualLead:"Views of Kazakhstan's nature and cities.",
    communityTitle:"Traveller <span>reviews</span>",
    yourName:"Your name", yourReview:"Your review",
    addReview:"Submit review",
    reviewNote:"Reviews are stored only in this browser and are not publicly submitted.",
    helpTitle:"Tourist <span>assistance</span>",
    helpEmergency:"Emergency",
    helpDocuments:"Documents",
    helpDocumentsText:"Keep your identification and essential booking details with you.",
    helpSafety:"Safety",
    helpSafetyText:"Check the weather, route and local rules before travelling.",
    finalTitle:"Discover Kazakhstan <span>together</span>",
    footerText:"Kazakhstan's digital tourism platform.",
    planResult:"Your travel plan",
    day:"day(s)", stop:"Suggested places",
    passportVisited:"Visited",
    passportNotVisited:"Not visited yet",
    passportCount:"Marked out of 5 destinations",
    passportConfirm:"Mark this destination as visited?",
    passportResetConfirm:"Remove all passport stamps?",
    weatherLoading:"Loading weather...",
    weatherError:"Could not load weather data. Check your internet connection.",
    feelsLike:"Feels like", humidity:"Humidity",
    wind:"Wind speed", weatherNow:"Current weather",
    weatherClear:"Clear", weatherCloud:"Cloudy",
    weatherRain:"Rain", weatherSnow:"Snow",
    weatherStorm:"Thunderstorm", weatherFog:"Fog",
    budgetTotal:"Total cost", budgetPerson:"Per person",
    budgetInvalid:"All values must be zero or greater.",
    reviewEmpty:"No reviews yet. Be the first to leave one!",
    reviewInvalid:"Please enter your name and review.",
    reviewSaved:"Your review has been saved in this browser.",
    guideAudioUnavailable:"Audio guide is not available in this browser.",
    guideTextAudio:"Tourist destination in Kazakhstan",
    destinationDetails:"About this destination",
    almatyDetail:"Almaty is a major cultural and tourism centre at the foothills of the Ile Alatau mountains. Popular places include Kok-Tobe, Medeu and Shymbulak.",
    astanaDetail:"Astana is the capital of Kazakhstan. The city is known for its modern architecture, Baiterek monument and EXPO area.",
    burabayDetail:"Burabay is a natural recreation area in Akmola Region, known for its lakes, pine forests and scenic rock formations.",
    turkistanDetail:"Turkistan is one of Kazakhstan's historical and spiritual centres. Its main landmark is the Mausoleum of Khoja Ahmed Yasawi.",
    mangystauDetail:"Mangystau is known for its unusual landscapes, including Bozzhyra, Mount Sherkala and underground mosques."
  }
};


// 2. DESTINATIONS

const destinations = {
  almaty: {
    name: { kk:"Алматы", ru:"Алматы", en:"Almaty" },
    lat:43.2383, lon:76.9455,
    places:["Медеу","Шымбұлақ","Көктөбе"],
    details:"almatyDetail"
  },
  astana: {
    name: { kk:"Астана", ru:"Астана", en:"Astana" },
    lat:51.1694, lon:71.4491,
    places:["Бәйтерек","EXPO аумағы","Хазрет Сұлтан мешіті"],
    details:"astanaDetail"
  },
  burabay: {
    name: { kk:"Бурабай", ru:"Бурабай", en:"Burabay" },
    lat:53.0833, lon:70.3000,
    places:["Бурабай көлі","Жұмбақтас","Оқжетпес"],
    details:"burabayDetail"
  },
  turkistan: {
    name: { kk:"Түркістан", ru:"Туркестан", en:"Turkistan" },
    lat:43.2973, lon:68.2518,
    places:["Қожа Ахмет Ясауи кесенесі","Керуен-Сарай","Рабия Сұлтан Бегім кесенесі"],
    details:"turkistanDetail"
  },
  mangystau: {
    name: { kk:"Маңғыстау", ru:"Мангистау", en:"Mangystau" },
    lat:43.6500, lon:54.0000,
    places:["Бозжыра","Шерқала","Бекет ата жерасты мешіті"],
    details:"mangystauDetail"
  }
};


// 3. ROUTE PLACES

const routePlaces = {
  almaty: {
    nature:["Медеу","Шымбұлақ","Үлкен Алматы көлі"],
    culture:["Орталық музей","Көктөбе","Панфилов саябағы"],
    city:["Көктөбе","Арбат","Республика алаңы"]
  },
  astana: {
    nature:["Ботаникалық бақ","Есіл жағалауы","Жасыл белдеу"],
    culture:["Ұлттық музей","Хазрет Сұлтан мешіті","Бәйтерек"],
    city:["Бәйтерек","EXPO","Нұржол бульвары"]
  },
  burabay: {
    nature:["Бурабай көлі","Жұмбақтас","Оқжетпес"],
    culture:["Абылай хан алаңы","Бурабай музейі","Оқжетпес"],
    city:["Курорт аймағы","Көл жағалауы","Абылай хан алаңы"]
  },
  turkistan: {
    nature:["Қаратау бөктері","Қала маңы табиғаты","Саябақтар"],
    culture:["Ясауи кесенесі","Керуен-Сарай","Тарихи музей"],
    city:["Керуен-Сарай","Ясауи кесенесі","Қала орталығы"]
  },
  mangystau: {
    nature:["Бозжыра","Шерқала","Торыш алқабы"],
    culture:["Бекет ата","Шопан ата","Шерқала"],
    city:["Ақтау жағалауы","Ақтау қаласы","Каспий теңізі жағалауы"]
  }
};


// 4. DESTINATION DETAILS

const destinationContent = {
  almaty: {
    kk:[
      "Алматы — Қазақстанның оңтүстік-шығысындағы ірі мәдени және туристік орталық. Қала Іле Алатауының бөктерінде орналасқан.",
      "1929 жылдан 1997 жылға дейін Алматы Қазақстанның астанасы болды. Қала тарихы ежелгі сауда және мәдени байланыстармен байланысты.",
      "Негізгі көрікті жерлері: Медеу, Шымбұлақ, Көктөбе, Панфилов саябағы және Үлкен Алматы көлі.",
      "Алматыда тау, экологиялық, спорттық, мәдени және гастрономиялық туризм дамыған.",
      "Алматы атауы алмамен байланысты. Қала алма өсіру дәстүрімен танымал."
    ],
    ru:[
      "Алматы — крупный культурный и туристический центр на юго-востоке Казахстана у подножия Заилийского Алатау.",
      "С 1929 по 1997 год Алматы был столицей Казахстана. История региона связана с древними торговыми и культурными маршрутами.",
      "Главные достопримечательности: Медеу, Шымбулак, Кок-Тобе, парк Панфиловцев и Большое Алматинское озеро.",
      "В Алматы развиты горный, экологический, спортивный, культурный и гастрономический туризм.",
      "Название Алматы связано с яблоками. Город и его окрестности известны традициями выращивания яблок."
    ],
    en:[
      "Almaty is a major cultural and tourism centre in south-eastern Kazakhstan, located at the foothills of the Ile Alatau mountains.",
      "Almaty served as the capital of Kazakhstan from 1929 to 1997. Its history is connected with ancient trade and cultural routes.",
      "Main attractions include Medeu, Shymbulak, Kok-Tobe, Panfilov Park and Big Almaty Lake.",
      "The city offers mountain, ecological, sports, cultural and food tourism.",
      "The name Almaty is associated with apples. The region is known for its apple-growing traditions."
    ]
  },

  astana: {
    kk:[
      "Астана — Қазақстан Республикасының астанасы және елдің саяси, әкімшілік әрі іскерлік орталығы. Қала Есіл өзенінің жағасында орналасқан.",
      "Қаланың тарихы 1830 жылы Ақмола бекінісінің құрылуынан басталады. 1997 жылы Қазақстанның астанасы Алматыдан Ақмолаға көшірілді.",
      "Басты көрікті орындары: Бәйтерек, Ақорда, Бейбітшілік және келісім сарайы, Хан Шатыр және Ұлттық музей.",
      "Астанада мәдени-танымдық, іскерлік, оқиғалық және сәулеттік туризм дамыған.",
      "Бәйтерек монументінің биіктігі 97 метр. Бұл көрсеткіш 1997 жылмен байланысты."
    ],
    ru:[
      "Астана — столица Казахстана, политический, административный и деловой центр страны. Город расположен на берегу реки Ишим.",
      "История города начинается с основания крепости Акмолинск в 1830 году. В 1997 году столица была перенесена из Алматы в Акмолу.",
      "Главные достопримечательности: Байтерек, Акорда, Дворец мира и согласия, Хан Шатыр и Национальный музей.",
      "В Астане развиты культурный, деловой, событийный и архитектурный туризм.",
      "Высота монумента Байтерек составляет 97 метров. Число связано с переносом столицы в 1997 году."
    ],
    en:[
      "Astana is the capital of Kazakhstan and the country's political, administrative and business centre. It is located on the Ishim River.",
      "The city's history began with the establishment of the Akmolinsk fortress in 1830. The capital was moved from Almaty in 1997.",
      "Main attractions include Baiterek, Akorda, the Palace of Peace and Reconciliation, Khan Shatyr and the National Museum.",
      "Astana offers cultural, business, event and architectural tourism.",
      "The Baiterek Monument is 97 metres tall, a number associated with the year 1997."
    ]
  },

  burabay: {
    kk:[
      "Бурабай — Ақмола облысында орналасқан танымал туристік-курорттық аймақ. Ол көлдерімен, қарағайлы ормандарымен және ерекше жартастарымен танымал.",
      "Өңір қазақ халқының мәдени мұрасымен байланысты. Бұл жерде көптеген аңыздар мен халық әңгімелері сақталған.",
      "Басты көрікті орындары: Бурабай көлі, Жұмбақтас, Оқжетпес, Көкшетау тауы және Абылай хан алаңы.",
      "Бурабайда экологиялық, сауықтыру, спорттық және отбасылық туризм дамыған.",
      "Жұмбақтас жартасы әртүрлі жағынан қарағанда басқа пішінде көрінуі мүмкін."
    ],
    ru:[
      "Бурабай — известная туристическая и курортная зона в Акмолинской области. Регион славится озёрами, сосновыми лесами и скалами.",
      "Бурабай связан с культурным наследием казахского народа. С регионом связано множество легенд и народных преданий.",
      "Главные достопримечательности: озеро Бурабай, скала Жумбактас, гора Окжетпес, Кокшетау и поляна Абылай-хана.",
      "В Бурабае развиты экологический, оздоровительный, спортивный и семейный туризм.",
      "Скала Жумбактас может выглядеть по-разному в зависимости от того, с какой стороны на неё смотреть."
    ],
    en:[
      "Burabay is a popular tourist and resort area in Akmola Region, known for its lakes, pine forests and unusual rock formations.",
      "Burabay is connected with Kazakh cultural heritage. Many local legends and folk stories are associated with the region.",
      "Main attractions include Lake Burabay, Zhumbaktas Rock, Mount Okzhetpes, Mount Kokshetau and Abylai Khan's Meadow.",
      "The region offers ecological, wellness, sports and family tourism.",
      "Zhumbaktas Rock can appear to have different shapes when viewed from different angles."
    ]
  },

  turkistan: {
    kk:[
      "Түркістан — Қазақстанның оңтүстігінде орналасқан көне тарихи қала. Орта ғасырларда қала Ясы атауымен белгілі болды.",
      "Түркістан Ұлы Жібек жолы бойындағы қалалармен байланыс орнатқан және Қазақ хандығы тарихында маңызды орын алған.",
      "Басты көрікті орындары: Қожа Ахмет Ясауи кесенесі, Әзірет Сұлтан музей-қорығы, Рабия Сұлтан Бегім кесенесі және Керуен-Сарай.",
      "Түркістанда тарихи-мәдени, діни, танымдық және отбасылық туризм бағыттары дамыған.",
      "Қожа Ахмет Ясауи кесенесі 2003 жылы ЮНЕСКО-ның Дүниежүзілік мұралар тізіміне енгізілді."
    ],
    ru:[
      "Туркестан — древний исторический город на юге Казахстана. В Средние века он был известен под названием Ясы.",
      "Туркестан поддерживал связи с городами Великого шёлкового пути и занимает важное место в истории Казахского ханства.",
      "Главные достопримечательности: мавзолей Ходжи Ахмеда Ясави, музей-заповедник «Азрет-Султан», мавзолей Рабии Султан Бегим и Керуен-Сарай.",
      "В Туркестане развиваются историко-культурный, религиозный, познавательный и семейный туризм.",
      "Мавзолей Ходжи Ахмеда Ясави включён в Список всемирного наследия ЮНЕСКО в 2003 году."
    ],
    en:[
      "Turkistan is an ancient historical city in southern Kazakhstan. In the Middle Ages, it was known as Yasy.",
      "Turkistan maintained connections with Silk Road cities and holds an important place in the history of the Kazakh Khanate.",
      "Main attractions include the Mausoleum of Khoja Ahmed Yasawi, Azret Sultan Museum-Reserve, Rabia Sultan Begim Mausoleum and Keruen-Saray.",
      "The city offers historical, cultural, religious, educational and family tourism.",
      "The Mausoleum of Khoja Ahmed Yasawi was inscribed on the UNESCO World Heritage List in 2003."
    ]
  },

  mangystau: {
    kk:[
      "Маңғыстау — Қазақстанның батысында, Каспий теңізінің шығыс жағалауында орналасқан аймақ. Ол ерекше геологиялық құрылымдарымен танымал.",
      "Маңғыстау аумағы ежелден көшпелі мәдениет пен сауда жолдарының маңызды бөлігі болған.",
      "Танымал орындары: Бозжыра шатқалы, Шерқала тауы, Торыш алқабы және Каспий теңізінің жағалауы.",
      "Маңғыстауда экологиялық, геологиялық, тарихи-танымдық және этнографиялық туризм бағыттары дамып келеді.",
      "Торыш алқабы шар тәрізді тас түзілімдерімен ерекшеленеді."
    ],
    ru:[
      "Мангистау — регион на западе Казахстана у восточного побережья Каспийского моря. Он известен необычными геологическими образованиями.",
      "Территория Мангистау издавна была связана с кочевой культурой и историческими торговыми путями.",
      "Популярные места: урочище Бозжыра, гора Шеркала, долина каменных шаров Торыш и побережье Каспийского моря.",
      "В регионе развиваются экологический, геологический, историко-познавательный и этнографический туризм.",
      "Долина Торыш известна необычными шарообразными каменными образованиями."
    ],
    en:[
      "Mangystau is a region in western Kazakhstan, along the eastern coast of the Caspian Sea. It is known for unusual geological formations.",
      "The region has long been connected with nomadic culture and historic trade routes.",
      "Popular places include Bozzhyra, Mount Sherkala, the Torysh Valley of Stone Balls and the Caspian Sea coast.",
      "Mangystau offers ecological, geological, historical and ethnographic tourism.",
      "The Torysh Valley is known for its unusual spherical stone formations."
    ]
  }
};


// 5. LANGUAGE SYSTEM

let currentLanguage = localStorage.getItem("sq-language") || "kk";
let activeDestination = null;

function t(key) {
  return translations[currentLanguage]?.[key] ??
    translations.kk[key] ?? key;
}

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "kk";

  localStorage.setItem("sq-language", currentLanguage);
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const translation = translations[currentLanguage][key];

    if (translation !== undefined) {
      element.innerHTML = translation;
    }
  });

  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) languageSelect.value = currentLanguage;

  renderPassport();
  renderReviews();
  updateGuide();

  if (activeDestination) {
    renderDestinationDetails(activeDestination, false);
  }

  const planResult = document.getElementById("planResult");
  const weatherResult = document.getElementById("weatherResult");
  const budgetResult = document.getElementById("budgetResult");

  if (planResult) planResult.innerHTML = "";
  if (weatherResult) weatherResult.innerHTML = "";
  if (budgetResult) budgetResult.innerHTML = "";
}

document.getElementById("languageSelect")?.addEventListener("change", event => {
  applyLanguage(event.target.value);
});


// 6. MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle?.addEventListener("click", () => {
  if (!mainNav) return;

  mainNav.classList.toggle("open");
  menuToggle.textContent =
    mainNav.classList.contains("open") ? "×" : "☰";
});

mainNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    if (menuToggle) menuToggle.textContent = "☰";
  });
});


// 7. DESTINATION FILTERS

const filterButtons = document.querySelectorAll(".filter-button");
const destinationCards = document.querySelectorAll(".destination-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    destinationCards.forEach(card => {
      const categories = (card.dataset.category || "").split(" ");
      card.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});


// 8. DESTINATION DETAILS

function renderDestinationDetails(key, shouldScroll = true) {
  const detail = document.getElementById("destinationDetail");
  const item = destinationContent[key];

  if (!detail || !item) return;

  activeDestination = key;

  const content = item[currentLanguage] || item.kk;

  const headings = currentLanguage === "ru"
    ? ["Общая информация", "История", "Достопримечательности", "Виды туризма", "Интересный факт"]
    : currentLanguage === "en"
      ? ["General information", "History", "Main attractions", "Types of tourism", "Did you know?"]
      : ["Жалпы мәлімет", "Тарихы", "Көрікті жерлері", "Туризм түрлері", "Қызықты дерек"];

  const title = currentLanguage === "ru"
    ? destinations[key].name.ru
    : currentLanguage === "en"
      ? destinations[key].name.en
      : destinations[key].name.kk;

  detail.innerHTML = `
    <div class="detail-content">
      <p class="eyebrow">SMART QAZAQSTAN • DESTINATION GUIDE</p>
      <h2>${title}</h2>

      <div class="detail-grid">
        ${content.slice(0, 4).map((paragraph, index) => `
          <article>
            <h3>${headings[index]}</h3>
            <p>${paragraph}</p>
          </article>
        `).join("")}
      </div>

      <div class="detail-fact">
        <strong>${headings[4]}</strong>
        <p>${content[4]}</p>
      </div>

      <button class="text-button detail-close" id="closeDestinationDetail">
        ${currentLanguage === "ru" ? "Закрыть ×" : currentLanguage === "en" ? "Close ×" : "Жабу ×"}
      </button>
    </div>
  `;

  detail.hidden = false;

  document.getElementById("closeDestinationDetail")?.addEventListener("click", () => {
    detail.hidden = true;
    activeDestination = null;
  });

  if (shouldScroll) {
    detail.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

document.querySelectorAll("[data-destination]").forEach(button => {
  button.addEventListener("click", () => {
    renderDestinationDetails(button.dataset.destination);
  });
});


// 9. SERVICE NAVIGATION

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.open);

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});


// 10. TRAVEL PLANNER

document.getElementById("generatePlan")?.addEventListener("click", () => {
  const place = document.getElementById("planPlace")?.value;
  const days = Number(document.getElementById("planDays")?.value);
  const interest = document.getElementById("planInterest")?.value;
  const result = document.getElementById("planResult");

  if (!result || !routePlaces[place] || !routePlaces[place][interest]) return;

  if (!Number.isInteger(days) || days < 1 || days > 30) {
    result.textContent = currentLanguage === "ru"
      ? "Выберите количество дней от 1 до 30."
      : currentLanguage === "en"
        ? "Choose a duration between 1 and 30 days."
        : "1 мен 30 күн аралығын таңдаңыз.";
    return;
  }

  const list = routePlaces[place][interest];
  const name = destinations[place].name[currentLanguage];

  const itinerary = Array.from({ length: days }, (_, index) => {
    const placeOfInterest = list[index % list.length];
    return `<li>${t("day")} ${index + 1}: ${placeOfInterest}</li>`;
  }).join("");

  const note = currentLanguage === "ru"
    ? "Это примерный маршрут. Перед поездкой проверьте доступность объектов и транспорт."
    : currentLanguage === "en"
      ? "Suggested itinerary. Check attraction access and transport before travelling."
      : "Бұл ұсынылатын маршрут. Сапар алдында нысандардың қолжетімділігі мен көлікті тексеріңіз.";

  result.innerHTML = `
    <h3>${t("planResult")}: ${name}</h3>
    <p>${days} ${t("day")}</p>
    <strong>${t("stop")}:</strong>
    <ul>${itinerary}</ul>
    <p class="small-note">${note}</p>
  `;
});


// 11. QR SMART GUIDE

function updateGuide() {
  const select = document.getElementById("guidePlace");
  const description = document.getElementById("guideDescription");
  const qr = document.getElementById("qrcode");

  if (!select || !description || !qr) return;

  const key = select.value;
  const item = destinations[key];

  if (!item) return;

  description.textContent = t(item.details);
  qr.innerHTML = "";

  if (window.QRCode) {
    const cityName = item.name[currentLanguage];
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cityName + " Kazakhstan")}`;

    new QRCode(qr, {
      text: url,
      width: 145,
      height: 145,
      colorDark: "#11110f",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  } else {
    qr.textContent = "QR";
  }
}

document.getElementById("guidePlace")?.addEventListener("change", updateGuide);

document.getElementById("speakGuide")?.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    alert(t("guideAudioUnavailable"));
    return;
  }

  const key = document.getElementById("guidePlace")?.value;
  const item = destinations[key];

  if (!item) return;

  window.speechSynthesis.cancel();

  const text = `${item.name[currentLanguage]}. ${t(item.details)}`;
  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = currentLanguage === "kk"
    ? "kk-KZ"
    : currentLanguage === "ru"
      ? "ru-RU"
      : "en-US";

  speech.rate = 0.9;
  window.speechSynthesis.speak(speech);
});


// 12. DIGITAL PASSPORT

const passportKey = "smartQazaqstanPassport";

function getPassport() {
  try {
    const data = JSON.parse(localStorage.getItem(passportKey)) || [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function renderPassport() {
  const grid = document.getElementById("passportGrid");
  const progress = document.getElementById("passportProgress");

  if (!grid || !progress) return;

  const visited = getPassport();

  grid.innerHTML = Object.keys(destinations).map(key => {
    const isVisited = visited.includes(key);
    const name = destinations[key].name[currentLanguage];

    return `
      <button class="passport-stamp ${isVisited ? "visited" : ""}" data-stamp="${key}">
        <span class="stamp-icon">${isVisited ? "★" : "◇"}</span>
        <strong>${name}</strong>
        <small>${isVisited ? t("passportVisited") : t("passportNotVisited")}</small>
      </button>
    `;
  }).join("");

  progress.textContent = `${t("passportCount")}: ${visited.length}/5`;

  grid.querySelectorAll("[data-stamp]").forEach(button => {
    button.addEventListener("click", () => {
      const key = button.dataset.stamp;
      const current = getPassport();

      if (current.includes(key)) {
        const updated = current.filter(item => item !== key);
        localStorage.setItem(passportKey, JSON.stringify(updated));
      } else {
        if (!confirm(t("passportConfirm"))) return;
        current.push(key);
        localStorage.setItem(passportKey, JSON.stringify(current));
      }

      renderPassport();
    });
  });
}

document.getElementById("resetPassport")?.addEventListener("click", () => {
  if (confirm(t("passportResetConfirm"))) {
    localStorage.removeItem(passportKey);
    renderPassport();
  }
});


// 13. WEATHER

const weatherCodes = {
  clear:[0, 1],
  cloud:[2, 3, 45, 48],
  rain:[51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82],
  snow:[71, 73, 75, 77, 85, 86],
  storm:[95, 96, 99]
};

function weatherDescription(code) {
  if (weatherCodes.clear.includes(code)) return t("weatherClear");
  if (weatherCodes.cloud.includes(code)) return t("weatherCloud");
  if (weatherCodes.rain.includes(code)) return t("weatherRain");
  if (weatherCodes.snow.includes(code)) return t("weatherSnow");
  if (weatherCodes.storm.includes(code)) return t("weatherStorm");
  return t("weatherFog");
}

document.getElementById("getWeather")?.addEventListener("click", async () => {
  const key = document.getElementById("weatherCity")?.value;
  const city = destinations[key];
  const result = document.getElementById("weatherResult");

  if (!city || !result) return;

  result.textContent = t("weatherLoading");

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) throw new Error("Weather request failed");

    const data = await response.json();
    const weather = data.current;

    result.innerHTML = `
      <h3>${city.name[currentLanguage]} — ${t("weatherNow")}</h3>
      <p><strong>${Math.round(weather.temperature_2m)}°C</strong> · ${weatherDescription(weather.weather_code)}</p>
      <p>${t("feelsLike")}: ${Math.round(weather.apparent_temperature)}°C</p>
      <p>${t("humidity")}: ${weather.relative_humidity_2m}%</p>
      <p>${t("wind")}: ${weather.wind_speed_10m} km/h</p>
    `;
  } catch (error) {
    result.textContent = t("weatherError");
  }
});


// 14. TRAVEL BUDGET

document.getElementById("calculateBudget")?.addEventListener("click", () => {
  const people = Number(document.getElementById("peopleCount")?.value);
  const days = Number(document.getElementById("daysCount")?.value);
  const transport = Number(document.getElementById("transportCost")?.value);
  const hotel = Number(document.getElementById("hotelCost")?.value);
  const food = Number(document.getElementById("foodCost")?.value);
  const activities = Number(document.getElementById("activityCost")?.value);

  const result = document.getElementById("budgetResult");

  if (!result) return;

  const values = [people, days, transport, hotel, food, activities];

  if (
    values.some(value => !Number.isFinite(value) || value < 0) ||
    people < 1 ||
    days < 1
  ) {
    result.textContent = t("budgetInvalid");
    return;
  }

  const total = transport + (hotel + food) * days * people + activities * people;
  const perPerson = total / people;

  result.innerHTML = `
    <h3>${t("budgetTotal")}: ${Math.round(total).toLocaleString("ru-RU")} ₸</h3>
    <p>${t("budgetPerson")}: ${Math.round(perPerson).toLocaleString("ru-RU")} ₸</p>
  `;
});


// 15. TRAVEL COMMUNITY

const reviewsKey = "smartQazaqstanReviews";

function getReviews() {
  try {
    const data = JSON.parse(localStorage.getItem(reviewsKey)) || [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#039;"
  })[character]);
}

function renderReviews() {
  const list = document.getElementById("reviewsList");

  if (!list) return;

  const reviews = getReviews();

  if (!reviews.length) {
    list.textContent = t("reviewEmpty");
    return;
  }

  list.innerHTML = reviews.map(review => `
    <article class="review-card">
      <strong>${escapeHTML(review.name)}</strong>
      <p>${escapeHTML(review.text)}</p>
    </article>
  `).join("");
}

document.getElementById("addReview")?.addEventListener("click", () => {
  const nameInput = document.getElementById("reviewName");
  const textInput = document.getElementById("reviewText");

  if (!nameInput || !textInput) return;

  const name = nameInput.value.trim();
  const text = textInput.value.trim();

  if (!name || !text) {
    alert(t("reviewInvalid"));
    return;
  }

  const reviews = getReviews();

  reviews.unshift({
    name,
    text,
    date:new Date().toISOString()
  });

  localStorage.setItem(reviewsKey, JSON.stringify(reviews.slice(0, 20)));

  nameInput.value = "";
  textInput.value = "";

  renderReviews();
  alert(t("reviewSaved"));
});


// 16. INITIALISE WEBSITE

applyLanguage(currentLanguage);
updateGuide();
renderPassport();
renderReviews();

console.log("SMART QAZAQSTAN is ready.");
