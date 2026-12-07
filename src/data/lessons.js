import { MORE_LESSONS } from './lessons_more.js';

// Short grammar lessons built on what a Ukrainian/Russian/English speaker already knows.
// b: paragraphs separated by \n; ex: [es, uk, ru, en]; conj: verbs shown as a present-tense table.

const BASE = [
  {
    id: 'sounds',
    t: { uk: 'Вимова: читаємо, як написано', ru: 'Произношение: читаем, как написано', en: 'Pronunciation: read it as written' },
    b: {
      uk: 'Іспанська читається майже так само, як пишеться, а п\'ять голосних звучать як українські а, е, і, о, у. Голосні не редукуються: «о» завжди «о».\nКілька правил: j (завжди) і g перед e/i = х; h не читається; ll і y = й; ñ = нь; v = б; qu = к; gu перед e/i = ґ; r між голосними — один короткий удар; rr, а також r на початку слова та після n, l, s — розкотисте р. В Іспанії z (у будь-якій позиції) і c перед e/i вимовляють як англійське th у слові think, у Латинській Америці — як с.\nНаголос: якщо слово закінчується на голосну, n або s — на передостанній склад; інакше — на останній. Якщо правило порушується, ставлять знак наголосу: café, autobús.',
      ru: 'Испанский читается почти так же, как пишется, а пять гласных звучат как русские а, э, и, о, у. Гласные не редуцируются: «о» всегда «о», без «аканья».\nНесколько правил: j (всегда) и g перед e/i = х; h не читается; ll и y = й; ñ = нь; v = б; qu = к; gu перед e/i = г; r между гласными — один короткий удар; rr, а также r в начале слова и после n, l, s — раскатистое р. В Испании z (в любой позиции) и c перед e/i произносят как английское th в слове think, в Латинской Америке — как с.\nУдарение: если слово оканчивается на гласную, n или s — на предпоследний слог; иначе — на последний. Если правило нарушается, ставят знак ударения: café, autobús.',
      en: 'Spanish is read almost exactly as it is written, and its five vowels are short and pure, like in Ukrainian or Russian. They never reduce: an o is always an o.\nKey rules: j (always) and g before e/i sound like a harsh h (Scottish loch); h is silent; ll and y sound like y in yes; ñ = ny (canyon); v sounds like b; qu = k; gu before e/i = hard g; a single r between vowels is a quick tap; rr, and r at the start of a word or after n, l, s, is rolled. In Spain z (always) and c before e/i sound like th in think; in Latin America like s.\nStress: words ending in a vowel, n or s stress the second-to-last syllable; others stress the last. Exceptions carry an accent mark: café, autobús.',
    },
    ex: [
      ['hijo', 'син', 'сын', 'son'],
      ['gente', 'люди', 'люди', 'people'],
      ['llave', 'ключ', 'ключ', 'key'],
      ['España', 'Іспанія', 'Испания', 'Spain'],
      ['vaso', 'склянка', 'стакан', 'glass'],
      ['perro', 'собака', 'собака', 'dog'],
    ],
    check: { q: { uk: 'Яка літера не читається в слові «hola»?', ru: 'Какая буква не читается в слове «hola»?', en: 'Which letter is silent in “hola”?' }, o: ['o', 'h', 'l'], a: 1 },
  },
  {
    id: 'cognates',
    t: { uk: 'Ви вже знаєте сотні слів', ru: 'Вы уже знаете сотни слов', en: 'You already know hundreds of words' },
    b: {
      uk: 'Англійська дає вам тисячі слів майже даром: -tion → -ción (nation → nación), -ty → -dad (city → ciudad), -ly → -mente (rapidly → rápidamente), -ous → -oso (famous → famoso).\nМіжнародні слова теж працюють: problema, teléfono, documento, farmacia, universidad.\nАле є «фальшиві друзі» — запам\'ятайте їх одразу, вони трапляються в лікарні та на роботі.',
      ru: 'Английский даёт вам тысячи слов почти даром: -tion → -ción (nation → nación), -ty → -dad (city → ciudad), -ly → -mente (rapidly → rápidamente), -ous → -oso (famous → famoso).\nИнтернациональные слова тоже работают: problema, teléfono, documento, farmacia, universidad.\nНо есть «ложные друзья» — запомните их сразу, они встречаются в больнице и на работе.',
      en: 'English gives you thousands of words almost for free: -tion → -ción (nation → nación), -ty → -dad (city → ciudad), -ly → -mente (rapidly → rápidamente), -ous → -oso (famous → famoso).\nInternational words work too: problema, teléfono, documento, farmacia, universidad.\nBut watch out for false friends; learn these now, they come up at the doctor and at work.',
    },
    ex: [
      ['embarazada', 'вагітна (не «збентежена»)', 'беременная (не «смущённая»)', 'pregnant (not embarrassed)'],
      ['constipado', 'застуджений', 'простуженный', 'having a cold (not constipated)'],
      ['éxito', 'успіх (не вихід)', 'успех (не выход)', 'success (not exit)'],
      ['carpeta', 'папка (не килим)', 'папка (не ковёр)', 'folder (not carpet)'],
      ['librería', 'книгарня', 'книжный магазин', 'bookshop (library = biblioteca)'],
      ['la revista', 'журнал («магазин» — tienda)', 'журнал («магазин» — tienda)', 'magazine'],
    ],
    check: { q: { uk: 'Що означає «Estoy embarazada»?', ru: 'Что значит «Estoy embarazada»?', en: 'What does “Estoy embarazada” mean?' }, o: ['Мені соромно / Мне стыдно / I\'m embarrassed', 'Я вагітна / Я беременна / I\'m pregnant', 'Я втомилася / Я устала / I\'m tired'], a: 1 },
  },
  {
    id: 'gender',
    t: { uk: 'Рід і артиклі', ru: 'Род и артикли', en: 'Gender and articles' },
    b: {
      uk: 'Рід ви вже відчуваєте, а от артиклів в українській немає. Перед кожним іменником стоїть артикль: el (чоловічий), la (жіночий), у множині los / las. Неозначені: un / una.\nСлова на -o зазвичай чоловічого роду, на -a — жіночого. Винятки: el día, el problema, el idioma, la mano, la foto.\nРід часто не збігається з українським: la leche (молоко), el coche (машина). Тому вчіть слово одразу з артиклем — у картках він уже є.\nМножина: + s після голосної (casas), + es після приголосної (ciudades).',
      ru: 'Род вы уже чувствуете, а вот артиклей в русском нет. Перед каждым существительным стоит артикль: el (мужской), la (женский), во множественном числе los / las. Неопределённые: un / una.\nСлова на -o обычно мужского рода, на -a — женского. Исключения: el día, el problema, el idioma, la mano, la foto.\nРод часто не совпадает с русским: la leche (молоко), el coche (машина). Поэтому учите слово сразу с артиклем — в карточках он уже есть.\nМножественное число: + s после гласной (casas), + es после согласной (ciudades).',
      en: 'Every Spanish noun is masculine or feminine and comes with an article: el (masculine), la (feminine), plural los / las. Indefinite: un / una. You already know gender from Ukrainian or Russian; articles are the new part.\nNouns in -o are usually masculine, in -a feminine. Exceptions: el día, el problema, el idioma, la mano, la foto.\nGender often differs from Ukrainian: la leche (milk), el coche (car). Learn every noun with its article; the cards include it.\nPlural: add s after a vowel (casas), es after a consonant (ciudades).',
    },
    ex: [
      ['el piso / los pisos', 'квартира / квартири', 'квартира / квартиры', 'flat / flats'],
      ['la casa / las casas', 'дім / доми', 'дом / дома', 'house / houses'],
      ['un problema', 'проблема', 'проблема', 'a problem'],
      ['una mano', 'рука', 'рука', 'a hand'],
    ],
    check: { q: { uk: 'Оберіть правильно: ___ día', ru: 'Выберите правильно: ___ día', en: 'Pick the right one: ___ día' }, o: ['la', 'el', 'los'], a: 1 },
  },
  {
    id: 'cases',
    t: { uk: 'Без відмінків: прийменники', ru: 'Без падежей: предлоги', en: 'No cases: prepositions do the work' },
    b: {
      uk: 'Добра новина: в іспанській немає відмінків. Слово не змінюється — замість закінчень працюють прийменники і порядок слів.\nde ≈ родовий відмінок (чий?): la casa de Ana — дім Анни.\na ≈ давальний і напрямок: Doy el libro a Ana — Даю книжку Анні. Voy a Madrid — Їду до Мадрида.\ncon ≈ орудний (з ким?): con mi hermano — з братом.\nЯкщо прямий додаток — людина, перед ним ставлять a: Veo a María — Бачу Марію.\nЗлиття: a + el = al, de + el = del.',
      ru: 'Хорошая новость: в испанском нет падежей. Слово не меняется — вместо окончаний работают предлоги и порядок слов.\nde ≈ родительный падеж (чей?): la casa de Ana — дом Анны.\na ≈ дательный и направление: Doy el libro a Ana — Даю книгу Анне. Voy a Madrid — Еду в Мадрид.\ncon ≈ творительный (с кем?): con mi hermano — с братом.\nЕсли прямое дополнение — человек, перед ним ставят a: Veo a María — Вижу Марию.\nСлияние: a + el = al, de + el = del.',
      en: 'Good news if you think in Ukrainian or Russian: Spanish has no noun cases. Words do not change their endings; prepositions and word order do the job, as in English.\nde = of / possession: la casa de Ana — Ana\'s house.\na = to: Doy el libro a Ana — I give the book to Ana. Voy a Madrid — I\'m going to Madrid.\ncon = with: con mi hermano — with my brother.\nA person as the direct object takes a: Veo a María — I see María.\nContractions: a + el = al, de + el = del.',
    },
    ex: [
      ['el coche de mi padre', 'машина мого батька', 'машина моего отца', 'my father\'s car'],
      ['Voy al médico.', 'Іду до лікаря.', 'Иду к врачу.', 'I\'m going to the doctor.'],
      ['Vivo con mi hija.', 'Я живу з донькою.', 'Я живу с дочерью.', 'I live with my daughter.'],
      ['Llamo a mi madre.', 'Дзвоню мамі.', 'Звоню маме.', 'I\'m calling my mother.'],
    ],
    check: { q: { uk: 'Voy ___ hospital.', ru: 'Voy ___ hospital.', en: 'Voy ___ hospital.' }, o: ['a el', 'al', 'del'], a: 1 },
  },
  {
    id: 'present',
    t: { uk: 'Теперішній час: закінчення як в українській', ru: 'Настоящее время: окончания как в русском', en: 'Present tense: the ending tells you who' },
    b: {
      uk: 'Іспанські дієслова змінюються за особами, як українські: говорю, говориш, говорить. Тому займенник зазвичай пропускають: Hablo español — Розмовляю іспанською.\nЄ три групи: -ar, -er, -ir. Відкидаєте закінчення і додаєте нове. Вивчіть таблицю hablar — і зможете відмінювати сотні дієслів.\nVosotros вживають в Іспанії; у Латинській Америці замість нього ustedes.',
      ru: 'Испанские глаголы спрягаются по лицам, как русские: говорю, говоришь, говорит. Поэтому местоимение обычно опускают: Hablo español — Говорю по-испански.\nЕсть три группы: -ar, -er, -ir. Отбрасываете окончание и добавляете новое. Выучите таблицу hablar — и вы сможете спрягать сотни глаголов.\nVosotros используют в Испании; в Латинской Америке вместо него ustedes.',
      en: 'Spanish verbs change for every person, like Ukrainian or Russian verbs do, so the pronoun is usually dropped: Hablo español — I speak Spanish.\nThere are three groups: -ar, -er, -ir. Drop the ending and add the new one. Learn hablar and you can use hundreds of verbs.\nVosotros is used in Spain; Latin America uses ustedes instead.',
    },
    conj: ['hablar', 'comer', 'vivir'],
    ex: [
      ['Trabajo en una tienda.', 'Я працюю в магазині.', 'Я работаю в магазине.', 'I work in a shop.'],
      ['¿Dónde vives?', 'Де ти живеш?', 'Где ты живёшь?', 'Where do you live?'],
      ['Comemos a las dos.', 'Ми обідаємо о другій.', 'Мы обедаем в два.', 'We have lunch at two.'],
    ],
    check: { q: { uk: 'Nosotros ___ (trabajar)', ru: 'Nosotros ___ (trabajar)', en: 'Nosotros ___ (trabajar)' }, o: ['trabajan', 'trabajamos', 'trabajáis'], a: 1 },
  },
  {
    id: 'ser-estar',
    t: { uk: 'Два «бути»: ser і estar', ru: 'Два «быть»: ser и estar', en: 'Two verbs “to be”: ser and estar' },
    b: {
      uk: 'В українській «є» часто пропускають («Я — вчителька»). В іспанській — ніколи, і є два дієслова.\nser — що це, хто ви: ім\'я, професія, національність, характер, час. Soy ucraniana. Es médico. Son las tres.\nestar — де і в якому стані: місце, самопочуття, настрій, тимчасовий стан. Estoy en Valencia. Estoy cansada. El café está frío.\nПідказка: «як ви почуваєтесь і де ви» — estar.',
      ru: 'В русском «быть» в настоящем времени пропускают («Я — учительница»). В испанском — никогда, и глаголов два.\nser — что это, кто вы: имя, профессия, национальность, характер, время. Soy ucraniana. Es médico. Son las tres.\nestar — где и в каком состоянии: место, самочувствие, настроение, временное состояние. Estoy en Valencia. Estoy cansada. El café está frío.\nПодсказка: «как вы себя чувствуете и где вы» — estar.',
      en: 'Spanish has two verbs for “to be”.\nser — what or who something is: name, job, nationality, character, time. Soy ucraniana. Es médico. Son las tres.\nestar — where something is and how it is right now: location, health, mood, temporary state. Estoy en Valencia. Estoy cansada. El café está frío.\nRule of thumb: how you feel and where you are → estar.',
    },
    conj: ['ser', 'estar'],
    ex: [
      ['Soy de Odesa.', 'Я з Одеси.', 'Я из Одессы.', 'I\'m from Odesa.'],
      ['Estoy en el trabajo.', 'Я на роботі.', 'Я на работе.', 'I\'m at work.'],
      ['Mi hijo está enfermo.', 'Мій син хворий.', 'Мой сын болеет.', 'My son is ill.'],
    ],
    check: { q: { uk: 'Hoy ___ muy cansada.', ru: 'Hoy ___ muy cansada.', en: 'Hoy ___ muy cansada.' }, o: ['soy', 'estoy', 'es'], a: 1 },
  },
  {
    id: 'tener',
    t: { uk: '«У мене є» = tener, «є» = hay', ru: '«У меня есть» = tener, «есть» = hay', en: 'Having: tener and hay' },
    b: {
      uk: 'Замість «у мене є» іспанці кажуть «я маю»: Tengo dos hijos — У мене двоє дітей.\nВік теж через tener: Tengo 35 años — Мені 35 років.\nВідчуття, про які українською кажуть «мені холодно», іспанською передають як «я маю холод»: tengo frío, tengo hambre (голодний), tengo sed (хочу пити), tengo miedo (боюся).\ntener que + інфінітив = мусити: Tengo que trabajar.\nhay = «є, існує» (одна форма для всього): Hay una farmacia aquí. ¿Hay pan?',
      ru: 'Вместо «у меня есть» испанцы говорят «я имею»: Tengo dos hijos — У меня двое детей.\nВозраст тоже через tener: Tengo 35 años — Мне 35 лет.\nОщущения, о которых по-русски говорят «мне холодно», по-испански передают как «я имею холод»: tengo frío, tengo hambre (голоден), tengo sed (хочу пить), tengo miedo (боюсь).\ntener que + инфинитив = должен: Tengo que trabajar.\nhay = «есть, имеется» (одна форма для всего): Hay una farmacia aquí. ¿Hay pan?',
      en: 'tener means to have: Tengo dos hijos — I have two children.\nAge uses tener too: Tengo 35 años — I\'m 35.\nSo do many feelings: tengo frío (I\'m cold), tengo hambre (hungry), tengo sed (thirsty), tengo miedo (afraid).\ntener que + infinitive = have to: Tengo que trabajar.\nhay = there is / there are, one form for everything: Hay una farmacia aquí. ¿Hay pan?',
    },
    conj: ['tener'],
    ex: [
      ['Tengo una cita.', 'У мене запис.', 'У меня запись.', 'I have an appointment.'],
      ['Mi hija tiene ocho años.', 'Моїй доньці вісім років.', 'Моей дочери восемь лет.', 'My daughter is eight.'],
      ['No hay problema.', 'Нема проблем.', 'Нет проблем.', 'No problem.'],
    ],
    check: { q: { uk: 'Мені 40 років = ___ 40 años', ru: 'Мне 40 лет = ___ 40 años', en: 'I\'m 40 = ___ 40 años' }, o: ['Soy', 'Estoy', 'Tengo'], a: 2 },
  },
  {
    id: 'irregular',
    t: { uk: 'Неправильні дієслова, потрібні щодня', ru: 'Неправильные глаголы, нужные каждый день', en: 'Irregular verbs you need every day' },
    b: {
      uk: 'Разом із ser, estar і tener (попередні уроки) ці дієслова трапляються в кожній розмові, тому їх варто вивчити напам\'ять: ir (йти), hacer (робити), poder (могти), querer (хотіти).\nУ багатьох дієсловах під наголосом e → ie, o → ue: quiero, puedo. Форми nosotros і vosotros залишаються правильними: queremos, podemos.\nДієслова для тренування є в розділі «Тренування → Дієвідміна».',
      ru: 'Вместе с ser, estar и tener (предыдущие уроки) эти глаголы встречаются в каждом разговоре, поэтому их стоит выучить наизусть: ir (идти), hacer (делать), poder (мочь), querer (хотеть).\nУ многих глаголов под ударением e → ie, o → ue: quiero, puedo. Формы nosotros и vosotros остаются правильными: queremos, podemos.\nГлаголы для тренировки есть в разделе «Тренировка → Спряжение».',
      en: 'Together with ser, estar and tener (earlier lessons), these verbs come up in every conversation, so learn them by heart: ir (go), hacer (do), poder (can), querer (want).\nMany verbs change e → ie and o → ue in the stressed syllable: quiero, puedo. The nosotros and vosotros forms stay regular: queremos, podemos.\nDrill them in Practice → Conjugation.',
    },
    conj: ['ir', 'hacer', 'poder', 'querer'],
    ex: [
      ['¿Puedo pagar con tarjeta?', 'Можна заплатити карткою?', 'Можно заплатить картой?', 'Can I pay by card?'],
      ['Quiero un café.', 'Я хочу каву.', 'Я хочу кофе.', 'I want a coffee.'],
      ['¿Qué haces?', 'Що ти робиш?', 'Что ты делаешь?', 'What are you doing?'],
    ],
    check: { q: { uk: 'Yo ___ (poder)', ru: 'Yo ___ (poder)', en: 'Yo ___ (poder)' }, o: ['podo', 'puedo', 'pudo'], a: 1 },
  },
  {
    id: 'gustar',
    t: { uk: 'gustar = «подобатися»: як в українській', ru: 'gustar = «нравиться»: как в русском', en: 'gustar works like “to please”' },
    b: {
      uk: 'Тут вам пощастило: gustar будується точно як «подобатися». Мені подобається кава = Me gusta el café. Мені подобаються книжки = Me gustan los libros.\nЗайменники: me (мені), te (тобі), le (йому, їй, Вам), nos (нам), os (вам), les (їм).\nТак само: me duele la cabeza — у мене болить голова; me duelen los pies — болять ноги.',
      ru: 'Здесь вам повезло: gustar строится точно как «нравиться». Мне нравится кофе = Me gusta el café. Мне нравятся книги = Me gustan los libros.\nМестоимения: me (мне), te (тебе), le (ему, ей, Вам), nos (нам), os (вам), les (им).\nТочно так же: me duele la cabeza — у меня болит голова; me duelen los pies — болят ноги.',
      en: 'English speakers find gustar odd, but it is built exactly like Ukrainian «подобатися» or Russian «нравиться»: the thing liked is the subject. Me gusta el café = coffee pleases me. Me gustan los libros = books please me.\nPronouns: me, te, le (him, her, you formal), nos, os, les.\nSame pattern: me duele la cabeza — my head hurts; me duelen los pies — my feet hurt.',
    },
    ex: [
      ['Me gusta España.', 'Мені подобається Іспанія.', 'Мне нравится Испания.', 'I like Spain.'],
      ['¿Te gusta tu trabajo?', 'Тобі подобається твоя робота?', 'Тебе нравится твоя работа?', 'Do you like your job?'],
      ['A mi hijo le duele el estómago.', 'У мого сина болить живіт.', 'У моего сына болит живот.', 'My son has a stomach ache.'],
    ],
    check: { q: { uk: 'Me ___ las frutas.', ru: 'Me ___ las frutas.', en: 'Me ___ las frutas.' }, o: ['gusta', 'gustan', 'gusto'], a: 1 },
  },
  {
    id: 'reflexive',
    t: { uk: 'Зворотні дієслова: -ся = se', ru: 'Возвратные глаголы: -ся = se', en: 'Reflexive verbs: se' },
    b: {
      uk: 'Українське -ся в іспанській — це se. В інфінітиві воно пишеться разом у кінці: llamarse (називатися), levantarse (вставати), quedarse (залишатися), ducharse (митися в душі). А перед відмінюваним дієсловом стоїть окремим словом: me llamo.\nme llamo, te llamas, se llama, nos llamamos, os llamáis, se llaman.\nMe llamo Alyona — дослівно «я називаю себе Альоною».',
      ru: 'Русское -ся в испанском — это se. В инфинитиве оно пишется слитно в конце: llamarse (называться), levantarse (вставать), quedarse (оставаться), ducharse (принимать душ). А перед спрягаемым глаголом стоит отдельным словом: me llamo.\nme llamo, te llamas, se llama, nos llamamos, os llamáis, se llaman.\nMe llamo Alyona — дословно «я называю себя Алёной».',
      en: 'Reflexive verbs carry se, the Ukrainian and Russian -ся: llamarse (to be called), levantarse (to get up), quedarse (to stay), ducharse (to shower). In the infinitive se is attached to the end; with a conjugated verb it becomes a separate word in front: me llamo.\nme llamo, te llamas, se llama, nos llamamos, os llamáis, se llaman.\nMe llamo Alyona — literally “I call myself Alyona”.',
    },
    ex: [
      ['¿Cómo te llamas?', 'Як тебе звати?', 'Как тебя зовут?', 'What\'s your name?'],
      ['Me levanto a las siete.', 'Я встаю о сьомій.', 'Я встаю в семь.', 'I get up at seven.'],
      ['Nos quedamos en casa.', 'Ми залишаємося вдома.', 'Мы остаёмся дома.', 'We\'re staying home.'],
    ],
    check: { q: { uk: '¿Cómo ___ llama usted?', ru: '¿Cómo ___ llama usted?', en: '¿Cómo ___ llama usted?' }, o: ['te', 'se', 'me'], a: 1 },
  },
  {
    id: 'negation',
    t: { uk: 'Заперечення і питання', ru: 'Отрицание и вопросы', en: 'Negatives and questions' },
    b: {
      uk: 'no ставиться перед дієсловом: No entiendo — Не розумію.\nПодвійне заперечення, як в українській: No tengo nada — Я нічого не маю. No viene nadie — Ніхто не приходить. No voy nunca — Я ніколи не ходжу.\nПитання часто відрізняється лише інтонацією: Tienes coche. → ¿Tienes coche? На письмі знак питання ставлять і на початку: ¿...?\nПитальні слова пишуться зі знаком наголосу: qué, quién, dónde, cuándo, cómo, cuánto.',
      ru: 'no ставится перед глаголом: No entiendo — Не понимаю.\nДвойное отрицание, как в русском: No tengo nada — У меня ничего нет. No viene nadie — Никто не приходит. No voy nunca — Я никогда не хожу.\nВопрос часто отличается только интонацией: Tienes coche. → ¿Tienes coche? На письме знак вопроса ставят и в начале: ¿...?\nВопросительные слова пишутся со знаком ударения: qué, quién, dónde, cuándo, cómo, cuánto.',
      en: 'Put no before the verb: No entiendo — I don\'t understand.\nSpanish uses double negatives, as Ukrainian and Russian do: No tengo nada — I have nothing. No viene nadie — Nobody comes.\nA question often differs only in intonation: Tienes coche. → ¿Tienes coche? In writing, questions open with ¿.\nQuestion words carry an accent: qué, quién, dónde, cuándo, cómo, cuánto.',
    },
    ex: [
      ['No necesito nada.', 'Мені нічого не потрібно.', 'Мне ничего не нужно.', 'I don\'t need anything.'],
      ['¿Hablas inglés?', 'Ти розмовляєш англійською?', 'Ты говоришь по-английски?', 'Do you speak English?'],
      ['¿Dónde está la parada?', 'Де зупинка?', 'Где остановка?', 'Where is the stop?'],
    ],
    check: { q: { uk: 'Я нічого не розумію.', ru: 'Я ничего не понимаю.', en: 'I don\'t understand anything.' }, o: ['Entiendo nada.', 'No entiendo nada.', 'No entiendo algo.'], a: 1 },
  },
  {
    id: 'future',
    t: { uk: 'Майбутнє і недавнє минуле — легкий шлях', ru: 'Будущее и недавнее прошлое — лёгкий путь', en: 'The easy future and recent past' },
    b: {
      uk: 'Майбутнє без нових закінчень: ir a + інфінітив, як «буду робити». Voy a trabajar — Я буду працювати / Я збираюся працювати.\nМинулий час для подій сьогоднішнього дня і життєвого досвіду: haber + дієприкметник (-ado / -ido): he comido — я поїв, has trabajado, ha llegado, hemos visto, habéis hablado, han vivido. В Іспанії так кажуть про все, що сталося сьогодні: Hoy he hablado con mi jefe.\nЦих двох конструкцій вистачить для перших місяців.',
      ru: 'Будущее без новых окончаний: ir a + инфинитив, как «буду делать». Voy a trabajar — Я буду работать / Я собираюсь работать.\nПрошедшее время для событий сегодняшнего дня и жизненного опыта: haber + причастие (-ado / -ido): he comido — я поел, has trabajado, ha llegado, hemos visto, habéis hablado, han vivido. В Испании так говорят обо всём, что случилось сегодня: Hoy he hablado con mi jefe.\nЭтих двух конструкций хватит на первые месяцы.',
      en: 'The future without new endings: ir a + infinitive, like going to. Voy a trabajar — I\'m going to work.\nThe past for today and for experience: haber + participle (-ado / -ido): he comido — I have eaten, has trabajado, ha llegado, hemos visto, habéis hablado, han vivido. In Spain this is used for anything that happened today: Hoy he hablado con mi jefe.\nThese two patterns carry you through the first months.',
    },
    ex: [
      ['Mañana voy a llamar al médico.', 'Завтра я подзвоню лікарю.', 'Завтра я позвоню врачу.', 'Tomorrow I\'m going to call the doctor.'],
      ['¿Has comido?', 'Ти вже поїв?', 'Ты уже поел?', 'Have you eaten?'],
      ['Hoy he aprendido diez palabras.', 'Сьогодні я вивчив десять слів.', 'Сегодня я выучил десять слов.', 'Today I learned ten words.'],
    ],
    check: { q: { uk: 'Я збираюся купити хліб.', ru: 'Я собираюсь купить хлеб.', en: 'I\'m going to buy bread.' }, o: ['Voy comprar pan.', 'Voy a comprar pan.', 'Estoy a comprar pan.'], a: 1 },
  },
  {
    id: 'past',
    t: { uk: 'Минулий час: ви вже знаєте вид дієслова', ru: 'Прошедшее время: вы уже знаете вид глагола', en: 'Past tenses: think perfective vs imperfective' },
    b: {
      uk: 'Два минулі часи іспанської відповідають українським видам дієслова — тому вам вони дадуться легше, ніж англійцям.\nindefinido ≈ доконаний вид (що зробив? один раз, завершено): Ayer comí paella — Вчора я з\'їв паелью.\nimperfecto ≈ недоконаний вид (що робив? звично, фон, опис): De niño comía mucho — У дитинстві я багато їв.\nhablé, hablaste, habló… / hablaba, hablabas, hablaba… Якщо українською ви б сказали «зробив» — indefinido; «робив» (звичка, фон, опис) — imperfecto. Але завершена дія з точно названим часом — теж indefinido, хоча українською «робив»: Ayer trabajé ocho horas — Учора я працював вісім годин.',
      ru: 'Два прошедших времени испанского соответствуют русским видам глагола — поэтому вам они дадутся легче, чем англичанам.\nindefinido ≈ совершенный вид (что сделал? один раз, завершено): Ayer comí paella — Вчера я съел паэлью.\nimperfecto ≈ несовершенный вид (что делал? обычно, фон, описание): De niño comía mucho — В детстве я много ел.\nhablé, hablaste, habló… / hablaba, hablabas, hablaba… Если по-русски вы бы сказали «сделал» — indefinido; «делал» (привычка, фон, описание) — imperfecto. Но законченное действие с указанием срока — тоже indefinido, хотя по-русски «делал»: Ayer trabajé ocho horas — Вчера я работал восемь часов.',
      en: 'Spanish has two simple past tenses, and they map onto Ukrainian and Russian verb aspect.\nindefinido ≈ perfective (a completed, one-off action): Ayer comí paella — Yesterday I ate paella.\nimperfecto ≈ imperfective (habit, background, description): De niño comía mucho — As a child I used to eat a lot.\nhablé, hablaste, habló… / hablaba, hablabas, hablaba… If in Ukrainian you would say «зробив», use indefinido; «робив» (habit, background, description), use imperfecto. One trap: a finished action with a stated length of time is indefinido even though Ukrainian says «робив»: Ayer trabajé ocho horas — I worked eight hours yesterday.',
    },
    ex: [
      ['Llegué a España en marzo.', 'Я приїхала до Іспанії в березні.', 'Я приехала в Испанию в марте.', 'I arrived in Spain in March.'],
      ['En Ucrania trabajaba en un banco.', 'В Україні я працювала в банку.', 'В Украине я работала в банке.', 'In Ukraine I worked at a bank.'],
      ['Cuando llamaste, dormía.', 'Коли ти подзвонив, я спала.', 'Когда ты позвонил, я спала.', 'When you called, I was sleeping.'],
    ],
    check: { q: { uk: 'Вчора я купила хліб. → Ayer ___ pan.', ru: 'Вчера я купила хлеб. → Ayer ___ pan.', en: 'Yesterday I bought bread. → Ayer ___ pan.' }, o: ['compraba', 'compré', 'compro'], a: 1 },
  },
];

export const LESSONS = [...BASE, ...MORE_LESSONS];
