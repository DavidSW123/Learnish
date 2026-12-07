// Survival phrases by situation: es | uk | ru | en
export const SITUATIONS = [
  { id: 'basics', uk: 'Знайомство', ru: 'Знакомство', en: 'Basics' },
  { id: 'shop', uk: 'Магазин і кафе', ru: 'Магазин и кафе', en: 'Shops and cafés' },
  { id: 'doctor', uk: 'У лікаря', ru: 'У врача', en: 'At the doctor' },
  { id: 'docs', uk: 'Документи', ru: 'Документы', en: 'Paperwork' },
  { id: 'work', uk: 'Робота', ru: 'Работа', en: 'Work' },
  { id: 'transport', uk: 'Транспорт', ru: 'Транспорт', en: 'Getting around' },
  { id: 'school', uk: 'Школа', ru: 'Школа', en: 'School' },
  { id: 'emergency', uk: 'Екстрені випадки', ru: 'Экстренные случаи', en: 'Emergencies' },
  { id: 'bank', uk: "Банк", ru: "Банк", en: "Bank" },
  { id: 'housing', uk: "Житло", ru: "Жильё", en: "Housing" },
  { id: 'phone', uk: "Телефонні дзвінки", ru: "Телефонные звонки", en: "On the phone" },
  { id: 'restaurant', uk: "Ресторан", ru: "Ресторан", en: "Restaurant" },
  { id: 'smalltalk', uk: "Невимушена розмова", ru: "Общение", en: "Small talk" },
  { id: 'social', uk: "Соціальна допомога", ru: "Социальная помощь", en: "Social services" },
  { id: 'feelings', uk: "Почуття", ru: "Чувства", en: "Feelings" },
];

const RAW = {
  basics: `
Me llamo Alyona.|Мене звати Альона.|Меня зовут Алёна.|My name is Alyona.
Soy de Ucrania.|Я з України.|Я из Украины.|I'm from Ukraine.
Mucho gusto.|Дуже приємно.|Очень приятно.|Nice to meet you.
¿Cómo estás?|Як справи?|Как дела?|How are you?
Estoy bien, gracias.|У мене все добре, дякую.|У меня всё хорошо, спасибо.|I'm fine, thanks.
De nada.|Нема за що.|Не за что.|You're welcome.
No entiendo.|Я не розумію.|Я не понимаю.|I don't understand.
No hablo bien español.|Я погано розмовляю іспанською.|Я плохо говорю по-испански.|I don't speak Spanish well.
¿Habla usted inglés?|Ви розмовляєте англійською?|Вы говорите по-английски?|Do you speak English?
¿Puede hablar más despacio, por favor?|Можете говорити повільніше, будь ласка?|Можете говорить помедленнее, пожалуйста?|Could you speak more slowly, please?
¿Puede repetir, por favor?|Можете повторити, будь ласка?|Можете повторить, пожалуйста?|Could you repeat that, please?
¿Cómo se dice esto en español?|Як це сказати іспанською?|Как это сказать по-испански?|How do you say this in Spanish?
¿Qué significa?|Що це означає?|Что это значит?|What does it mean?
Estoy aprendiendo español.|Я вчу іспанську.|Я учу испанский.|I'm learning Spanish.
Buenos días.|Доброго ранку; добрий день.|Доброе утро; добрый день.|Good morning.
Muchas gracias.|Дуже дякую.|Большое спасибо.|Thank you very much.
Perdone.|Вибачте.|Извините.|Excuse me; sorry.
¿Me lo puede escribir, por favor?|Можете мені це написати, будь ласка?|Можете мне это написать, пожалуйста?|Could you write it down for me, please?
Un momento, por favor.|Хвилинку, будь ласка.|Минутку, пожалуйста.|Just a moment, please.
Hasta luego.|До побачення; до зустрічі.|До свидания; увидимся.|Goodbye; see you later.
Buenas tardes.|Добрий день; добрий вечір.|Добрый день; добрый вечер.|Good afternoon; good evening.
¿Dónde está el baño?|Де туалет?|Где туалет?|Where is the toilet?`,
  shop: `
¿Cuánto cuesta?|Скільки коштує?|Сколько стоит?|How much is it?
Quiero esto, por favor.|Я хочу це, будь ласка.|Я хочу это, пожалуйста.|I'd like this, please.
¿Puedo pagar con tarjeta?|Можна заплатити карткою?|Можно заплатить картой?|Can I pay by card?
¿Dónde está el pan?|Де хліб?|Где хлеб?|Where is the bread?
¿Tiene una bolsa?|У Вас є пакет?|У вас есть пакет?|Do you have a bag?
Solo estoy mirando.|Я просто дивлюся.|Я просто смотрю.|I'm just looking.
Un café con leche, por favor.|Каву з молоком, будь ласка.|Кофе с молоком, пожалуйста.|A white coffee, please.
La cuenta, por favor.|Рахунок, будь ласка.|Счёт, пожалуйста.|The bill, please.
¿Algo más?|Ще щось?|Что-нибудь ещё?|Anything else?
Nada más, gracias.|Більше нічого, дякую.|Больше ничего, спасибо.|That's all, thanks.
¿En efectivo o con tarjeta?|Готівкою чи карткою?|Наличными или картой?|Cash or card?
¿Me da el tique, por favor?|Дайте, будь ласка, чек.|Дайте, пожалуйста, чек.|Can I have the receipt, please?
Medio kilo de tomates, por favor.|Пів кілограма помідорів, будь ласка.|Полкило помидоров, пожалуйста.|Half a kilo of tomatoes, please.
¿A qué hora cierran?|О котрій ви зачиняєтеся?|Во сколько вы закрываетесь?|What time do you close?
Quiero devolver esto.|Я хочу це повернути.|Я хочу это вернуть.|I'd like to return this.`,
  doctor: `
Necesito un médico.|Мені потрібен лікар.|Мне нужен врач.|I need a doctor.
Quiero pedir cita con el médico.|Я хочу записатися до лікаря.|Я хочу записаться к врачу.|I'd like to book a doctor's appointment.
Me duele la cabeza.|У мене болить голова.|У меня болит голова.|I have a headache.
Me duele aquí.|Мені болить ось тут.|У меня болит вот здесь.|It hurts here.
Tengo fiebre.|У мене температура.|У меня температура.|I have a fever.
Tengo alergia a la penicilina.|У мене алергія на пеніцилін.|У меня аллергия на пенициллин.|I'm allergic to penicillin.
¿Necesito receta?|Мені потрібен рецепт?|Мне нужен рецепт?|Do I need a prescription?
Estoy embarazada.|Я вагітна.|Я беременна.|I'm pregnant.
¿Qué le pasa?|Що Вас турбує?|Что вас беспокоит?|What's the matter?
¿Desde cuándo le duele?|Як давно у Вас болить?|Как давно у вас болит?|How long has it been hurting?
Me duele la garganta.|У мене болить горло.|У меня болит горло.|I have a sore throat.
Tengo tos.|У мене кашель.|У меня кашель.|I have a cough.
Tengo mareos.|У мене буває запаморочення.|У меня бывают головокружения.|I've been getting dizzy spells.
Tomo esta medicación.|Я приймаю ці ліки.|Я принимаю это лекарство.|I take this medication.
¿Cada cuánto tengo que tomarlo?|Як часто мені це приймати?|Как часто мне это принимать?|How often do I have to take it?
Todavía no tengo tarjeta sanitaria.|У мене ще немає картки медичного страхування (tarjeta sanitaria).|У меня ещё нет карточки медицинского страхования (tarjeta sanitaria).|I don't have a health card yet.`,
  docs: `
Tengo cita a las diez.|У мене запис на десяту.|У меня запись на десять.|I have an appointment at ten.
Necesito pedir cita previa.|Мені треба записатися на прийом.|Мне нужно записаться на приём.|I need to book an appointment.
Quiero empadronarme.|Я хочу зареєструватися за місцем проживання (padrón).|Я хочу зарегистрироваться по месту жительства (padrón).|I want to register my address (padrón).
¿Qué documentos necesito?|Які документи мені потрібні?|Какие документы мне нужны?|What documents do I need?
Aquí tiene mi pasaporte.|Ось мій паспорт.|Вот мой паспорт.|Here is my passport.
Tengo protección temporal.|У мене тимчасовий захист.|У меня временная защита.|I have temporary protection.
¿Dónde tengo que firmar?|Де мені треба підписатися?|Где мне нужно расписаться?|Where do I have to sign?
¿Me puede dar una copia?|Можете дати мені копію?|Можете дать мне копию?|Could you give me a copy?
Pase, por favor.|Проходьте, будь ласка.|Проходите, пожалуйста.|Come in, please.
Siéntese, por favor.|Сідайте, будь ласка.|Садитесь, пожалуйста.|Please sit down.
Rellene este impreso.|Заповніть цей бланк.|Заполните этот бланк.|Fill in this form.
Falta un documento.|Бракує одного документа.|Не хватает одного документа.|One document is missing.
Vuelva mañana.|Приходьте завтра.|Приходите завтра.|Come back tomorrow.
¿Dónde se coge el número?|Де взяти талончик у чергу?|Где взять талончик в очередь?|Where do I get a queue number?
¿Tengo que traer fotocopias?|Мені треба принести ксерокопії?|Мне нужно принести ксерокопии?|Do I need to bring photocopies?
¿Cuándo puedo recoger la tarjeta?|Коли я можу забрати картку?|Когда я могу забрать карту?|When can I collect the card?`,
  work: `
Busco trabajo.|Я шукаю роботу.|Я ищу работу.|I'm looking for a job.
Tengo experiencia como cocinera.|Я маю досвід роботи кухаркою.|У меня есть опыт работы поваром.|I have experience as a cook.
¿Cuál es el horario?|Який графік роботи?|Какой график работы?|What are the hours?
¿Cuánto es el sueldo?|Яка зарплата?|Какая зарплата?|What is the salary?
Puedo empezar mañana.|Я можу почати завтра.|Я могу начать завтра.|I can start tomorrow.
¿Es con contrato?|Це робота з договором?|Это работа с договором?|Does the job come with a contract?
¿Están buscando personal?|Ви шукаєте працівників?|Вы ищете сотрудников?|Are you looking for staff?
Aquí tiene mi currículum.|Ось моє резюме.|Вот моё резюме.|Here is my CV.
Tengo permiso de trabajo.|У мене є дозвіл на роботу.|У меня есть разрешение на работу.|I have a work permit.
¿Qué tengo que hacer ahora?|Що мені зараз робити?|Что мне сейчас делать?|What should I do now?
Hoy no puedo ir a trabajar.|Сьогодні я не можу прийти на роботу.|Сегодня я не могу прийти на работу.|I can't come to work today.
¿Cuándo cobramos?|Коли ми отримуємо зарплату?|Когда мы получаем зарплату?|When do we get paid?
Necesito la nómina.|Мені потрібен розрахунковий листок (nómina).|Мне нужен расчётный лист (nómina).|I need my payslip.`,
  transport: `
¿Qué autobús va al centro?|Який автобус їде в центр?|Какой автобус идёт в центр?|Which bus goes to the centre?
Un billete para Madrid, por favor.|Один квиток до Мадрида, будь ласка.|Один билет до Мадрида, пожалуйста.|One ticket to Madrid, please.
¿A qué hora sale el tren?|О котрій відправляється поїзд?|Во сколько отправляется поезд?|What time does the train leave?
¿Está lejos?|Це далеко?|Это далеко?|Is it far?
Todo recto y luego a la derecha.|Прямо, а потім праворуч.|Прямо, а потом направо.|Straight on, then right.
¿Dónde está la parada?|Де зупинка?|Где остановка?|Where is the stop?
¿Cómo llego a esta dirección?|Як дістатися до цієї адреси?|Как добраться до этого адреса?|How do I get to this address?
¿Dónde me tengo que bajar?|Де мені треба виходити?|Где мне нужно выходить?|Where do I have to get off?
¿Este autobús va a la estación?|Цей автобус їде до вокзалу?|Этот автобус идёт до вокзала?|Does this bus go to the station?
Un billete de ida y vuelta, por favor.|Квиток туди й назад, будь ласка.|Билет туда и обратно, пожалуйста.|A return ticket, please.
¿Dónde puedo recargar la tarjeta de transporte?|Де можна поповнити транспортну картку?|Где можно пополнить транспортную карту?|Where can I top up my travel card?
El tren lleva retraso.|Поїзд запізнюється.|Поезд опаздывает.|The train is delayed.
Gire a la izquierda.|Поверніть ліворуч.|Поверните налево.|Turn left.`,
  school: `
Mi hijo va a esta escuela.|Мій син ходить до цієї школи.|Мой сын ходит в эту школу.|My son goes to this school.
¿A qué hora termina la clase?|О котрій закінчуються уроки?|Во сколько заканчиваются уроки?|What time does class finish?
Mi hija está enferma hoy.|Моя донька сьогодні хвора.|Моя дочь сегодня болеет.|My daughter is ill today.
¿Mi hijo necesita algún material?|Моєму синові потрібне якесь шкільне приладдя?|Моему сыну нужны какие-то школьные принадлежности?|Does my son need any school supplies?
Quiero matricular a mi hijo.|Я хочу записати сина до школи.|Я хочу записать сына в школу.|I'd like to enrol my son.
Mi hija todavía no habla español.|Моя донька ще не розмовляє іспанською.|Моя дочь ещё не говорит по-испански.|My daughter doesn't speak Spanish yet.
¿Puedo hablar con el tutor?|Можна поговорити з класним керівником?|Можно поговорить с классным руководителем?|Can I speak to the class teacher?
¿Cómo va mi hijo en clase?|Як мій син навчається?|Как мой сын учится?|How is my son doing in class?
¿Hay comedor?|У школі є їдальня?|В школе есть столовая?|Is there a school canteen?
Hoy lo recoge su abuela.|Сьогодні його забирає бабуся.|Сегодня его забирает бабушка.|His grandmother is picking him up today.
La reunión de padres es el martes.|Батьківські збори у вівторок.|Родительское собрание во вторник.|The parents' meeting is on Tuesday.
¿Quieres jugar conmigo?|Хочеш погратися зі мною?|Хочешь поиграть со мной?|Do you want to play with me?`,
  emergency: `
¡Ayuda!|Допоможіть!|Помогите!|Help!
Es urgente.|Це терміново.|Это срочно.|It's urgent.
Llame a una ambulancia.|Викличте швидку.|Вызовите скорую.|Call an ambulance.
Llame a la policía.|Викличте поліцію.|Вызовите полицию.|Call the police.
Me he perdido.|Я заблукав / заблукала.|Я заблудился / заблудилась.|I'm lost.
Me han robado.|Мене пограбували.|Меня ограбили.|I've been robbed.
Ha habido un accidente.|Сталася аварія.|Произошла авария.|There's been an accident.
No respira.|Він / вона не дихає.|Он / она не дышит.|He / she isn't breathing.
Está sangrando mucho.|У нього / у неї сильна кровотеча.|У него / у неё сильное кровотечение.|He / she is bleeding heavily.
¡Fuego!|Пожежа!|Пожар!|Fire!
No encuentro a mi hijo.|Я не можу знайти свого сина.|Я не могу найти своего сына.|I can't find my son.
Quiero poner una denuncia.|Я хочу подати заяву в поліцію.|Я хочу подать заявление в полицию.|I'd like to report it to the police.
Se me ha perdido el pasaporte.|У мене загубився паспорт.|У меня потерялся паспорт.|I've lost my passport.
Necesito un intérprete.|Мені потрібен перекладач.|Мне нужен переводчик.|I need an interpreter.`,
  bank: `
Quiero abrir una cuenta.|Я хочу відкрити рахунок.|Я хочу открыть счёт.|I'd like to open an account.
¿Qué necesito para abrir una cuenta?|Що мені потрібно, щоб відкрити рахунок?|Что мне нужно, чтобы открыть счёт?|What do I need to open an account?
¿Dónde hay un cajero?|Де тут банкомат?|Где здесь банкомат?|Where is there a cash machine?
Se me ha bloqueado la tarjeta.|У мене заблокувалася картка.|У меня заблокировалась карта.|My card has been blocked.
Me han robado la tarjeta.|У мене вкрали картку.|У меня украли карту.|My card has been stolen.
Quiero hacer una transferencia.|Я хочу зробити переказ.|Я хочу сделать перевод.|I'd like to make a transfer.
¿La cuenta tiene comisiones?|Чи є плата за обслуговування рахунку?|Есть ли плата за обслуживание счёта?|Does the account have any fees?
Introduzca el PIN.|Введіть PIN-код.|Введите PIN-код.|Enter your PIN.
El cajero se ha quedado con mi tarjeta.|Банкомат не повернув мою картку.|Банкомат не вернул мою карту.|The cash machine has kept my card.
No reconozco este cargo.|Я не знаю, що це за платіж.|Этот платёж мне незнаком.|I don't recognise this charge.
¿Me puede dar un justificante?|Можете дати мені квитанцію?|Можете дать мне квитанцию?|Could you give me a receipt?
Necesito el certificado de titularidad de la cuenta.|Мені потрібна довідка про власника рахунку.|Мне нужна справка о владельце счёта.|I need a certificate of account ownership.`,
  housing: `
Busco un piso de alquiler.|Я шукаю квартиру в оренду.|Я ищу квартиру в аренду.|I'm looking for a flat to rent.
¿Puedo ver el piso?|Можна подивитися квартиру?|Можно посмотреть квартиру?|Can I see the flat?
¿Cuánto es el alquiler al mes?|Скільки коштує оренда на місяць?|Сколько стоит аренда в месяц?|How much is the rent per month?
¿Está incluida la luz?|Електрика входить у вартість?|Электричество входит в стоимость?|Is electricity included?
¿Cuánto es la fianza?|Скільки становить застава?|Сколько составляет залог?|How much is the deposit?
No funciona la calefacción.|Не працює опалення.|Не работает отопление.|The heating isn't working.
No hay agua caliente.|Немає гарячої води.|Нет горячей воды.|There's no hot water.
Hay una fuga de agua.|Протікає вода.|Протекает вода.|There's a water leak.
Se ha roto la lavadora.|Зламалася пральна машина.|Сломалась стиральная машина.|The washing machine has broken.
¿Cuándo puede venir el técnico?|Коли може прийти майстер?|Когда может прийти мастер?|When can the repair technician come?
Vivo en el tercero B.|Я живу на третьому поверсі, квартира B.|Я живу на третьем этаже, квартира B.|I live on the third floor, flat B.
¿Puedes bajar un poco la música, por favor?|Можеш зробити музику трохи тихіше, будь ласка?|Можешь сделать музыку чуть потише, пожалуйста?|Could you turn the music down a bit, please?`,
  phone: `
¿Dígame?|Слухаю.|Слушаю.|Hello?
Le llamo por una cita.|Я телефоную Вам щодо запису на прийом.|Я звоню вам по поводу записи на приём.|I'm calling about an appointment.
¿Me lo puede deletrear?|Можете продиктувати це по літерах?|Можете продиктовать это по буквам?|Could you spell it for me?
Le deletreo mi apellido.|Я продиктую Вам своє прізвище по літерах.|Я продиктую вам свою фамилию по буквам.|I'll spell my surname for you.
¿Me puede pasar con alguien que hable inglés?|Можете з'єднати мене з кимось, хто розмовляє англійською?|Можете соединить меня с кем-нибудь, кто говорит по-английски?|Could you put me through to someone who speaks English?
Para hablar con un agente, pulse cero.|Щоб поговорити з оператором, натисніть нуль.|Чтобы поговорить с оператором, нажмите ноль.|To speak to an agent, press zero.
Todos nuestros agentes están ocupados.|Усі наші оператори зайняті.|Все наши операторы заняты.|All our agents are busy.
No cuelgue, por favor.|Не кладіть слухавку, будь ласка.|Не кладите трубку, пожалуйста.|Please hold the line.
¿Puedo dejar un mensaje?|Можна залишити повідомлення?|Можно оставить сообщение?|Can I leave a message?
Le dejo mi número de teléfono.|Я залишу Вам свій номер телефону.|Я оставлю вам свой номер телефона.|I'll leave you my phone number.
¿Me puede llamar más tarde?|Можете зателефонувати мені пізніше?|Можете позвонить мне позже?|Could you call me later?
Se oye muy mal.|Дуже погано чути.|Очень плохо слышно.|I can hardly hear you.`,
  restaurant: `
Una mesa para dos, por favor.|Столик на двох, будь ласка.|Столик на двоих, пожалуйста.|A table for two, please.
¿Qué hay de menú del día?|Що сьогодні в меню дня (menú del día)?|Что сегодня в меню дня (menú del día)?|What's on today's set menu?
¿Qué lleva este plato?|Що входить до складу цієї страви?|Что входит в это блюдо?|What's in this dish?
Tengo alergia a los frutos secos.|У мене алергія на горіхи.|У меня аллергия на орехи.|I'm allergic to nuts.
¿Está incluida la bebida?|Напій входить у вартість?|Напиток входит в стоимость?|Is the drink included?
¿Qué van a tomar?|Що будете замовляти?|Что будете заказывать?|What would you like?
De primero, sopa.|На перше — суп.|На первое — суп.|Soup for the first course.
Para beber, agua, por favor.|З напоїв — воду, будь ласка.|Из напитков — воду, пожалуйста.|Water to drink, please.
¿Tienen algo sin gluten?|У вас є щось без глютену?|У вас есть что-нибудь без глютена?|Do you have anything gluten-free?
No como carne.|Я не їм м'яса.|Я не ем мяса.|I don't eat meat.
¿Se puede pagar por separado?|Можна заплатити окремо?|Можно заплатить отдельно?|Can we pay separately?
¿Para tomar aquí o para llevar?|Тут чи з собою?|Здесь или с собой?|To have here or to take away?`,
  smalltalk: `
Llevo seis meses en España.|Я в Іспанії вже шість місяців.|Я в Испании уже шесть месяцев.|I've been in Spain for six months.
¿De dónde eres?|Звідки ти?|Откуда ты?|Where are you from?
Hace mucho calor hoy.|Сьогодні дуже спекотно.|Сегодня очень жарко.|It's very hot today.
¿Vives por aquí?|Ти живеш десь поруч?|Ты живёшь где-то рядом?|Do you live round here?
¿Tienes hijos?|У тебе є діти?|У тебя есть дети?|Do you have children?
Tengo dos hijos.|У мене двоє дітей.|У меня двое детей.|I have two children.
¿A qué te dedicas?|Чим ти займаєшся?|Чем ты занимаешься?|What do you do for a living?
Mi familia está en Ucrania.|Моя сім'я в Україні.|Моя семья в Украине.|My family is in Ukraine.
¿Qué tal el fin de semana?|Як минули вихідні?|Как прошли выходные?|How was your weekend?
Me gusta mucho esta ciudad.|Мені дуже подобається це місто.|Мне очень нравится этот город.|I really like this town.
La situación en Ucrania es difícil.|Ситуація в Україні складна.|Ситуация в Украине сложная.|The situation in Ukraine is difficult.
Prefiero no hablar de eso.|Мені не хочеться про це говорити.|Мне не хочется об этом говорить.|I'd rather not talk about it.`,
  social: `
¿Me puede ayudar a rellenar este formulario?|Можете допомогти мені заповнити цю форму?|Можете помочь мне заполнить эту форму?|Could you help me fill in this form?
Necesito cita con servicios sociales.|Мені потрібно записатися на прийом до соціальної служби.|Мне нужно записаться на приём в социальную службу.|I need an appointment with social services.
¿Tengo derecho a alguna ayuda?|Чи маю я право на якусь допомогу?|Имею ли я право на какое-нибудь пособие?|Am I entitled to any benefits?
Quiero inscribirme en la oficina de empleo.|Я хочу стати на облік у службі зайнятості.|Я хочу встать на учёт в службе занятости.|I'd like to register at the job centre.
¿Dónde está la oficina del SEPE?|Де офіс SEPE (служби зайнятості)?|Где офис SEPE (службы занятости)?|Where is the SEPE (employment service) office?
Necesito el número de la Seguridad Social.|Мені потрібен номер соціального страхування (Seguridad Social).|Мне нужен номер социального страхования (Seguridad Social).|I need my Social Security number.
¿Dónde puedo renovar la protección temporal?|Де я можу продовжити тимчасовий захист?|Где я могу продлить временную защиту?|Where can I renew my temporary protection?
Vengo de parte de Cruz Roja.|Мене направив Червоний Хрест.|Меня направил Красный Крест.|The Red Cross sent me.
No tengo ingresos.|У мене немає доходу.|У меня нет дохода.|I have no income.
¿Hay algún banco de alimentos cerca?|Чи є поблизу продовольчий банк?|Есть ли поблизости продовольственный банк?|Is there a food bank nearby?
Esto se hace por internet.|Це робиться через інтернет.|Это делается через интернет.|This is done online.
Le llegará una carta a casa.|Вам прийде лист додому.|Вам придёт письмо домой.|You'll receive a letter at home.`,
  feelings: `
Perdone, todavía estoy aprendiendo.|Вибачте, я ще вчуся.|Извините, я ещё учусь.|Sorry, I'm still learning.
Tenga paciencia conmigo, por favor.|Будьте зі мною терплячі, будь ласка.|Будьте со мной терпеливы, пожалуйста.|Please be patient with me.
Estoy un poco nervioso / nerviosa.|Я трохи нервую.|Я немного нервничаю.|I'm a bit nervous.
No me encuentro bien.|Я погано почуваюся.|Я плохо себя чувствую.|I don't feel well.
Estoy cansado / cansada.|Я втомився / втомилася.|Я устал / устала.|I'm tired.
Esto es difícil para mí.|Мені це складно.|Мне это сложно.|This is hard for me.
Me preocupa mi familia.|Я хвилююся за свою сім'ю.|Я волнуюсь за свою семью.|I'm worried about my family.
Me da vergüenza hablar.|Я соромлюся говорити.|Я стесняюсь говорить.|I feel shy about speaking.
Necesito descansar un poco.|Мені треба трохи відпочити.|Мне нужно немного отдохнуть.|I need to rest a little.
No pasa nada.|Нічого страшного.|Ничего страшного.|It's all right; no problem.
Estoy muy agradecido / agradecida.|Я дуже вдячний / вдячна.|Я очень благодарен / благодарна.|I'm very grateful.
Me siento solo / sola.|Мені самотньо.|Мне одиноко.|I feel lonely.`,
};

export const PHRASES = SITUATIONS.flatMap((s) =>
  RAW[s.id].trim().split('\n').map((line) => {
    const [es, uk, ru, en] = line.split('|');
    return { id: 'p:' + es, es, uk, ru, en, tag: s.id };
  }),
);
