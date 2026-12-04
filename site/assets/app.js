'use strict';
const dictionary = {
  en: {
    navEducation:'Education',
    languageLabel:'Site language',
    educationLabel:'EDUCATION & EXPERIENCE',
    educationTitle:'Academic <em>foundation.</em>',
    educationIntro:'KBTU · 6B06102 · Computer Systems and Software. Completed coursework and ICPC achievements.',
    educationMajor:'Computer Systems and Software',
    educationMajorDesc:"Bachelor's programme at KBTU: computing systems, software engineering, algorithms and related disciplines.",
    educationSchool:'Earlier education: Lyceum No. 165.',
    educationExtra:'Outside the classroom',
    educationExtraDesc:'Competitive programming and ICPC: 2nd place at the Kazakhstan Qualifier and 4th at the quarterfinal (2026).',
    coursesTitle:'Completed courses',
    coursesCount:'21 unique courses · 23 semester entries',
    coursesNote:'Grouped by subject; Physical Education and Advanced English appear twice in the provided study record. Grades and personal identifiers are not published.',
    groupCs:'COMPUTING & SOFTWARE',
    groupMath:'MATHEMATICS & DATA',
    groupScience:'SCIENCE & PHYSICAL EDUCATION',
    groupGeneral:'LANGUAGES & HUMANITIES',
    courseRepeated:'2 entries',

    navAbout:'About',navEducation:'Education',navWork:'Work',navJourney:'Journey',navGuestbook:'Guestbook',navLogin:'Sign in',navAccount:'My space',
    status:'KBTU student · building what\'s next',eyebrow:"HELLO, WORLD. I'M LEV.",heroTitle:'I make <em>ideas</em><br>work in code<span class="orange-dot">.</span>',
    heroLead:'Competitive programming, thoughtful interfaces, and a growing obsession with machine learning. Currently learning in public and building things that matter.',
    explore:'Explore my work ↗',sayHello:'Leave a message ↗',heroBottom:'Based in Almaty, Kazakhstan',visualCaption:'always in progress',
    aboutLabel:'THE PERSON',aboutTitle:'Curious by default.<br><em>Engineer</em> by choice.',aboutLead:'I\'m Lev, a Computer Systems and Software student at KBTU. I like problems that look impossible until you find the right abstraction.',
    aboutText:'My world moves between algorithms, software products and machine learning. I enjoy understanding how systems actually work, competing in programming contests and turning rough ideas into useful experiences.',
    quickFacts:'QUICK FACTS',factUniversity:'University',factSchool:'Earlier education',factSchoolAnswer:'Lyceum No. 165',factFocus:'Focus',factInterest:'Off the clock',factAnswer:'Problem solving, games, new ideas',factMindset:'Mindset',
    workLabel:'SELECTED WORK',workTitle:'Things I <em>build.</em>',workIntro:'Experiments, competition tools and interface engineering. Still evolving, always intentional.',
    inProgress:'EXPERIMENTAL',ongoing:'ONGOING',always:'ALWAYS',project1Title:'Codeforces Rating Predictor',project1Text:'An experiment predicting whether a contestant gains or loses rating after a round, using contest history and feature engineering.',
    project2Title:'Learning Interfaces',project2Text:'User interfaces for interactive learning: thoughtful UX, responsive layouts and feedback-driven iteration.',
    project3Title:'Competitive Programming',project3Text:'Practice, contests and algorithmic problem solving. Finding elegant solutions under real time pressure.',
    journeyLabel:'THE JOURNEY',journeyTitle:'A few <em>milestones.</em>',journeyIntro:'Every result starts with curiosity and a lot of unfinished drafts.',
    milestone1Title:'2nd · ICPC Kazakhstan Qualifier',milestone1Text:'A team result that made the countless practice hours worth it.',
    milestone2Title:'4th · ICPC Quarterfinal',milestone2Text:'Another reminder that progress is made one problem at a time.',
    milestone3Title:'Studying Computer Systems and Software at KBTU',milestone3Text:'Exploring algorithms, computer systems, statistics and software engineering.',
    milestone4Title:'Toward ML & NLP engineering',milestone4Text:'Building practical skills and products where models meet real users.',
    guestbookLabel:'GUESTBOOK & CONTACT',guestbookTitle:'Say something <em>good.</em>',guestbookIntro:'Sign in to leave a public note, or write to me privately. Reading the site and guestbook never requires an account.',
    composeTitle:'Have something in mind?',composeText:'Ask a question, share an idea, or just say hello. I\'ll see private notes in my inbox.',privateCTA:'Message Lev privately',publicCTA:'Write in guestbook',
    privacyNote:'Please don\'t share sensitive personal information in public messages.',latestNotes:'From the guestbook',loadingPosts:'Loading messages…',emptyPosts:'No public notes yet. Be the first to say hello.',
    privacyLink:'Privacy',footerLine:'Personal portfolio · Projects · Contact',backToTop:'Back to top ↑',ideHelp:'Try the terminal below.',
    loginTitle:'Welcome back',loginDesc:'Sign in to post a note or contact me privately.',registerTitle:'Join the guestbook',registerDesc:'Create a simple account. Names are private; public posts only show your nickname.',
    nickname:'Nickname',firstName:'First name',lastName:'Last name',password:'Password',login:'Sign in',register:'Create account',noAccount:'New here?',hasAccount:'Already registered?',createAccount:'Create an account',signInInstead:'Sign in instead',
    composeModalTitle:'Leave a message',composeModalDesc:'A private note goes only to Lev. A guestbook post is visible to everyone.',messageType:'Who can read this?',private:'Only Lev (private)',public:'Everyone (guestbook)',message:'Your message',send:'Send message',sent:'Message saved successfully.',
    dashboardTitle:'Your space',dashboardDesc:'Your account and conversations.',accountName:'Signed in as',myMessages:'My private messages',ownerInbox:'Owner inbox',logout:'Sign out',
    viewInbox:'View messages',noPrivate:'No private messages yet.',noInbox:'No messages yet.',reply:'Reply',markRead:'Mark as read',hide:'Hide',restore:'Restore',ownerReply:'Lev replied:',pendingReply:'Awaiting a reply',
    refresh:'Refresh',save:'Save',replyPlaceholder:'Type a reply…',guestbookLoadError:'Could not load guestbook. The database may not be configured yet.',sessionError:'Account service is unavailable. Check deployment settings.',
    registerHint:'Use 3–24 Latin letters, numbers or _ in your nickname. Password: 12+ characters. No email is collected.',
    loginHint:'There is no automated password recovery in this version. Keep your password safe.',
    composeHint:'10–800 characters. Public posts appear immediately and can be moderated.',guestbookPublicLabel:'PUBLIC / EVERYONE',
    loggedOut:'You have signed out.',close:'Close',serverError:'Something went wrong. Please try again.',accountCreated:'Account created.',signedIn:'Signed in.',
    copied:'Copied',connection:'Connection',messageVisibilityPrivate:'Private',messageVisibilityPublic:'Public',unknownDate:'Recently',
  },
  ru: {
    navEducation:'Образование',
    languageLabel:'Язык сайта',
    educationLabel:'ОБРАЗОВАНИЕ И ОПЫТ',
    educationTitle:'Академическая <em>основа.</em>',
    educationIntro:'КБТУ · 6B06102 · Вычислительная техника и программное обеспечение. Пройденные предметы и участие в ICPC.',
    educationMajor:'Вычислительная техника и программное обеспечение (ВТиПО)',
    educationMajorDesc:'Бакалавриат КБТУ: вычислительные системы, разработка ПО, алгоритмы и смежные дисциплины.',
    educationSchool:'Ранее: лицей № 165.',
    educationExtra:'Вне учёбы',
    educationExtraDesc:'Спортивное программирование и ICPC: 2-е место на квалификации Казахстана и 4-е место в четвертьфинале (2026).',
    coursesTitle:'Пройденные дисциплины',
    coursesCount:'21 уникальный предмет · 23 записи по семестрам',
    coursesNote:'Предметы сгруппированы. Физкультура и английский C1 повторяются в предоставленном списке дважды. Оценки и личные идентификаторы не публикуются.',
    groupCs:'ИНФОРМАТИКА И РАЗРАБОТКА',
    groupMath:'МАТЕМАТИКА И ДАННЫЕ',
    groupScience:'ЕСТЕСТВЕННЫЕ НАУКИ И ФИЗКУЛЬТУРА',
    groupGeneral:'ЯЗЫКИ И ГУМАНИТАРНЫЕ',
    courseRepeated:'2 записи',

    navAbout:'Обо мне',navEducation:'Образование',navWork:'Проекты',navJourney:'Мой путь',navGuestbook:'Гостевая',navLogin:'Войти',navAccount:'Мой профиль',
    status:'Студент КБТУ · создаю новое',eyebrow:'HELLO, WORLD. Я ЛЕВ.',heroTitle:'Превращаю <em>идеи</em><br>в работающий код<span class="orange-dot">.</span>',
    heroLead:'Спортивное программирование, удобные интерфейсы и растущий интерес к машинному обучению. Учусь, экспериментирую и делаю вещи, которые имеют смысл.',
    explore:'Посмотреть проекты ↗',sayHello:'Написать мне ↗',heroBottom:'Алматы, Казахстан',visualCaption:'вечно в разработке',
    aboutLabel:'ОБО МНЕ',aboutTitle:'Любопытство по умолчанию.<br><em>Инженерия</em> по призванию.',aboutLead:'Я Лев, студент КБТУ по программе «Вычислительная техника и программное обеспечение». Мне нравятся задачи, которые кажутся нерешаемыми, пока не находишь правильную абстракцию.',
    aboutText:'Мои интересы — алгоритмы, программные продукты и машинное обучение. Люблю разбираться, как устроены системы, участвовать в контестах и превращать сырые идеи в полезные проекты.',
    quickFacts:'КОРОТКО',factUniversity:'Университет',factSchool:'До университета',factSchoolAnswer:'Лицей № 165',factFocus:'Направление',factInterest:'Помимо работы',factAnswer:'Задачи, игры и новые идеи',factMindset:'Принцип',
    workLabel:'ИЗБРАННЫЕ ПРОЕКТЫ',workTitle:'То, что я <em>создаю.</em>',workIntro:'Эксперименты, алгоритмы, учебные интерфейсы. Всё это постоянно развивается.',
    inProgress:'ЭКСПЕРИМЕНТ',ongoing:'В ПРОЦЕССЕ',always:'ВСЕГДА',project1Title:'Прогноз рейтинга Codeforces',project1Text:'Экспериментальная модель, которая предсказывает рост или падение рейтинга после раунда по истории выступлений и признакам участника.',
    project2Title:'Образовательные интерфейсы',project2Text:'Интерфейсы интерактивного обучения: продуманный UX, адаптивная вёрстка и постоянное улучшение по обратной связи.',
    project3Title:'Спортивное программирование',project3Text:'Алгоритмы, контесты и поиск элегантных решений в условиях жёсткого ограничения времени.',
    journeyLabel:'МОЙ ПУТЬ',journeyTitle:'Несколько <em>вех.</em>',journeyIntro:'За каждым результатом стоят любопытство и множество незаконченных черновиков.',
    milestone1Title:'2-е место · ICPC Kazakhstan Qualifier',milestone1Text:'Командный результат, ради которого стоили все часы практики.',
    milestone2Title:'4-е место · четвертьфинал ICPC',milestone2Text:'Ещё одно напоминание: прогресс складывается из решённых задач.',
    milestone3Title:'Учусь на ВТиПО в КБТУ',milestone3Text:'Алгоритмы, компьютерные системы, статистика и программная инженерия.',
    milestone4Title:'Двигаюсь к ML & NLP Engineering',milestone4Text:'Хочу разрабатывать практичные системы на стыке моделей и реальных пользователей.',
    guestbookLabel:'ГОСТЕВАЯ И СВЯЗЬ',guestbookTitle:'Напиши что-нибудь <em>хорошее.</em>',guestbookIntro:'После входа можно оставить публичную запись или написать мне лично. Читать сайт и гостевую можно без регистрации.',
    composeTitle:'Есть о чём поговорить?',composeText:'Задай вопрос, предложи идею или просто поздоровайся. Личные сообщения я увижу в своём inbox.',privateCTA:'Написать Льву лично',publicCTA:'Оставить запись всем',
    privacyNote:'Не публикуйте чувствительную личную информацию в гостевой книге.',latestNotes:'Записи посетителей',loadingPosts:'Загружаю сообщения…',emptyPosts:'Пока записей нет. Напиши первым.',
    privacyLink:'Конфиденциальность',footerLine:'Личное портфолио · Проекты · Контакты',backToTop:'Наверх ↑',ideHelp:'Попробуй команды в терминале.',
    loginTitle:'С возвращением',loginDesc:'Войди, чтобы написать в гостевую или лично мне.',registerTitle:'Присоединиться',registerDesc:'Создай аккаунт. Имя и фамилия скрыты, в гостевой показывается только никнейм.',
    nickname:'Никнейм',firstName:'Имя',lastName:'Фамилия',password:'Пароль',login:'Войти',register:'Зарегистрироваться',noAccount:'Впервые здесь?',hasAccount:'Уже есть аккаунт?',createAccount:'Зарегистрироваться',signInInstead:'Войти',
    composeModalTitle:'Отправить сообщение',composeModalDesc:'Личное сообщение увидит только Лев. Публичное — все посетители.',messageType:'Кому видно?',private:'Только Льву (лично)',public:'Всем (гостевая)',message:'Текст сообщения',send:'Отправить',sent:'Сообщение сохранено.',
    dashboardTitle:'Личный кабинет',dashboardDesc:'Аккаунт и переписка.',accountName:'Ты вошёл как',myMessages:'Мои личные сообщения',ownerInbox:'Входящие для автора',logout:'Выйти',
    viewInbox:'Смотреть сообщения',noPrivate:'Личных сообщений пока нет.',noInbox:'Сообщений пока нет.',reply:'Ответить',markRead:'Прочитано',hide:'Скрыть',restore:'Вернуть',ownerReply:'Ответ Льва:',pendingReply:'Ожидает ответа',
    refresh:'Обновить',save:'Сохранить',replyPlaceholder:'Твой ответ…',guestbookLoadError:'Не удалось загрузить гостевую. Возможно, база данных ещё не настроена.',sessionError:'Сервис аккаунтов недоступен. Проверь настройки сервера.',
    registerHint:'Ник — 3–24 латинские буквы, цифры или _. Пароль — от 12 символов. Почта не требуется.',loginHint:'В этой версии нет автоматического восстановления пароля. Сохрани его.',
    composeHint:'10–800 символов. Публичные записи появляются сразу, автор может их скрывать.',guestbookPublicLabel:'ПУБЛИЧНО / ВСЕМ',loggedOut:'Ты вышел из аккаунта.',close:'Закрыть',serverError:'Произошла ошибка. Попробуй снова.',accountCreated:'Аккаунт создан.',signedIn:'Ты вошёл.',
    copied:'Скопировано',connection:'Соединение',messageVisibilityPrivate:'Личное',messageVisibilityPublic:'Публичное',unknownDate:'Недавно',
  },
  kk: {
    navEducation:'Білім',
    languageLabel:'Сайт тілі',
    educationLabel:'БІЛІМ ЖӘНЕ ТӘЖІРИБЕ',
    educationTitle:'Білімнің <em>негізі.</em>',
    educationIntro:'ҚБТУ · 6B06102 · Есептеу техникасы және бағдарламалық қамтамасыз ету. Оқылған пәндер және ICPC жетістіктері.',
    educationMajor:'Есептеу техникасы және бағдарламалық қамтамасыз ету',
    educationMajorDesc:'ҚБТУ бакалавриаты: есептеу жүйелері, бағдарламалық қамтылым әзірлеу, алгоритмдер және байланысты пәндер.',
    educationSchool:'Алдыңғы білім: № 165 лицей.',
    educationExtra:'Сабақтан тыс',
    educationExtraDesc:'Спорттық бағдарламалау және ICPC: Қазақстан іріктеуінде 2-орын және ширек финалда 4-орын (2026).',
    coursesTitle:'Оқылған пәндер',
    coursesCount:'21 бірегей пән · семестрлер бойынша 23 жазба',
    coursesNote:'Пәндер топтастырылған. Дене шынықтыру мен C1 ағылшын тілі тізімде екі рет кездеседі. Бағалар мен жеке нөмірлер жарияланбайды.',
    groupCs:'ИНФОРМАТИКА ЖӘНЕ ӘЗІРЛЕУ',
    groupMath:'МАТЕМАТИКА ЖӘНЕ ДЕРЕКТЕР',
    groupScience:'ЖАРАТЫЛЫСТАНУ ЖӘНЕ ДЕНЕ ШЫНЫҚТЫРУ',
    groupGeneral:'ТІЛДЕР ЖӘНЕ ГУМАНИТАРЛЫҚ ПӘНДЕР',
    courseRepeated:'2 жазба',

    navAbout:'Мен туралы',navEducation:'Білім',navWork:'Жобалар',navJourney:'Жолым',navGuestbook:'Қонақ кітабы',navLogin:'Кіру',navAccount:'Профилім',
    status:'ҚБТУ студенті · жаңа дүниелер жасаймын',eyebrow:'HELLO, WORLD. МЕН ЛЕВПІН.',heroTitle:'<em>Идеяларды</em><br>кодқа айналдырамын<span class="orange-dot">.</span>',
    heroLead:'Спорттық бағдарламалау, ыңғайлы интерфейстер және машиналық оқытуға қызығушылық. Үйренемін, тәжірибе жасаймын және пайдалы жобалар құрастырамын.',
    explore:'Жобаларды көру ↗',sayHello:'Маған жазу ↗',heroBottom:'Алматы, Қазақстан',visualCaption:'әрқашан даму үстінде',
    aboutLabel:'МЕН ТУРАЛЫ',aboutTitle:'Бәрі қызығушылықтан.<br>Таңдауым — <em>инженерия.</em>',aboutLead:'Мен Левпін, ҚБТУ-да «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасында оқимын. Дұрыс шешімін тапқанша қиын көрінетін есептерді жақсы көремін.',
    aboutText:'Қызығушылықтарым — алгоритмдер, бағдарламалық өнімдер және машиналық оқыту. Жүйелердің қалай жұмыс істейтінін түсінуді, жарыстарға қатысуды және идеяларды пайдалы жобаларға айналдыруды ұнатамын.',
    quickFacts:'ҚЫСҚАША',factUniversity:'Университет',factSchool:'Алдыңғы білім',factSchoolAnswer:'№ 165 лицей',factFocus:'Бағыт',factInterest:'Бос уақытымда',factAnswer:'Есептер, ойындар, жаңа идеялар',factMindset:'Ұстаным',
    workLabel:'ТАҢДАЛҒАН ЖОБАЛАР',workTitle:'Менің <em>жобаларым.</em>',workIntro:'Тәжірибелер, алгоритмдер және оқу интерфейстері. Үнемі жетілдіріліп отырады.',
    inProgress:'ТӘЖІРИБЕ',ongoing:'ӘЗІРЛЕНУДЕ',always:'ҮНЕМІ',project1Title:'Codeforces рейтингін болжау',project1Text:'Жарыс нәтижелерінің тарихы мен ерекшеліктері арқылы қатысушы рейтингісінің өсуін немесе төмендеуін болжауға арналған модель.',
    project2Title:'Оқу интерфейстері',project2Text:'Интерактивті оқу интерфейстері: қолайлы UX, бейімделетін дизайн және кері байланыс негізінде жетілдіру.',
    project3Title:'Спорттық бағдарламалау',project3Text:'Алгоритмдер, жарыстар және уақыт шектеуінде тиімді шешімдер іздеу.',
    journeyLabel:'МЕНІҢ ЖОЛЫМ',journeyTitle:'Маңызды <em>кезеңдер.</em>',journeyIntro:'Әр жетістіктің артында қызығушылық пен көп еңбек жатыр.',
    milestone1Title:'2-орын · ICPC Kazakhstan Qualifier',milestone1Text:'Ұзақ дайындықтың нәтижесін көрсеткен командалық жетістік.',
    milestone2Title:'4-орын · ICPC ширек финалы',milestone2Text:'Әрбір шешілген есеп алға жылжуға көмектеседі.',
    milestone3Title:'ҚБТУ-да есептеу техникасы және бағдарламалық қамтамасыз ету мамандығында оқимын',milestone3Text:'Алгоритмдер, компьютерлік жүйелер, статистика және бағдарламалық инженерия.',
    milestone4Title:'ML және NLP инженериясына қарай',milestone4Text:'Модельдерді нақты пайдаланушыларға пайдалы жүйелерге айналдырғым келеді.',
    guestbookLabel:'ҚОНАҚ КІТАБЫ ЖӘНЕ БАЙЛАНЫС',guestbookTitle:'Бір жақсы <em>сөз жаз.</em>',guestbookIntro:'Кіргеннен кейін көпшілікке жазба қалдыруға немесе маған жеке хат жолдауға болады. Сайтты тіркеусіз оқуға болады.',
    composeTitle:'Айтарың бар ма?',composeText:'Сұрақ қой, идея ұсын немесе сәлем бер. Жеке хаттарды өзім ғана көремін.',privateCTA:'Левке жеке жазу',publicCTA:'Қонақ кітабына жазу',
    privacyNote:'Қонақ кітабына құпия жеке ақпаратты жазбаңыз.',latestNotes:'Қонақтардың жазбалары',loadingPosts:'Хабарламалар жүктелуде…',emptyPosts:'Әзірге жазба жоқ. Бірінші болып жаз!',
    privacyLink:'Құпиялылық',footerLine:'Жеке портфолио · Жобалар · Байланыс',backToTop:'Жоғары ↑',ideHelp:'Терминалда пәрмен енгізіп көр.',
    loginTitle:'Қайта қош келдің!',loginDesc:'Жазба немесе жеке хат қалдыру үшін кір.',registerTitle:'Қосылу',registerDesc:'Қарапайым аккаунт жаса. Есімің құпия сақталады, ал жазбада лақап ат көрінеді.',
    nickname:'Лақап ат',firstName:'Аты',lastName:'Тегі',password:'Құпиясөз',login:'Кіру',register:'Тіркелу',noAccount:'Алғаш рет келдің бе?',hasAccount:'Аккаунтың бар ма?',createAccount:'Тіркелу',signInInstead:'Кіру',
    composeModalTitle:'Хабарлама жіберу',composeModalDesc:'Жеке хатты тек Лев көреді. Ашық жазбаны барлық келуші оқиды.',messageType:'Кім көре алады?',private:'Тек Лев (жеке)',public:'Барлығы (қонақ кітабы)',message:'Хабарлама мәтіні',send:'Жіберу',sent:'Хабарлама сақталды.',
    dashboardTitle:'Жеке кабинет',dashboardDesc:'Аккаунт және хаттар.',accountName:'Сенің аккаунтың:',myMessages:'Менің жеке хаттарым',ownerInbox:'Авторға келген хаттар',logout:'Шығу',
    viewInbox:'Хаттарды көру',noPrivate:'Әзірге жеке хат жоқ.',noInbox:'Әзірге хат жоқ.',reply:'Жауап беру',markRead:'Оқылды',hide:'Жасыру',restore:'Қайтару',ownerReply:'Левтің жауабы:',pendingReply:'Жауап күтілуде',
    refresh:'Жаңарту',save:'Сақтау',replyPlaceholder:'Жауабыңды жаз…',guestbookLoadError:'Қонақ кітабын жүктеу мүмкін болмады. Дерекқор бапталмаған болуы мүмкін.',sessionError:'Аккаунт қызметі қолжетімсіз. Сервер параметрлерін тексер.',
    registerHint:'Лақап ат: 3–24 латын әрпі, сан немесе _. Құпиясөз: кемінде 12 таңба. Email қажет емес.',loginHint:'Бұл нұсқада құпиясөзді автоматты қалпына келтіру жоқ. Оны сақта.',
    composeHint:'10–800 таңба. Ашық жазбалар бірден жарияланады, автор оларды жасыра алады.',guestbookPublicLabel:'АШЫҚ / БАРЛЫҒЫНА',loggedOut:'Аккаунттан шықтың.',close:'Жабу',serverError:'Қате пайда болды. Қайталап көр.',accountCreated:'Аккаунт жасалды.',signedIn:'Кірдің.',
    copied:'Көшірілді',connection:'Байланыс',messageVisibilityPrivate:'Жеке',messageVisibilityPublic:'Ашық',unknownDate:'Жақында',
  }
};

const completedCourses = [
  {"code": "CSCI1102", "group": "cs", "labels": {"en": "Discrete Structures", "ru": "Дискретные структуры", "kk": "Дискретті құрылымдар"}, "repeat": 1},
  {"code": "CSCI2104", "group": "cs", "labels": {"en": "Databases", "ru": "Базы данных", "kk": "Деректер базасы"}, "repeat": 1},
  {"code": "CSCI2105", "group": "cs", "labels": {"en": "Algorithms and Data Structures", "ru": "Алгоритмы и структуры данных", "kk": "Алгоритмдер және деректер құрылымдары"}, "repeat": 1},
  {"code": "CSCI2106", "group": "cs", "labels": {"en": "Object-Oriented Programming and Design", "ru": "Объектно-ориентированное программирование и дизайн", "kk": "Объектіге бағытталған бағдарламалау және жобалау"}, "repeat": 1},
  {"code": "CSCI1103", "group": "cs", "labels": {"en": "Programming Principles I", "ru": "Принципы программирования I", "kk": "Бағдарламалау негіздері I"}, "repeat": 1},
  {"code": "CSCI1204", "group": "cs", "labels": {"en": "Programming Principles II", "ru": "Принципы программирования II", "kk": "Бағдарламалау негіздері II"}, "repeat": 1},
  {"code": "CSCI3114", "group": "cs", "labels": {"en": "Operating Systems and Systems Programming", "ru": "Операционные системы и системное программирование", "kk": "Операциялық жүйелер және жүйелік бағдарламалау"}, "repeat": 1},
  {"code": "INFT2205", "group": "cs", "labels": {"en": "Web Development", "ru": "Веб-разработка", "kk": "Веб-әзірлеу"}, "repeat": 1},
  {"code": "CSCI3237", "group": "cs", "labels": {"en": "Introduction to Machine Learning", "ru": "Введение в машинное обучение", "kk": "Машиналық оқытуға кіріспе"}, "repeat": 1},
  {"code": "INFT1101", "group": "cs", "labels": {"en": "Information and Communication Technologies", "ru": "Информационно-коммуникационные технологии", "kk": "Ақпараттық-коммуникациялық технологиялар"}, "repeat": 1},
  {"code": "MAT1245", "group": "math", "labels": {"en": "Calculus I", "ru": "Исчисление 1", "kk": "Математикалық талдау I"}, "repeat": 1},
  {"code": "MAT1246", "group": "math", "labels": {"en": "Calculus II", "ru": "Исчисление 2", "kk": "Математикалық талдау II"}, "repeat": 1},
  {"code": "MATH1203", "group": "math", "labels": {"en": "Linear Algebra for Engineers", "ru": "Линейная алгебра для инженеров", "kk": "Инженерлерге арналған сызықтық алгебра"}, "repeat": 1},
  {"code": "STAT2201", "group": "math", "labels": {"en": "Statistics", "ru": "Статистика", "kk": "Статистика"}, "repeat": 1},
  {"code": "FUN1105", "group": "science", "labels": {"en": "Physics I", "ru": "Физика I", "kk": "Физика I"}, "repeat": 1},
  {"code": "HUM1101", "group": "general", "labels": {"en": "History of Kazakhstan", "ru": "История Казахстана", "kk": "Қазақстан тарихы"}, "repeat": 1},
  {"code": "HUM1141", "group": "general", "labels": {"en": "Social and Political Studies (Political Science, Sociology, Cultural Studies, Psychology)", "ru": "Модуль социально-политических знаний (политология, социология, культурология, психология)", "kk": "Әлеуметтік-саяси білім модулі (саясаттану, әлеуметтану, мәдениеттану, психология)"}, "repeat": 1},
  {"code": "LAN1115", "group": "general", "labels": {"en": "General Kazakh II (A2)", "ru": "Общий казахский язык 2 (А2)", "kk": "Жалпы қазақ тілі 2 (A2)"}, "repeat": 1},
  {"code": "LAN1175", "group": "general", "labels": {"en": "General Kazakh I (A1)", "ru": "Общий казахский язык 1 (А1)", "kk": "Жалпы қазақ тілі 1 (A1)"}, "repeat": 1},
  {"code": "LAN1199", "group": "general", "labels": {"en": "English — Advanced (C1)", "ru": "Английский язык — высокий уровень (C1)", "kk": "Ағылшын тілі — жоғары деңгей (C1)"}, "repeat": 2},
  {"code": "PHE108", "group": "science", "labels": {"en": "Physical Education", "ru": "Физическая культура", "kk": "Дене шынықтыру"}, "repeat": 2},
];
function renderCompletedCourses(){
 const root=document.getElementById('completedCourseList');if(!root)return;
 root.replaceChildren();const current=language==='cpp'?'en':language;
 for(const group of ['cs','math','science','general']){
  const section=document.createElement('section');section.className='course-group';
  const title=document.createElement('h3');title.textContent=T({cs:'groupCs',math:'groupMath',science:'groupScience',general:'groupGeneral'}[group]);section.append(title);
  const list=document.createElement('ul');
  for(const course of completedCourses.filter(c=>c.group===group)){
   const li=document.createElement('li'),code=document.createElement('span'),name=document.createElement('span');
   code.className='course-code';code.textContent=course.code;
   name.className='course-name';name.textContent=course.labels[current];li.append(code,name);
   if(course.repeat>1){const note=document.createElement('span');note.className='course-repeat';note.textContent=T('courseRepeated');li.append(note)}
   list.append(li)
  }section.append(list);root.append(section)
 }
}


// Localized interface metadata, accessibility labels and server messages.
Object.assign(dictionary.en, {"metaTitle": "Lev Beloussov — Developer and Competitive Programmer", "metaDescription": "Portfolio of a KBTU Computer Systems and Software student: competitive programming, machine learning, projects and contact.", "heroLead": "My interests include competitive programming, software interfaces and machine learning. I develop projects while building practical engineering skills.", "brandLabel": "Lev Beloussov home", "navigationLabel": "Primary navigation", "menuLabel": "Toggle navigation", "portraitLabel": "Portrait of Lev Beloussov", "portraitAlt": "Lev Beloussov standing beside a painting", "interestsLabel": "Areas of interest", "tickerCP": "COMPETITIVE PROGRAMMING", "tickerML": "MACHINE LEARNING", "tickerSE": "SOFTWARE ENGINEERING", "tickerAlgorithms": "ALGORITHMS", "closeLabel": "Close dialog", "invalidRequired": "Please complete this field.", "invalidPattern": "Please enter a value in the requested format.", "invalidLength": "Please check the permitted length.", "invalidOther": "Please check this value.", "nowLabel": "NOW", "nextLabel": "NEXT", "interestTag": "Machine Learning", "cityTag": "ALMATY", "skillsTag": "CS · ALGORITHMS · ML", "modalLabel": "CONTACT", "factMindset": "Approach", "factApproach": "Continuous learning", "guestbookLoadError": "The guestbook is temporarily unavailable. Please try again later.", "sessionError": "The account service is temporarily unavailable. Please try again later.", "apiError0": "Unknown endpoint.", "apiError1": "Method not allowed.", "apiError2": "Invalid request.", "apiError3": "Nickname must contain 3–24 Latin letters, numbers or _.", "apiError4": "Please enter valid first and last names.", "apiError5": "Password must be 12–72 characters.", "apiError6": "Nickname already in use.", "apiError7": "Temporarily locked. Try again later.", "apiError8": "Invalid nickname or password.", "apiError9": "Select the message type.", "apiError10": "Write 10–800 characters.", "apiError11": "Please wait 25 seconds between messages.", "apiError12": "Invalid moderation request.", "apiError13": "Reply must be 10–800 characters.", "apiError14": "Message not found.", "apiError15": "Invalid message ID.", "apiError16": "Database connection or query failed. Contact the site owner.", "apiError17": "The site is not configured or temporarily unavailable.", "apiError18": "Security token expired. Refresh and retry.", "apiError19": "Request is too large.", "apiError20": "Invalid JSON.", "apiError21": "Please log in first.", "apiError22": "Forbidden.", "apiError23": "Too many attempts. Try again later."});
Object.assign(dictionary.ru, {"metaTitle": "Лев Белоусов — разработчик и спортивный программист", "metaDescription": "Портфолио студента ВТиПО КБТУ: спортивное программирование, машинное обучение, проекты и контакты.", "heroLead": "Мои интересы — спортивное программирование, разработка интерфейсов и машинное обучение. Работаю над проектами и развиваю практические инженерные навыки.", "brandLabel": "Главная страница Льва Белоусова", "navigationLabel": "Основная навигация", "menuLabel": "Открыть или закрыть меню", "portraitLabel": "Портрет Льва Белоусова", "portraitAlt": "Лев Белоусов рядом с картиной", "interestsLabel": "Области интересов", "tickerCP": "СПОРТИВНОЕ ПРОГРАММИРОВАНИЕ", "tickerML": "МАШИННОЕ ОБУЧЕНИЕ", "tickerSE": "ПРОГРАММНАЯ ИНЖЕНЕРИЯ", "tickerAlgorithms": "АЛГОРИТМЫ", "closeLabel": "Закрыть окно", "invalidRequired": "Заполните это поле.", "invalidPattern": "Введите значение в указанном формате.", "invalidLength": "Проверьте допустимую длину.", "invalidOther": "Проверьте введённое значение.", "nowLabel": "СЕЙЧАС", "nextLabel": "ДАЛЕЕ", "interestTag": "Машинное обучение", "cityTag": "АЛМАТЫ", "skillsTag": "ИНФОРМАТИКА · АЛГОРИТМЫ · ML", "modalLabel": "СВЯЗЬ", "factMindset": "Подход", "factApproach": "Непрерывное обучение", "guestbookLoadError": "Гостевая книга временно недоступна. Повторите попытку позже.", "sessionError": "Сервис аккаунтов временно недоступен. Повторите попытку позже.", "apiError0": "Неизвестный запрос.", "apiError1": "Метод запроса не разрешён.", "apiError2": "Некорректный запрос.", "apiError3": "Никнейм должен содержать 3–24 латинские буквы, цифры или _.", "apiError4": "Введите корректные имя и фамилию.", "apiError5": "Пароль должен содержать 12–72 символа.", "apiError6": "Этот никнейм уже занят.", "apiError7": "Вход временно заблокирован. Повторите попытку позже.", "apiError8": "Неверный никнейм или пароль.", "apiError9": "Выберите тип сообщения.", "apiError10": "Введите от 10 до 800 символов.", "apiError11": "Между сообщениями должно пройти 25 секунд.", "apiError12": "Некорректный запрос модерации.", "apiError13": "Ответ должен содержать 10–800 символов.", "apiError14": "Сообщение не найдено.", "apiError15": "Некорректный идентификатор сообщения.", "apiError16": "Сервис временно недоступен. Повторите попытку позже.", "apiError17": "Сайт временно недоступен.", "apiError18": "Срок действия токена безопасности истёк. Обновите страницу и повторите попытку.", "apiError19": "Слишком большой запрос.", "apiError20": "Некорректный формат запроса.", "apiError21": "Сначала войдите в аккаунт.", "apiError22": "Доступ запрещён.", "apiError23": "Слишком много попыток. Повторите позже."});
Object.assign(dictionary.kk, {"metaTitle": "Лев Белоусов — бағдарламалық жасақтама әзірлеушісі және спорттық бағдарламалаушы", "metaDescription": "ҚБТУ студентінің портфолиосы: спорттық бағдарламалау, машиналық оқыту, жобалар және байланыс.", "heroLead": "Қызығушылықтарым — спорттық бағдарламалау, интерфейстер әзірлеу және машиналық оқыту. Жобалар жасап, практикалық инженерлік дағдыларымды дамытамын.", "brandLabel": "Лев Белоусовтың басты беті", "navigationLabel": "Негізгі навигация", "menuLabel": "Мәзірді ашу немесе жабу", "portraitLabel": "Лев Белоусовтың портреті", "portraitAlt": "Лев Белоусов картина жанында тұр", "interestsLabel": "Қызығушылық салалары", "tickerCP": "СПОРТТЫҚ БАҒДАРЛАМАЛАУ", "tickerML": "МАШИНАЛЫҚ ОҚЫТУ", "tickerSE": "БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ", "tickerAlgorithms": "АЛГОРИТМДЕР", "closeLabel": "Терезені жабу", "invalidRequired": "Осы өрісті толтырыңыз.", "invalidPattern": "Мәнді көрсетілген пішімде енгізіңіз.", "invalidLength": "Рұқсат етілген ұзындықты тексеріңіз.", "invalidOther": "Енгізілген мәнді тексеріңіз.", "nowLabel": "ҚАЗІР", "nextLabel": "КЕЛЕСІ", "interestTag": "Машиналық оқыту", "cityTag": "АЛМАТЫ", "skillsTag": "ИНФОРМАТИКА · АЛГОРИТМДЕР · ML", "modalLabel": "БАЙЛАНЫС", "factMindset": "Тәсіл", "factApproach": "Үздіксіз оқу", "guestbookLoadError": "Қонақ кітабы уақытша қолжетімсіз. Кейінірек қайталап көріңіз.", "sessionError": "Аккаунт қызметі уақытша қолжетімсіз. Кейінірек қайталап көріңіз.", "apiError0": "Белгісіз сұрау.", "apiError1": "Сұрау әдісіне рұқсат жоқ.", "apiError2": "Жарамсыз сұрау.", "apiError3": "Лақап ат 3–24 латын әрпінен, саннан немесе _ таңбасынан тұруы керек.", "apiError4": "Аты-жөніңізді дұрыс енгізіңіз.", "apiError5": "Құпиясөз 12–72 таңбадан тұруы керек.", "apiError6": "Бұл лақап ат бос емес.", "apiError7": "Кіру уақытша бұғатталған. Кейінірек қайталап көріңіз.", "apiError8": "Лақап ат немесе құпиясөз қате.", "apiError9": "Хабарлама түрін таңдаңыз.", "apiError10": "10–800 таңба енгізіңіз.", "apiError11": "Хабарламалар арасында 25 секунд күтіңіз.", "apiError12": "Модерация сұрауы жарамсыз.", "apiError13": "Жауап 10–800 таңбадан тұруы керек.", "apiError14": "Хабарлама табылмады.", "apiError15": "Хабарлама идентификаторы жарамсыз.", "apiError16": "Қызмет уақытша қолжетімсіз. Кейінірек қайталап көріңіз.", "apiError17": "Сайт уақытша қолжетімсіз.", "apiError18": "Қауіпсіздік токенінің мерзімі аяқталды. Бетті жаңартып, қайталап көріңіз.", "apiError19": "Сұрау көлемі тым үлкен.", "apiError20": "Сұрау пішімі жарамсыз.", "apiError21": "Алдымен аккаунтқа кіріңіз.", "apiError22": "Қолжетімділікке тыйым салынған.", "apiError23": "Әрекет саны тым көп. Кейінірек қайталап көріңіз."});
const apiErrorKeys = {"Unknown endpoint.": "apiError0", "Method not allowed.": "apiError1", "Invalid request.": "apiError2", "Nickname must contain 3–24 Latin letters, numbers or _.": "apiError3", "Please enter valid first and last names.": "apiError4", "Password must be 12–72 characters.": "apiError5", "Nickname already in use.": "apiError6", "Temporarily locked. Try again later.": "apiError7", "Invalid nickname or password.": "apiError8", "Select the message type.": "apiError9", "Write 10–800 characters.": "apiError10", "Please wait 25 seconds between messages.": "apiError11", "Invalid moderation request.": "apiError12", "Reply must be 10–800 characters.": "apiError13", "Message not found.": "apiError14", "Invalid message ID.": "apiError15", "Database connection or query failed. Contact the site owner.": "apiError16", "The site is not configured or temporarily unavailable.": "apiError17", "Security token expired. Refresh and retry.": "apiError18", "Request is too large.": "apiError19", "Invalid JSON.": "apiError20", "Please log in first.": "apiError21", "Forbidden.": "apiError22", "Too many attempts. Try again later.": "apiError23"};

const $ = id => document.getElementById(id);
const storageKey = 'lev-lang-v1';
let language = new URLSearchParams(location.search).get('lang') || localStorage.getItem(storageKey) || 'en';
if (!['en','ru','kk','cpp'].includes(language)) language = 'en';
let lastNormal = 'en', session = {user:null,csrf:null,unread:0}, pendingCompose = null, modalMode = null, modalReturnFocus = null;
function T(key) {return (dictionary[language === 'cpp' ? 'en' : language] || dictionary.en)[key] || dictionary.en[key] || key;}
function h(raw) {return String(raw ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function setLanguage(value) {
  if (!['en','ru','kk','cpp'].includes(value)) return;
  if (value !== 'cpp') lastNormal = value;
  language = value;
  localStorage.setItem(storageKey, language);
  $('language').value = language;
  document.documentElement.lang = language === 'cpp' ? 'en' : language;
  document.title = T('metaTitle');
  document.querySelector('meta[name="description"]').content = T('metaDescription');
  document.querySelector('meta[property="og:title"]').content = T('metaTitle');
  document.querySelector('meta[property="og:description"]').content = T('metaDescription');
  document.querySelectorAll('[data-i18n-alt]').forEach(el=>el.alt=T(el.dataset.i18nAlt));
  document.querySelectorAll('[data-privacy-link]').forEach(el=>el.href='privacy.php?lang='+encodeURIComponent(language==='cpp'?'en':language));
  document.querySelectorAll('#guestbookFeed time[datetime]').forEach(el=>el.textContent=dateLabel(el.dateTime));
  document.body.classList.toggle('cpp-mode', language === 'cpp');
  $('standardSite').hidden = language === 'cpp';
  $('cppSite').hidden = language !== 'cpp';
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = T(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(el => el.innerHTML = T(el.dataset.i18nHtml));
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el=>el.setAttribute('aria-label',T(el.dataset.i18nAriaLabel)));
  renderCompletedCourses();
  const feedEmpty=document.querySelector('#guestbookFeed .feed-empty');
  if(feedEmpty)feedEmpty.textContent=T(feedEmpty.dataset.translationKey||'emptyPosts');
  document.querySelector('.feed-head>span').textContent = T('guestbookPublicLabel');
  if (language === 'cpp') initIDE();
  updateAccountButton();
  if (modalMode) closeModal();
}
function updateAccountButton(){
  const text = $('accountBtn').querySelector('span');
  text.textContent = session.user ? (session.user.role === 'admin' ? `@${session.user.nickname}` : T('navAccount')) : T('navLogin');
  $('unreadBadge').textContent = session.unread;
  $('unreadBadge').hidden = !(session.user?.role === 'admin' && session.unread > 0);
}
async function request(action, method='GET', data=null) {
  const opts = {method, credentials:'same-origin', headers:{Accept:'application/json'}};
  if (method !== 'GET') {opts.headers['Content-Type']='application/json';opts.headers['X-CSRF-Token']=session.csrf || '';opts.body=JSON.stringify(data || {});}
  const response = await fetch(`api.php?action=${encodeURIComponent(action)}`, opts);
  let json;try{json=await response.json();}catch{throw Error(T('serverError'));}
  if (!response.ok || !json.ok) throw Error(T(apiErrorKeys[json.error] || 'serverError'));
  return json;
}
async function refreshSession(){
  try {const json = await request('session');session = {user:json.user,csrf:json.csrf,unread:json.unread};}
  catch {session = {user:null,csrf:null,unread:0};}
  updateAccountButton();
}
function closeModal(){if ($('modalBackdrop').hidden) return;$('modalBackdrop').hidden=true;document.body.classList.remove('modal-open');modalMode=null;$('modalFeedback').textContent='';$('modalFeedback').classList.remove('error');if(modalReturnFocus){modalReturnFocus.focus();modalReturnFocus=null;}}
function showModal(title,description,mode,wide=false){
  modalReturnFocus = document.activeElement;
  modalMode=mode;
  $('modalTitle').textContent=title;
  $('modalDescription').textContent=description;
  $('modalBody').innerHTML='';
  $('modalFeedback').textContent=''; $('modalFeedback').classList.remove('error');
  $('modalBackdrop').hidden=false; document.body.classList.add('modal-open');
  document.querySelector('.modal').classList.toggle('modal-wide',wide);
  $('closeModal').focus();
}
function feedback(msg, isError=false){$('modalFeedback').textContent=msg;$('modalFeedback').classList.toggle('error',isError);}
function wrapForm(inner){return `<form class="form-grid" id="dialogForm">${inner}</form>`;}
function inputRow(label,name,type='text',extra=''){return `<label>${h(label)}<input name="${h(name)}" type="${h(type)}" ${extra} required></label>`;}
function openAuth(which='login',composeAfter=null){
  if(composeAfter) pendingCompose=composeAfter;
  const register=which==='register';
  showModal(T(register?'registerTitle':'loginTitle'), T(register?'registerDesc':'loginDesc'),which);
  let form = inputRow(T('nickname'),'nickname','text','minlength="3" maxlength="24" pattern="[A-Za-z0-9_]+" autocomplete="username"');
  if(register) form += `<div class="form-two">${inputRow(T('firstName'),'first_name','text','maxlength="48" autocomplete="given-name"')}${inputRow(T('lastName'),'last_name','text','maxlength="48" autocomplete="family-name"')}</div><div class="honeypot" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>`;
  form += inputRow(T('password'),'password','password',`minlength="12" maxlength="72" autocomplete="${register?'new-password':'current-password'}"`);
  form += `<p class="modal-hint">${h(T(register?'registerHint':'loginHint'))}</p><button class="btn btn-primary" type="submit">${h(T(register?'register':'login'))}</button>`;
  $('modalBody').innerHTML=wrapForm(form)+`<p class="form-switch">${h(T(register?'hasAccount':'noAccount'))} <button type="button" class="text-link" id="switchAuth">${h(T(register?'signInInstead':'createAccount'))}</button></p>`;
  $('switchAuth').onclick=()=>openAuth(register?'login':'register');
  $('dialogForm').onsubmit=async ev=>{
    ev.preventDefault();const btn=ev.target.querySelector('[type=submit]');btn.disabled=true;feedback('');
    const payload=Object.fromEntries(new FormData(ev.target));
    try {await request(register?'register':'login','POST',payload);await refreshSession();
      if(pendingCompose){const target=pendingCompose;pendingCompose=null;openCompose(target);}
      else openDashboard();
    }catch(err){feedback(err.message,true);btn.disabled=false;}
  };
}
function openCompose(kind='private'){
  if(!session.user){openAuth('login',kind);return;}
  showModal(T('composeModalTitle'),T('composeModalDesc'),'compose');
  $('modalBody').innerHTML=wrapForm(`<label>${h(T('messageType'))}<select name="visibility" id="visibility"><option value="private">${h(T('private'))}</option><option value="public">${h(T('public'))}</option></select></label><label>${h(T('message'))}<textarea name="body" required minlength="10" maxlength="800" placeholder="…"></textarea></label><p class="modal-hint">${h(T('composeHint'))}</p><button class="btn btn-primary" type="submit">${h(T('send'))} ↗</button>`);
  $('visibility').value=kind;
  $('dialogForm').onsubmit=async ev=>{
    ev.preventDefault();const btn=ev.target.querySelector('[type=submit]');btn.disabled=true;feedback('');
    try{await request('message','POST',Object.fromEntries(new FormData(ev.target)));feedback(T('sent'));ev.target.reset();
      await refreshGuestbook();setTimeout(()=>{if(modalMode==='compose') closeModal();},1100);
    }catch(err){feedback(err.message,true);}finally{btn.disabled=false;}
  };
}
function dateLabel(value){if(!value)return T('unknownDate');const iso=String(value).replace(' ','T')+'Z';const d=new Date(iso);if(isNaN(d.getTime()))return value;return new Intl.DateTimeFormat(language==='kk'?'kk-KZ':language==='ru'?'ru-RU':'en-GB',{day:'numeric',month:'short',year:'numeric'}).format(d);}
function makeNote(tag,cls,text){let el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text;return el;}
async function refreshGuestbook(){
  const feed=$('guestbookFeed');
  try{
    const json=await request('guestbook');feed.replaceChildren();
    if(!json.messages.length){const e=makeNote('p','feed-empty',T('emptyPosts'));e.dataset.translationKey='emptyPosts';feed.append(e);return;}
    for(const m of json.messages){
      const card=makeNote('article','feed-note','');const head=makeNote('div','feed-note-head','');
      head.append(makeNote('span','',`@${m.nickname}`));const time=makeNote('time','',dateLabel(m.created_at));time.dateTime=m.created_at;head.append(time);
      card.append(head,makeNote('p','',m.body));feed.append(card);
    }
  }catch{const e=makeNote('p','feed-empty',T('guestbookLoadError'));e.dataset.translationKey='guestbookLoadError';feed.replaceChildren(e);}
}
function openDashboard(){
  if(!session.user){openAuth();return;}
  showModal(T('dashboardTitle'),`${T('accountName')} @${session.user.nickname}`,'dashboard',true);
  $('modalBody').innerHTML=`<div class="dashboard-links"><button class="btn btn-outline btn-small" id="myNotes">${h(T('myMessages'))}</button>${session.user.role==='admin'?`<button class="btn btn-outline btn-small" id="adminInbox">${h(T('ownerInbox'))} ${session.unread?`(${session.unread})`:''}</button>`:''}<button class="btn btn-outline btn-small" id="newMessage">${h(T('send'))} ↗</button><button class="btn btn-outline btn-small" id="logoutBtn">${h(T('logout'))}</button></div><div class="modal-list" id="dashboardList"></div>`;
  $('newMessage').onclick=()=>openCompose('private');
  $('myNotes').onclick=()=>loadDashboardMessages('mine');
  if($('adminInbox')) $('adminInbox').onclick=()=>loadDashboardMessages('inbox');
  $('logoutBtn').onclick=async()=>{try{await request('logout','POST');await refreshSession();closeModal();}catch(e){feedback(e.message,true);}};
  loadDashboardMessages(session.user.role==='admin'?'inbox':'mine');
}
async function loadDashboardMessages(which){
  const list=$('dashboardList');if(!list)return;list.replaceChildren(makeNote('p','feed-empty',T('loadingPosts')));
  try{
    const json=await request(which);if(!document.body.contains(list))return;
    list.replaceChildren();if(!json.messages.length){list.append(makeNote('p','feed-empty',T(which==='mine'?'noPrivate':'noInbox')));return;}
    for(const m of json.messages){
      const card=makeNote('article','modal-msg','');
      const name=which==='inbox'?`@${m.nickname} (${m.first_name} ${m.last_name}) · ${T(m.visibility==='private'?'messageVisibilityPrivate':'messageVisibilityPublic')}`:`${T('messageVisibilityPrivate')}`;
      card.append(makeNote('h4','',name),makeNote('time','',dateLabel(m.created_at)),makeNote('p','',m.body));
      if(m.reply_text){const reply=makeNote('div','response','');reply.append(makeNote('strong','',T('ownerReply')+' '),makeNote('span','',m.reply_text));card.append(reply);}
      else if(which==='mine') card.append(makeNote('p','modal-hint',T('pendingReply')));
      if(which==='inbox') {
        const actions=makeNote('div','modal-msg-actions','');
        if(m.visibility==='private'){
          const reply=makeNote('button','btn btn-primary btn-micro',T('reply'));
          reply.onclick=()=>showReplyForm(card,m.id);
          actions.append(reply);
          if(!m.admin_read_at){const read=makeNote('button','btn btn-outline btn-micro',T('markRead'));read.onclick=async()=>{try{await request('read','POST',{id:m.id});await refreshSession();loadDashboardMessages('inbox');}catch(e){feedback(e.message,true);}};actions.append(read);}
        } else {
          const hidden=m.status==='hidden';const toggle=makeNote('button','btn btn-outline btn-micro',T(hidden?'restore':'hide'));
          toggle.onclick=async()=>{try{await request('moderate','POST',{id:m.id,status:hidden?'visible':'hidden'});loadDashboardMessages('inbox');refreshGuestbook();}catch(e){feedback(e.message,true);}};actions.append(toggle);
        }
        card.append(actions);
      }
      list.append(card);
    }
  }catch(e){list.replaceChildren(makeNote('p','feed-empty',e.message));}
}
function showReplyForm(card,id){
  const old=card.querySelector('form');if(old){old.remove();return;}
  const form=document.createElement('form');form.className='form-grid';form.style.marginTop='15px';
  const textarea=document.createElement('textarea');textarea.required=true;textarea.minLength=10;textarea.maxLength=800;textarea.placeholder=T('replyPlaceholder');
  const submit=makeNote('button','btn btn-primary btn-small',T('save'));submit.type='submit';form.append(textarea,submit);card.append(form);
  form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;try{await request('reply','POST',{id,body:textarea.value});await refreshSession();loadDashboardMessages('inbox');}catch(err){feedback(err.message,true);submit.disabled=false;}};
}
const sourceFiles={
  'lev.cpp':`// Lev Beloussov | C++ portfolio\n#include <iostream>\n#include <string>\n#include <vector>\n\nclass LevBeloussov {\npublic:\n    std::string university = "KBTU";\n    std::string location = "Almaty";\n    std::string goal = "ML / NLP Engineer";\n\n    std::vector<std::string> interests = {\n        "Competitive programming",\n        "Machine learning",\n        "Building useful things"\n    };\n\n    void sayHello() const {\n        std::cout << "Hello, world! I'm Lev.";\n    }\n};\n\nint main() {\n    LevBeloussov lev;\n    lev.sayHello();\n    return 0;\n}`,
  'achievements.cpp':`// Real achievements, no invented certificates.\n#include <vector>\n#include <string>\n\nstruct Result {\n    std::string event;\n    int place;\n};\n\nconst std::vector<Result> achievements = {\n    { "ICPC Kazakhstan Qualifier 2026", 2 },\n    { "ICPC Quarterfinal 2026", 4 }\n};\n\n// Contest results and ongoing practice.`,
  'projects.hpp':`#pragma once\n#include <string>\n#include <vector>\n\nstruct Project {\n    std::string name;\n    std::string status;\n};\n\nconst std::vector<Project> projects = {\n    { "Codeforces rating predictor", "experimental" },\n    { "Learning interfaces", "in progress" },\n    { "Competitive programming", "ongoing" }\n};`,
  'future.cpp':`#include <iostream>\n\nvoid careerRoadmap() {\n    while (true) {\n        learn("Machine Learning");\n        practice("NLP and engineering");\n        build("useful products");\n        // TODO: never stop being curious\n    }\n}`,
  'contact_me.cpp':`#include <iostream>\n\nint main() {\n    std::cout << "Want to chat?" << std::endl;\n    std::cout << "Type: contact" << std::endl;\n    std::cout << "Or: guestbook" << std::endl;\n    // Registration required to send messages.\n    // Reading is free for everyone.\n}`
};
let ideCurrent='lev.cpp';
function colorize(source){
  const regex=/(\/\/[^\n]*|"(?:[^"\\]|\\.)*"|\b(?:class|public|private|const|void|int|return|while|true|struct|std|include|pragma)\b|\b\d+\b|\b(?:LevBeloussov|Result|Project)\b|\b(?:main|sayHello|careerRoadmap|learn|practice|build)\b)/g;
  let last=0,out='',match;
  while((match=regex.exec(source))){out+=h(source.slice(last,match.index));const val=match[0];let cls=val.startsWith('//')?'syntax-comment':val.startsWith('"')?'syntax-string':/^\d+$/.test(val)?'syntax-number':/^(LevBeloussov|Result|Project)$/.test(val)?'syntax-class':/^(main|sayHello|careerRoadmap|learn|practice|build)$/.test(val)?'syntax-func':'syntax-keyword';out+=`<span class="${cls}">${h(val)}</span>`;last=regex.lastIndex;}
  return out+h(source.slice(last));
}
function selectFile(name){if(!sourceFiles[name])return;ideCurrent=name;$('activeFileTab').textContent=name;$('ideBreadcrumb').textContent=name;$('ideCode').innerHTML=colorize(sourceFiles[name]);$('lineNumbers').textContent=sourceFiles[name].split('\n').map((_,i)=>i+1).join('\n');$('lineNumbers').style.whiteSpace='pre';document.querySelectorAll('.ide-file').forEach(el=>el.classList.toggle('active',el.dataset.file===name));}
function initIDE(){if(!$('ideFiles').children.length){Object.keys(sourceFiles).forEach(name=>{const button=makeNote('button','ide-file',name);button.dataset.file=name;button.onclick=()=>selectFile(name);$('ideFiles').append(button);});}selectFile(ideCurrent);}
function terminalLog(command,text){const out=$('terminalOutput');out.append(makeNote('div','cmd',`lev@kbtu:~$ ${command}`));if(text){for(const line of String(text).split('\n'))out.append(makeNote('div','',line));}out.scrollTop=out.scrollHeight;}
function executeCommand(value){const cmd=value.trim().toLowerCase();if(!cmd)return;
  const commands={help:'Commands: help, whoami, ls, projects, achievements, skills, contact, guestbook, run, clear, sudo',whoami:'Lev Beloussov · KBTU · algorithms, software & ML',ls:Object.keys(sourceFiles).join('   '),projects:'Codeforces Rating Predictor\nLearning Interfaces\nCompetitive Programming',achievements:'ICPC Kazakhstan Qualifier 2026 — 2nd\nICPC Quarterfinal 2026 — 4th',skills:'C++  Python  Algorithms  Web  ML (learning)',run:'Hello, world! I\'m Lev.\nProcess exited with code 0.',sudo:'Administrative commands are not supported in this demo.'};
  if(cmd==='clear'){$('terminalOutput').replaceChildren();return;}
  if(cmd==='contact'){terminalLog(cmd,'Opening private message…');openCompose('private');return;}
  if(cmd==='guestbook'){terminalLog(cmd,'Opening public guestbook composer…');openCompose('public');return;}
  if(cmd.startsWith('cat ')){let file=cmd.slice(4).trim();terminalLog(cmd,sourceFiles[file] || `cat: ${file}: No such file`);return;}
  terminalLog(cmd,commands[cmd] || `${cmd}: command not found. Try help.`);
}
// Bind controls once. All user-generated text is inserted with textContent rather than HTML.

$('year').textContent=new Date().getFullYear();
$('language').addEventListener('change',e=>setLanguage(e.target.value));
$('menuBtn').addEventListener('click',()=>{const open=document.querySelector('.nav-links').classList.toggle('open');$('menuBtn').setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav-links a').forEach(el=>el.addEventListener('click',()=>{document.querySelector('.nav-links').classList.remove('open');$('menuBtn').setAttribute('aria-expanded','false');}));
$('accountBtn').onclick=()=>session.user?openDashboard():openAuth();
$('privateBtn').onclick=()=>openCompose('private');$('publicBtn').onclick=()=>openCompose('public');
$('closeModal').onclick=closeModal;
$('modalBackdrop').onclick=e=>{if(e.target===$('modalBackdrop'))closeModal();};
document.addEventListener('keydown',e=>{
  if($('modalBackdrop').hidden)return;
  if(e.key==='Escape'){closeModal();return;}
  if(e.key==='Tab'){
    const focusable=[...document.querySelectorAll('.modal button:not([disabled]),.modal a[href],.modal input:not([disabled]),.modal select:not([disabled]),.modal textarea:not([disabled])')].filter(x=>x.getClientRects().length && x.tabIndex>=0);
    if(!focusable.length)return;
    const first=focusable[0],last=focusable[focusable.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});
$('cppRun').onclick=()=>executeCommand('run');$('cppContact').onclick=()=>openCompose('private');$('cppBack').onclick=()=>setLanguage('en');
$('terminalForm').onsubmit=e=>{e.preventDefault();const value=$('terminalInput').value;$('terminalInput').value='';executeCommand(value);};
document.addEventListener('invalid',event=>{
 const el=event.target;if(!el.matches('#dialogForm input,#dialogForm textarea'))return;
 el.setCustomValidity('');
 const v=el.validity;el.setCustomValidity(T(v.valueMissing?'invalidRequired':v.patternMismatch?'invalidPattern':v.tooShort||v.tooLong?'invalidLength':'invalidOther'));
},true);
document.addEventListener('input',event=>{if(event.target.matches('#dialogForm input,#dialogForm textarea'))event.target.setCustomValidity('');});
setLanguage(language);
refreshSession();
refreshGuestbook();
