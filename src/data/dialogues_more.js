// Ten more role-play dialogues (same shape as DIALOGUES).
export const MORE_DIALOGUES = [
  {
    "id": "bank",
    "t": {
      "uk": "Відкриття рахунку в банку",
      "ru": "Открытие счёта в банке",
      "en": "Opening a bank account"
    },
    "d": {
      "uk": "Ви прийшли до банку, щоб відкрити рахунок.",
      "ru": "Вы пришли в банк, чтобы открыть счёт.",
      "en": "You are at a bank to open an account."
    },
    "ai": "You are a clerk at a Spanish bank branch. The learner wants to open a current account. Ask for their NIE or passport and their address, explain the debit card and fees simply, and offer to set up online banking and the bank's app.",
    "lines": [
      [
        "Buenos días. ¿En qué puedo ayudarle?",
        "Добрий день. Чим можу допомогти?",
        "Добрый день. Чем могу помочь?",
        "Good morning. How can I help you?"
      ],
      {
        "opts": [
          [
            "Quiero cortarme el pelo.",
            "Я хочу підстригтися.",
            "Я хочу подстричься.",
            "I'd like a haircut."
          ],
          [
            "Quiero abrir una cuenta, por favor.",
            "Я хочу відкрити рахунок, будь ласка.",
            "Я хочу открыть счёт, пожалуйста.",
            "I'd like to open an account, please."
          ],
          [
            "Busco un piso de dos habitaciones.",
            "Я шукаю квартиру з двома спальнями.",
            "Я ищу квартиру с двумя спальнями.",
            "I'm looking for a two-bedroom flat."
          ]
        ],
        "a": 1
      },
      [
        "Muy bien. ¿Tiene NIE o pasaporte?",
        "Добре. У Вас є NIE або паспорт?",
        "Хорошо. У вас есть NIE или паспорт?",
        "Fine. Do you have an NIE or a passport?"
      ],
      {
        "opts": [
          [
            "No, gracias, no fumo.",
            "Ні, дякую, я не курю.",
            "Нет, спасибо, я не курю.",
            "No thanks, I don't smoke."
          ],
          [
            "Sí, tengo un perro pequeño.",
            "Так, у мене є маленький собака.",
            "Да, у меня есть маленькая собака.",
            "Yes, I have a small dog."
          ],
          [
            "Sí, tengo NIE. Aquí lo tiene.",
            "Так, у мене є NIE. Ось, будь ласка.",
            "Да, у меня есть NIE. Вот, пожалуйста.",
            "Yes, I have an NIE. Here you are."
          ]
        ],
        "a": 2
      },
      [
        "Gracias. ¿Cuál es su dirección?",
        "Дякую. Яка Ваша адреса?",
        "Спасибо. Какой у вас адрес?",
        "Thank you. What's your address?"
      ],
      {
        "opts": [
          [
            "Calle de la Paz, número doce, segundo B.",
            "Вулиця Пас, будинок дванадцять, другий поверх, квартира B.",
            "Улица Пас, дом двенадцать, второй этаж, квартира B.",
            "Calle de la Paz, number twelve, second floor, B."
          ],
          [
            "Soy de Ucrania.",
            "Я з України.",
            "Я из Украины.",
            "I'm from Ukraine."
          ],
          [
            "Hoy es treinta de mayo.",
            "Сьогодні тридцяте травня.",
            "Сегодня тридцатое мая.",
            "Today is the thirtieth of May."
          ]
        ],
        "a": 0
      },
      [
        "Le damos una tarjeta de débito. Llega a su casa en una semana.",
        "Ми дамо Вам дебетову картку. Її доставлять Вам додому за тиждень.",
        "Мы дадим вам дебетовую карту. Её доставят вам домой через неделю.",
        "We'll give you a debit card. It will arrive at your home in a week."
      ],
      {
        "opts": [
          [
            "Me duele la espalda desde ayer.",
            "З учорашнього дня в мене болить спина.",
            "Со вчерашнего дня у меня болит спина.",
            "My back has been hurting since yesterday."
          ],
          [
            "El tren sale a las ocho.",
            "Поїзд відправляється о восьмій.",
            "Поезд отправляется в восемь.",
            "The train leaves at eight."
          ],
          [
            "Muy bien. ¿La cuenta tiene comisiones?",
            "Добре. А за обслуговування рахунку є комісія?",
            "Хорошо. А за обслуживание счёта есть комиссия?",
            "Good. Are there any fees on the account?"
          ]
        ],
        "a": 2
      },
      [
        "No, es gratis. ¿Quiere también la banca online?",
        "Ні, він безкоштовний. Хочете також онлайн-банкінг?",
        "Нет, он бесплатный. Хотите также интернет-банк?",
        "No, it's free. Would you also like online banking?"
      ],
      {
        "opts": [
          [
            "Sí, por favor. ¿Me ayuda con la aplicación?",
            "Так, будь ласка. Допоможете мені із застосунком?",
            "Да, пожалуйста. Поможете мне с приложением?",
            "Yes, please. Can you help me with the app?"
          ],
          [
            "Sí, un kilo de tomates.",
            "Так, кілограм помідорів.",
            "Да, килограмм помидоров.",
            "Yes, a kilo of tomatoes."
          ],
          [
            "No, hoy no llueve.",
            "Ні, сьогодні не йде дощ.",
            "Нет, сегодня нет дождя.",
            "No, it isn't raining today."
          ]
        ],
        "a": 0
      },
      [
        "Claro. Descargue la aplicación y le explico cómo funciona.",
        "Звісно. Завантажте застосунок, і я поясню, як він працює.",
        "Конечно. Скачайте приложение, и я объясню, как оно работает.",
        "Of course. Download the app and I'll explain how it works."
      ]
    ]
  },
  {
    "id": "sepe",
    "t": {
      "uk": "У службі зайнятості (oficina de empleo)",
      "ru": "В службе занятости (oficina de empleo)",
      "en": "At the employment office (oficina de empleo)"
    },
    "d": {
      "uk": "Ви прийшли до служби зайнятості (oficina de empleo), щоб стати на облік і шукати роботу.",
      "ru": "Вы пришли в службу занятости (oficina de empleo), чтобы встать на учёт и искать работу.",
      "en": "You are at the employment office (oficina de empleo) to register as a job seeker."
    },
    "ai": "You are a clerk at a Spanish public employment office (SEPE / oficina de empleo). The learner wants to register as a job seeker (demandante de empleo). Check their appointment (cita previa) and documents (NIE, Social Security number), ask about their work experience, and offer free courses in Spanish or computing.",
    "lines": [
      [
        "Buenos días. Siéntese. ¿Qué necesita?",
        "Добрий день. Сідайте. Що Вам потрібно?",
        "Добрый день. Садитесь. Что вам нужно?",
        "Good morning. Have a seat. What do you need?"
      ],
      {
        "opts": [
          [
            "Quiero inscribirme como demandante de empleo.",
            "Я хочу стати на облік, щоб шукати роботу.",
            "Я хочу встать на учёт, чтобы искать работу.",
            "I'd like to register as a job seeker."
          ],
          [
            "Quiero el menú del día, por favor.",
            "Мені комплексний обід (menú del día), будь ласка.",
            "Мне комплексный обед (menú del día), пожалуйста.",
            "I'd like the set menu, please."
          ],
          [
            "Quiero cambiar de móvil.",
            "Я хочу поміняти телефон.",
            "Я хочу поменять телефон.",
            "I want to get a new phone."
          ]
        ],
        "a": 0
      },
      [
        "¿Tiene cita previa?",
        "Ви записані на прийом?",
        "Вы записаны на приём?",
        "Do you have an appointment?"
      ],
      {
        "opts": [
          [
            "No, gracias, ya he comido.",
            "Ні, дякую, я вже поїла.",
            "Нет, спасибо, я уже поела.",
            "No thanks, I've already eaten."
          ],
          [
            "Sí, vivo en el tercer piso.",
            "Так, я живу на третьому поверсі.",
            "Да, я живу на третьем этаже.",
            "Yes, I live on the third floor."
          ],
          [
            "Sí, la pedí por internet. Es a las diez.",
            "Так, я записалася через інтернет. На десяту.",
            "Да, я записалась через интернет. На десять.",
            "Yes, I booked it online. It's at ten."
          ]
        ],
        "a": 2
      },
      [
        "Bien. Necesito su NIE y su número de la Seguridad Social.",
        "Добре. Мені потрібні Ваш NIE і номер соціального страхування (Seguridad Social).",
        "Хорошо. Мне нужны ваш NIE и номер социального страхования (Seguridad Social).",
        "Fine. I need your NIE and your Social Security number."
      ],
      {
        "opts": [
          [
            "Es el autobús número cinco.",
            "Це автобус номер п'ять.",
            "Это автобус номер пять.",
            "It's the number five bus."
          ],
          [
            "Aquí tiene el NIE. El número está en este papel.",
            "Ось NIE. Номер — на цьому папірці.",
            "Вот NIE. Номер — на этой бумажке.",
            "Here's my NIE. The number is on this piece of paper."
          ],
          [
            "Mi hermano vive en Alemania.",
            "Мій брат живе в Німеччині.",
            "Мой брат живёт в Германии.",
            "My brother lives in Germany."
          ]
        ],
        "a": 1
      },
      [
        "Gracias. ¿En qué ha trabajado antes?",
        "Дякую. Ким Ви працювали раніше?",
        "Спасибо. Кем вы работали раньше?",
        "Thank you. What work have you done before?"
      ],
      {
        "opts": [
          [
            "Mi marido trabaja en un hotel.",
            "Мій чоловік працює в готелі.",
            "Мой муж работает в гостинице.",
            "My husband works in a hotel."
          ],
          [
            "Hoy no puedo, lo siento.",
            "Сьогодні я не можу, вибачте.",
            "Сегодня я не могу, извините.",
            "I can't today, sorry."
          ],
          [
            "Trabajé diez años de contable en Ucrania.",
            "Я десять років працювала бухгалтером в Україні.",
            "Я десять лет работала бухгалтером в Украине.",
            "I worked as an accountant in Ukraine for ten years."
          ]
        ],
        "a": 2
      },
      [
        "Muy bien. Hay cursos gratis de español y de informática. ¿Le interesan?",
        "Добре. Є безкоштовні курси іспанської та комп'ютерної грамотності. Вас вони цікавлять?",
        "Хорошо. Есть бесплатные курсы испанского и компьютерной грамотности. Вам интересно?",
        "Good. There are free courses in Spanish and computing. Are you interested?"
      ],
      {
        "opts": [
          [
            "No, gracias, ya tengo bolsa.",
            "Ні, дякую, у мене вже є пакет.",
            "Нет, спасибо, у меня уже есть пакет.",
            "No thanks, I already have a bag."
          ],
          [
            "Sí, mucho. ¿Cómo me apunto?",
            "Так, дуже. Як мені записатися?",
            "Да, очень. Как мне записаться?",
            "Yes, very. How do I sign up?"
          ],
          [
            "Sí, dos billetes de ida.",
            "Так, два квитки в один бік.",
            "Да, два билета в одну сторону.",
            "Yes, two one-way tickets."
          ]
        ],
        "a": 1
      },
      [
        "Yo la apunto ahora. Y aquí tiene su documento de demandante de empleo.",
        "Я Вас зараз запишу. А ось Ваша довідка про постановку на облік.",
        "Я вас сейчас запишу. А вот ваша справка о постановке на учёт.",
        "I'll sign you up now. And here is your job seeker document."
      ]
    ]
  },
  {
    "id": "teacher",
    "t": {
      "uk": "Зустріч з учителькою",
      "ru": "Встреча с учительницей",
      "en": "Meeting the teacher"
    },
    "d": {
      "uk": "Ви прийшли до школи поговорити з учителькою вашого сина.",
      "ru": "Вы пришли в школу поговорить с учительницей вашего сына.",
      "en": "You meet your son's class teacher at school."
    },
    "ai": "You are Laura, the class teacher (tutora) of the learner's eight-year-old son, Marko, at a Spanish primary school. Tell the parent how he is doing, mention his Spanish support classes, give simple tips for homework and reading at home, and answer questions about the school canteen (comedor). Be warm and encouraging.",
    "lines": [
      [
        "Buenas tardes. Usted es la madre de Marko, ¿verdad?",
        "Добрий день. Ви мама Марка, так?",
        "Добрый день. Вы мама Марко, да?",
        "Good afternoon. You're Marko's mum, aren't you?"
      ],
      {
        "opts": [
          [
            "No, gracias, pago con tarjeta.",
            "Ні, дякую, я заплачу карткою.",
            "Нет, спасибо, я заплачу картой.",
            "No thanks, I'll pay by card."
          ],
          [
            "Sí, soy yo. Mucho gusto.",
            "Так, це я. Дуже приємно.",
            "Да, это я. Очень приятно.",
            "Yes, that's me. Nice to meet you."
          ],
          [
            "Sí, a las ocho de la mañana.",
            "Так, о восьмій ранку.",
            "Да, в восемь утра.",
            "Yes, at eight in the morning."
          ]
        ],
        "a": 1
      },
      [
        "Soy Laura, su tutora. Marko es muy simpático y trabaja bien en clase.",
        "Я Лаура, його класна керівниця. Марко дуже привітний і добре працює на уроках.",
        "Я Лаура, его классный руководитель. Марко очень милый и хорошо работает на уроках.",
        "I'm Laura, his class teacher. Marko is very friendly and works well in class."
      ],
      {
        "opts": [
          [
            "Me alegro mucho. ¿Y qué tal con el español?",
            "Я дуже рада. А як у нього з іспанською?",
            "Я очень рада. А как у него с испанским?",
            "I'm so glad. And how is his Spanish?"
          ],
          [
            "Lo siento, el piso ya no está libre.",
            "Вибачте, квартира вже зайнята.",
            "Извините, квартира уже занята.",
            "Sorry, the flat is no longer available."
          ],
          [
            "Necesito una bolsa, por favor.",
            "Мені потрібен пакет, будь ласка.",
            "Мне нужен пакет, пожалуйста.",
            "I need a bag, please."
          ]
        ],
        "a": 0
      },
      [
        "Le cuesta un poco. Va a clases de apoyo dos días a la semana.",
        "Йому трохи важко. Двічі на тиждень він ходить на додаткові заняття.",
        "Ему немного трудно. Два раза в неделю он ходит на дополнительные занятия.",
        "He finds it a bit hard. He goes to support classes two days a week."
      ],
      {
        "opts": [
          [
            "¿A qué hora cierra la farmacia?",
            "О котрій зачиняється аптека?",
            "Во сколько закрывается аптека?",
            "What time does the pharmacy close?"
          ],
          [
            "Dos cafés con leche, por favor.",
            "Дві кави з молоком, будь ласка.",
            "Два кофе с молоком, пожалуйста.",
            "Two white coffees, please."
          ],
          [
            "Muy bien. ¿Cómo puedo ayudarle en casa?",
            "Добре. Як я можу допомогти йому вдома?",
            "Хорошо. Как я могу помочь ему дома?",
            "Good. How can I help him at home?"
          ]
        ],
        "a": 2
      },
      [
        "Lea con él un poco cada día. Y mire sus deberes por la tarde.",
        "Читайте з ним потроху щодня. І перевіряйте його домашні завдання по обіді.",
        "Читайте с ним понемногу каждый день. И проверяйте его домашние задания после обеда.",
        "Read with him a little every day. And check his homework in the afternoon."
      ],
      {
        "opts": [
          [
            "De acuerdo. ¿Y come bien en el comedor?",
            "Гаразд. А він добре їсть у шкільній їдальні?",
            "Хорошо. А он хорошо ест в школьной столовой?",
            "All right. And does he eat well in the school canteen?"
          ],
          [
            "¿Cuánto es el alquiler?",
            "Скільки коштує оренда?",
            "Сколько стоит аренда?",
            "How much is the rent?"
          ],
          [
            "No, no tengo cuenta en el banco.",
            "Ні, у мене немає рахунку в банку.",
            "Нет, у меня нет счёта в банке.",
            "No, I don't have a bank account."
          ]
        ],
        "a": 0
      },
      [
        "Sí, come muy bien. ¡Le encantan las lentejas!",
        "Так, їсть дуже добре. Він обожнює сочевицю!",
        "Да, ест очень хорошо. Он обожает чечевицу!",
        "Yes, he eats very well. He loves lentils!"
      ],
      {
        "opts": [
          [
            "Un kilo de lentejas, por favor.",
            "Кілограм сочевиці, будь ласка.",
            "Килограмм чечевицы, пожалуйста.",
            "A kilo of lentils, please."
          ],
          [
            "¡Qué bien! Muchas gracias por todo.",
            "Як добре! Щиро дякую за все.",
            "Как хорошо! Большое спасибо за всё.",
            "That's great! Thank you very much for everything."
          ],
          [
            "Me duele mucho una muela.",
            "У мене дуже болить зуб.",
            "У меня сильно болит зуб.",
            "I have a bad toothache."
          ]
        ],
        "a": 1
      },
      [
        "De nada. Si tiene preguntas, escríbame por la aplicación del colegio.",
        "Нема за що. Якщо будуть питання, пишіть мені в шкільному застосунку.",
        "Не за что. Если будут вопросы, пишите мне в школьном приложении.",
        "You're welcome. If you have any questions, message me on the school app."
      ]
    ]
  },
  {
    "id": "repair",
    "t": {
      "uk": "Дзвінок про ремонт",
      "ru": "Звонок о ремонте",
      "en": "Calling about a repair"
    },
    "d": {
      "uk": "У квартирі зламався газовий котел (caldera). Ви дзвоните власникові.",
      "ru": "В квартире сломался газовый котёл (caldera). Вы звоните хозяину квартиры.",
      "en": "The boiler (caldera) in your flat has broken. You call your landlord."
    },
    "ai": "You are Antonio, a landlord in Spain. Your tenant, the learner, calls because the boiler (caldera) has broken and there is no hot water or heating. Ask since when and what exactly happens, arrange a time for a technician to come, and reassure them that you will pay for the repair.",
    "lines": [
      [
        "Hola, Alyona. ¿Qué tal? ¿Pasa algo?",
        "Добрий день, Альоно. Як справи? Щось сталося?",
        "Здравствуйте, Алёна. Как дела? Что-то случилось?",
        "Hello, Alyona. How are you? Is something wrong?"
      ],
      {
        "opts": [
          [
            "Hola, Antonio. Se ha roto la caldera y no hay agua caliente.",
            "Добрий день, Антоніо. Зламався котел, і немає гарячої води.",
            "Здравствуйте, Антонио. Сломался котёл, и нет горячей воды.",
            "Hello, Antonio. The boiler has broken and there's no hot water."
          ],
          [
            "Hola. Una mesa para dos, por favor.",
            "Добрий день. Столик на двох, будь ласка.",
            "Здравствуйте. Столик на двоих, пожалуйста.",
            "Hello. A table for two, please."
          ],
          [
            "Hola. Me llamo Alyona y soy de Ucrania.",
            "Добрий день. Мене звати Альона, я з України.",
            "Здравствуйте. Меня зовут Алёна, я из Украины.",
            "Hello. My name is Alyona and I'm from Ukraine."
          ]
        ],
        "a": 0
      },
      [
        "Vaya, lo siento. ¿Desde cuándo?",
        "Ох, шкода. Відколи?",
        "Ох, сочувствую. С какого времени?",
        "Oh dear, I'm sorry. Since when?"
      ],
      {
        "opts": [
          [
            "Desde Ucrania, en autobús.",
            "З України, автобусом.",
            "Из Украины, на автобусе.",
            "From Ukraine, by bus."
          ],
          [
            "Desde ayer por la noche.",
            "З учорашнього вечора.",
            "Со вчерашнего вечера.",
            "Since last night."
          ],
          [
            "Con leche y sin azúcar.",
            "З молоком і без цукру.",
            "С молоком и без сахара.",
            "With milk and no sugar."
          ]
        ],
        "a": 1
      },
      [
        "Voy a llamar al técnico. ¿Cuándo está usted en casa?",
        "Я подзвоню майстрові. Коли Ви вдома?",
        "Я позвоню мастеру. Когда вы дома?",
        "I'll call the technician. When are you at home?"
      ],
      {
        "opts": [
          [
            "Estoy muy bien, gracias.",
            "У мене все дуже добре, дякую.",
            "У меня всё отлично, спасибо.",
            "I'm very well, thank you."
          ],
          [
            "Mi casa tiene dos habitaciones.",
            "У моїй квартирі дві спальні.",
            "В моей квартире две спальни.",
            "My flat has two bedrooms."
          ],
          [
            "Por las tardes, a partir de las tres.",
            "По обіді, з третьої години.",
            "После обеда, с трёх часов.",
            "In the afternoons, from three o'clock."
          ]
        ],
        "a": 2
      },
      [
        "El técnico puede ir mañana entre las cuatro y las seis. ¿Le va bien?",
        "Майстер може прийти завтра між четвертою і шостою. Вам зручно?",
        "Мастер может прийти завтра с четырёх до шести. Вам удобно?",
        "The technician can come tomorrow between four and six. Does that suit you?"
      ],
      {
        "opts": [
          [
            "No, gracias, no bebo alcohol.",
            "Ні, дякую, я не п'ю алкоголь.",
            "Нет, спасибо, я не пью алкоголь.",
            "No thanks, I don't drink alcohol."
          ],
          [
            "Sí, perfecto. ¿Tengo que pagar yo la reparación?",
            "Так, чудово. Мені треба платити за ремонт?",
            "Да, отлично. Мне нужно платить за ремонт?",
            "Yes, perfect. Do I have to pay for the repair?"
          ],
          [
            "Sí, con tarjeta, por favor.",
            "Так, карткою, будь ласка.",
            "Да, картой, пожалуйста.",
            "Yes, by card, please."
          ]
        ],
        "a": 1
      },
      [
        "No, no se preocupe, la pago yo. Cualquier cosa, me llama.",
        "Ні, не хвилюйтеся, я заплачу. Якщо що — телефонуйте мені.",
        "Нет, не волнуйтесь, я заплачу. Если что — звоните мне.",
        "No, don't worry, I'll pay for it. If anything comes up, give me a call."
      ]
    ]
  },
  {
    "id": "restaurant",
    "t": {
      "uk": "У ресторані",
      "ru": "В ресторане",
      "en": "At a restaurant"
    },
    "d": {
      "uk": "Ви обідаєте в ресторані й замовляєте комплексний обід (menú del día).",
      "ru": "Вы обедаете в ресторане и заказываете комплексный обед (menú del día).",
      "en": "You are having lunch at a restaurant and order the set menu (menú del día)."
    },
    "ai": "You are a waiter at a Spanish restaurant at lunchtime. The learner, eating alone, orders the menú del día: offer two first courses, two second courses, a drink, and dessert or coffee. Answer questions about allergies and bring the bill when asked.",
    "lines": [
      [
        "Hola, buenas. ¿Cuántas personas?",
        "Добрий день. Скільки вас?",
        "Здравствуйте. Сколько вас?",
        "Hi there. How many people?"
      ],
      {
        "opts": [
          [
            "Es la una y media.",
            "Зараз пів на другу.",
            "Сейчас половина второго.",
            "It's half past one."
          ],
          [
            "Vivo en el quinto piso.",
            "Я живу на п'ятому поверсі.",
            "Я живу на пятом этаже.",
            "I live on the fifth floor."
          ],
          [
            "Solo yo, gracias.",
            "Тільки я, дякую.",
            "Только я, спасибо.",
            "Just me, thanks."
          ]
        ],
        "a": 2
      },
      [
        "Muy bien. De primero hay sopa o ensalada. ¿Qué quiere?",
        "Добре. На перше є суп або салат. Що бажаєте?",
        "Хорошо. На первое есть суп или салат. Что желаете?",
        "Fine. For the first course there's soup or salad. What would you like?"
      ],
      {
        "opts": [
          [
            "La ensalada, por favor.",
            "Салат, будь ласка.",
            "Салат, пожалуйста.",
            "The salad, please."
          ],
          [
            "Un billete de ida, por favor.",
            "Квиток в один бік, будь ласка.",
            "Билет в одну сторону, пожалуйста.",
            "A one-way ticket, please."
          ],
          [
            "Mi hijo tiene ocho años.",
            "Моєму синові вісім років.",
            "Моему сыну восемь лет.",
            "My son is eight."
          ]
        ],
        "a": 0
      },
      [
        "¿Y de segundo? Hay pollo asado o merluza.",
        "А на друге? Є запечена курка або хек.",
        "А на второе? Есть запечённая курица или хек.",
        "And for the main course? There's roast chicken or hake."
      ],
      {
        "opts": [
          [
            "El segundo piso, a la derecha.",
            "Другий поверх, праворуч.",
            "Второй этаж, направо.",
            "The second floor, on the right."
          ],
          [
            "La merluza. ¿Lleva frutos secos? Tengo alergia.",
            "Хек. У ньому є горіхи? У мене алергія.",
            "Хек. В нём есть орехи? У меня аллергия.",
            "The hake. Does it have nuts in it? I'm allergic."
          ],
          [
            "Mañana a las ocho, en la estación.",
            "Завтра о восьмій, на вокзалі.",
            "Завтра в восемь, на вокзале.",
            "Tomorrow at eight, at the station."
          ]
        ],
        "a": 1
      },
      [
        "No, no lleva frutos secos. ¿Y para beber?",
        "Ні, горіхів у ньому немає. А що будете пити?",
        "Нет, орехов в нём нет. А что будете пить?",
        "No, it has no nuts. And to drink?"
      ],
      {
        "opts": [
          [
            "Agua sin gas, por favor.",
            "Негазовану воду, будь ласка.",
            "Воду без газа, пожалуйста.",
            "Still water, please."
          ],
          [
            "En efectivo, por favor.",
            "Готівкою, будь ласка.",
            "Наличными, пожалуйста.",
            "In cash, please."
          ],
          [
            "Para el lunes por la mañana.",
            "На ранок понеділка.",
            "На утро понедельника.",
            "For Monday morning."
          ]
        ],
        "a": 0
      },
      [
        "El menú incluye postre o café. ¿Qué prefiere?",
        "У комплексний обід входить десерт або кава. Що оберете?",
        "В комплексный обед входит десерт или кофе. Что выберете?",
        "The set menu includes dessert or coffee. Which would you prefer?"
      ],
      {
        "opts": [
          [
            "Prefiero el autobús, es más barato.",
            "Я краще поїду автобусом, це дешевше.",
            "Я предпочитаю автобус, это дешевле.",
            "I prefer the bus, it's cheaper."
          ],
          [
            "Hablo ucraniano y un poco de inglés.",
            "Я розмовляю українською і трохи англійською.",
            "Я говорю по-украински и немного по-английски.",
            "I speak Ukrainian and a little English."
          ],
          [
            "Un café solo. Y la cuenta, por favor.",
            "Чорну каву. І рахунок, будь ласка.",
            "Чёрный кофе. И счёт, пожалуйста.",
            "A black coffee. And the bill, please."
          ]
        ],
        "a": 2
      },
      [
        "Ahora mismo. Son doce euros con cincuenta.",
        "Зараз принесу. З Вас дванадцять євро п'ятдесят.",
        "Сейчас принесу. С вас двенадцать евро пятьдесят.",
        "Right away. That's twelve euros fifty."
      ]
    ]
  },
  {
    "id": "renfe",
    "t": {
      "uk": "Квиток на поїзд",
      "ru": "Билет на поезд",
      "en": "Buying a train ticket"
    },
    "d": {
      "uk": "Ви купуєте квиток у касі вокзалу.",
      "ru": "Вы покупаете билет в кассе вокзала.",
      "en": "You are buying a ticket at the station ticket office."
    },
    "ai": "You are a ticket clerk at a Renfe train station in Spain. The learner wants a ticket to Valencia. Ask whether they want one way or return, offer departure times, ask about discount cards, give the price and tell them the platform (vía).",
    "lines": [
      [
        "Buenos días. ¿Adónde va?",
        "Добрий день. Куди Ви їдете?",
        "Добрый день. Куда вы едете?",
        "Good morning. Where are you going?"
      ],
      {
        "opts": [
          [
            "Muy bien, gracias. ¿Y usted?",
            "Добре, дякую. А Ви?",
            "Хорошо, спасибо. А вы?",
            "Fine, thanks. And you?"
          ],
          [
            "A Valencia, por favor.",
            "До Валенсії, будь ласка.",
            "В Валенсию, пожалуйста.",
            "To Valencia, please."
          ],
          [
            "Vengo de Ucrania.",
            "Я приїхала з України.",
            "Я приехала из Украины.",
            "I've come from Ukraine."
          ]
        ],
        "a": 1
      },
      [
        "¿Solo ida o ida y vuelta?",
        "Тільки в один бік чи туди й назад?",
        "Только в одну сторону или туда и обратно?",
        "One way or return?"
      ],
      {
        "opts": [
          [
            "Mi hija vuelve del colegio a las cinco.",
            "Моя донька повертається зі школи о п'ятій.",
            "Моя дочь возвращается из школы в пять.",
            "My daughter gets back from school at five."
          ],
          [
            "En el tercer piso, a la izquierda.",
            "На третьому поверсі, ліворуч.",
            "На третьем этаже, налево.",
            "On the third floor, on the left."
          ],
          [
            "Ida y vuelta. Vuelvo el domingo.",
            "Туди й назад. Повертаюся в неділю.",
            "Туда и обратно. Возвращаюсь в воскресенье.",
            "Return. I'm coming back on Sunday."
          ]
        ],
        "a": 2
      },
      [
        "Hay un tren a las nueve y otro a las doce. ¿Cuál quiere?",
        "Є поїзд о дев'ятій і ще один о дванадцятій. Який Ви хочете?",
        "Есть поезд в девять и ещё один в двенадцать. Какой вы хотите?",
        "There's a train at nine and another at twelve. Which one would you like?"
      ],
      {
        "opts": [
          [
            "El de las nueve, por favor.",
            "Той, що о дев'ятій, будь ласка.",
            "Тот, что в девять, пожалуйста.",
            "The nine o'clock, please."
          ],
          [
            "Doce huevos, por favor.",
            "Дванадцять яєць, будь ласка.",
            "Двенадцать яиц, пожалуйста.",
            "Twelve eggs, please."
          ],
          [
            "Ahora son las nueve y cuarto.",
            "Зараз чверть на десяту.",
            "Сейчас четверть десятого.",
            "It's quarter past nine now."
          ]
        ],
        "a": 0
      },
      [
        "¿Tiene alguna tarjeta de descuento?",
        "У Вас є якась знижкова картка?",
        "У вас есть какая-нибудь скидочная карта?",
        "Do you have a discount card?"
      ],
      {
        "opts": [
          [
            "No, no tengo alergias.",
            "Ні, алергій у мене немає.",
            "Нет, аллергий у меня нет.",
            "No, I don't have any allergies."
          ],
          [
            "No, no tengo. ¿Cuánto es?",
            "Ні, не маю. Скільки це коштує?",
            "Нет, у меня нет. Сколько это стоит?",
            "No, I don't. How much is it?"
          ],
          [
            "Sí, tengo cita a las diez.",
            "Так, я записана на десяту.",
            "Да, я записана на десять.",
            "Yes, I have an appointment at ten."
          ]
        ],
        "a": 1
      },
      [
        "Son cuarenta y cinco euros, ida y vuelta.",
        "Сорок п'ять євро туди й назад.",
        "Сорок пять евро туда и обратно.",
        "That's forty-five euros return."
      ],
      {
        "opts": [
          [
            "Aquí tiene. ¿De qué vía sale el tren?",
            "Ось, будь ласка. З якої колії відправляється поїзд?",
            "Вот, пожалуйста. С какого пути отправляется поезд?",
            "Here you are. Which platform does the train leave from?"
          ],
          [
            "Gracias, no necesito bolsa.",
            "Дякую, пакет не потрібен.",
            "Спасибо, пакет не нужен.",
            "Thanks, I don't need a bag."
          ],
          [
            "Mi marido tiene cuarenta y cinco años.",
            "Моєму чоловікові сорок п'ять років.",
            "Моему мужу сорок пять лет.",
            "My husband is forty-five."
          ]
        ],
        "a": 0
      },
      [
        "De la vía cuatro. Mire la pantalla, por si cambia. ¡Buen viaje!",
        "З четвертої колії. Дивіться на табло, раптом зміниться. Щасливої дороги!",
        "С четвёртого пути. Смотрите на табло, вдруг изменится. Счастливого пути!",
        "Platform four. Check the screen in case it changes. Have a good trip!"
      ]
    ]
  },
  {
    "id": "neighbour",
    "t": {
      "uk": "Знайомство з сусідкою",
      "ru": "Знакомство с соседкой",
      "en": "Meeting a neighbour"
    },
    "d": {
      "uk": "Ви зустрічаєте сусідку на сходах свого будинку.",
      "ru": "Вы встречаете соседку на лестнице своего дома.",
      "en": "You meet a neighbour on the stairs of your building."
    },
    "ai": "You are Carmen, a friendly retired woman who lives on the second floor of a Spanish block of flats. You meet the learner, a new neighbour from Ukraine, on the stairs. Use tú, ask where they are from and about their family, say something nice about the building, and offer help. Be warm and simple.",
    "lines": [
      [
        "¡Hola! ¿Eres la nueva vecina del tercero?",
        "Привіт! Ти нова сусідка з третього поверху?",
        "Привет! Ты новая соседка с третьего этажа?",
        "Hi! Are you the new neighbour on the third floor?"
      ],
      {
        "opts": [
          [
            "Sí, soy Alyona. Encantada.",
            "Так, я Альона. Дуже приємно.",
            "Да, я Алёна. Очень приятно.",
            "Yes, I'm Alyona. Nice to meet you."
          ],
          [
            "Sí, a las tres de la tarde.",
            "Так, о третій дня.",
            "Да, в три часа дня.",
            "Yes, at three in the afternoon."
          ],
          [
            "No, hoy no trabajo.",
            "Ні, сьогодні я не працюю.",
            "Нет, сегодня я не работаю.",
            "No, I'm not working today."
          ]
        ],
        "a": 0
      },
      [
        "Yo soy Carmen, del segundo. ¿De dónde eres?",
        "А я Кармен, з другого. Звідки ти?",
        "А я Кармен, со второго. Откуда ты?",
        "I'm Carmen, from the second floor. Where are you from?"
      ],
      {
        "opts": [
          [
            "Voy al mercado.",
            "Я йду на ринок.",
            "Я иду на рынок.",
            "I'm going to the market."
          ],
          [
            "Tengo treinta y cinco años.",
            "Мені тридцять п'ять років.",
            "Мне тридцать пять лет.",
            "I'm thirty-five."
          ],
          [
            "Soy de Ucrania, de Leópolis.",
            "Я з України, зі Львова.",
            "Я из Украины, из Львова.",
            "I'm from Ukraine, from Lviv."
          ]
        ],
        "a": 2
      },
      [
        "¡Qué bien! Este edificio es muy tranquilo. ¿Vives con tu familia?",
        "Як чудово! У цьому будинку дуже спокійно. Ти живеш із родиною?",
        "Как здорово! В этом доме очень спокойно. Ты живёшь с семьёй?",
        "How lovely! This building is very quiet. Do you live with your family?"
      ],
      {
        "opts": [
          [
            "Sí, el autobús para aquí.",
            "Так, автобус тут зупиняється.",
            "Да, автобус здесь останавливается.",
            "Yes, the bus stops here."
          ],
          [
            "Sí, con mi hijo. Tiene ocho años.",
            "Так, із сином. Йому вісім років.",
            "Да, с сыном. Ему восемь лет.",
            "Yes, with my son. He's eight."
          ],
          [
            "No, no tengo tarjeta de cliente.",
            "Ні, у мене немає картки клієнта.",
            "Нет, у меня нет карты покупателя.",
            "No, I don't have a loyalty card."
          ]
        ],
        "a": 1
      },
      [
        "Mi nieta también tiene ocho. Oye, si necesitas algo, llama a mi puerta.",
        "Моїй онуці теж вісім. Слухай, якщо щось буде потрібно, стукай до мене.",
        "Моей внучке тоже восемь. Слушай, если что-нибудь понадобится, стучи ко мне.",
        "My granddaughter is eight too. Listen, if you need anything, knock on my door."
      ],
      {
        "opts": [
          [
            "La segunda calle a la derecha.",
            "Друга вулиця праворуч.",
            "Вторая улица направо.",
            "The second street on the right."
          ],
          [
            "Lo siento, hoy la tienda está cerrada.",
            "Вибачте, сьогодні магазин зачинено.",
            "Извините, сегодня магазин закрыт.",
            "Sorry, the shop is closed today."
          ],
          [
            "¡Muchas gracias, Carmen! Eres muy amable.",
            "Щиро дякую, Кармен! Ти дуже люб'язна.",
            "Большое спасибо, Кармен! Ты очень добрая.",
            "Thank you so much, Carmen! You're very kind."
          ]
        ],
        "a": 2
      },
      [
        "De nada, mujer. ¡Bienvenida al edificio!",
        "Та нема за що! Ласкаво просимо до нашого будинку!",
        "Да не за что! Добро пожаловать в наш дом!",
        "Don't mention it. Welcome to the building!"
      ]
    ]
  },
  {
    "id": "police",
    "t": {
      "uk": "Загублений гаманець",
      "ru": "Потерянный кошелёк",
      "en": "A lost wallet"
    },
    "d": {
      "uk": "Ви прийшли до поліції заявити про загублений гаманець.",
      "ru": "Вы пришли в полицию заявить о потерянном кошельке.",
      "en": "You go to the police station to report a lost wallet."
    },
    "ai": "You are a police officer at a Spanish police station (comisaría). The learner has lost their wallet. Ask where and when it happened and what was inside, check whether they have blocked their bank card, take the report (denuncia), and give them a copy.",
    "lines": [
      [
        "Buenos días. ¿Qué le ha pasado?",
        "Добрий день. Що у Вас сталося?",
        "Добрый день. Что у вас случилось?",
        "Good morning. What's happened?"
      ],
      {
        "opts": [
          [
            "He perdido dos kilos este mes.",
            "Цього місяця я схудла на два кілограми.",
            "В этом месяце я похудела на два килограмма.",
            "I've lost two kilos this month."
          ],
          [
            "He perdido la cartera. Quiero poner una denuncia.",
            "Я загубила гаманець. Хочу написати заяву.",
            "Я потеряла кошелёк. Хочу написать заявление.",
            "I've lost my wallet. I'd like to report it."
          ],
          [
            "Quiero pedir cita con el médico.",
            "Я хочу записатися до лікаря.",
            "Я хочу записаться к врачу.",
            "I'd like to book a doctor's appointment."
          ]
        ],
        "a": 1
      },
      [
        "¿Dónde y cuándo la perdió?",
        "Де і коли Ви його загубили?",
        "Где и когда вы его потеряли?",
        "Where and when did you lose it?"
      ],
      {
        "opts": [
          [
            "Ayer por la tarde, en el autobús veintisiete.",
            "Учора по обіді, в автобусі номер двадцять сім.",
            "Вчера после обеда, в автобусе номер двадцать семь.",
            "Yesterday afternoon, on the number 27 bus."
          ],
          [
            "Es marrón y pequeña.",
            "Він коричневий і маленький.",
            "Он коричневый и маленький.",
            "It's brown and small."
          ],
          [
            "Hoy hace muy buen tiempo.",
            "Сьогодні чудова погода.",
            "Сегодня отличная погода.",
            "The weather is lovely today."
          ]
        ],
        "a": 0
      },
      [
        "¿Qué llevaba dentro?",
        "Що в ньому було?",
        "Что в нём было?",
        "What was in it?"
      ],
      {
        "opts": [
          [
            "Llevo dos años en España.",
            "Я живу в Іспанії вже два роки.",
            "Я живу в Испании уже два года.",
            "I've been in Spain for two years."
          ],
          [
            "Dentro de una hora, por favor.",
            "Через годину, будь ласка.",
            "Через час, пожалуйста.",
            "In an hour, please."
          ],
          [
            "El NIE, la tarjeta del banco y veinte euros.",
            "NIE, банківська картка і двадцять євро.",
            "NIE, банковская карта и двадцать евро.",
            "My NIE, my bank card and twenty euros."
          ]
        ],
        "a": 2
      },
      [
        "¿Ha llamado al banco para bloquear la tarjeta?",
        "Ви вже дзвонили до банку, щоб заблокувати картку?",
        "Вы уже звонили в банк, чтобы заблокировать карту?",
        "Have you called the bank to block the card?"
      ],
      {
        "opts": [
          [
            "Sí, la bloqueé ayer por la noche.",
            "Так, я заблокувала її вчора ввечері.",
            "Да, я заблокировала её вчера вечером.",
            "Yes, I blocked it last night."
          ],
          [
            "Sí, llamo a mi madre cada domingo.",
            "Так, я дзвоню мамі щонеділі.",
            "Да, я звоню маме каждое воскресенье.",
            "Yes, I call my mum every Sunday."
          ],
          [
            "No, el tren no para aquí.",
            "Ні, поїзд тут не зупиняється.",
            "Нет, поезд здесь не останавливается.",
            "No, the train doesn't stop here."
          ]
        ],
        "a": 0
      },
      [
        "Muy bien. Lea la denuncia y firme aquí, por favor.",
        "Добре. Прочитайте заяву й підпишіть тут, будь ласка.",
        "Хорошо. Прочитайте заявление и подпишите здесь, пожалуйста.",
        "Good. Read the report and sign here, please."
      ],
      {
        "opts": [
          [
            "No, no tengo hermanos.",
            "Ні, у мене немає братів і сестер.",
            "Нет, у меня нет братьев и сестёр.",
            "No, I don't have any brothers or sisters."
          ],
          [
            "Sí, la sopa, por favor.",
            "Так, суп, будь ласка.",
            "Да, суп, пожалуйста.",
            "Yes, the soup, please."
          ],
          [
            "Ya está. ¿Me da una copia, por favor?",
            "Готово. Дасте мені копію, будь ласка?",
            "Готово. Дадите мне копию, пожалуйста?",
            "Done. Could I have a copy, please?"
          ]
        ],
        "a": 2
      },
      [
        "Claro, aquí tiene. Si aparece la cartera, le llamamos.",
        "Звісно, ось, тримайте. Якщо гаманець знайдеться, ми Вам зателефонуємо.",
        "Конечно, вот, держите. Если кошелёк найдётся, мы вам позвоним.",
        "Of course, here you are. If the wallet turns up, we'll call you."
      ]
    ]
  },
  {
    "id": "mobile",
    "t": {
      "uk": "Тариф на мобільний",
      "ru": "Тариф на мобильный",
      "en": "A mobile phone plan"
    },
    "d": {
      "uk": "Ви в магазині мобільного зв'язку й обираєте тариф.",
      "ru": "Вы в салоне мобильной связи и выбираете тариф.",
      "en": "You are in a mobile phone shop choosing a plan."
    },
    "ai": "You are a shop assistant in a mobile phone shop in Spain. The learner needs a SIM card and a plan. Explain simply the difference between prepaid (prepago) and a monthly contract (contrato), offer a plan with data and calls, give the price, and ask for their NIE and a bank account number.",
    "lines": [
      [
        "Hola, buenas tardes. ¿Qué necesita?",
        "Добрий день. Що Вам потрібно?",
        "Добрый день. Что вам нужно?",
        "Good afternoon. What do you need?"
      ],
      {
        "opts": [
          [
            "Necesito un kilo de manzanas.",
            "Мені потрібен кілограм яблук.",
            "Мне нужен килограмм яблок.",
            "I need a kilo of apples."
          ],
          [
            "Hoy tengo el día libre.",
            "Сьогодні в мене вихідний.",
            "Сегодня у меня выходной.",
            "I have the day off today."
          ],
          [
            "Necesito una tarjeta SIM y una tarifa.",
            "Мені потрібні SIM-картка і тариф.",
            "Мне нужны SIM-карта и тариф.",
            "I need a SIM card and a plan."
          ]
        ],
        "a": 2
      },
      [
        "¿Quiere prepago o contrato?",
        "Хочете тариф із поповненням (prepago) чи за контрактом (contrato)?",
        "Хотите тариф с пополнением (prepago) или по контракту (contrato)?",
        "Do you want prepaid or a contract?"
      ],
      {
        "opts": [
          [
            "Prefiero el té, gracias.",
            "Я більше люблю чай, дякую.",
            "Я больше люблю чай, спасибо.",
            "I prefer tea, thanks."
          ],
          [
            "No sé. ¿Cuál es la diferencia?",
            "Не знаю. Яка різниця?",
            "Не знаю. Какая разница?",
            "I'm not sure. What's the difference?"
          ],
          [
            "El contrato de alquiler está en casa.",
            "Договір оренди в мене вдома.",
            "Договор аренды у меня дома.",
            "The rental contract is at home."
          ]
        ],
        "a": 1
      },
      [
        "Con prepago, recarga cuando quiere. Con contrato, paga cada mes por el banco.",
        "З поповненням Ви кладете гроші, коли хочете. З контрактом платите щомісяця через банк.",
        "С пополнением вы кладёте деньги, когда хотите. С контрактом платите каждый месяц через банк.",
        "With prepaid, you top up when you want. With a contract, you pay monthly through the bank."
      ],
      {
        "opts": [
          [
            "Prefiero contrato. ¿Cuántos datos incluye?",
            "Тоді краще контракт. Скільки в ньому мобільного інтернету?",
            "Тогда лучше контракт. Сколько в нём мобильного интернета?",
            "I'd rather have a contract. How much data does it include?"
          ],
          [
            "Mi hijo come en el colegio.",
            "Мій син обідає в школі.",
            "Мой сын обедает в школе.",
            "My son has lunch at school."
          ],
          [
            "Un billete de ida y vuelta, por favor.",
            "Квиток туди й назад, будь ласка.",
            "Билет туда и обратно, пожалуйста.",
            "A return ticket, please."
          ]
        ],
        "a": 0
      },
      [
        "Este tiene treinta gigas y llamadas ilimitadas. Son quince euros al mes.",
        "У цьому тридцять гігабайтів і безлімітні дзвінки. П'ятнадцять євро на місяць.",
        "В этом тридцать гигабайт и безлимитные звонки. Пятнадцать евро в месяц.",
        "This one has thirty gigs and unlimited calls. It's fifteen euros a month."
      ],
      {
        "opts": [
          [
            "Mi hija tiene quince años.",
            "Моїй доньці п'ятнадцять років.",
            "Моей дочери пятнадцать лет.",
            "My daughter is fifteen."
          ],
          [
            "Mi cumpleaños es en marzo.",
            "Мій день народження в березні.",
            "Мой день рождения в марте.",
            "My birthday is in March."
          ],
          [
            "Vale, lo quiero. ¿Qué documentos necesita?",
            "Добре, беру. Які документи потрібні?",
            "Хорошо, беру. Какие документы нужны?",
            "OK, I'll take it. What documents do you need?"
          ]
        ],
        "a": 2
      },
      [
        "Su NIE y un número de cuenta. ¿Los tiene?",
        "Ваш NIE і номер банківського рахунку. Вони у Вас є?",
        "Ваш NIE и номер банковского счёта. Они у вас есть?",
        "Your NIE and a bank account number. Do you have them?"
      ],
      {
        "opts": [
          [
            "Sí, con hielo, por favor.",
            "Так, з льодом, будь ласка.",
            "Да, со льдом, пожалуйста.",
            "Yes, with ice, please."
          ],
          [
            "Sí, aquí tiene el NIE y el número de cuenta.",
            "Так, ось NIE і номер рахунку.",
            "Да, вот NIE и номер счёта.",
            "Yes, here are my NIE and the account number."
          ],
          [
            "Sí, los lunes y los jueves.",
            "Так, по понеділках і четвергах.",
            "Да, по понедельникам и четвергам.",
            "Yes, on Mondays and Thursdays."
          ]
        ],
        "a": 1
      },
      [
        "Perfecto. En diez minutos tiene la SIM activada.",
        "Чудово. За десять хвилин SIM-картка буде активована.",
        "Отлично. Через десять минут SIM-карта будет активирована.",
        "Perfect. Your SIM will be active in ten minutes."
      ]
    ]
  },
  {
    "id": "results",
    "t": {
      "uk": "Результати аналізів",
      "ru": "Результаты анализов",
      "en": "Getting test results"
    },
    "d": {
      "uk": "Лікарка пояснює вам результати аналізу крові.",
      "ru": "Врач объясняет вам результаты анализа крови.",
      "en": "The doctor explains your blood test results."
    },
    "ai": "You are a friendly family doctor (médica de familia) at a Spanish health centre. Explain the learner's blood test results simply: almost everything is fine, iron is a little low. Prescribe iron tablets, give simple diet advice, and ask them to come back in two weeks. Never be alarming.",
    "lines": [
      [
        "Buenos días, siéntese. Ya tengo los resultados de su análisis de sangre.",
        "Добрий день, сідайте. Результати Вашого аналізу крові вже готові.",
        "Добрый день, садитесь. Результаты вашего анализа крови уже готовы.",
        "Good morning, have a seat. I have your blood test results."
      ],
      {
        "opts": [
          [
            "¿Está todo bien, doctora?",
            "Усе добре, лікарко?",
            "Всё в порядке, доктор?",
            "Is everything all right, doctor?"
          ],
          [
            "Una mesa en la terraza, por favor.",
            "Столик на терасі, будь ласка.",
            "Столик на террасе, пожалуйста.",
            "A table on the terrace, please."
          ],
          [
            "¿Cuánto cuesta el kilo?",
            "Скільки коштує кілограм?",
            "Сколько стоит килограмм?",
            "How much is it per kilo?"
          ]
        ],
        "a": 0
      },
      [
        "Sí, casi todo está bien. Solo tiene el hierro un poco bajo.",
        "Так, майже все добре. Тільки залізо трохи знижене.",
        "Да, почти всё хорошо. Только железо немного понижено.",
        "Yes, almost everything is fine. Your iron is just a little low."
      ],
      {
        "opts": [
          [
            "Vivo en el bajo, puerta A.",
            "Я живу на першому поверсі, квартира A.",
            "Я живу на первом этаже, квартира A.",
            "I live on the ground floor, flat A."
          ],
          [
            "Sí, hoy hace mucho calor.",
            "Так, сьогодні дуже спекотно.",
            "Да, сегодня очень жарко.",
            "Yes, it's very hot today."
          ],
          [
            "Vale. ¿Y qué tengo que hacer?",
            "Зрозуміло. І що мені робити?",
            "Понятно. И что мне делать?",
            "OK. And what do I need to do?"
          ]
        ],
        "a": 2
      },
      [
        "No es nada grave. Le receto unas pastillas de hierro.",
        "Нічого серйозного. Я випишу Вам таблетки заліза.",
        "Ничего серьёзного. Я выпишу вам таблетки железа.",
        "It's nothing serious. I'll prescribe you some iron tablets."
      ],
      {
        "opts": [
          [
            "Mi hijo juega al fútbol.",
            "Мій син грає у футбол.",
            "Мой сын играет в футбол.",
            "My son plays football."
          ],
          [
            "¿Cuántas tomo al día?",
            "Скільки таблеток на день приймати?",
            "Сколько таблеток в день принимать?",
            "How many do I take a day?"
          ],
          [
            "Una barra de pan, por favor.",
            "Багет, будь ласка.",
            "Багет, пожалуйста.",
            "A baguette, please."
          ]
        ],
        "a": 1
      },
      [
        "Una al día, por la mañana. Y vuelva dentro de dos semanas.",
        "Одну на день, уранці. І приходьте знову через два тижні.",
        "Одну в день, утром. И приходите снова через две недели.",
        "One a day, in the morning. And come back in two weeks."
      ],
      {
        "opts": [
          [
            "De acuerdo. ¿Pido la cita en recepción?",
            "Гаразд. Записатися на прийом у реєстратурі?",
            "Хорошо. Записаться на приём в регистратуре?",
            "All right. Should I book the appointment at reception?"
          ],
          [
            "Tengo dos hermanas en Polonia.",
            "У мене дві сестри в Польщі.",
            "У меня две сестры в Польше.",
            "I have two sisters in Poland."
          ],
          [
            "Dos semanas en la playa, ¡qué bien!",
            "Два тижні на пляжі — як чудово!",
            "Две недели на пляже — как здорово!",
            "Two weeks at the beach, how lovely!"
          ]
        ],
        "a": 0
      },
      [
        "Sí, en recepción. Y coma lentejas y espinacas, tienen mucho hierro.",
        "Так, у реєстратурі. І їжте сочевицю та шпинат, у них багато заліза.",
        "Да, в регистратуре. И ешьте чечевицу и шпинат, в них много железа.",
        "Yes, at reception. And eat lentils and spinach, they're rich in iron."
      ]
    ]
  }
];
