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
`;

export const WORDS = RAW.trim().split('\n').map((line) => {
  const [es, uk, ru, en, tag] = line.split('|');
  return { id: 'w:' + es, es, uk, ru, en, tag };
});
