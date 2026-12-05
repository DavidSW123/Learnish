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
];

const RAW = {
  basics: `
Me llamo Olena.|Мене звати Олена.|Меня зовут Олена.|My name is Olena.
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
Estoy aprendiendo español.|Я вчу іспанську.|Я учу испанский.|I'm learning Spanish.`,
  shop: `
¿Cuánto cuesta?|Скільки коштує?|Сколько стоит?|How much is it?
Quiero esto, por favor.|Я хочу це, будь ласка.|Я хочу это, пожалуйста.|I'd like this, please.
¿Puedo pagar con tarjeta?|Можна заплатити карткою?|Можно заплатить картой?|Can I pay by card?
¿Dónde está el pan?|Де хліб?|Где хлеб?|Where is the bread?
¿Tiene una bolsa?|У Вас є пакет?|У вас есть пакет?|Do you have a bag?
Solo estoy mirando.|Я просто дивлюся.|Я просто смотрю.|I'm just looking.
Un café con leche, por favor.|Каву з молоком, будь ласка.|Кофе с молоком, пожалуйста.|A white coffee, please.
La cuenta, por favor.|Рахунок, будь ласка.|Счёт, пожалуйста.|The bill, please.`,
  doctor: `
Necesito un médico.|Мені потрібен лікар.|Мне нужен врач.|I need a doctor.
Quiero pedir cita con el médico.|Я хочу записатися до лікаря.|Я хочу записаться к врачу.|I'd like to book a doctor's appointment.
Me duele la cabeza.|У мене болить голова.|У меня болит голова.|I have a headache.
Me duele aquí.|Мені болить ось тут.|У меня болит вот здесь.|It hurts here.
Tengo fiebre.|У мене температура.|У меня температура.|I have a fever.
Tengo alergia a la penicilina.|У мене алергія на пеніцилін.|У меня аллергия на пенициллин.|I'm allergic to penicillin.
¿Necesito receta?|Мені потрібен рецепт?|Мне нужен рецепт?|Do I need a prescription?
Estoy embarazada.|Я вагітна.|Я беременна.|I'm pregnant.`,
  docs: `
Tengo cita a las diez.|У мене запис на десяту.|У меня запись на десять.|I have an appointment at ten.
Necesito pedir cita previa.|Мені треба записатися на прийом.|Мне нужно записаться на приём.|I need to book an appointment.
Quiero empadronarme.|Я хочу зареєструватися за місцем проживання (padrón).|Я хочу зарегистрироваться по месту жительства (padrón).|I want to register my address (padrón).
¿Qué documentos necesito?|Які документи мені потрібні?|Какие документы мне нужны?|What documents do I need?
Aquí tiene mi pasaporte.|Ось мій паспорт.|Вот мой паспорт.|Here is my passport.
Tengo protección temporal.|У мене тимчасовий захист.|У меня временная защита.|I have temporary protection.
¿Dónde tengo que firmar?|Де мені треба підписатися?|Где мне нужно расписаться?|Where do I have to sign?
¿Me puede dar una copia?|Можете дати мені копію?|Можете дать мне копию?|Could you give me a copy?`,
  work: `
Busco trabajo.|Я шукаю роботу.|Я ищу работу.|I'm looking for a job.
Tengo experiencia como cocinera.|Я маю досвід роботи кухаркою.|У меня есть опыт работы поваром.|I have experience as a cook.
¿Cuál es el horario?|Який графік роботи?|Какой график работы?|What are the hours?
¿Cuánto es el sueldo?|Яка зарплата?|Какая зарплата?|What is the salary?
Puedo empezar mañana.|Я можу почати завтра.|Я могу начать завтра.|I can start tomorrow.
¿Es con contrato?|Це робота з договором?|Это работа с договором?|Does the job come with a contract?`,
  transport: `
¿Qué autobús va al centro?|Який автобус їде в центр?|Какой автобус идёт в центр?|Which bus goes to the centre?
Un billete para Madrid, por favor.|Один квиток до Мадрида, будь ласка.|Один билет до Мадрида, пожалуйста.|One ticket to Madrid, please.
¿A qué hora sale el tren?|О котрій відправляється поїзд?|Во сколько отправляется поезд?|What time does the train leave?
¿Está lejos?|Це далеко?|Это далеко?|Is it far?
Todo recto y luego a la derecha.|Прямо, а потім праворуч.|Прямо, а потом направо.|Straight on, then right.
¿Dónde está la parada?|Де зупинка?|Где остановка?|Where is the stop?`,
  school: `
Mi hijo va a esta escuela.|Мій син ходить до цієї школи.|Мой сын ходит в эту школу.|My son goes to this school.
¿A qué hora termina la clase?|О котрій закінчуються уроки?|Во сколько заканчиваются уроки?|What time does class finish?
Mi hija está enferma hoy.|Моя донька сьогодні хвора.|Моя дочь сегодня болеет.|My daughter is ill today.
¿Mi hijo necesita algún material?|Моєму синові потрібне якесь шкільне приладдя?|Моему сыну нужны какие-то школьные принадлежности?|Does my son need any school supplies?`,
  emergency: `
¡Ayuda!|Допоможіть!|Помогите!|Help!
Es urgente.|Це терміново.|Это срочно.|It's urgent.
Llame a una ambulancia.|Викличте швидку.|Вызовите скорую.|Call an ambulance.
Llame a la policía.|Викличте поліцію.|Вызовите полицию.|Call the police.
Me he perdido.|Я заблукав / заблукала.|Я заблудился / заблудилась.|I'm lost.
Me han robado.|Мене пограбували.|Меня ограбили.|I've been robbed.`,
};

export const PHRASES = SITUATIONS.flatMap((s) =>
  RAW[s.id].trim().split('\n').map((line) => {
    const [es, uk, ru, en] = line.split('|');
    return { id: 'p:' + es, es, uk, ru, en, tag: s.id };
  }),
);
