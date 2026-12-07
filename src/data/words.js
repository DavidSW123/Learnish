// Core vocabulary in order of usefulness: es | uk | ru | en | topic
const RAW = `
sí|так|да|yes|basic
no|ні|нет|no|basic
hola|привіт|привет|hello|basic
adiós|до побачення|до свидания|goodbye|basic
gracias|дякую|спасибо|thank you|basic
por favor|будь ласка|пожалуйста|please|basic
perdón|вибачте|извините|sorry, excuse me|basic
vale|гаразд|ладно|okay|basic
bien|добре|хорошо|well, fine|basic
mal|погано|плохо|badly|basic
yo|я|я|I|pron
tú|ти|ты|you (informal)|pron
usted|Ви (ввічливо)|Вы (вежливо)|you (formal)|pron
él|він|он|he|pron
ella|вона|она|she|pron
nosotros|ми|мы|we|pron
vosotros|ви (кілька людей, неформально)|вы (несколько человек, неформально)|you (plural, informal)|pron
ellos|вони|они|they|pron
ser|бути (хто, який)|быть (кто, какой)|to be (identity)|verb
estar|бути (де, як почуваєшся)|быть (где, как себя чувствуешь)|to be (place, state)|verb
tener|мати|иметь|to have|verb
querer|хотіти|хотеть|to want|verb
poder|могти|мочь|can, to be able|verb
ir|йти, їхати|идти, ехать|to go|verb
hacer|робити|делать|to do, to make|verb
hablar|говорити, розмовляти|говорить, разговаривать|to speak|verb
necesitar|потребувати|нуждаться|to need|verb
entender|розуміти|понимать|to understand|verb
qué|що|что|what|q
quién|хто|кто|who|q
dónde|де|где|where|q
cuándo|коли|когда|when|q
cómo|як|как|how|q
cuánto|скільки|сколько|how much|q
por qué|чому|почему|why|q
cuál|який, котрий|какой, который|which|q
y|і, та|и|and|basic
o|або|или|or|basic
pero|але|но|but|basic
porque|тому що|потому что|because|basic
con|з (кимось, чимось)|с (кем-то, чем-то)|with|basic
sin|без|без|without|basic
para|для|для|for|basic
de|з, від; (родовий відмінок)|из, от; (родительный падеж)|of, from|basic
en|в, на|в, на|in, on|basic
a|до, на (куди)|к, в (куда)|to|basic
muy|дуже|очень|very|basic
más|більше|больше|more|basic
menos|менше|меньше|less|basic
aquí|тут|здесь|here|basic
allí|там|там|there|basic
ahora|зараз|сейчас|now|time
hoy|сьогодні|сегодня|today|time
mañana|завтра|завтра|tomorrow|time
ayer|вчора|вчера|yesterday|time
siempre|завжди|всегда|always|time
nunca|ніколи|никогда|never|time
también|також|тоже|also|basic
todo|все|всё|everything|basic
nada|нічого|ничего|nothing|basic
algo|щось|что-то|something|basic
mucho|багато|много|a lot|basic
poco|мало|мало|little, not much|basic
ya|вже|уже|already|time
todavía|ще|ещё|still, yet|time
saber|знати (факт), вміти|знать (факт), уметь|to know (a fact); to know how to|verb
conocer|знати (людину, місце)|знать (человека, место)|to know (a person, place)|verb
decir|казати|говорить, сказать|to say|verb
ver|бачити|видеть|to see|verb
dar|давати|давать|to give|verb
venir|приходити|приходить|to come|verb
trabajar|працювати|работать|to work|verb
vivir|жити|жить|to live|verb
comer|їсти|есть|to eat|verb
beber|пити|пить|to drink|verb
pagar|платити|платить|to pay|verb
comprar|купувати|покупать|to buy|verb
buscar|шукати|искать|to look for|verb
llamar|дзвонити, кликати|звонить, звать|to call|verb
llamarse|називатися (мене звати)|называться (меня зовут)|to be called|verb
esperar|чекати; сподіватися|ждать; надеяться|to wait; to hope|verb
tomar|брати; пити|брать; пить|to take; to drink|verb
llegar|приїжджати, приходити|приезжать, приходить|to arrive|verb
salir|виходити|выходить|to go out, to leave|verb
volver|повертатися|возвращаться|to come back|verb
pensar|думати|думать|to think|verb
creer|вважати, вірити|считать, верить|to believe|verb
gustar|подобатися|нравиться|to like (to please)|verb
aprender|вчити, вивчати|учить, изучать|to learn|verb
escribir|писати|писать|to write|verb
leer|читати|читать|to read|verb
abrir|відкривати|открывать|to open|verb
cerrar|закривати|закрывать|to close|verb
ayudar|допомагати|помогать|to help|verb
preguntar|питати|спрашивать|to ask|verb
dormir|спати|спать|to sleep|verb
poner|класти, ставити|класть, ставить|to put|verb
dejar|залишати; дозволяти|оставлять; позволять|to leave; to let|verb
empezar|починати|начинать|to begin|verb
terminar|закінчувати|заканчивать|to finish|verb
usar|використовувати|использовать|to use|verb
la persona|людина|человек|person|people
el hombre|чоловік (не жінка)|мужчина|man|people
la mujer|жінка; дружина|женщина; жена|woman; wife|people
el niño|дитина, хлопчик|ребёнок, мальчик|child, boy|people
la niña|дівчинка|девочка|girl|people
el hijo|син|сын|son|people
la hija|донька|дочь|daughter|people
los hijos|діти (сини й доньки)|дети (сыновья и дочери)|children (sons and daughters)|people
la madre|мати|мать|mother|people
el padre|батько|отец|father|people
el hermano|брат|брат|brother|people
la hermana|сестра|сестра|sister|people
la familia|сім'я|семья|family|people
el amigo|друг|друг|friend|people
el marido|чоловік (у шлюбі)|муж|husband|people
el día|день|день|day|time
la semana|тиждень|неделя|week|time
el mes|місяць|месяц|month|time
el año|рік|год|year|time
la hora|година|час|hour|time
el minuto|хвилина|минута|minute|time
la mañana|ранок|утро|morning|time
la tarde|друга половина дня, вечір|вторая половина дня, вечер|afternoon, evening|time
la noche|ніч, пізній вечір|ночь, поздний вечер|night|time
el lunes|понеділок|понедельник|Monday|time
el martes|вівторок|вторник|Tuesday|time
el miércoles|середа|среда|Wednesday|time
el jueves|четвер|четверг|Thursday|time
el viernes|п'ятниця|пятница|Friday|time
el sábado|субота|суббота|Saturday|time
el domingo|неділя|воскресенье|Sunday|time
uno|один|один|one|num
dos|два|два|two|num
tres|три|три|three|num
cuatro|чотири|четыре|four|num
cinco|п'ять|пять|five|num
seis|шість|шесть|six|num
siete|сім|семь|seven|num
ocho|вісім|восемь|eight|num
nueve|дев'ять|девять|nine|num
diez|десять|десять|ten|num
veinte|двадцять|двадцать|twenty|num
cien|сто|сто|one hundred|num
mil|тисяча|тысяча|one thousand|num
la casa|дім|дом|house, home|home
el piso|квартира; поверх|квартира; этаж|flat; floor|home
la habitación|кімната|комната|room|home
la cocina|кухня|кухня|kitchen|home
el baño|ванна, туалет|ванная, туалет|bathroom|home
la puerta|двері|дверь|door|home
la llave|ключ|ключ|key|home
el alquiler|оренда|аренда|rent|home
la calle|вулиця|улица|street|city
la ciudad|місто|город|city|city
la tienda|магазин|магазин|shop|city
el supermercado|супермаркет|супермаркет|supermarket|city
la farmacia|аптека|аптека|pharmacy|city
el hospital|лікарня|больница|hospital|city
el banco|банк; лавка|банк; скамейка|bank; bench|city
la escuela|школа|школа|school|city
el ayuntamiento|мерія, міська рада|мэрия|town hall|city
la estación|вокзал, станція|вокзал, станция|station|city
el autobús|автобус|автобус|bus|city
el tren|поїзд|поезд|train|city
el coche|машина|машина|car|city
el billete|квиток|билет|ticket|city
la parada|зупинка|остановка|stop|city
el agua|вода|вода|water|food
el pan|хліб|хлеб|bread|food
la leche|молоко|молоко|milk|food
el café|кава|кофе|coffee|food
el té|чай|чай|tea|food
la carne|м'ясо|мясо|meat|food
el pollo|курка (м'ясо)|курица (мясо)|chicken|food
el pescado|риба (їжа)|рыба (еда)|fish (food)|food
el huevo|яйце|яйцо|egg|food
la fruta|фрукти|фрукты|fruit|food
la verdura|овочі|овощи|vegetables|food
el arroz|рис|рис|rice|food
la sal|сіль|соль|salt|food
el azúcar|цукор|сахар|sugar|food
la comida|їжа; обід|еда; обед|food; lunch|food
el desayuno|сніданок|завтрак|breakfast|food
la cena|вечеря|ужин|dinner|food
la cuenta|рахунок|счёт|bill|food
el trabajo|робота|работа|work, job|money
el dinero|гроші|деньги|money|money
el precio|ціна|цена|price|money
la tarjeta|картка|карта|card|money
el sueldo|зарплата|зарплата|salary|money
el documento|документ|документ|document|money
el pasaporte|паспорт|паспорт|passport|money
la cita|запис на прийом; зустріч|запись на приём; встреча|appointment; date|money
el teléfono|телефон|телефон|phone|money
la dirección|адреса|адрес|address|money
el nombre|ім'я|имя|name|money
el apellido|прізвище|фамилия|surname|money
el contrato|договір|договор|contract|money
el jefe|начальник|начальник|boss|money
la empresa|компанія|компания|company|money
el idioma|мова|язык|language|money
la pregunta|питання|вопрос|question|money
el problema|проблема|проблема|problem|money
el médico|лікар|врач|doctor|health
el dolor|біль|боль|pain|health
la cabeza|голова|голова|head|health
el estómago|шлунок|желудок|stomach|health
la mano|рука (кисть)|рука (кисть)|hand|health
el pie|стопа|ступня|foot|health
la fiebre|температура, жар|температура, жар|fever|health
la receta|рецепт|рецепт|prescription; recipe|health
la medicina|ліки|лекарство|medicine|health
bueno|добрий, хороший|хороший|good|adj
malo|поганий|плохой|bad|adj
grande|великий|большой|big|adj
pequeño|маленький|маленький|small|adj
nuevo|новий|новый|new|adj
viejo|старий|старый|old|adj
caro|дорогий|дорогой|expensive|adj
barato|дешевий|дешёвый|cheap|adj
fácil|легкий|лёгкий|easy|adj
difícil|складний|трудный|difficult|adj
abierto|відкритий, відчинений|открытый|open|adj
cerrado|закритий, зачинений|закрытый|closed|adj
cansado|втомлений|уставший|tired|adj
contento|задоволений, радий|довольный, рад|glad, happy|adj
enfermo|хворий|больной|ill|adj
libre|вільний|свободный|free|adj
ocupado|зайнятий|занятый|busy|adj
caliente|гарячий|горячий|hot|adj
frío|холодний|холодный|cold|adj
importante|важливий|важный|important|adj
otro|інший|другой|other, another|adj
primero|перший|первый|first|adj
último|останній|последний|last|adj
hay|є (існує)|есть (имеется)|there is, there are|verb
la ayuda|допомога|помощь|help|feelings
el NIE|NIE (ідентифікаційний номер іноземця)|NIE (идентификационный номер иностранца)|foreigner identity number (NIE)|docs
tener que|мусити, бути змушеним|быть должным, быть вынужденным|to have to|verb
la cita previa|попередній запис (на прийом)|предварительная запись (на приём)|appointment (booked in advance)|docs
hay que|треба, потрібно|надо, нужно|one has to|verb
los padres|батьки|родители|parents|people
me|мене, мені|меня, мне|me|pron
el móvil|мобільний телефон|мобильный телефон|mobile phone|tech
te|тебе, тобі|тебя, тебе|you (informal, object)|pron
las urgencias|відділення невідкладної допомоги|отделение неотложной помощи|A&E, emergency department|health
lo|його; це|его; это|him, it|pron
la policía|поліція|полиция|police|city
la|її|её|her, it|pron
el centro de salud|поліклініка|поликлиника|health centre|health
la tarjeta sanitaria|картка медичного обслуговування|карта медицинского обслуживания|health card|health
le|йому, їй; Вам|ему, ей; вам|(to) him, her; (to) you (formal)|pron
el empadronamiento|реєстрація за місцем проживання|регистрация по месту жительства|registration at an address|docs
nos|нас, нам|нас, нам|us|pron
el padrón|реєстр мешканців (у мерії)|реестр жителей (в мэрии)|municipal register|docs
les|їм; вам (ввічливо, кільком людям)|им; вам (вежливо, нескольким людям)|(to) them; (to) you (plural, formal)|pron
la protección temporal|тимчасовий захист|временная защита|temporary protection|docs
se|себе, -ся|себя, -ся|oneself (reflexive)|pron
el TIE|TIE (картка іноземця)|TIE (карта иностранца)|foreigner identity card (TIE)|docs
mi|мій, моя, моє|мой, моя, моё|my|pron
la ambulancia|швидка допомога (машина)|скорая помощь (машина)|ambulance|health
tu|твій, твоя, твоє|твой, твоя, твоё|your (informal)|pron
el número|номер; число|номер; число|number|docs
la cuenta bancaria|банківський рахунок|банковский счёт|bank account|money
su|його, її, їхній; Ваш|его, её, их; ваш|his, her, their; your (formal)|pron
la Seguridad Social|соціальне страхування|социальное страхование|Social Security|docs
este|цей|этот|this|pron
el formulario|бланк, анкета|бланк, анкета|form|docs
ese|той, цей (біля співрозмовника)|тот, этот (рядом с собеседником)|that (near you)|pron
la solicitud|заява|заявление|application|docs
esto|це|это|this (thing)|pron
la firma|підпис|подпись|signature|docs
eso|це, те|это, то|that (thing)|pron
la fotocopia|ксерокопія|ксерокопия|photocopy|docs
si|якщо|если|if|basic
el colegio|школа (для дітей)|школа (для детей)|school|school
cuando|коли (у реченні)|когда (в предложении)|when (in a sentence)|basic
el vecino|сусід|сосед|neighbour|people
la cama|ліжко|кровать|bed|home
que|що (сполучник); який|что (союз); который|that; which|basic
la ropa|одяг|одежда|clothes|clothes
como|як (порівняння); оскільки|как (сравнение); так как|like, as; since|basic
el bebé|немовля|младенец|baby|people
de nada|нема за що|не за что|you're welcome|basic
la pastilla|таблетка|таблетка|pill, tablet|health
lo siento|мені шкода, вибачте|мне жаль, извините|I'm sorry|basic
la urgencia|невідкладний випадок|срочный случай|emergency|health
disculpe|вибачте (ввічливо, щоб звернутися)|извините (вежливо, чтобы обратиться)|excuse me (formal)|basic
el seguro médico|медичне страхування|медицинская страховка|health insurance|health
buenos días|доброго ранку, добрий день|доброе утро, добрый день|good morning|basic
el empleo|робота, працевлаштування|работа, трудоустройство|employment, job|work
la oficina|офіс; установа|офис; учреждение|office|work
buenas tardes|добрий день, добрий вечір|добрый день, добрый вечер|good afternoon, good evening|basic
la oficina de empleo|центр зайнятості|центр занятости|job centre|work
buenas noches|добрий вечір; на добраніч|добрый вечер; спокойной ночи|good evening; good night|basic
el permiso de trabajo|дозвіл на роботу|разрешение на работу|work permit|docs
hasta luego|до зустрічі, бувай|до встречи, пока|see you later|basic
el permiso de residencia|посвідка на проживання|вид на жительство|residence permit|docs
hasta mañana|до завтра|до завтра|see you tomorrow|basic
el certificado|довідка, сертифікат|справка, сертификат|certificate|docs
mucho gusto|дуже приємно (познайомитися)|очень приятно (познакомиться)|nice to meet you|basic
la cola|черга; хвіст|очередь; хвост|queue; tail|city
claro|звісно; світлий, зрозумілий|конечно; светлый, понятный|of course; light, clear|basic
el recibo|квитанція|квитанция|receipt|money
de acuerdo|згоден, домовилися|согласен, договорились|agreed, OK|basic
la factura|рахунок (до сплати)|счёт (к оплате)|bill, invoice|money
el efectivo|готівка|наличные|cash|money
por supuesto|звичайно, авжеж|конечно, разумеется|of course|basic
el euro|євро|евро|euro|money
deber|бути зобов'язаним, мусити; бути винним (гроші)|быть обязанным; быть должным (деньги)|must, should; to owe|verb
la entrevista|співбесіда; інтерв'ю|собеседование; интервью|interview|work
pasar|відбуватися; проходити; проводити (час)|происходить; проходить; проводить (время)|to happen; to pass; to spend (time)|verb
el horario|розклад, графік|расписание, график|timetable, schedule|time
quedar|залишатися (про кількість); домовлятися про зустріч|оставаться (о количестве); договариваться о встрече|to be left; to arrange to meet|verb
el ojo|око|глаз|eye|body
quedarse|залишатися (десь)|оставаться (где-то)|to stay|verb
la tos|кашель|кашель|cough|health
llevar|нести, везти; носити (одяг)|нести, везти; носить (одежду)|to carry, to take; to wear|verb
el abuelo|дідусь|дедушка|grandfather|people
el metro|метро; метр|метро; метр|underground, metro; metre|transport
traer|приносити, привозити|приносить, привозить|to bring|verb
la entrada|вхід; квиток (на захід)|вход; билет (на мероприятие)|entrance; ticket (for an event)|city
seguir|продовжувати; йти за (кимось)|продолжать; следовать (за кем-то)|to continue; to follow|verb
el profesor|учитель, викладач|учитель, преподаватель|teacher|school
parecer|здаватися; бути схожим|казаться; быть похожим|to seem; to look like|verb
la fecha de nacimiento|дата народження|дата рождения|date of birth|docs
pedir|просити; замовляти|просить; заказывать|to ask for; to order|verb
el correo electrónico|електронна пошта|электронная почта|email|tech
encontrar|знаходити|находить|to find|verb
la luz|світло; електрика|свет; электричество|light; electricity|home
entrar|входити, заходити|входить, заходить|to go in, to enter|verb
la patata|картопля|картофель|potato|food
mirar|дивитися|смотреть|to look at, to watch|verb
la oferta|акція (знижка); пропозиція|акция (скидка); предложение|special offer; offer|money
el currículum|резюме|резюме|CV|work
escuchar|слухати|слушать|to listen|verb
la fecha|дата|дата|date|time
oír|чути|слышать|to hear|verb
la garganta|горло|горло|throat|body
sentir|відчувати|чувствовать|to feel|verb
la gripe|грип|грипп|flu|health
sentirse|почуватися|чувствовать себя|to feel (well, unwell)|verb
la abuela|бабуся|бабушка|grandmother|people
doler|боліти|болеть|to hurt, to ache|verb
la tarjeta de transporte|проїзна картка|проездная карта|travel card|transport
recordar|пам'ятати; нагадувати|помнить; напоминать|to remember; to remind|verb
el mercado|ринок|рынок|market|city
la guardería|дитячий садок (ясла)|детский сад (ясли)|nursery|school
olvidar|забувати|забывать|to forget|verb
la nacionalidad|громадянство|гражданство|nationality|docs
cerca|близько|близко|near, close|adv
la contraseña|пароль|пароль|password|tech
lejos|далеко|далеко|far|adv
el gas|газ|газ|gas|home
a la derecha|праворуч|справа, направо|on the right, to the right|adv
la manzana|яблуко; квартал (міста)|яблоко; квартал (города)|apple; block (of houses)|food
a la izquierda|ліворуч|слева, налево|on the left, to the left|adv
el cajero|банкомат; касир|банкомат; кассир|cash machine; cashier|money
todo recto|прямо|прямо|straight ahead|adv
el puesto|посада; ятка (на ринку)|должность; прилавок (на рынке)|post, position; stall|work
luego|потім; пізніше|потом; позже|then; later|time
la espalda|спина|спина|back|body
el resfriado|застуда|простуда|cold (illness)|health
después|потім, після того|потом, после этого|afterwards|time
el compañero|колега; однокласник|коллега; одноклассник|colleague; classmate|people
antes|раніше; спочатку|раньше; сначала|before, earlier|time
el abono|проїзний (абонемент)|проездной (абонемент)|season ticket, pass|transport
pronto|скоро; рано|скоро; рано|soon; early|time
la panadería|пекарня|пекарня, булочная|bakery|city
tarde|пізно|поздно|late|time
el instituto|середня школа (з 12 до 18 років)|средняя школа (с 12 до 18 лет)|secondary school|school
temprano|рано|рано|early|time
el código postal|поштовий індекс|почтовый индекс|postcode|docs
a veces|іноді|иногда|sometimes|time
el mensaje|повідомлення|сообщение|message|tech
la calefacción|опалення|отопление|heating|home
otra vez|знову, ще раз|снова, ещё раз|again|adv
el plátano|банан|банан|banana|food
alguien|хтось|кто-то|someone|pron
la transferencia|переказ (банківський)|перевод (банковский)|bank transfer|money
nadie|ніхто|никто|nobody|pron
la experiencia|досвід|опыт|experience|work
además|крім того, до того ж|кроме того, к тому же|besides, also|basic
el diente|зуб|зуб|tooth|body
entonces|тоді; отже|тогда; значит|then; so|basic
la alergia|алергія|аллергия|allergy|health
solo|тільки, лише; сам, один|только; один, сам|only; alone|basic
el cliente|клієнт|клиент|customer, client|people
cero|нуль|ноль|zero|num
la salida|вихід; відправлення|выход; отправление|exit; departure|transport
la clase|урок; клас|урок; класс|class, lesson; classroom|school
once|одинадцять|одиннадцать|eleven|num
la llamada|дзвінок|звонок|call|tech
doce|дванадцять|двенадцать|twelve|num
la basura|сміття|мусор|rubbish|home
trece|тринадцять|тринадцать|thirteen|num
la naranja|апельсин|апельсин|orange|food
catorce|чотирнадцять|четырнадцать|fourteen|num
el pago|оплата, платіж|оплата, платёж|payment|money
quince|п'ятнадцять|пятнадцать|fifteen|num
el turno|зміна (на роботі); черга (чия черга)|смена (на работе); очередь (чья очередь)|shift; turn|work
dieciséis|шістнадцять|шестнадцать|sixteen|num
el brazo|рука (від плеча)|рука (от плеча)|arm|body
el dentista|стоматолог|стоматолог|dentist|health
diecisiete|сімнадцять|семнадцать|seventeen|num
la matrícula|запис, зарахування (на навчання); номерний знак|запись, зачисление (на учёбу); номерной знак|enrolment; number plate|school
dieciocho|вісімнадцять|восемнадцать|eighteen|num
el número de teléfono|номер телефону|номер телефона|phone number|tech
diecinueve|дев'ятнадцять|девятнадцать|nineteen|num
el propietario|власник (житла)|владелец (жилья)|owner, landlord|home
treinta|тридцять|тридцать|thirty|num
el tomate|помідор|помидор|tomato|food
cuarenta|сорок|сорок|forty|num
la nómina|розрахунковий лист (зарплата)|расчётный лист (зарплата)|payslip|money
cincuenta|п'ятдесят|пятьдесят|fifty|num
la jornada|робочий день|рабочий день|working day|work
sesenta|шістдесят|шестьдесят|sixty|num
la pierna|нога|нога|leg|body
el pediatra|педіатр|педиатр|paediatrician|health
setenta|сімдесят|семьдесят|seventy|num
el alumno|учень|ученик|pupil, student|school
ochenta|вісімдесят|восемьдесят|eighty|num
la fianza|застава (депозит за житло)|залог (депозит за жильё)|deposit (for a flat)|home
noventa|дев'яносто|девяносто|ninety|num
la cebolla|цибуля|лук|onion|food
ciento|сто (у числах від 101: ciento uno)|сто (в числах от 101: ciento uno)|one hundred (in 101–199)|num
el impuesto|податок|налог|tax|money
doscientos|двісті|двести|two hundred|num
las vacaciones|відпустка; канікули|отпуск; каникулы|holidays|work
quinientos|п'ятсот|пятьсот|five hundred|num
la oreja|вухо|ухо|ear|body
la enfermera|медсестра|медсестра|nurse|health
cuántos|скільки (людей, штук)|сколько (людей, штук)|how many|q
los deberes|домашнє завдання|домашнее задание|homework|school
a qué hora|о котрій годині|во сколько, в котором часу|at what time|q
la avería|поломка, несправність|поломка, неисправность|breakdown, fault|home
de dónde|звідки|откуда|where from|q
el aceite|олія|масло (растительное)|oil|food
adónde|куди|куда|where to|q
la fábrica|фабрика, завод|фабрика, завод|factory|work
para qué|навіщо, для чого|зачем, для чего|what for|q
la nariz|ніс|нос|nose|body
qué tal|як справи; як (щось)|как дела; как (что-то)|how are things; how is|q
la vacuna|щеплення, вакцина|прививка, вакцина|vaccine|health
de quién|чий|чей|whose|q
el libro|книга; підручник|книга; учебник|book; textbook|school
la ventana|вікно|окно|window|home
cuánto tiempo|скільки часу, як довго|сколько времени, как долго|how long|q
el queso|сир|сыр|cheese|food
alto|високий|высокий|tall, high|adj
la obra|будова; твір|стройка; произведение|building site; work (of art)|work
bajo|низький, невисокий|низкий, невысокий|short, low|adj
la boca|рот|рот|mouth|body
joven|молодий|молодой|young|adj
el jarabe|сироп (ліки)|сироп (лекарство)|syrup (medicine)|health
mayor|старший; літній (про людей)|старший; пожилой|older; elderly|adj
el cuaderno|зошит|тетрадь|exercise book|school
mejor|кращий, найкращий; краще|лучший; лучше|better; best|adj
la mesa|стіл|стол|table|home
el jamón|хамон, шинка|хамон, ветчина|ham|food
peor|гірший, найгірший; гірше|худший; хуже|worse; worst|adj
la limpieza|прибирання|уборка|cleaning|work
necesario|необхідний, потрібний|необходимый, нужный|necessary|adj
el corazón|серце|сердце|heart|body
posible|можливий|возможный|possible|adj
la baja médica|лікарняний|больничный|sick leave|health
imposible|неможливий|невозможный|impossible|adj
el bolígrafo|ручка|ручка|pen|school
gratis|безкоштовно|бесплатно|free (no charge)|adj
la silla|стілець|стул|chair|home
obligatorio|обов'язковий|обязательный|compulsory|adj
la mantequilla|вершкове масло|сливочное масло|butter|food
urgente|терміновий|срочный|urgent|adj
el trabajador|працівник|работник|worker|work
el pecho|груди|грудь|chest|body
nuestro|наш|наш|our|pron
la herida|рана|рана|wound, injury|health
vuestro|ваш (неформально, кільком людям)|ваш (неформально, нескольким людям)|your (plural, informal)|pron
el lápiz|олівець|карандаш|pencil|school
os|вас, вам (неформально, кільком людям)|вас, вам (неформально, нескольким людям)|you (plural, informal, object)|pron
el dormitorio|спальня|спальня|bedroom|home
aquel|той (далеко)|тот (далеко)|that (over there)|pron
el yogur|йогурт|йогурт|yoghurt|food
mismo|той самий; сам (yo mismo — я сам)|тот же; сам (yo mismo — я сам)|same; -self|adj
la reunión|збори, нарада|собрание, совещание|meeting|work
cada|кожен|каждый|each, every|pron
la barriga|живіт|живот|belly, tummy|body
la enfermedad|хвороба|болезнь|illness, disease|health
todos|усі|все (люди)|everyone, all|pron
la mochila|рюкзак|рюкзак|backpack, school bag|school
alguno|якийсь, деякий|какой-нибудь, некоторый|some, any|pron
el salón|вітальня|гостиная|living room|home
ninguno|жоден|ни один, никакой|none, no (not any)|pron
el zumo|сік|сок|juice|food
mío|мій|мой|mine|pron
el cuerpo|тіло|тело|body|body
tuyo|твій|твой|yours (informal)|pron
la consulta|прийом (у лікаря); кабінет лікаря|приём (у врача); кабинет врача|appointment (with a doctor); doctor's surgery|health
suyo|його, її, їхній; Ваш|его, её, их; ваш|his, hers, theirs; yours (formal)|pron
el comedor|їдальня|столовая|dining room; canteen|school
conmigo|зі мною|со мной|with me|pron
la ducha|душ|душ|shower|home
la bebida|напій|напиток|drink|food
contigo|з тобою|с тобой|with you (informal)|pron
el análisis|аналіз|анализ|test (blood, urine)|health
cualquiera|будь-хто; будь-який|кто угодно; любой|anyone; any|pron
la nota|оцінка; записка|оценка; записка|mark, grade; note|school
varios|кілька, декілька|несколько|several|pron
la nevera|холодильник|холодильник|fridge|home
conseguir|отримувати, домагатися; вдаватися (зробити)|получать, добиваться; суметь (сделать)|to get; to manage to|verb
el kilo|кілограм|килограмм|kilo|food
cambiar|змінювати; міняти (гроші)|менять, изменять; обменивать (деньги)|to change; to exchange|verb
el paciente|пацієнт|пациент|patient|health
enviar|надсилати|отправлять|to send|verb
el curso|курс; навчальний рік|курс; учебный год|course; school year|school
la lavadora|пральна машина|стиральная машина|washing machine|home
recibir|отримувати|получать|to receive|verb
la bolsa|пакет; сумка|пакет; сумка|bag|food
firmar|підписувати|подписывать|to sign|verb
la salud|здоров'я|здоровье|health|health
rellenar|заповнювати (бланк)|заполнять (бланк)|to fill in (a form)|verb
el ascensor|ліфт|лифт|lift|home
solicitar|подавати заяву (на щось), офіційно просити|подавать заявление (на что-то), запрашивать|to apply for, to request|verb
la caja|коробка; каса|коробка; касса|box; checkout|food
renovar|продовжувати (документ), оновлювати|продлевать (документ), обновлять|to renew|verb
la escalera|сходи; драбина|лестница|stairs; ladder|home
empadronarse|реєструватися за місцем проживання (padrón)|регистрироваться по месту жительства (padrón)|to register as a resident|verb
el contrato de alquiler|договір оренди|договор аренды|tenancy agreement|home
tramitar|оформлювати (документи)|оформлять (документы)|to process (paperwork)|verb
el inquilino|орендар|арендатор|tenant|home
el tiempo|час; погода|время; погода|time; weather|nature
presentar|подавати (документи); представляти (когось)|подавать (документы); представлять (кого-то)|to submit; to introduce|verb
el paraguas|парасолька|зонт|umbrella|clothes
entregar|здавати, передавати|сдавать, передавать|to hand in, to deliver|verb
el taxi|таксі|такси|taxi|transport
alquilar|орендувати, винаймати; здавати в оренду|снимать, арендовать; сдавать|to rent|verb
el centro|центр|центр|centre, city centre|city
costar|коштувати|стоить|to cost|verb
el ordenador|комп'ютер|компьютер|computer|tech
vender|продавати|продавать|to sell|verb
la información|інформація|информация|information|docs
cobrar|отримувати (гроші, зарплату); брати плату|получать (деньги, зарплату); брать плату|to get paid; to charge|verb
el trabajador social|соціальний працівник|социальный работник|social worker|people
la prestación|допомога (грошова виплата)|пособие (денежная выплата)|benefit (payment)|money
gastar|витрачати|тратить|to spend|verb
la guerra|війна|война|war|feelings
ahorrar|заощаджувати|экономить, копить|to save (money)|verb
el cumpleaños|день народження|день рождения|birthday|time
sacar|виймати, діставати; знімати (гроші)|вынимать, доставать; снимать (деньги)|to take out; to withdraw (money)|verb
el plato|тарілка; страва|тарелка; блюдо|plate; dish|food
devolver|повертати (річ, гроші)|возвращать (вещь, деньги)|to give back, to return|verb
el camarero|офіціант|официант|waiter|work
coger|брати; сідати (на транспорт)|брать; садиться (на транспорт)|to take; to catch (a bus)|verb
el aire acondicionado|кондиціонер|кондиционер|air conditioning|home
subir|підніматися; сідати (у транспорт)|подниматься; садиться (в транспорт)|to go up; to get on|verb
el dedo|палець|палец|finger; toe|body
el embarazo|вагітність|беременность|pregnancy|health
bajar|спускатися; виходити (з транспорту)|спускаться; выходить (из транспорта)|to go down; to get off|verb
el estudiante|студент|студент|student|school
irse|йти, їхати (звідкись)|уходить, уезжать|to leave, to go away|verb
el sol|сонце|солнце|sun|nature
andar|ходити пішки|ходить пешком|to walk|verb
la chaqueta|куртка; піджак|куртка; пиджак|jacket|clothes
conducir|водити, керувати (авто)|водить (машину)|to drive|verb
el aeropuerto|аеропорт|аэропорт|airport|transport
perder|губити; пропускати (автобус); програвати|терять; пропускать (автобус); проигрывать|to lose; to miss|verb
el barrio|район (міста)|район (города)|neighbourhood, area|city
tardar|займати (про час); затримуватися|занимать (о времени); задерживаться|to take (time); to be late|verb
el wifi|вайфай|вайфай|Wi-Fi|tech
estudiar|вчитися, вивчати|учиться, изучать|to study|verb
el trámite|процедура (бюрократична)|процедура (бюрократическая)|procedure, formality|docs
el refugiado|біженець|беженец|refugee|people
enseñar|навчати; показувати|учить, обучать; показывать|to teach; to show|verb
el descuento|знижка|скидка|discount|money
explicar|пояснювати|объяснять|to explain|verb
la paz|мир (не війна)|мир (не война)|peace|feelings
repetir|повторювати|повторять|to repeat|verb
el fin de semana|вихідні|выходные|weekend|time
contestar|відповідати|отвечать|to answer|verb
el vaso|склянка|стакан|glass|food
traducir|перекладати|переводить|to translate|verb
el dependiente|продавець|продавец|shop assistant|work
deletrear|вимовляти по літерах|произносить по буквам|to spell|verb
el horno|духовка|духовка|oven|home
la rodilla|коліно|колено|knee|body
significar|означати|значить, означать|to mean|verb
la diarrea|діарея (пронос)|диарея (понос)|diarrhoea|health
tener hambre|бути голодним, хотіти їсти|быть голодным, хотеть есть|to be hungry|verb
la profesora|учителька, викладачка|учительница, преподавательница|teacher (female)|school
tener sed|хотіти пити|хотеть пить|to be thirsty|verb
la lluvia|дощ|дождь|rain|nature
tener frío|мерзнути (мені холодно)|мёрзнуть (мне холодно)|to be cold|verb
el abrigo|пальто|пальто|coat|clothes
tener calor|мені жарко|мне жарко|to be hot|verb
el avión|літак|самолёт|plane|transport
tener sueño|хотіти спати|хотеть спать|to be sleepy|verb
la plaza|площа; місце|площадь; место|square; place (seat, spot)|city
tener miedo|боятися|бояться|to be afraid|verb
la cobertura|покриття (мобільний зв'язок)|покрытие (сотовая связь)|signal, coverage|tech
el plazo|термін (строк)|срок|deadline, period|docs
tener prisa|поспішати|спешить, торопиться|to be in a hurry|verb
la gente|люди|люди|people|people
tener razón|мати рацію|быть правым|to be right|verb
el cambio|зміна; решта (гроші); обмін|изменение; сдача (деньги); обмен|change|money
cuidar|доглядати, піклуватися|ухаживать, заботиться|to look after|verb
la vida|життя|жизнь|life|feelings
limpiar|прибирати, чистити|убирать, чистить|to clean|verb
el festivo|святковий (вихідний) день|праздничный (выходной) день|public holiday|time
cocinar|готувати (їжу)|готовить (еду)|to cook|verb
la taza|чашка|чашка|cup|food
lavar|мити; прати|мыть; стирать|to wash|verb
el fontanero|сантехнік|сантехник|plumber|work
el microondas|мікрохвильовка|микроволновка|microwave|home
levantarse|вставати|вставать|to get up|verb
el hombro|плече|плечо|shoulder|body
ducharse|приймати душ|принимать душ|to have a shower|verb
el vómito|блювання|рвота|vomiting|health
vestirse|одягатися|одеваться|to get dressed|verb
el examen|іспит, контрольна|экзамен, контрольная|exam|school
desayunar|снідати|завтракать|to have breakfast|verb
el calor|спека, тепло|жара, тепло|heat|nature
cenar|вечеряти|ужинать|to have dinner|verb
la camiseta|футболка|футболка|T-shirt|clothes
acostarse|лягати спати|ложиться спать|to go to bed|verb
el andén|платформа (перон)|платформа (перрон)|platform|transport
despertarse|прокидатися|просыпаться|to wake up|verb
la esquina|ріг (вулиці), кут|угол|corner|city
el cargador|зарядний пристрій (зарядка)|зарядное устройство (зарядка)|charger|tech
descansar|відпочивати|отдыхать|to rest|verb
el justificante|довідка (підтвердження)|справка (подтверждение)|proof, written confirmation|docs
por la mañana|вранці|утром|in the morning|time
el chico|хлопець|мальчик; парень|boy, young man|people
por la tarde|вдень, після обіду|днём, после обеда|in the afternoon|time
la devolución|повернення (товару, грошей)|возврат (товара, денег)|refund, return|money
por la noche|увечері, вночі|вечером, ночью|in the evening, at night|time
el miedo|страх|страх|fear|feelings
esta mañana|сьогодні вранці|сегодня утром|this morning|time
el reloj|годинник|часы|clock, watch|time
esta tarde|сьогодні вдень, після обіду|сегодня днём, после обеда|this afternoon|time
el tenedor|виделка|вилка|fork|food
el electricista|електрик|электрик|electrician|work
esta noche|сьогодні ввечері, сьогодні вночі|сегодня вечером, сегодня ночью|tonight|time
el armario|шафа|шкаф|wardrobe, cupboard|home
pasado mañana|післязавтра|послезавтра|the day after tomorrow|time
el cuello|шия|шея|neck|body
anteayer|позавчора|позавчера|the day before yesterday|time
el mareo|запаморочення; нудота|головокружение; тошнота|dizziness; nausea|health
todos los días|щодня, кожного дня|каждый день|every day|time
la asignatura|предмет (шкільний)|предмет (школьный)|school subject|school
enseguida|одразу, зараз же|сразу, сейчас же|right away|time
el viento|вітер|ветер|wind|nature
ahora mismo|прямо зараз|прямо сейчас|right now|time
el pantalón|штани|брюки|trousers|clothes
todavía no|ще ні|ещё нет|not yet|time
la llegada|прибуття|прибытие|arrival|transport
el semáforo|світлофор|светофор|traffic lights|city
ya no|вже не|уже не|not any more|time
la batería|акумулятор, батарея|аккумулятор, батарея|battery|tech
a menudo|часто|часто|often|time
el resguardo|квитанція (підтвердження подання)|квитанция (подтверждение подачи)|receipt, proof of submission|docs
hace|тому (про час: hace dos días — два дні тому)|назад (о времени: hace dos días — два дня назад)|ago|time
la chica|дівчина|девочка; девушка|girl, young woman|people
dentro de|через (про час); всередині|через (о времени); внутри|in (time); inside|time
el tique|чек (у магазині)|чек (в магазине)|receipt (in a shop)|money
a tiempo|вчасно|вовремя|on time|time
la verdad|правда|правда|truth|feelings
en punto|рівно (про час)|ровно (о времени)|o'clock, sharp|time
el momento|момент, мить|момент|moment|time
el cuchillo|ніж|нож|knife|food
y media|пів на (las diez y media — пів на одинадцяту)|половина (las diez y media — половина одиннадцатого)|half past|time
el paro|безробіття; допомога з безробіття|безработица; пособие по безработице|unemployment; unemployment benefit|work
y cuarto|чверть на (las diez y cuarto — чверть на одинадцяту)|четверть (las diez y cuarto — четверть одиннадцатого)|quarter past|time
el sofá|диван|диван|sofa|home
menos cuarto|за чверть (las diez menos cuarto — за чверть десята)|без четверти (las diez menos cuarto — без четверти десять)|quarter to|time
la cara|обличчя|лицо|face|body
al principio|спочатку|сначала, вначале|at first|time
la tensión|тиск (кров'яний); напруга|давление (кровяное); напряжение|blood pressure; tension|health
al final|зрештою; наприкінці|в конце концов; в конце|in the end; at the end|time
el recreo|перерва (у школі)|перемена (в школе)|break (at school)|school
por fin|нарешті|наконец|at last, finally|time
la playa|пляж|пляж|beach|nature
próximo|наступний|следующий|next|adj
el zapato|черевик, туфля|ботинок, туфля|shoe|clothes
el viaje|подорож, поїздка|путешествие, поездка|trip, journey|transport
pasado|минулий|прошлый|last, past|adj
el paso de cebra|пішохідний перехід (зебра)|пешеходный переход (зебра)|zebra crossing|city
casado|одружений; заміжня (casada)|женатый; замужем (casada)|married|adj
la aplicación|застосунок (додаток)|приложение|app|tech
soltero|неодружений; незаміжня (soltera)|холостой; не замужем (soltera)|single|adj
la copia|копія|копия|copy|docs
divorciado|розлучений|разведённый|divorced|adj
el señor|пан; чоловік (ввічливо)|господин; мужчина (вежливо)|gentleman; Mr|people
viudo|вдівець; вдова (viuda)|вдовец; вдова (viuda)|widowed|adj
la moneda|монета; валюта|монета; валюта|coin; currency|money
embarazada|вагітна|беременная|pregnant|adj
la idea|ідея, думка|идея, мысль|idea|feelings
la vez|раз|раз|time (occasion)|time
triste|сумний|грустный|sad|feelings
la cuchara|ложка|ложка|spoon|food
feliz|щасливий|счастливый|happy|feelings
el trabajador autónomo|самозайнята особа (ФОП)|самозанятый (ИП)|self-employed worker|work
nervioso|знервований, схвильований|нервный, взволнованный|nervous|feelings
el portal|під'їзд (вхід у будинок)|подъезд (вход в дом)|entrance hall (of a building)|home
tranquilo|спокійний|спокойный|calm, quiet|feelings
el pelo|волосся|волосы|hair|body
preocupado|стурбований, занепокоєний|обеспокоенный, встревоженный|worried|feelings
la prueba|аналіз, тест; доказ|анализ, тест; доказательство|test; proof|health
enfadado|сердитий|сердитый, злой|angry|feelings
el español|іспанська мова|испанский язык|Spanish (language)|school
asustado|наляканий|испуганный|scared|feelings
la nube|хмара|облако, туча|cloud|nature
la talla|розмір (одягу)|размер (одежды)|size (clothes)|clothes
aburrido|нудний; (estar aburrido) мені нудно|скучный; (estar aburrido) мне скучно|boring; bored|feelings
la maleta|валіза|чемодан|suitcase|transport
sorprendido|здивований|удивлённый|surprised|feelings
el edificio|будівля|здание|building|city
alegre|веселий, радісний|весёлый, радостный|cheerful|feelings
la pantalla|екран|экран|screen|tech
preocuparse|хвилюватися, турбуватися|волноваться, беспокоиться|to worry|verb
el original|оригінал|оригинал|original|docs
enfadarse|сердитися|сердиться|to get angry|verb
la señora|пані; жінка (ввічливо)|госпожа; женщина (вежливо)|lady; Mrs|people
alegrarse|радіти|радоваться|to be glad|verb
el céntimo|цент|цент|cent|money
la noticia|новина|новость|piece of news|feelings
llorar|плакати|плакать|to cry|verb
el mediodía|полудень|полдень|midday|time
reír|сміятися|смеяться|to laugh|verb
la botella|пляшка|бутылка|bottle|food
sonreír|усміхатися|улыбаться|to smile|verb
el empleado|працівник, службовець|сотрудник, служащий|employee|work
quejarse|скаржитися|жаловаться|to complain|verb
el enchufe|розетка|розетка|socket|home
guapo|гарний, вродливий|красивый|good-looking|adj
la piel|шкіра|кожа|skin|body
bonito|гарний (про речі, місця)|красивый (о вещах, местах)|pretty, nice|adj
el accidente|аварія, нещасний випадок|авария, несчастный случай|accident|health
feo|негарний|некрасивый|ugly|adj
el inglés|англійська мова|английский язык|English (language)|school
la nieve|сніг|снег|snow|nature
simpático|приємний, симпатичний|приятный, милый (в общении)|nice, friendly|adj
el probador|примірочна|примерочная|fitting room|clothes
amable|люб'язний, привітний|любезный, добрый|kind|adj
la bicicleta|велосипед|велосипед|bicycle|transport
rico|багатий; смачний|богатый; вкусный|rich; tasty|adj
el país|країна|страна|country|city
pobre|бідний|бедный|poor|adj
la página web|вебсторінка (сайт)|веб-страница (сайт)|web page|tech
lleno|повний|полный|full|adj
el DNI|DNI (іспанське посвідчення особи)|DNI (испанское удостоверение личности)|Spanish ID card|docs
vacío|порожній|пустой|empty|adj
la pareja|пара; партнер, партнерка|пара; партнёр, партнёрша|couple; partner|people
el seguro|страховка|страховка|insurance|money
limpio|чистий|чистый|clean|adj
la alegría|радість|радость|joy|feelings
sucio|брудний|грязный|dirty|adj
enero|січень|январь|January|time
rápido|швидкий; швидко|быстрый; быстро|fast; quickly|adj
febrero|лютий|февраль|February|time
lento|повільний|медленный|slow|adj
marzo|березень|март|March|time
despacio|повільно|медленно|slowly|adv
abril|квітень|апрель|April|time
seguro|безпечний; впевнений|безопасный; уверенный|safe; sure|adj
mayo|травень|май|May|time
peligroso|небезпечний|опасный|dangerous|adj
junio|червень|июнь|June|time
julio|липень|июль|July|time
prohibido|заборонений|запрещённый|forbidden|adj
agosto|серпень|август|August|time
correcto|правильний|правильный|correct|adj
septiembre|вересень|сентябрь|September|time
listo|готовий; розумний (ser listo)|готовый; умный (ser listo)|ready; clever|adj
octubre|жовтень|октябрь|October|time
roto|зламаний, розбитий|сломанный, разбитый|broken|adj
noviembre|листопад|ноябрь|November|time
temporal|тимчасовий|временный|temporary|adj
diciembre|грудень|декабрь|December|time
fijo|постійний, фіксований|постоянный, фиксированный|permanent, fixed|adj
la cerveza|пиво|пиво|beer|food
la oferta de trabajo|вакансія|вакансия|job offer, vacancy|work
disponible|доступний, вільний|доступный, свободный|available|adj
el contenedor|контейнер (для сміття)|контейнер (для мусора)|rubbish container (on the street)|home
público|державний, громадський|государственный, общественный|public|adj
la muela|кутній зуб|коренной зуб|molar (back tooth)|body
privado|приватний|частный|private|adj
el síntoma|симптом|симптом|symptom|health
extranjero|іноземний; іноземець|иностранный; иностранец|foreign; foreigner|adj
el ucraniano|українська мова|украинский язык|Ukrainian (language)|school
español|іспанський; іспанець|испанский; испанец|Spanish; Spaniard|adj
la temperatura|температура|температура|temperature|nature
ucraniano|український; українець|украинский; украинец|Ukrainian|adj
el uniforme|форма (шкільна, робоча)|форма (школьная, рабочая)|uniform|clothes
inglés|англійський; англієць|английский; англичанин|English; Englishman|adj
la línea|лінія; маршрут|линия; маршрут|line; route|transport
el restaurante|ресторан|ресторан|restaurant|city
rojo|червоний|красный|red|colors
el portátil|ноутбук|ноутбук|laptop|tech
azul|синій, блакитний|синий, голубой|blue|colors
la oficina de extranjería|відділ у справах іноземців|отдел по делам иностранцев|immigration office|docs
verde|зелений|зелёный|green|colors
el nieto|онук|внук|grandson|people
amarillo|жовтий|жёлтый|yellow|colors
la cartera|гаманець; портфель|кошелёк; портфель|wallet; briefcase|money
blanco|білий|белый|white|colors
la razón|причина; правота|причина; правота|reason; being right|feelings
negro|чорний|чёрный|black|colors
la primavera|весна|весна|spring|time
el vino|вино|вино|wine|food
gris|сірий|серый|grey|colors
el anuncio|оголошення; реклама|объявление; реклама|advert; announcement|work
marrón|коричневий|коричневый|brown|colors
el lavabo|умивальник; туалет|раковина; туалет|washbasin; toilet|home
naranja|помаранчевий|оранжевый|orange|colors
la sangre|кров|кровь|blood|body
rosa|рожевий|розовый|pink|colors
el especialista|лікар вузького профілю|врач узкого профиля|specialist (doctor)|health
morado|фіолетовий|фиолетовый|purple|colors
la palabra|слово|слово|word|school
segundo|другий|второй|second|num
el mar|море|море|sea|nature
tercero|третій|третий|third|num
la camisa|сорочка|рубашка|shirt|clothes
el conductor|водій|водитель|driver|transport
cuarto|четвертий; чверть|четвёртый; четверть|fourth; quarter|num
el bar|бар, кафе|бар, кафе|bar, café|city
quinto|п'ятий|пятый|fifth|num
el enlace|посилання|ссылка|link|tech
sexto|шостий|шестой|sixth|num
el consulado|консульство|консульство|consulate|docs
séptimo|сьомий|седьмой|seventh|num
los abuelos|дідусь і бабуся|бабушка и дедушка|grandparents|people
octavo|восьмий|восьмой|eighth|num
el préstamo|позика, кредит|заём, кредит|loan|money
noveno|дев'ятий|девятый|ninth|num
el amor|кохання, любов|любовь|love|feelings
el verano|літо|лето|summer|time
décimo|десятий|десятый|tenth|num
el limón|лимон|лимон|lemon|food
medio|пів, половина; середній|пол-, половина; средний|half; average|adj
las horas extra|понаднормові години|сверхурочные часы|overtime|work
por|через, по; за (щось)|через, по; за (что-то)|by, through; for|basic
el grifo|кран|кран|tap|home
desde|з (часу), від|с (времени), от|since, from|basic
el hueso|кістка|кость|bone|body
hasta|до (часу, місця)|до (времени, места)|until; up to|basic
la farmacia de guardia|чергова аптека|дежурная аптека|duty pharmacy|health
sobre|на, над; про|на, над; о, про|on, above; about|basic
la frase|речення; фраза|предложение; фраза|sentence; phrase|school
la montaña|гора|гора|mountain|nature
entre|між|между|between, among|basic
los vaqueros|джинси|джинсы|jeans|clothes
durante|протягом, під час|в течение, во время|during|basic
la carretera|дорога, шосе|дорога, шоссе|road|transport
según|згідно з, за словами|согласно, по словам|according to|basic
la frutería|фруктова крамниця|фруктовая лавка|greengrocer's|city
antes de|перед, до|перед, до|before|time
la tarjeta SIM|SIM-картка|SIM-карта|SIM card|tech
después de|після|после|after|time
los servicios sociales|соціальні служби|социальные службы|social services|docs
mientras|поки, тоді як|пока, в то время как|while|basic
el tío|дядько|дядя|uncle|people
aunque|хоча|хотя|although|basic
la deuda|борг|долг|debt|money
la suerte|удача|удача, везение|luck|feelings
sin embargo|однак, проте|однако|however|basic
el otoño|осінь|осень|autumn|time
por eso|тому, через це|поэтому|that's why|basic
el ajo|часник|чеснок|garlic|food
por ejemplo|наприклад|например|for example|basic
el descanso|відпочинок; перерва|отдых; перерыв|rest; break|work
es decir|тобто|то есть|that is, I mean|basic
la terraza|тераса|терраса|terrace|home
tampoco|теж не|тоже не|neither, not either|basic
la sala de espera|зала очікування|зал ожидания|waiting room|health
ni|ні (ni... ni — ні... ні)|ни (ni... ni — ни... ни)|nor (neither... nor)|basic
la respuesta|відповідь|ответ|answer|school
el río|річка|река|river|nature
para que|щоб|чтобы|so that|basic
las zapatillas|кросівки; капці|кроссовки; тапочки|trainers; slippers|clothes
donde|де (у реченні)|где (в предложении)|where (in a sentence)|basic
la carnicería|м'ясна крамниця|мясная лавка|butcher's|city
así|так, таким чином|так, таким образом|like this, this way|basic
la foto|фото|фото|photo|tech
casi|майже|почти|almost|adv
la frontera|кордон|граница|border|docs
bastante|досить; достатньо|довольно; достаточно|quite; enough|adv
la tía|тітка|тётя|aunt|people
demasiado|занадто|слишком|too, too much|adv
la pensión|пенсія|пенсия|pension|money
un poco|трохи|немного|a little|adv
el hambre|голод|голод|hunger|feelings
el invierno|зима|зима|winter|time
tan|такий, так (настільки)|такой, так (настолько)|so, as|adv
la zanahoria|морква|морковь|carrot|food
quizás|можливо|может быть|maybe|adv
el día libre|вихідний день|выходной день|day off|work
a lo mejor|мабуть, можливо|наверное, может быть|maybe|adv
la planta|поверх; рослина|этаж; растение|floor (storey); plant|home
sobre todo|особливо, передусім|особенно, прежде всего|above all, especially|adv
la tirita|пластир|пластырь|plaster (for a cut)|health
normalmente|зазвичай|обычно|usually|adv
el error|помилка|ошибка|mistake, error|school
juntos|разом|вместе|together|adv
el árbol|дерево|дерево|tree|nature
el vestido|сукня|платье|dress|clothes
poco a poco|потроху|понемногу|little by little|adv
el centro comercial|торговий центр|торговый центр|shopping centre|city
más o menos|більш-менш, приблизно|более-менее, примерно|more or less|adv
la televisión|телебачення; телевізор|телевидение; телевизор|television|tech
por lo menos|принаймні|по крайней мере|at least|adv
la homologación|нострифікація (визнання диплома)|нострификация (признание диплома)|official recognition (of a qualification)|docs
dentro|всередині|внутри|inside|adv
el primo|двоюрідний брат|двоюродный брат|cousin (male)|people
fuera|зовні, надворі|снаружи, на улице|outside|adv
la multa|штраф|штраф|fine|money
arriba|нагорі; вгору|наверху; вверх|upstairs, up|adv
la sed|спрага|жажда|thirst|feelings
abajo|внизу; вниз|внизу; вниз|downstairs, down|adv
la Navidad|Різдво|Рождество|Christmas|time
la lechuga|салат (листовий)|салат (листовой)|lettuce|food
ahí|там (недалеко)|там (недалеко)|there (near you)|adv
el permiso|дозвіл; відгул|разрешение; отгул|permission; leave (time off)|work
delante de|перед (місце)|перед (место)|in front of|adv
la comunidad|громада; об'єднання мешканців (будинку)|сообщество; объединение жильцов (дома)|community; residents' association|home
detrás de|за, позаду|за, позади|behind|adv
la crema|крем|крем|cream|health
al lado de|поруч з|рядом с|next to|adv
el nivel|рівень|уровень|level|school
enfrente de|навпроти|напротив|opposite|adv
la flor|квітка|цветок|flower|nature
encima de|на, зверху|на, сверху|on top of|adv
la falda|спідниця|юбка|skirt|clothes
el parque|парк|парк|park|city
debajo de|під|под|under|adv
la película|фільм|фильм|film|tech
no pasa nada|нічого страшного|ничего страшного|it's OK, no problem|basic
el carné de conducir|водійське посвідчення|водительские права|driving licence|docs
da igual|неважливо, все одно|неважно, всё равно|it doesn't matter|basic
la edad|вік|возраст|age|people
por cierto|до речі|кстати|by the way|basic
el sueño|сон; сонливість; мрія|сон; сонливость; мечта|sleep; sleepiness; dream|feelings
de verdad|справді|правда, действительно|really|basic
el Año Nuevo|Новий рік|Новый год|New Year|time
con permiso|дозвольте (пройти)|разрешите (пройти)|excuse me (to get past)|basic
el pepino|огірок|огурец|cucumber|food
bienvenido|ласкаво просимо|добро пожаловать|welcome|basic
el cocinero|кухар|повар|cook|work
la mudanza|переїзд|переезд|move (house)|home
ojalá|хоч би, дай Боже|хоть бы, дай бог|I hope, if only|basic
el antibiótico|антибіотик|антибиотик|antibiotic|health
saludar|вітатися, вітати|здороваться, приветствовать|to greet|verb
el ejemplo|приклад|пример|example|school
despedirse|прощатися|прощаться|to say goodbye|verb
el perro|собака|собака|dog|nature
invitar|запрошувати; пригощати|приглашать; угощать|to invite; to treat|verb
el jersey|светр|свитер|jumper|clothes
visitar|відвідувати|посещать, навещать|to visit|verb
la iglesia|церква|церковь|church|city
acompañar|супроводжувати, проводжати|сопровождать, провожать|to go with, to accompany|verb
el centro de acogida|центр тимчасового розміщення|центр временного размещения|reception centre|docs
el abogado|адвокат, юрист|адвокат, юрист|lawyer|people
recoger|забирати (когось, щось); прибирати|забирать (кого-то, что-то); убирать|to pick up; to tidy up|verb
la prisa|поспіх|спешка|hurry, rush|feelings
casarse|одружуватися; виходити заміж|жениться; выходить замуж|to get married|verb
la fiesta|свято; вечірка|праздник; вечеринка|holiday, festival; party|time
mudarse|переїжджати|переезжать|to move (house)|verb
el pimiento|перець (овоч)|перец (овощ)|pepper (vegetable)|food
apuntarse|записуватися (на курс, у список)|записываться (на курс, в список)|to sign up|verb
la cuidadora|доглядальниця|сиделка|carer (female)|work
matricular|записувати (до школи, на курс)|записывать (в школу, на курс)|to enrol (someone)|verb
la pared|стіна|стена|wall|home
reservar|бронювати|бронировать|to book|verb
la operación|операція|операция|operation|health
cancelar|скасовувати|отменять|to cancel|verb
el gato|кіт|кот, кошка|cat|nature
los calcetines|шкарпетки|носки|socks|clothes
avisar|попереджати, повідомляти|предупреждать, сообщать|to let know, to warn|verb
la biblioteca|бібліотека|библиотека|library|city
probar|пробувати, куштувати; приміряти|пробовать; примерять|to try, to taste; to try on|verb
el requisito|вимога|требование|requirement|docs
elegir|обирати|выбирать|to choose|verb
el traductor|перекладач|переводчик|translator|people
preferir|надавати перевагу|предпочитать|to prefer|verb
las ganas|бажання|желание|wish, desire (to do something)|feelings
intentar|намагатися, пробувати|пытаться, пробовать|to try|verb
el principio|початок|начало|beginning|time
decidir|вирішувати|решать|to decide|verb
la harina|борошно|мука|flour|food
la formación|навчання, професійна підготовка|обучение, профессиональная подготовка|training|work
permitir|дозволяти|разрешать|to allow|verb
el suelo|підлога; земля|пол; земля|floor; ground|home
prestar|позичати (комусь)|одалживать, давать взаймы|to lend|verb
la inyección|укол|укол|injection|health
compartir|ділити, ділитися|делить, делиться|to share|verb
el mundo|світ|мир (весь свет)|world|nature
encantar|дуже подобатися|очень нравиться|to love (something)|verb
la ropa interior|білизна|нижнее бельё|underwear|clothes
importar|мати значення|иметь значение|to matter|verb
la comisaría|поліцейська дільниця|полицейский участок|police station|city
faltar|бракувати, не вистачати; бути відсутнім|не хватать; отсутствовать|to be missing; to be absent|verb
el domicilio|місце проживання (адреса)|место жительства (адрес)|home address|docs
funcionar|працювати (про прилад)|работать (о приборе)|to work (machine)|verb
el voluntario|волонтер|волонтёр|volunteer|people
la cosa|річ|вещь|thing|feelings
encender|вмикати|включать|to switch on|verb
el final|кінець|конец|end|time
apagar|вимикати|выключать|to switch off|verb
la pasta|макарони|макароны|pasta|food
romper|ламати; розбивати|ломать; разбивать|to break|verb
el despido|звільнення|увольнение|dismissal|work
arreglar|лагодити|чинить, ремонтировать|to fix, to repair|verb
la toalla|рушник|полотенце|towel|home
tirar|тягнути (на дверях); викидати|тянуть (на дверях); выбрасывать|to pull; to throw away|verb
el pijama|піжама|пижама|pyjamas|clothes
empujar|штовхати (на дверях)|толкать (на дверях)|to push|verb
el correo|пошта; лист|почта; письмо|post, mail|city
el estado civil|сімейний стан|семейное положение|marital status|docs
ponerse|надягати; ставати (якимось)|надевать; становиться (каким-то)|to put on; to become|verb
el novio|хлопець (коханий); наречений|парень (возлюбленный); жених|boyfriend; fiancé|people
quitarse|знімати (одяг)|снимать (одежду)|to take off (clothes)|verb
la situación|ситуація|ситуация|situation|feelings
imprimir|друкувати|печатать, распечатывать|to print|verb
el retraso|запізнення, затримка|опоздание, задержка|delay|time
contratar|наймати (на роботу)|нанимать (на работу)|to hire|verb
la galleta|печиво|печенье|biscuit|food
dedicarse|займатися (професією)|заниматься (профессией)|to do for a living|verb
el jabón|мило|мыло|soap|home
ganar|заробляти; вигравати|зарабатывать; выигрывать|to earn; to win|verb
las gafas|окуляри|очки|glasses|clothes
mandar|надсилати; наказувати|отправлять; приказывать|to send; to order|verb
la oficina de correos|поштове відділення|почтовое отделение|post office|city
la huella|відбиток (пальця)|отпечаток (пальца)|fingerprint|docs
contar|рахувати; розповідати|считать; рассказывать|to count; to tell|verb
la novia|дівчина (кохана); наречена|девушка (возлюбленная); невеста|girlfriend; fiancée|people
acabar|закінчувати; (acabar de) щойно зробити|заканчивать; (acabar de) только что сделать|to finish; to have just|verb
el regalo|подарунок|подарок|present, gift|feelings
cumplir|виконувати; виповнюватися (про вік)|выполнять; исполняться (о возрасте)|to fulfil; to turn (age)|verb
el chocolate|шоколад|шоколад|chocolate|food
nacer|народжуватися|рождаться|to be born|verb
el papel higiénico|туалетний папір|туалетная бумага|toilet paper|home
morir|помирати|умирать|to die|verb
el bolso|сумка (жіноча)|сумка (женская)|handbag|clothes
toser|кашляти|кашлять|to cough|verb
la carta|лист; меню (у ресторані)|письмо; меню (в ресторане)|letter; menu|city
la tasa|збір (плата за послугу)|пошлина, сбор|fee|docs
vomitar|блювати|рвать (меня рвёт)|to vomit, to be sick|verb
el extranjero|іноземець; закордон|иностранец; заграница|foreigner; abroad|people
mejorar|покращувати(ся); одужувати|улучшать(ся); поправляться|to improve; to get better|verb
el deporte|спорт|спорт|sport|feelings
caerse|падати|падать|to fall (down)|verb
la sopa|суп|суп|soup|food
cruzar|переходити (вулицю)|переходить (улицу)|to cross|verb
el cepillo de dientes|зубна щітка|зубная щётка|toothbrush|home
girar|повертати (праворуч, ліворуч)|поворачивать (направо, налево)|to turn|verb
el color|колір|цвет|colour|clothes
parar|зупиняти(ся)|останавливать(ся)|to stop|verb
el paquete|пакунок, посилка; пачка|пакет, посылка; пачка|parcel; packet|city
correr|бігати|бегать|to run|verb
la música|музика|музыка|music|feelings
la ensalada|салат (страва)|салат (блюдо)|salad|food
viajar|подорожувати|путешествовать|to travel|verb
la pasta de dientes|зубна паста|зубная паста|toothpaste|home
jugar|грати|играть|to play|verb
el museo|музей|музей|museum|city
aprobar|складати (іспит); схвалювати|сдать (экзамен); одобрять|to pass (an exam); to approve|verb
el bocadillo|бутерброд (з багета)|бутерброд (из багета)|sandwich (in a baguette)|food
suspender|не скласти (іспит); призупиняти|не сдать (экзамен); приостанавливать|to fail (an exam); to suspend|verb
el cine|кінотеатр; кіно|кинотеатр; кино|cinema|city
equivocarse|помилятися|ошибаться|to make a mistake|verb
la carne picada|фарш|фарш|mince|food
robar|красти|красть|to steal|verb
la piscina|басейн|бассейн|swimming pool|city
el cerdo|свинина; свиня|свинина; свинья|pork; pig|food
llover|йти (про дощ)|идти (о дожде)|to rain|verb
el mapa|мапа|карта|map|city
largo|довгий|длинный|long|adj
la ternera|яловичина (телятина)|говядина (телятина)|beef, veal|food
corto|короткий|короткий|short|adj
el lugar|місце|место|place|city
delgado|худий, стрункий|худой, стройный|thin, slim|adj
el almuerzo|обід; другий сніданок|обед; второй завтрак|lunch; mid-morning snack|food
fuerte|сильний|сильный|strong|adj
la derecha|права сторона|правая сторона|right (side)|city
sano|здоровий|здоровый|healthy|adj
la merienda|підвечірок|полдник|afternoon snack|food
grave|серйозний, тяжкий (про хворобу)|серьёзный, тяжёлый (о болезни)|serious|adj
la izquierda|ліва сторона|левая сторона|left (side)|city
el postre|десерт|десерт|dessert|food
cómodo|зручний|удобный|comfortable|adj
el pueblo|село, містечко; народ|деревня, посёлок; народ|village, small town; people (nation)|city
útil|корисний|полезный|useful|adj
el menú|меню; комплексний обід|меню; комплексный обед|menu; set menu|food
interesante|цікавий|интересный|interesting|adj
la peluquería|перукарня|парикмахерская|hairdresser's|city
normal|звичайний, нормальний|обычный, нормальный|normal|adj
el carro|візок (у магазині)|тележка (в магазине)|shopping trolley|food
diferente|інший, різний|другой, разный|different|adj
los bomberos|пожежники|пожарные|fire brigade|city
igual|однаковий; все одно|одинаковый; всё равно|the same, equal|adj
la uva|виноград|виноград|grape|food
las lentejas|сочевиця|чечевица|lentils|food
suficiente|достатній; досить|достаточный; достаточно|enough|adj
el helado|морозиво|мороженое|ice cream|food
perdido|загублений; заблукалий|потерянный; заблудившийся|lost|adj
el pastel|тістечко, торт|пирожное, торт|cake, pastry|food
genial|чудовий, класний; чудово|отличный, классный; отлично|great|adj
el refresco|солодкий газований напій|сладкий газированный напиток|soft drink|food
perfecto|ідеальний; чудово|идеальный; отлично|perfect|adj
la tortilla|тортилья (омлет з картоплею)|тортилья (омлет с картофелем)|Spanish omelette|food
fatal|жахливо, дуже погано|ужасно, очень плохо|awful|adj
el litro|літр|литр|litre|food
regular|так собі|так себе|so-so|adj
el trozo|шматок|кусок|piece|food
`;

export const WORDS = RAW.trim().split('\n').map((line) => {
  const [es, uk, ru, en, tag] = line.split('|');
  return { id: 'w:' + es, es, uk, ru, en, tag };
});
