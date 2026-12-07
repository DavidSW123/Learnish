import { MORE_DIALOGUES } from './dialogues_more.js';

// Role-play dialogues. NPC lines: [es, uk, ru, en].
// Learner turns: { opts: [[es, uk, ru, en], ...], a: index of the fitting reply }.
// Wrong options are real, useful sentences that do not fit the moment; their translation explains why.
// ai: the scene as briefed to the AI conversation partner (English, for the model).

const BASE = [
  {
    id: 'doctor',
    t: { uk: 'Запис до лікаря', ru: 'Запись к врачу', en: 'Booking a doctor' },
    d: { uk: 'Ви дзвоните до поліклініки (centro de salud).', ru: 'Вы звоните в поликлинику (centro de salud).', en: 'You call the local health centre (centro de salud).' },
    ai: 'You are a receptionist at a Spanish public health centre (centro de salud) answering the phone. The learner wants a doctor\'s appointment. Ask for their health card (tarjeta sanitaria), what is wrong, and offer a time.',
    lines: [
      ['Buenos días, centro de salud. ¿En qué puedo ayudarle?', 'Добрий день, поліклініка. Чим можу допомогти?', 'Добрый день, поликлиника. Чем могу помочь?', 'Good morning, health centre. How can I help you?'],
      { opts: [
        ['Quiero pedir cita con el médico.', 'Я хочу записатися до лікаря.', 'Я хочу записаться к врачу.', 'I\'d like to book an appointment with the doctor.'],
        ['Quiero un café con leche.', 'Я хочу каву з молоком.', 'Я хочу кофе с молоком.', 'I\'d like a white coffee.'],
        ['Me llamo Alyona y tengo dos hijos.', 'Мене звати Альона, і в мене двоє дітей.', 'Меня зовут Алёна, и у меня двое детей.', 'My name is Alyona and I have two children.'],
      ], a: 0 },
      ['¿Tiene tarjeta sanitaria?', 'У Вас є картка медичного страхування (tarjeta sanitaria)?', 'У вас есть карточка медицинского страхования (tarjeta sanitaria)?', 'Do you have a health card?'],
      { opts: [
        ['No, gracias, solo estoy mirando.', 'Ні, дякую, я просто дивлюся.', 'Нет, спасибо, я просто смотрю.', 'No thanks, I\'m just looking.'],
        ['Sí, la tengo aquí.', 'Так, вона в мене тут.', 'Да, она у меня здесь.', 'Yes, I have it here.'],
        ['Sí, a las diez de la noche.', 'Так, о десятій вечора.', 'Да, в десять вечера.', 'Yes, at ten at night.'],
      ], a: 1 },
      ['¿Qué le pasa?', 'Що з Вами? На що скаржитеся?', 'Что с вами? На что жалуетесь?', 'What seems to be the problem?'],
      { opts: [
        ['Me gusta mucho el pescado.', 'Мені дуже подобається риба.', 'Мне очень нравится рыба.', 'I really like fish.'],
        ['Vivo en la calle Mayor.', 'Я живу на вулиці Майор.', 'Я живу на улице Майор.', 'I live on Calle Mayor.'],
        ['Me duele la garganta y tengo fiebre.', 'У мене болить горло, і є температура.', 'У меня болит горло, и есть температура.', 'I have a sore throat and a fever.'],
      ], a: 2 },
      ['Tiene cita mañana a las nueve y media con la doctora García.', 'Ви записані на завтра на пів на десяту до лікарки Гарсії.', 'Вы записаны на завтра на половину десятого к доктору Гарсии.', 'You have an appointment tomorrow at half past nine with Dr García.'],
      { opts: [
        ['Perfecto, muchas gracias.', 'Чудово, дуже дякую.', 'Отлично, большое спасибо.', 'Perfect, thank you very much.'],
        ['No, no tengo hijos.', 'Ні, у мене немає дітей.', 'Нет, у меня нет детей.', 'No, I don\'t have children.'],
        ['¿Cuánto cuesta el billete?', 'Скільки коштує квиток?', 'Сколько стоит билет?', 'How much is the ticket?'],
      ], a: 0 },
      ['De nada. ¡Que se mejore!', 'Нема за що. Одужуйте!', 'Не за что. Выздоравливайте!', 'You\'re welcome. Get well soon!'],
    ],
  },
  {
    id: 'padron',
    t: { uk: 'Реєстрація в мерії (padrón)', ru: 'Регистрация в мэрии (padrón)', en: 'Registering at the town hall' },
    d: { uk: 'Ви прийшли до мерії (ayuntamiento), щоб зареєструвати адресу.', ru: 'Вы пришли в мэрию (ayuntamiento), чтобы зарегистрировать адрес.', en: 'You are at the town hall (ayuntamiento) to register your address.' },
    ai: 'You are a clerk at a Spanish town hall (ayuntamiento). The learner has come to register their address in the padrón municipal. Ask about their appointment, documents (passport, rental contract) and how many people live at the address.',
    lines: [
      ['Buenos días. ¿Tiene cita previa?', 'Добрий день. Ви записані на прийом?', 'Добрый день. Вы записаны на приём?', 'Good morning. Do you have an appointment?'],
      { opts: [
        ['Sí, tengo fiebre.', 'Так, у мене температура.', 'Да, у меня температура.', 'Yes, I have a fever.'],
        ['Sí, tengo cita a las once.', 'Так, я записана на одинадцяту.', 'Да, я записана на одиннадцать.', 'Yes, I have an appointment at eleven.'],
        ['No, me gusta el té.', 'Ні, мені подобається чай.', 'Нет, мне нравится чай.', 'No, I like tea.'],
      ], a: 1 },
      ['Muy bien. ¿Qué trámite quiere hacer?', 'Добре. Яке питання Ви хочете вирішити?', 'Хорошо. Какой вопрос вы хотите решить?', 'Fine. What do you need to do today?'],
      { opts: [
        ['Quiero empadronarme.', 'Я хочу зареєструватися за адресою проживання.', 'Я хочу зарегистрироваться по месту жительства.', 'I want to register my address.'],
        ['Quiero comprar pan.', 'Я хочу купити хліб.', 'Я хочу купить хлеб.', 'I want to buy bread.'],
        ['Quiero ir a la playa.', 'Я хочу піти на пляж.', 'Я хочу пойти на пляж.', 'I want to go to the beach.'],
      ], a: 0 },
      ['Necesito su pasaporte y el contrato de alquiler.', 'Мені потрібні Ваш паспорт і договір оренди.', 'Мне нужны ваш паспорт и договор аренды.', 'I need your passport and the rental contract.'],
      { opts: [
        ['Lo siento, no tengo hambre.', 'Вибачте, я не голодна.', 'Извините, я не голодна.', 'Sorry, I\'m not hungry.'],
        ['Mi hermano vive en Polonia.', 'Мій брат живе в Польщі.', 'Мой брат живёт в Польше.', 'My brother lives in Poland.'],
        ['Aquí tiene mi pasaporte y el contrato.', 'Ось мій паспорт і договір.', 'Вот мой паспорт и договор.', 'Here are my passport and the contract.'],
      ], a: 2 },
      ['¿Cuántas personas viven en la vivienda?', 'Скільки людей проживає за цією адресою?', 'Сколько человек проживает по этому адресу?', 'How many people live at the address?'],
      { opts: [
        ['Tres: mi marido, mi hija y yo.', 'Троє: мій чоловік, моя донька і я.', 'Трое: мой муж, моя дочь и я.', 'Three: my husband, my daughter and me.'],
        ['A las tres de la tarde.', 'О третій дня.', 'В три часа дня.', 'At three in the afternoon.'],
        ['En el tercer piso.', 'На третьому поверсі.', 'На третьем этаже.', 'On the third floor.'],
      ], a: 0 },
      ['Firme aquí, por favor. Ahora le damos el certificado.', 'Підпишіть тут, будь ласка. Зараз ми видамо Вам довідку.', 'Подпишите здесь, пожалуйста. Сейчас мы выдадим вам справку.', 'Sign here, please. We\'ll give you the certificate now.'],
      { opts: [
        ['Sí, me duele la cabeza.', 'Так, у мене болить голова.', 'Да, у меня болит голова.', 'Yes, I have a headache.'],
        ['Gracias. ¿Me puede dar también una copia?', 'Дякую. Можете дати мені ще й копію?', 'Спасибо. Можете дать мне ещё и копию?', 'Thank you. Could you also give me a copy?'],
        ['¿Qué autobús va a la playa?', 'Який автобус їде на пляж?', 'Какой автобус идёт на пляж?', 'Which bus goes to the beach?'],
      ], a: 1 },
      ['Claro, aquí la tiene. ¡Que tenga un buen día!', 'Звісно, ось вона. Гарного дня!', 'Конечно, вот она. Хорошего дня!', 'Of course, here it is. Have a nice day!'],
    ],
  },
  {
    id: 'job',
    t: { uk: 'Співбесіда на роботу', ru: 'Собеседование на работу', en: 'Job interview' },
    d: { uk: 'Співбесіда на посаду помічниці кухаря в ресторані.', ru: 'Собеседование на должность помощницы повара в ресторане.', en: 'An interview for a kitchen assistant job in a restaurant.' },
    ai: 'You are the manager of a restaurant in Spain interviewing the learner for a kitchen assistant job. Ask their name, where they are from, their experience, languages, and when they can start. Mention hours and salary if asked.',
    lines: [
      ['Hola, siéntese, por favor. ¿Cómo se llama?', 'Добрий день, сідайте, будь ласка. Як Вас звати?', 'Здравствуйте, садитесь, пожалуйста. Как вас зовут?', 'Hello, please sit down. What\'s your name?'],
      { opts: [
        ['Tengo cuarenta años.', 'Мені сорок років.', 'Мне сорок лет.', 'I\'m forty.'],
        ['Me llamo Alyona Kovalenko.', 'Мене звати Альона Коваленко.', 'Меня зовут Алёна Коваленко.', 'My name is Alyona Kovalenko.'],
        ['Estoy muy cansada.', 'Я дуже втомилася.', 'Я очень устала.', 'I\'m very tired.'],
      ], a: 1 },
      ['¿De dónde es usted?', 'Звідки Ви?', 'Откуда вы?', 'Where are you from?'],
      { opts: [
        ['Soy de Ucrania, de Odesa.', 'Я з України, з Одеси.', 'Я из Украины, из Одессы.', 'I\'m from Ukraine, from Odesa.'],
        ['Estoy en la cocina.', 'Я на кухні.', 'Я на кухне.', 'I\'m in the kitchen.'],
        ['Mañana voy a Odesa.', 'Завтра я їду до Одеси.', 'Завтра я еду в Одессу.', 'I\'m going to Odesa tomorrow.'],
      ], a: 0 },
      ['¿Qué experiencia tiene?', 'Який у Вас досвід роботи?', 'Какой у вас опыт работы?', 'What experience do you have?'],
      { opts: [
        ['Quiero un billete para Madrid.', 'Я хочу квиток до Мадрида.', 'Я хочу билет до Мадрида.', 'I\'d like a ticket to Madrid.'],
        ['Mi hijo tiene fiebre.', 'У мого сина температура.', 'У моего сына температура.', 'My son has a fever.'],
        ['Trabajé cinco años en un restaurante.', 'Я п\'ять років пропрацювала в ресторані.', 'Я пять лет проработала в ресторане.', 'I worked in a restaurant for five years.'],
      ], a: 2 },
      ['¿Habla usted español?', 'Ви розмовляєте іспанською?', 'Вы говорите по-испански?', 'Do you speak Spanish?'],
      { opts: [
        ['Sí, tengo dos hermanos.', 'Так, у мене двоє братів.', 'Да, у меня два брата.', 'Yes, I have two brothers.'],
        ['Un poco. Estoy aprendiendo y también hablo inglés.', 'Трохи. Я вчу іспанську, а ще розмовляю англійською.', 'Немного. Я учу испанский, а ещё говорю по-английски.', 'A little. I\'m learning, and I also speak English.'],
        ['No, no me gusta el café.', 'Ні, я не люблю каву.', 'Нет, я не люблю кофе.', 'No, I don\'t like coffee.'],
      ], a: 1 },
      ['Muy bien. El horario es de lunes a viernes, de ocho a cuatro. ¿Puede empezar el lunes?', 'Добре. Графік — з понеділка по п\'ятницю, з восьмої до четвертої. Можете почати в понеділок?', 'Хорошо. График — с понедельника по пятницу, с восьми до четырёх. Можете начать в понедельник?', 'Good. The hours are Monday to Friday, eight to four. Can you start on Monday?'],
      { opts: [
        ['Sí, puedo empezar el lunes. ¿Cuál es el sueldo?', 'Так, я можу почати в понеділок. Яка зарплата?', 'Да, я могу начать в понедельник. Какая зарплата?', 'Yes, I can start on Monday. What\'s the salary?'],
        ['Sí, la farmacia está cerrada.', 'Так, аптека зачинена.', 'Да, аптека закрыта.', 'Yes, the pharmacy is closed.'],
        ['Me llamo Lunes.', 'Мене звати Понеділок.', 'Меня зовут Понедельник.', 'My name is Monday.'],
      ], a: 0 },
      ['Mil cuatrocientos euros al mes, con contrato. ¡Bienvenida al equipo!', 'Тисяча чотириста євро на місяць, з договором. Ласкаво просимо до команди!', 'Тысяча четыреста евро в месяц, с договором. Добро пожаловать в команду!', 'Fourteen hundred euros a month, with a contract. Welcome to the team!'],
    ],
  },
  {
    id: 'super',
    t: { uk: 'На касі в супермаркеті', ru: 'На кассе в супермаркете', en: 'At the supermarket checkout' },
    d: { uk: 'Ви розплачуєтеся за покупки.', ru: 'Вы расплачиваетесь за покупки.', en: 'You are paying for your shopping.' },
    ai: 'You are a cashier at a Spanish supermarket. Greet the learner, ask about a loyalty card and a bag, tell them the total, ask how they want to pay and whether they want the receipt.',
    lines: [
      ['Hola, buenas. ¿Tiene tarjeta de cliente?', 'Добрий день. У Вас є картка клієнта?', 'Здравствуйте. У вас есть карта покупателя?', 'Hi there. Do you have a loyalty card?'],
      { opts: [
        ['Sí, tengo treinta años.', 'Так, мені тридцять років.', 'Да, мне тридцать лет.', 'Yes, I\'m thirty.'],
        ['Sí, en la calle.', 'Так, на вулиці.', 'Да, на улице.', 'Yes, in the street.'],
        ['No, no tengo.', 'Ні, не маю.', 'Нет, у меня нет.', 'No, I don\'t.'],
      ], a: 2 },
      ['¿Necesita bolsa? Son diez céntimos.', 'Вам потрібен пакет? Він коштує десять центів.', 'Вам нужен пакет? Он стоит десять центов.', 'Do you need a bag? It\'s ten cents.'],
      { opts: [
        ['Sí, una bolsa, por favor.', 'Так, один пакет, будь ласка.', 'Да, один пакет, пожалуйста.', 'Yes, one bag, please.'],
        ['No, gracias, tengo fiebre.', 'Ні, дякую, у мене температура.', 'Нет, спасибо, у меня температура.', 'No thanks, I have a fever.'],
        ['Vivo aquí desde marzo.', 'Я живу тут з березня.', 'Я живу здесь с марта.', 'I\'ve lived here since March.'],
      ], a: 0 },
      ['Son veintitrés euros con cincuenta.', 'З Вас двадцять три євро п\'ятдесят.', 'С вас двадцать три евро пятьдесят.', 'That\'s twenty-three euros fifty.'],
      { opts: [
        ['¿Dónde está la parada?', 'Де зупинка?', 'Где остановка?', 'Where\'s the stop?'],
        ['¿Puedo pagar con tarjeta?', 'Можна заплатити карткою?', 'Можно заплатить картой?', 'Can I pay by card?'],
        ['Mucho gusto, me llamo Ana.', 'Дуже приємно, мене звати Ана.', 'Очень приятно, меня зовут Ана.', 'Nice to meet you, my name\'s Ana.'],
      ], a: 1 },
      ['Sí, claro. Acerque la tarjeta. ¿Quiere el tique?', 'Так, звісно. Прикладіть картку. Вам потрібен чек?', 'Да, конечно. Приложите карту. Вам нужен чек?', 'Sure. Tap your card. Would you like the receipt?'],
      { opts: [
        ['Tengo dos hijas.', 'У мене дві доньки.', 'У меня две дочери.', 'I have two daughters.'],
        ['Es urgente, llame a la policía.', 'Це терміново, викличте поліцію.', 'Это срочно, вызовите полицию.', 'It\'s urgent, call the police.'],
        ['Sí, por favor. Gracias.', 'Так, будь ласка. Дякую.', 'Да, пожалуйста. Спасибо.', 'Yes, please. Thank you.'],
      ], a: 2 },
      ['Aquí tiene. ¡Hasta luego!', 'Ось, тримайте. До побачення!', 'Вот, держите. До свидания!', 'Here you are. See you!'],
    ],
  },
  {
    id: 'pharmacy',
    t: { uk: 'В аптеці', ru: 'В аптеке', en: 'At the pharmacy' },
    d: { uk: 'Ваш син захворів, ви прийшли по ліки.', ru: 'Ваш сын заболел, вы пришли за лекарством.', en: 'Your son is ill and you need medicine.' },
    ai: 'You are a pharmacist in Spain. The learner needs medicine for their child who has a headache and a slight fever. Ask who it is for, the child\'s age, allergies, and explain the dose simply. Never give real medical advice beyond common over-the-counter guidance; suggest seeing a doctor if symptoms continue.',
    lines: [
      ['Buenas tardes. ¿Qué necesita?', 'Добрий день. Що Вам потрібно?', 'Добрый день. Что вам нужно?', 'Good afternoon. What do you need?'],
      { opts: [
        ['Un billete para Valencia.', 'Квиток до Валенсії.', 'Билет до Валенсии.', 'A ticket to Valencia.'],
        ['Algo para el dolor de cabeza, por favor.', 'Щось від головного болю, будь ласка.', 'Что-нибудь от головной боли, пожалуйста.', 'Something for a headache, please.'],
        ['Una habitación con baño.', 'Кімнату з ванною.', 'Комнату с ванной.', 'A room with a bathroom.'],
      ], a: 1 },
      ['¿Es para usted o para un niño?', 'Це для Вас чи для дитини?', 'Это для вас или для ребёнка?', 'Is it for you or for a child?'],
      { opts: [
        ['Para mi hijo. Tiene seis años.', 'Для мого сина. Йому шість років.', 'Для моего сына. Ему шесть лет.', 'For my son. He\'s six.'],
        ['Para mañana a las cinco.', 'На завтра о п\'ятій.', 'На завтра на пять.', 'For tomorrow at five.'],
        ['Para la cocina, es muy pequeña.', 'Для кухні, вона дуже маленька.', 'Для кухни, она очень маленькая.', 'For the kitchen, it\'s very small.'],
      ], a: 0 },
      ['Le doy este jarabe infantil. ¿Es alérgico a algún medicamento?', 'Дам Вам цей дитячий сироп. У нього є алергія на якісь ліки?', 'Дам вам этот детский сироп. У него есть аллергия на какие-нибудь лекарства?', 'I\'ll give you this children\'s syrup. Is he allergic to any medicine?'],
      { opts: [
        ['No, no tengo coche.', 'Ні, у мене немає машини.', 'Нет, у меня нет машины.', 'No, I don\'t have a car.'],
        ['Sí, es mi hermano.', 'Так, це мій брат.', 'Да, это мой брат.', 'Yes, he\'s my brother.'],
        ['No, no tiene alergias.', 'Ні, алергії в нього немає.', 'Нет, аллергии у него нет.', 'No, he has no allergies.'],
      ], a: 2 },
      ['Cinco mililitros cada ocho horas, después de comer.', 'П\'ять мілілітрів кожні вісім годин, після їжі.', 'Пять миллилитров каждые восемь часов, после еды.', 'Five millilitres every eight hours, after meals.'],
      { opts: [
        ['¿A qué hora sale el tren?', 'О котрій відправляється поїзд?', 'Во сколько отправляется поезд?', 'What time does the train leave?'],
        ['Me gusta mucho bailar.', 'Я дуже люблю танцювати.', 'Я очень люблю танцевать.', 'I love dancing.'],
        ['Cada ocho horas, vale. ¿Cuánto es?', 'Кожні вісім годин, зрозуміло. Скільки з мене?', 'Каждые восемь часов, понятно. Сколько с меня?', 'Every eight hours, okay. How much is it?'],
      ], a: 2 },
      ['Son seis euros con veinte. ¡Que se mejore su hijo!', 'Шість євро двадцять центів. Швидкого одужання Вашому синові!', 'Шесть евро двадцать центов. Скорейшего выздоровления вашему сыну!', 'That\'s six euros twenty. I hope your son gets better soon!'],
    ],
  },
  {
    id: 'flat',
    t: { uk: 'Оренда квартири', ru: 'Аренда квартиры', en: 'Renting a flat' },
    d: { uk: 'Ви дзвоните власникові квартири з оголошення.', ru: 'Вы звоните владельцу квартиры из объявления.', en: 'You call the owner of a flat you saw advertised.' },
    ai: 'You are a landlord in Spain answering a phone call about your two-bedroom flat for rent on Calle Sol: 700 euros a month, one month deposit, water included, electricity not. Answer the learner\'s questions and arrange a viewing.',
    lines: [
      ['¿Sí? ¿Dígame?', 'Алло, слухаю.', 'Алло, слушаю.', 'Hello?'],
      { opts: [
        ['Hola, me duele el estómago.', 'Добрий день, у мене болить живіт.', 'Здравствуйте, у меня болит живот.', 'Hello, I have a stomach ache.'],
        ['Hola, ¿cuánto cuesta el pan?', 'Добрий день, скільки коштує хліб?', 'Здравствуйте, сколько стоит хлеб?', 'Hello, how much is the bread?'],
        ['Hola, llamo por el piso de la calle Sol. ¿Está libre?', 'Добрий день, я дзвоню щодо квартири на вулиці Соль. Вона ще вільна?', 'Здравствуйте, я звоню по поводу квартиры на улице Соль. Она ещё свободна?', 'Hello, I\'m calling about the flat on Calle Sol. Is it still available?'],
      ], a: 2 },
      ['Sí, todavía está libre. Tiene dos habitaciones.', 'Так, ще вільна. У ній дві спальні.', 'Да, ещё свободна. В ней две спальни.', 'Yes, it\'s still available. It has two bedrooms.'],
      { opts: [
        ['¿Cuánto es el alquiler?', 'Скільки коштує оренда?', 'Сколько стоит аренда?', 'How much is the rent?'],
        ['¿Cuántos hermanos tiene usted?', 'Скільки у Вас братів і сестер?', 'Сколько у вас братьев и сестёр?', 'How many brothers and sisters do you have?'],
        ['¿Dónde está el médico?', 'Де лікар?', 'Где врач?', 'Where is the doctor?'],
      ], a: 0 },
      ['Setecientos euros al mes, más un mes de fianza.', 'Сімсот євро на місяць, плюс застава в розмірі місячної плати.', 'Семьсот евро в месяц, плюс залог в размере месячной платы.', 'Seven hundred euros a month, plus one month\'s deposit.'],
      { opts: [
        ['¿Está usted embarazada?', 'Ви вагітні?', 'Вы беременны?', 'Are you pregnant?'],
        ['¿Están incluidos el agua y la luz?', 'Вода й світло включені в оплату?', 'Вода и свет включены в оплату?', 'Are water and electricity included?'],
        ['Tengo cita con el médico.', 'У мене запис до лікаря.', 'У меня запись к врачу.', 'I have a doctor\'s appointment.'],
      ], a: 1 },
      ['El agua sí, la luz no. ¿Quiere verlo?', 'Вода — так, світло — ні. Хочете подивитися?', 'Вода — да, свет — нет. Хотите посмотреть?', 'Water yes, electricity no. Would you like to see it?'],
      { opts: [
        ['No, gracias, solo estoy mirando.', 'Ні, дякую, я просто дивлюся.', 'Нет, спасибо, я просто смотрю.', 'No thanks, I\'m just looking.'],
        ['Sí, un café con leche.', 'Так, каву з молоком.', 'Да, кофе с молоком.', 'Yes, a white coffee.'],
        ['Sí. ¿Puedo ir mañana por la tarde?', 'Так. Можна прийти завтра по обіді?', 'Да. Можно прийти завтра после обеда?', 'Yes. Can I come tomorrow afternoon?'],
      ], a: 2 },
      ['Perfecto. Mañana a las cinco en el portal. ¡Hasta mañana!', 'Чудово. Завтра о п\'ятій біля під\'їзду. До завтра!', 'Отлично. Завтра в пять у подъезда. До завтра!', 'Great. Tomorrow at five at the front door. See you tomorrow!'],
    ],
  },
];

export const DIALOGUES = [...BASE, ...MORE_DIALOGUES];

export const FREE_CHAT = {
  id: 'free',
  t: { uk: 'Вільна розмова', ru: 'Свободный разговор', en: 'Free conversation' },
  d: { uk: 'Поговоріть з AI про що завгодно: себе, сім\'ю, роботу, плани.', ru: 'Поговорите с AI о чём угодно: о себе, семье, работе, планах.', en: 'Chat with the AI about anything: yourself, family, work, plans.' },
  ai: 'You are a friendly Spanish neighbour having a relaxed chat with the learner, who recently moved to Spain from Ukraine. Ask about their day, family, work, and life in Spain. Be warm and patient.',
};
