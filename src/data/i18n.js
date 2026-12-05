// Interface text: [uk, ru, en]
const T = {
  tagline: ['Іспанська для тих, хто говорить українською, російською чи англійською', 'Испанский для тех, кто говорит по-украински, по-русски или по-английски', 'Spanish for speakers of Ukrainian, Russian or English'],
  today: ['Сьогодні', 'Сегодня', 'Today'],
  practice: ['Тренування', 'Тренировка', 'Practice'],
  grammar: ['Граматика', 'Грамматика', 'Grammar'],
  phrases: ['Фрази', 'Фразы', 'Phrases'],
  plan: ['Як вчити', 'Как учить', 'How to learn'],
  showAnswer: ['Показати відповідь', 'Показать ответ', 'Show answer'],
  sayFirst: ['Скажіть відповідь уголос, потім перевірте', 'Скажите ответ вслух, потом проверьте', 'Say the answer out loud, then check'],
  howSay: ['Як це іспанською?', 'Как это по-испански?', 'How do you say it in Spanish?'],
  again: ['Знову', 'Снова', 'Again'],
  hard: ['Важко', 'Трудно', 'Hard'],
  good: ['Добре', 'Хорошо', 'Good'],
  easy: ['Легко', 'Легко', 'Easy'],
  now: ['зараз', 'сейчас', 'now'],
  d: ['д', 'д', 'd'],
  listen: ['Слухати', 'Слушать', 'Listen'],
  newCard: ['Нове', 'Новое', 'New'],
  doneTitle: ['На сьогодні все', 'На сегодня всё', 'Done for today'],
  doneText: ['Повторення на сьогодні закінчені. Завтра програма покаже саме ті слова, які ви почнете забувати.', 'Повторения на сегодня закончены. Завтра программа покажет именно те слова, которые вы начнёте забывать.', 'Reviews are finished for today. Tomorrow the app will show exactly the words you are about to forget.'],
  moreNew: ['Ще 10 нових карток', 'Ещё 10 новых карточек', '10 more new cards'],
  left: ['Залишилось', 'Осталось', 'Left'],
  doneToday: ['Сьогодні повторено', 'Сегодня повторено', 'Reviewed today'],
  streak: ['Днів поспіль', 'Дней подряд', 'Day streak'],
  learning: ['Вивчаю', 'Изучаю', 'Learning'],
  mastered: ['Знаю добре', 'Знаю хорошо', 'Mastered'],
  ofWords: ['слів і фраз', 'слов и фраз', 'words and phrases'],
  last4: ['Останні 4 тижні', 'Последние 4 недели', 'Last 4 weeks'],
  settings: ['Налаштування', 'Настройки', 'Settings'],
  newPerDay: ['Нових карток на день', 'Новых карточек в день', 'New cards per day'],
  deck: ['Що вчити', 'Что учить', 'What to study'],
  deckWords: ['Слова', 'Слова', 'Words'],
  deckPhrases: ['Фрази', 'Фразы', 'Phrases'],
  deckBoth: ['Слова і фрази', 'Слова и фразы', 'Both'],
  showTr: ['Вимова кирилицею', 'Произношение кириллицей', 'Stress marks'],
  autoplay: ['Озвучувати автоматично', 'Озвучивать автоматически', 'Play audio automatically'],
  rate: ['Швидкість голосу', 'Скорость голоса', 'Voice speed'],
  slow: ['Повільно', 'Медленно', 'Slow'],
  normal: ['Звичайно', 'Обычно', 'Normal'],
  backup: ['Резервна копія прогресу', 'Резервная копия прогресса', 'Progress backup'],
  backupNote: ['Прогрес зберігається лише в цьому браузері. Скопіюйте код, щоб перенести його на інший пристрій.', 'Прогресс хранится только в этом браузере. Скопируйте код, чтобы перенести его на другое устройство.', 'Progress is kept in this browser only. Copy the code to move it to another device.'],
  copy: ['Копіювати код', 'Копировать код', 'Copy code'],
  copied: ['Скопійовано', 'Скопировано', 'Copied'],
  restore: ['Відновити з коду', 'Восстановить из кода', 'Restore from code'],
  restored: ['Прогрес відновлено', 'Прогресс восстановлен', 'Progress restored'],
  badCode: ['Код не розпізнано', 'Код не распознан', 'Code not recognised'],
  pasteHere: ['Вставте код сюди', 'Вставьте код сюда', 'Paste the code here'],
  reset: ['Почати з нуля', 'Начать с нуля', 'Start over'],
  resetSure: ['Натисніть ще раз, щоб стерти прогрес', 'Нажмите ещё раз, чтобы стереть прогресс', 'Press again to erase all progress'],
  close: ['Закрити', 'Закрыть', 'Close'],
  mMeaning: ['Переклад', 'Перевод', 'Meaning'],
  mReverse: ['Іспанське слово', 'Испанское слово', 'Spanish word'],
  mListen: ['На слух', 'На слух', 'Listening'],
  mSpell: ['Написання', 'Написание', 'Spelling'],
  mConj: ['Дієвідміна', 'Спряжение', 'Conjugation'],
  qMeaning: ['Оберіть переклад', 'Выберите перевод', 'Choose the translation'],
  qReverse: ['Оберіть іспанський варіант', 'Выберите испанский вариант', 'Choose the Spanish'],
  qListen: ['Що ви почули?', 'Что вы услышали?', 'What did you hear?'],
  qSpell: ['Напишіть іспанською', 'Напишите по-испански', 'Type it in Spanish'],
  qConj: ['Поставте дієслово в теперішній час', 'Поставьте глагол в настоящее время', 'Put the verb in the present tense'],
  accentsOptional: ['Наголоси можна не ставити', 'Знаки ударения можно не ставить', 'Accent marks are optional'],
  check: ['Перевірити', 'Проверить', 'Check'],
  next: ['Далі', 'Дальше', 'Next'],
  right: ['Правильно', 'Правильно', 'Correct'],
  wrong: ['Правильна відповідь', 'Правильный ответ', 'Correct answer'],
  withArticle: ['Не забувайте артикль', 'Не забывайте артикль', 'Remember the article'],
  score: ['Раунд', 'Раунд', 'Round'],
  roundDone: ['Раунд завершено', 'Раунд завершён', 'Round complete'],
  again10: ['Ще раунд', 'Ещё раунд', 'Another round'],
  poolNote: ['Питання беруться зі слів, які ви вже бачили в картках.', 'Вопросы берутся из слов, которые вы уже видели в карточках.', 'Questions come from words you have already met in your cards.'],
  replay: ['Ще раз', 'Ещё раз', 'Play again'],
  checkYourself: ['Перевірте себе', 'Проверьте себя', 'Check yourself'],
  passed: ['Пройдено', 'Пройдено', 'Done'],
  lessons: ['Уроки', 'Уроки', 'Lessons'],
  examples: ['Приклади', 'Примеры', 'Examples'],
  search: ['Пошук фрази', 'Поиск фразы', 'Search phrases'],
  nothing: ['Нічого не знайдено', 'Ничего не найдено', 'Nothing found'],
  emergencyNote: ['Екстрений номер в Іспанії та всьому ЄС — 112. Оператори часто говорять англійською.', 'Экстренный номер в Испании и всём ЕС — 112. Операторы часто говорят по-английски.', 'The emergency number in Spain and across the EU is 112. Operators often speak English.'],
  noVoice: ['Цей браузер не вміє озвучувати іспанську. Спробуйте Chrome, Edge або Safari.', 'Этот браузер не умеет озвучивать испанский. Попробуйте Chrome, Edge или Safari.', 'This browser cannot speak Spanish. Try Chrome, Edge or Safari.'],
  planTitle: ['Найкоротший шлях до розмовної іспанської', 'Самый короткий путь к разговорному испанскому', 'The shortest path to conversational Spanish'],
  planLead: ['Щодня 30–45 хвилин дають більше, ніж три години раз на тиждень. Ось як розподілити час.', 'Ежедневные 30–45 минут дают больше, чем три часа раз в неделю. Вот как распределить время.', 'Thirty to forty-five minutes every day beats three hours once a week. Here is how to spend it.'],
};

export const PLAN = {
  steps: [
    {
      when: ['Тижні 1–2', 'Недели 1–2', 'Weeks 1–2'],
      what: ['Вимова, 150 перших слів, фрази «Знайомство» і «Магазин». Уроки: вимова, схожі слова, рід, теперішній час, ser / estar.', 'Произношение, 150 первых слов, фразы «Знакомство» и «Магазин». Уроки: произношение, похожие слова, род, настоящее время, ser / estar.', 'Pronunciation, the first 150 words, Basics and Shops phrases. Lessons: sounds, cognates, gender, present tense, ser / estar.'],
    },
    {
      when: ['Тижні 3–6', 'Недели 3–6', 'Weeks 3–6'],
      what: ['Усі слова з карток, фрази для лікаря, документів і роботи. Уроки: tener, неправильні дієслова, gustar, зворотні дієслова, заперечення. Почніть слухати повільні подкасти іспанською.', 'Все слова из карточек, фразы для врача, документов и работы. Уроки: tener, неправильные глаголы, gustar, возвратные глаголы, отрицание. Начните слушать медленные подкасты на испанском.', 'All card words; doctor, paperwork and work phrases. Lessons: tener, irregular verbs, gustar, reflexives, negatives. Start listening to slow Spanish podcasts.'],
    },
    {
      when: ['Тижні 7–12', 'Недели 7–12', 'Weeks 7–12'],
      what: ['Майбутній і минулі часи. Серіали з іспанськими субтитрами, одна розмова з носієм щотижня (intercambio: ви допомагаєте з українською чи англійською, вам — з іспанською).', 'Будущее и прошедшие времена. Сериалы с испанскими субтитрами, один разговор с носителем в неделю (intercambio: вы помогаете с украинским или английским, вам — с испанским).', 'Future and past tenses. Series with Spanish subtitles and one conversation a week with a native speaker (an intercambio: you help with Ukrainian or English, they help with Spanish).'],
    },
  ],
  rules: [
    [
      'Щодня проходьте картки до кінця: інтервальні повторення показують слово саме тоді, коли ви його починаєте забувати.',
      'Каждый день проходите карточки до конца: интервальные повторения показывают слово именно тогда, когда вы начинаете его забывать.',
      'Finish your cards every day: spaced repetition shows each word right when you are about to forget it.',
    ],
    [
      'Говоріть уголос. Прослухайте, повторіть услід за голосом, і лише потім натискайте оцінку.',
      'Говорите вслух. Прослушайте, повторите за голосом, и только потом нажимайте оценку.',
      'Speak out loud. Listen, repeat after the voice, and only then grade the card.',
    ],
    [
      'Чесно оцінюйте: «Знову», якщо не згадали за кілька секунд. Так програма підлаштовується під вашу пам\'ять.',
      'Оценивайте честно: «Снова», если не вспомнили за несколько секунд. Так программа подстраивается под вашу память.',
      'Grade honestly: Again if you did not recall it within a few seconds. That is how the schedule adapts to you.',
    ],
    [
      'Спершу фрази для вашого реального життя: лікар, документи, робота, школа дітей.',
      'Сначала фразы для вашей реальной жизни: врач, документы, работа, школа детей.',
      'Start with phrases for your real life: the doctor, paperwork, work, your children\'s school.',
    ],
    [
      'Використовуйте англійську як місток: тисячі іспанських слів схожі на англійські.',
      'Используйте английский как мостик: тысячи испанских слов похожи на английские.',
      'Use English as a bridge: thousands of Spanish words look like English ones.',
    ],
  ],
};

const IDX = { uk: 0, ru: 1, en: 2 };
export const LANGS = [
  { id: 'uk', label: 'УКР' },
  { id: 'ru', label: 'РУС' },
  { id: 'en', label: 'ENG' },
];

export function t(key, lang) {
  const row = T[key];
  return row ? row[IDX[lang] ?? 0] : key;
}

export function pick(arr, lang) {
  return arr[IDX[lang] ?? 0];
}
