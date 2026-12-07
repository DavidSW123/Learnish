// Ten more grammar lessons (same shape as LESSONS; tense names the conjugation table).
export const MORE_LESSONS = [
  {
    "id": "time",
    "t": {
      "uk": "Числа, час і дати",
      "ru": "Числа, время и даты",
      "en": "Numbers, time and dates"
    },
    "b": {
      "uk": "¿Qué hora es? — Котра година? Відповідають через ser з артиклем: Es la una (лише про першу годину: 1:00–1:59), далі множина: Son las tres.\nХвилини додають через y і віднімають через menos: Son las tres y diez; Son las cinco menos cuarto — за чверть п'ята. y media — це «пів на»: las tres y media — пів на четверту (3:30).\n«О котрій?» — ¿A qué hora? — a las ocho, a la una; уточнюють так: de la mañana / de la tarde / de la noche.\nДні тижня й місяці пишуть з малої літери. Для дати вживають кількісний числівник (не порядковий, як в українській): el 5 (cinco) de marzo — п'ятого березня; el lunes — у понеділок.\nЦіни: 3,50 € — tres euros con cincuenta (céntimos). uno перед іменником скорочується: un euro, veintiún euros.",
      "ru": "¿Qué hora es? — Который час? Отвечают через ser с артиклем: Es la una (только про час: 1:00–1:59), дальше множественное число: Son las tres.\nМинуты прибавляют через y и вычитают через menos: Son las tres y diez; Son las cinco menos cuarto — без четверти пять. y media — это «половина»: las tres y media — половина четвёртого (3:30).\n«Во сколько?» — ¿A qué hora? — a las ocho, a la una; уточняют так: de la mañana / de la tarde / de la noche.\nДни недели и месяцы пишут со строчной буквы. Дату называют обычным числом: el 5 de marzo — пятого марта; el lunes — в понедельник.\nЦены: 3,50 € — tres euros con cincuenta (céntimos). uno перед существительным сокращается: un euro, veintiún euros.",
      "en": "¿Qué hora es? — What time is it? Answer with ser and the article: Es la una for the one o'clock hour only (also es la una y media), then the plural: Son las tres.\nAdd minutes with y, take them away with menos: Son las tres y diez (ten past three); Son las cinco menos cuarto (quarter to five); Son las tres y media (half past three).\nAt what time? — ¿A qué hora? — a las ocho, a la una; add de la mañana / de la tarde / de la noche.\nDays and months take a small letter. Dates use plain numbers: el 5 de marzo (5 March); el lunes (on Monday).\nPrices: 3,50 € — tres euros con cincuenta (céntimos). uno shortens before a noun: un euro, veintiún euros."
    },
    "ex": [
      [
        "¿Qué hora es? — Son las diez y cuarto.",
        "Котра година? — Чверть на одинадцяту.",
        "Который час? — Четверть одиннадцатого.",
        "What time is it? — Quarter past ten."
      ],
      [
        "La cita es a las nueve y media.",
        "Прийом о пів на десяту.",
        "Приём в половине десятого.",
        "The appointment is at half past nine."
      ],
      [
        "El lunes la tienda abre a las diez.",
        "У понеділок магазин відчиняється о десятій.",
        "В понедельник магазин открывается в десять.",
        "On Monday the shop opens at ten."
      ],
      [
        "Mi cumpleaños es el 12 de octubre.",
        "Мій день народження — 12 жовтня.",
        "Мой день рождения — 12 октября.",
        "My birthday is on 12 October."
      ],
      [
        "Son tres euros con cincuenta.",
        "Це коштує три євро п'ятдесят.",
        "Это стоит три евро пятьдесят.",
        "That's three euros fifty."
      ]
    ],
    "check": {
      "q": {
        "uk": "О пів на четверту = ___",
        "ru": "В половине четвёртого = ___",
        "en": "At half past three = ___"
      },
      "o": [
        "a las tres y media",
        "a las cuatro y media",
        "a la tres y media"
      ],
      "a": 0
    }
  },
  {
    "id": "adjectives",
    "t": {
      "uk": "Прикметники: узгодження і місце",
      "ru": "Прилагательные: согласование и место",
      "en": "Adjectives: agreement and position"
    },
    "b": {
      "uk": "Прикметник узгоджується з іменником у роді й числі, як в українській: un piso pequeño, una casa pequeña, unos pisos pequeños. Прикметники на -e і більшість на приголосну мають одну форму для обох родів: un coche grande, una ciudad grande, la falda azul; у множині — grandes, azules. Але національності на приголосну отримують -a: español — española, inglés — inglesa (а marroquí, belga не змінюються).\nНа відміну від української, прикметник зазвичай стоїть після іменника: un médico nuevo, la puerta azul.\n«Дуже» — muy: muy caro. Але з дієсловом — mucho: Trabajo mucho.\nbueno і malo перед іменником чоловічого роду однини втрачають -o: un buen médico, un mal día (але una buena idea). grande перед будь-яким іменником в однині стає gran і означає «великий, видатний»: un gran amigo — справжній друг.",
      "ru": "Прилагательное согласуется с существительным в роде и числе, как в русском: un piso pequeño, una casa pequeña, unos pisos pequeños. Прилагательные на -e и большинство на согласную имеют одну форму для обоих родов: un coche grande, una ciudad grande, la falda azul; во множественном числе — grandes, azules. Но национальности на согласную получают -a: español — española, inglés — inglesa (а marroquí, belga не меняются).\nВ отличие от русского, прилагательное обычно стоит после существительного: un médico nuevo, la puerta azul.\n«Очень» — muy: muy caro. Но с глаголом — mucho: Trabajo mucho.\nbueno и malo перед существительным мужского рода единственного числа теряют -o: un buen médico, un mal día (но una buena idea). grande перед любым существительным в единственном числе становится gran и значит «великий, замечательный»: un gran amigo — настоящий друг.",
      "en": "Adjectives agree with the noun in gender and number: un piso pequeño, una casa pequeña, unos pisos pequeños. Adjectives in -e and most in a consonant have one form for both genders: un coche grande, una ciudad grande, la falda azul; plural grandes, azules. Nationalities ending in a consonant do add -a: español — española, inglés — inglesa (but marroquí and belga stay the same).\nUnlike in English, the adjective usually follows the noun: un médico nuevo (a new doctor), la puerta azul (the blue door).\nVery = muy: muy caro. With a verb, use mucho: Trabajo mucho.\nbueno and malo drop the -o before a masculine singular noun: un buen médico, un mal día (but una buena idea). grande becomes gran before any singular noun and then means great: un gran amigo — a true friend."
    },
    "ex": [
      [
        "Busco un piso pequeño y barato.",
        "Шукаю маленьку й дешеву квартиру.",
        "Ищу маленькую и дешёвую квартиру.",
        "I'm looking for a small, cheap flat."
      ],
      [
        "Mi hija tiene los ojos azules.",
        "У моєї доньки блакитні очі.",
        "У моей дочери голубые глаза.",
        "My daughter has blue eyes."
      ],
      [
        "Es un buen médico.",
        "Він хороший лікар.",
        "Он хороший врач.",
        "He's a good doctor."
      ],
      [
        "Mi vecina es muy simpática.",
        "Моя сусідка дуже приємна.",
        "Моя соседка очень милая.",
        "My neighbour is very nice."
      ],
      [
        "La comida está muy buena.",
        "Їжа дуже смачна.",
        "Еда очень вкусная.",
        "The food is very good."
      ]
    ],
    "check": {
      "q": {
        "uk": "Оберіть правильно: Es un ___ trabajo.",
        "ru": "Выберите правильно: Es un ___ trabajo.",
        "en": "Pick the right one: Es un ___ trabajo."
      },
      "o": [
        "bueno",
        "buena",
        "buen"
      ],
      "a": 2
    }
  },
  {
    "id": "possessives",
    "t": {
      "uk": "Мій, твій, цей, той",
      "ru": "Мой, твой, этот, тот",
      "en": "My, your, this, that"
    },
    "b": {
      "uk": "Присвійні: mi (мій), tu (твій), su (його, її, їхній; Ваш — у звертанні на usted), nuestro (наш), vuestro (ваш — до кількох людей на «ти»). Артикль перед ними не ставлять: mi casa.\nВони узгоджуються з тим, чим володіють: mis hijos, nuestra casa. mi, tu, su змінюються лише за числом (mis, tus, sus), nuestro і vuestro — ще й за родом.\nВ українській «його» і «її» різні, а su — одне на всіх: su coche — його, її, їхня або Ваша машина. Щоб уточнити, кажуть el coche de él, de ella, de usted.\nВказівні: este (цей, біля мене), ese (той, біля співрозмовника), aquel (он той, далеко), а також esta, estos, estas… Про щось, що ви не називаєте, кажуть esto, eso, aquello: ¿Qué es esto? — Що це?",
      "ru": "Притяжательные: mi (мой), tu (твой), su (его, её, их; ваш — при обращении на usted), nuestro (наш), vuestro (ваш — нескольким людям на «ты»). Артикль перед ними не ставят: mi casa.\nОни согласуются с тем, чем владеют: mis hijos, nuestra casa. mi, tu, su меняются только по числу (mis, tus, sus), nuestro и vuestro — ещё и по роду.\nВ русском «его» и «её» различаются, а su — одно на всех: su coche — его, её, их или ваша машина. Чтобы уточнить, говорят el coche de él, de ella, de usted.\nУказательные: este (этот, рядом со мной), ese (тот, рядом с собеседником), aquel (вон тот, далеко), а также esta, estos, estas… О чём-то, что вы не называете, говорят esto, eso, aquello: ¿Qué es esto? — Что это?",
      "en": "Possessives: mi (my), tu (your), su (his, her, their; your for usted), nuestro (our), vuestro (your, to several people you call tú). No article before them: mi casa.\nThey agree with the thing owned: mis hijos, nuestra casa. mi, tu, su change only for number (mis, tus, sus); nuestro and vuestro also change for gender.\nsu does not say whose: su coche can be his, her, their or your car. To be clear, say el coche de él, de ella, de usted.\nDemonstratives: este (this, near me), ese (that, near you), aquel (that over there), plus esta, estos, estas… For something you don't name, use esto, eso, aquello: ¿Qué es esto? — What's this?"
    },
    "ex": [
      [
        "Esta es mi hija.",
        "Це моя донька.",
        "Это моя дочь.",
        "This is my daughter."
      ],
      [
        "¿Es su pasaporte?",
        "Це Ваш паспорт?",
        "Это ваш паспорт?",
        "Is this your passport?"
      ],
      [
        "Nuestros hijos van al mismo colegio.",
        "Наші діти ходять до однієї школи.",
        "Наши дети ходят в одну школу.",
        "Our children go to the same school."
      ],
      [
        "¿Cuánto cuesta esa chaqueta?",
        "Скільки коштує та куртка?",
        "Сколько стоит та куртка?",
        "How much is that jacket?"
      ],
      [
        "¿Qué es eso?",
        "Що це таке?",
        "Что это такое?",
        "What's that?"
      ]
    ],
    "check": {
      "q": {
        "uk": "Наші документи = ___ documentos",
        "ru": "Наши документы = ___ documentos",
        "en": "Our documents = ___ documentos"
      },
      "o": [
        "nuestro",
        "nuestros",
        "nuestras"
      ],
      "a": 1
    }
  },
  {
    "id": "pronouns",
    "t": {
      "uk": "Його, її, йому, їй: lo, la, le",
      "ru": "Его, её, ему, ей: lo, la, le",
      "en": "Object pronouns: lo, la, le"
    },
    "b": {
      "uk": "Ці займенники відповідають українським «його / її» і «йому / їй». Кого? що? — lo (його), la (її), los, las (їх); вони замінюють і людей, і речі: ¿El pasaporte? Lo tengo aquí. lo також означає «це»: No lo sé — Я цього не знаю.\nКому? — le (йому, їй, Вам), les (їм, вам): Le escribo — Я йому пишу. В Іспанії про чоловіка le часто кажуть і замість lo: Le conozco — Я його знаю; це теж правильно.\nЗайменник стоїть перед дієсловом в особовій формі: Lo compro. З інфінітивом його можна приєднати в кінці: Voy a comprarlo = Lo voy a comprar.\nДва займенники: спершу «кому», потім «що», а le / les перед lo / la стає se: Se lo doy — Я даю це йому.",
      "ru": "Эти местоимения соответствуют русским «его / её» и «ему / ей». Кого? что? — lo (его), la (её), los, las (их); они заменяют и людей, и вещи: ¿El pasaporte? Lo tengo aquí. lo также значит «это»: No lo sé — Я этого не знаю.\nКому? — le (ему, ей, вам), les (им, вам): Le escribo — Я ему пишу. В Испании о мужчине le часто говорят и вместо lo: Le conozco — Я его знаю; это тоже правильно.\nМестоимение стоит перед спрягаемым глаголом: Lo compro. С инфинитивом его можно присоединить в конце: Voy a comprarlo = Lo voy a comprar.\nДва местоимения: сначала «кому», потом «что», а le / les перед lo / la превращается в se: Se lo doy — Я даю это ему.",
      "en": "Direct object (what? whom?): lo (him, it), la (her, it), los, las (them). ¿El pasaporte? Lo tengo aquí. lo can also mean that: No lo sé — I don't know.\nIndirect object (to whom?): le (to him, to her, to you formal), les (to them): Le escribo — I'm writing to him. In Spain le often replaces lo for a man: Le conozco — I know him; that is correct too.\nThe pronoun goes before the conjugated verb: Lo compro. With an infinitive it can be attached to the end: Voy a comprarlo = Lo voy a comprar.\nTwo pronouns: to whom comes first, then what, and le / les before lo / la becomes se: Se lo doy — I give it to him."
    },
    "ex": [
      [
        "¿La tarjeta? La tengo aquí.",
        "Картка? Вона в мене тут.",
        "Карта? Она у меня здесь.",
        "The card? I have it here."
      ],
      [
        "No lo sé.",
        "Не знаю.",
        "Не знаю.",
        "I don't know."
      ],
      [
        "Voy a comprarlo mañana.",
        "Я куплю його завтра.",
        "Я куплю его завтра.",
        "I'm going to buy it tomorrow."
      ],
      [
        "¿Le pongo algo más?",
        "Вам ще щось?",
        "Вам что-нибудь ещё?",
        "Anything else for you?"
      ],
      [
        "¿El recibo? Se lo doy ahora.",
        "Чек? Зараз Вам його дам.",
        "Чек? Сейчас вам его дам.",
        "The receipt? I'll give it to you now."
      ]
    ],
    "check": {
      "q": {
        "uk": "Я даю це їй. = ___ doy.",
        "ru": "Я даю это ей. = ___ doy.",
        "en": "I give it to her. = ___ doy."
      },
      "o": [
        "Se lo",
        "Le lo",
        "Lo le"
      ],
      "a": 0
    }
  },
  {
    "id": "por-para",
    "t": {
      "uk": "por чи para?",
      "ru": "por или para?",
      "en": "por or para?"
    },
    "b": {
      "uk": "Обидва прийменники часто перекладаються як «для» або «за», тому їх легко сплутати. Опора: para дивиться вперед — на мету, por пояснює причину або шлях.\npara — мета, адресат, термін: Estudio para trabajar — Вчуся, щоб працювати. Es para mi hijo — Це для сина. Para el lunes — До понеділка.\npor — причина, шлях, засіб, «за одиницю»: Gracias por la ayuda — Дякую за допомогу. Por la lluvia — Через дощ. Paseo por el centro — Гуляю центром. Por teléfono — Телефоном. Diez euros por hora — Десять євро за годину.\nА також: por la mañana — зранку, por favor — будь ласка.",
      "ru": "Оба предлога часто переводятся как «для» или «за», поэтому их легко перепутать. Опора: para смотрит вперёд — на цель, por объясняет причину или путь.\npara — цель, адресат, срок: Estudio para trabajar — Учусь, чтобы работать. Es para mi hijo — Это для сына. Para el lunes — К понедельнику.\npor — причина, путь, способ, «за единицу»: Gracias por la ayuda — Спасибо за помощь. Por la lluvia — Из-за дождя. Paseo por el centro — Гуляю по центру. Por teléfono — По телефону. Diez euros por hora — Десять евро в час.\nА также: por la mañana — утром, por favor — пожалуйста.",
      "en": "Both can mean for, so learners mix them up. A simple guide: para looks ahead to a goal; por explains a cause or a route.\npara — purpose, recipient, deadline: Estudio para trabajar — I study in order to work. Es para mi hijo — It's for my son. Para el lunes — By Monday.\npor — cause, route, means, per: Gracias por la ayuda — Thanks for the help. Por la lluvia — Because of the rain. Paseo por el centro — I walk around the centre. Por teléfono — By phone. Diez euros por hora — Ten euros an hour.\nAlso: por la mañana — in the morning, por favor — please."
    },
    "ex": [
      [
        "Estudio español para encontrar trabajo.",
        "Я вчу іспанську, щоб знайти роботу.",
        "Я учу испанский, чтобы найти работу.",
        "I'm learning Spanish to find a job."
      ],
      [
        "Necesito el certificado para el viernes.",
        "Мені потрібна довідка до п'ятниці.",
        "Мне нужна справка к пятнице.",
        "I need the certificate by Friday."
      ],
      [
        "Gracias por su ayuda.",
        "Дякую за Вашу допомогу.",
        "Спасибо за вашу помощь.",
        "Thank you for your help."
      ],
      [
        "¿Puedo pedir cita por teléfono?",
        "Чи можна записатися на прийом телефоном?",
        "Можно записаться на приём по телефону?",
        "Can I make an appointment by phone?"
      ],
      [
        "Me pagan diez euros por hora.",
        "Мені платять десять євро за годину.",
        "Мне платят десять евро в час.",
        "They pay me ten euros an hour."
      ]
    ],
    "check": {
      "q": {
        "uk": "Дякую за все. = Gracias ___ todo.",
        "ru": "Спасибо за всё. = Gracias ___ todo.",
        "en": "Thanks for everything. = Gracias ___ todo."
      },
      "o": [
        "para",
        "a",
        "por"
      ],
      "a": 2
    }
  },
  {
    "id": "pret-forms",
    "t": {
      "uk": "Indefinido: форми",
      "ru": "Indefinido: формы",
      "en": "The indefinido: forms"
    },
    "b": {
      "uk": "Тут лише форми indefinido; коли його вживати — див. урок про минулі часи.\n-ar: hablé, hablaste, habló, hablamos, hablasteis, hablaron. -er та -ir мають спільні закінчення: comí, comiste, comió, comimos, comisteis, comieron; viví, viviste, vivió…\nЗнак наголосу змінює значення: llego — я приходжу, llegó — він прийшов. Форма nosotros у -ar та -ir збігається з теперішнім часом (hablamos, vivimos), допомагає контекст. Зверніть увагу на правопис: llegué, pagué, busqué.\nНеправильні треба вивчити: ser та ir мають однакові форми — fui, fuiste, fue, fuimos, fuisteis, fueron. Інші отримують нову основу, а yo та él закінчуються на -e та -o без знака наголосу: tener → tuve, tuvo; estar → estuve; hacer → hice, hizo; poder → pude; venir → vine; decir → dije, dijeron.",
      "ru": "Здесь только формы indefinido; когда его употреблять — см. урок о прошедших временах.\n-ar: hablé, hablaste, habló, hablamos, hablasteis, hablaron. У -er и -ir общие окончания: comí, comiste, comió, comimos, comisteis, comieron; viví, viviste, vivió…\nЗнак ударения меняет смысл: llego — я прихожу, llegó — он пришёл. Форма nosotros у -ar и -ir совпадает с настоящим временем (hablamos, vivimos); различить их помогает контекст. Обратите внимание на написание: llegué, pagué, busqué.\nНеправильные нужно выучить: у ser и ir одинаковые формы — fui, fuiste, fue, fuimos, fuisteis, fueron. Остальные получают новую основу, а yo и él оканчиваются на -e и -o без знака ударения: tener → tuve, tuvo; estar → estuve; hacer → hice, hizo; poder → pude; venir → vine; decir → dije, dijeron.",
      "en": "Forms only; for when to use the indefinido, see the lesson on past tenses.\n-ar: hablé, hablaste, habló, hablamos, hablasteis, hablaron. -er and -ir share endings: comí, comiste, comió, comimos, comisteis, comieron; viví, viviste, vivió…\nThe accent mark matters: llego — I arrive, llegó — he arrived. The nosotros form of -ar and -ir verbs is the same as in the present (hablamos, vivimos). Note the spelling: llegué, pagué, busqué.\nIrregulars: ser and ir share the same forms: fui, fuiste, fue, fuimos, fuisteis, fueron. Others take a new stem, and the yo and él forms end in -e and -o with no accent mark: tener → tuve, tuvo; estar → estuve; hacer → hice, hizo; poder → pude; venir → vine; decir → dije, dijeron."
    },
    "conj": [
      "hablar",
      "comer",
      "ser",
      "tener"
    ],
    "tense": "pret",
    "ex": [
      [
        "Ayer hablé con el casero.",
        "Учора я поговорила з власником квартири.",
        "Вчера я поговорила с хозяином квартиры.",
        "Yesterday I spoke to the landlord."
      ],
      [
        "Fuimos a la playa el domingo.",
        "У неділю ми їздили на пляж.",
        "В воскресенье мы ездили на пляж.",
        "We went to the beach on Sunday."
      ],
      [
        "¿Qué te dijo el médico?",
        "Що тобі сказав лікар?",
        "Что тебе сказал врач?",
        "What did the doctor tell you?"
      ],
      [
        "No pude ir a clase.",
        "Я не змогла піти на заняття.",
        "Я не смогла пойти на занятие.",
        "I couldn't go to class."
      ],
      [
        "Mis padres vinieron en mayo.",
        "Мої батьки приїхали в травні.",
        "Мои родители приехали в мае.",
        "My parents came in May."
      ]
    ],
    "check": {
      "q": {
        "uk": "Учора в мене було багато роботи. → Ayer ___ mucho trabajo.",
        "ru": "Вчера у меня было много работы. → Ayer ___ mucho trabajo.",
        "en": "I had a lot of work yesterday. → Ayer ___ mucho trabajo."
      },
      "o": [
        "tení",
        "tuve",
        "tuvo"
      ],
      "a": 1
    }
  },
  {
    "id": "impf-forms",
    "t": {
      "uk": "Imperfecto: форми",
      "ru": "Imperfecto: формы",
      "en": "The imperfecto: forms"
    },
    "b": {
      "uk": "Imperfecto — найлегший минулий час: винятків майже немає. Коли його вживати — див. урок про минулі часи.\n-ar → -aba: hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban.\n-er та -ir → -ía: comía, comías, comía, comíamos, comíais, comían; vivía, vivías…\nФорми yo та él / ella / usted однакові: trabajaba — я працював або він працював. Якщо з контексту незрозуміло, додають займенник: Yo vivía en Odesa.\nНеправильних лише три: ser → era, eras, era, éramos, erais, eran; ir → iba, ibas, iba, íbamos, ibais, iban; ver → veía. Навіть tener, hacer, poder тут правильні: tenía, hacía, podía.",
      "ru": "Imperfecto — самое лёгкое прошедшее время: исключений почти нет. Когда его употреблять — см. урок о прошедших временах.\n-ar → -aba: hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban.\n-er и -ir → -ía: comía, comías, comía, comíamos, comíais, comían; vivía, vivías…\nФормы yo и él / ella / usted одинаковые: trabajaba — я работал или он работал. Если из контекста непонятно, добавляют местоимение: Yo vivía en Odesa.\nНеправильных всего три: ser → era, eras, era, éramos, erais, eran; ir → iba, ibas, iba, íbamos, ibais, iban; ver → veía. Даже tener, hacer, poder здесь правильные: tenía, hacía, podía.",
      "en": "The imperfecto is the easiest past tense: there are almost no exceptions. For when to use it, see the lesson on past tenses.\n-ar → -aba: hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban.\n-er and -ir → -ía: comía, comías, comía, comíamos, comíais, comían; vivía, vivías…\nThe yo and él / ella / usted forms are the same: trabajaba — I worked or he worked. If the context is unclear, add the pronoun: Yo vivía en Odesa.\nOnly three verbs are irregular: ser → era, eras, era, éramos, erais, eran; ir → iba, ibas, iba, íbamos, ibais, iban; ver → veía. Even tener, hacer and poder are regular here: tenía, hacía, podía."
    },
    "conj": [
      "hablar",
      "comer",
      "ser",
      "ir"
    ],
    "tense": "impf",
    "ex": [
      [
        "En Ucrania vivíamos en un piso grande.",
        "В Україні ми жили у великій квартирі.",
        "В Украине мы жили в большой квартире.",
        "In Ukraine we lived in a big flat."
      ],
      [
        "Mi madre era profesora.",
        "Моя мама була вчителькою.",
        "Моя мама была учительницей.",
        "My mother was a teacher."
      ],
      [
        "Antes iba al trabajo en metro.",
        "Раніше я їздила на роботу метро.",
        "Раньше я ездила на работу на метро.",
        "I used to go to work by metro."
      ],
      [
        "De niña veía muchos dibujos animados.",
        "У дитинстві я дивилася багато мультиків.",
        "В детстве я смотрела много мультиков.",
        "As a child I watched a lot of cartoons."
      ],
      [
        "Tenía fiebre y no podía dormir.",
        "У мене була температура, і я не міг спати.",
        "У меня была температура, и я не мог спать.",
        "I had a temperature and couldn't sleep."
      ]
    ],
    "check": {
      "q": {
        "uk": "Мій дідусь був лікарем. → Mi abuelo ___ médico.",
        "ru": "Мой дедушка был врачом. → Mi abuelo ___ médico.",
        "en": "My grandfather was a doctor. → Mi abuelo ___ médico."
      },
      "o": [
        "era",
        "seía",
        "iba"
      ],
      "a": 0
    }
  },
  {
    "id": "polite",
    "t": {
      "uk": "Ввічливі прохання: ¿Podría…?",
      "ru": "Вежливые просьбы: ¿Podría…?",
      "en": "Polite requests: ¿Podría…?"
    },
    "b": {
      "uk": "В українській прохання пом'якшує частка «б»: «Чи не могли б Ви…». В іспанській для цього є умовний спосіб (condicional): до цілого інфінітива додають -ía, -ías, -ía, -íamos, -íais, -ían: hablaría, comería. Кілька дієслів мають змінену основу: poder → podría, tener → tendría, hacer → haría, decir → diría, querer → querría.\nГотові формули: ¿Podría…? — Чи не могли б Ви…? Me gustaría… — Я хотів би / хотіла б… ¿Le importaría…? — Вам не важко…?\nУ магазині й кафе часто кажуть Quería… Це imperfecto від querer, але тут воно означає ввічливе «я хотів би», а не минуле: Quería un café.",
      "ru": "В русском просьбу смягчает частица «бы»: «Не могли бы вы…». В испанском для этого есть условное наклонение (condicional): к целому инфинитиву добавляют -ía, -ías, -ía, -íamos, -íais, -ían: hablaría, comería. Несколько глаголов имеют особую основу: poder → podría, tener → tendría, hacer → haría, decir → diría, querer → querría.\nГотовые формулы: ¿Podría…? — Не могли бы вы…? Me gustaría… — Я хотел бы / хотела бы… ¿Le importaría…? — Вам не трудно…? Вы не против…?\nВ магазине и кафе часто говорят Quería… Это imperfecto от querer, но здесь оно означает вежливое «я хотел бы», а не прошлое: Quería un café.",
      "en": "English softens requests with could and would; Spanish uses the conditional. Add -ía, -ías, -ía, -íamos, -íais, -ían to the whole infinitive: hablaría, comería. A few verbs change the stem: poder → podría, tener → tendría, hacer → haría, decir → diría, querer → querría.\nReady-made phrases: ¿Podría…? — Could you…? Me gustaría… — I would like… ¿Le importaría…? — Would you mind…?\nIn shops and cafés people often say Quería… It is the imperfect of querer, but here it means a polite I'd like, not the past: Quería un café."
    },
    "conj": [
      "poder",
      "hablar",
      "tener"
    ],
    "tense": "cond",
    "ex": [
      [
        "¿Podría hablar más despacio, por favor?",
        "Чи не могли б Ви говорити повільніше, будь ласка?",
        "Не могли бы вы говорить помедленнее, пожалуйста?",
        "Could you speak more slowly, please?"
      ],
      [
        "Me gustaría abrir una cuenta.",
        "Я хотів би відкрити рахунок.",
        "Я хотел бы открыть счёт.",
        "I'd like to open an account."
      ],
      [
        "Quería medio kilo de queso.",
        "Я хотіла б пів кілограма сиру.",
        "Я хотела бы полкило сыра.",
        "I'd like half a kilo of cheese."
      ],
      [
        "¿Le importaría esperar un momento?",
        "Вам не важко хвилинку зачекати?",
        "Вам не трудно минутку подождать?",
        "Would you mind waiting a moment?"
      ]
    ],
    "check": {
      "q": {
        "uk": "Чи не могли б Ви мені допомогти?",
        "ru": "Не могли бы вы мне помочь?",
        "en": "Could you help me?"
      },
      "o": [
        "¿Puede me ayudar?",
        "¿Pudo ayudarme?",
        "¿Podría ayudarme?"
      ],
      "a": 2
    }
  },
  {
    "id": "imperative",
    "t": {
      "uk": "Розуміємо інструкції: Firme aquí",
      "ru": "Понимаем инструкции: Firme aquí",
      "en": "Understanding instructions: Firme aquí"
    },
    "b": {
      "uk": "У лікаря, в банку чи в держустанові вам кажуть, що робити, у формі usted. Розпізнати її легко: голосна в закінченні «міняється». Дієслова на -ar отримують -e: esperar → espere, firmar → firme, tomar → tome. Дієслова на -er та -ir отримують -a: comer → coma, abrir → abra.\nОснову зазвичай беруть від форми yo теперішнього часу, тому вона буває неправильною: tengo → tenga, hago → haga, vengo → venga, sigo (seguir) → siga.\nЗайменники приєднуються в кінці: Siéntese — Сідайте, Dígame — Слухаю Вас. Із no вони стоять перед дієсловом: No se preocupe — Не хвилюйтеся.\nЗвертаючись до кількох людей, додають -n: Pasen, Esperen.",
      "ru": "У врача, в банке или в госучреждении вам говорят, что делать, в форме usted. Узнать её легко: гласная в окончании «меняется». Глаголы на -ar получают -e: esperar → espere, firmar → firme, tomar → tome. Глаголы на -er и -ir получают -a: comer → coma, abrir → abra.\nОснову обычно берут от формы yo настоящего времени, поэтому она бывает неправильной: tengo → tenga, hago → haga, vengo → venga, sigo (seguir) → siga.\nМестоимения присоединяются в конце: Siéntese — Садитесь, Dígame — Слушаю вас. С no они стоят перед глаголом: No se preocupe — Не волнуйтесь.\nОбращаясь к нескольким людям, добавляют -n: Pasen, Esperen.",
      "en": "At the doctor's, the bank or a government office, people tell you what to do in the usted form. It is easy to spot: the ending vowel swaps. -ar verbs take -e: esperar → espere, firmar → firme, tomar → tome. -er and -ir verbs take -a: comer → coma, abrir → abra.\nThe stem usually comes from the yo form of the present, so it can be irregular: tengo → tenga, hago → haga, vengo → venga, sigo (seguir) → siga.\nPronouns are attached to the end: Siéntese — Sit down, Dígame — How can I help? With no they go before the verb: No se preocupe — Don't worry.\nWhen speaking to several people, add -n: Pasen, Esperen."
    },
    "ex": [
      [
        "Siga recto y gire a la derecha.",
        "Ідіть прямо й поверніть праворуч.",
        "Идите прямо и поверните направо.",
        "Go straight on and turn right."
      ],
      [
        "Firme aquí, por favor.",
        "Підпишіть тут, будь ласка.",
        "Подпишите здесь, пожалуйста.",
        "Sign here, please."
      ],
      [
        "Tome una pastilla cada ocho horas.",
        "Приймайте по одній таблетці кожні вісім годин.",
        "Принимайте по одной таблетке каждые восемь часов.",
        "Take one tablet every eight hours."
      ],
      [
        "Rellene este formulario y espere un momento.",
        "Заповніть цей бланк і зачекайте хвилинку.",
        "Заполните этот бланк и подождите минутку.",
        "Fill in this form and wait a moment."
      ],
      [
        "Pase y siéntese. No se preocupe.",
        "Заходьте й сідайте. Не хвилюйтеся.",
        "Проходите и садитесь. Не волнуйтесь.",
        "Come in and sit down. Don't worry."
      ]
    ],
    "check": {
      "q": {
        "uk": "Що означає «Rellene el formulario»?",
        "ru": "Что значит «Rellene el formulario»?",
        "en": "What does “Rellene el formulario” mean?"
      },
      "o": [
        "Я заповнюю бланк / Я заполняю бланк / I'm filling in the form",
        "Заповніть бланк / Заполните бланк / Fill in the form",
        "Він заповнив бланк / Он заполнил бланк / He filled in the form"
      ],
      "a": 1
    }
  },
  {
    "id": "estar-gerund",
    "t": {
      "uk": "Estoy aprendiendo: «саме зараз»",
      "ru": "Estoy aprendiendo: «прямо сейчас»",
      "en": "Estoy aprendiendo: happening now"
    },
    "b": {
      "uk": "estar + герундій — дія, яка триває саме зараз: Estoy aprendiendo español. Герундій: -ar → -ando (hablando), -er / -ir → -iendo (comiendo, viviendo); особливі форми: leer → leyendo, dormir → durmiendo, decir → diciendo.\nПростий теперішній теж може означати «зараз» (¿Qué haces? — Що ти робиш?), а estar + герундій підкреслює процес. Про майбутні плани цю форму не вживають: Mañana trabajo — Завтра я працюю.\nКорисні ланцюжки з інфінітивом (tener que та ir a — див. попередні уроки): hay que — треба (взагалі, без особи): Hay que pedir cita; acabar de — щойно: Acabo de llegar; volver a — знову: Vuelvo a llamar; empezar a — починати: Empiezo a trabajar el lunes.\nseguir + герундій — досі, далі: Sigo buscando piso — Я досі шукаю квартиру.",
      "ru": "estar + герундий — действие, которое идёт прямо сейчас: Estoy aprendiendo español. Герундий: -ar → -ando (hablando), -er / -ir → -iendo (comiendo, viviendo); особые формы: leer → leyendo, dormir → durmiendo, decir → diciendo.\nПростое настоящее тоже может значить «сейчас» (¿Qué haces? — Что ты делаешь?), а estar + герундий подчёркивает процесс. О будущих планах эту форму не употребляют: Mañana trabajo — Завтра я работаю.\nПолезные цепочки с инфинитивом (tener que и ir a — см. предыдущие уроки): hay que — нужно (вообще, безлично): Hay que pedir cita; acabar de — только что: Acabo de llegar; volver a — снова: Vuelvo a llamar; empezar a — начинать: Empiezo a trabajar el lunes.\nseguir + герундий — всё ещё, продолжать: Sigo buscando piso — Я всё ещё ищу квартиру.",
      "en": "estar + gerund, like English -ing, is an action going on right now: Estoy aprendiendo español — I'm learning Spanish. Gerund: -ar → -ando (hablando), -er / -ir → -iendo (comiendo, viviendo); special forms: leer → leyendo, dormir → durmiendo, decir → diciendo.\nThe simple present can also mean now (¿Qué haces? — What are you doing?); estar + gerund stresses the process. Unlike English, it is not used for plans: Mañana trabajo — I'm working tomorrow.\nUseful chains with an infinitive (tener que and ir a — see earlier lessons): hay que — one must: Hay que pedir cita; acabar de — have just: Acabo de llegar; volver a — again: Vuelvo a llamar; empezar a — start to: Empiezo a trabajar el lunes.\nseguir + gerund — still, keep on: Sigo buscando piso."
    },
    "ex": [
      [
        "Ahora no puedo hablar, estoy conduciendo.",
        "Зараз не можу говорити, я за кермом.",
        "Сейчас не могу говорить, я за рулём.",
        "I can't talk now, I'm driving."
      ],
      [
        "Sigo buscando trabajo.",
        "Я досі шукаю роботу.",
        "Я всё ещё ищу работу.",
        "I'm still looking for a job."
      ],
      [
        "Acabo de llegar a casa.",
        "Я щойно прийшла додому.",
        "Я только что пришла домой.",
        "I've just got home."
      ],
      [
        "Hay que llevar el pasaporte.",
        "Треба взяти з собою паспорт.",
        "Нужно взять с собой паспорт.",
        "You need to bring your passport."
      ],
      [
        "Mi hijo empieza a hablar español.",
        "Мій син починає говорити іспанською.",
        "Мой сын начинает говорить по-испански.",
        "My son is starting to speak Spanish."
      ]
    ],
    "check": {
      "q": {
        "uk": "Я щойно поїв. = ___ comer.",
        "ru": "Я только что поел. = ___ comer.",
        "en": "I've just eaten. = ___ comer."
      },
      "o": [
        "Acabo de",
        "Vuelvo a",
        "Sigo"
      ],
      "a": 0
    }
  }
];
