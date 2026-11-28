export const GRAMMAR_LESSONS_A2 = [
  {
    id: 'a2_1_kasus_genitiv',
    level: 'A2',
    order: 1,
    isFree: true,
    title: 'Відмінки та прийменники з Genitiv',
    germanTitle: 'Kasus-System & Präpositionen mit Genitiv',
    goal: 'Розкласти по поличках усі 4 відмінки, розібратися з артиклями та впевнено вживати Genitiv після прийменників wegen, trotz, während, statt.',
    ruleSummary:
      'У німецькій мові 4 відмінки: Nominativ (хто? що? — підмет), Akkusativ (кого? що? — прямий додаток або напрямок руху), Dativ (кому? чому? де? — непрямий додаток або місце) та Genitiv (кого? чого? — приналежність або залежність від прийменника). На рівні A2 прийменники wegen (через), trotz (попри), während (під час) та statt/anstatt (замість) у стандартній і письмовій мові вимагають Genitiv. У Genitiv чоловічий і середній рід отримують артикль des і закінчення -(e)s у іменника, а жіночий рід і множина — артикль der.',
    tables: [
      {
        title: '1. Означений артикль у всіх 4 відмінках',
        subtitle: 'Базова таблиця для орієнтування у родах, числах та відмінках',
        headers: ['Рід / Число', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
        rows: [
          ['Чоловічий (der)', 'der Mann', 'den Mann', 'dem Mann', 'des Mannes'],
          ['Жіночий (die)', 'die Frau', 'die Frau', 'der Frau', 'der Frau'],
          ['Середній (das)', 'das Kind', 'das Kind', 'dem Kind', 'des Kindes'],
          ['Множина (die)', 'die Kinder', 'die Kinder', 'den Kindern', 'der Kinder']
        ],
        example: 'Ich gebe dem Freund den Schlüssel des Autos.'
      },
      {
        title: '2. Неозначений артикль (ein / eine) у 4 відмінках',
        subtitle: 'В однині; у множині неозначеного артикля немає (вживається без артикля або з keine)',
        headers: ['Рід', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
        rows: [
          ['Чоловічий', 'ein Tag', 'einen Tag', 'einem Tag', 'eines Tages'],
          ['Жіночий', 'eine Woche', 'eine Woche', 'einer Woche', 'einer Woche'],
          ['Середній', 'ein Jahr', 'ein Jahr', 'einem Jahr', 'eines Jahres']
        ],
        example: 'Trotz eines langen Arbeitstages geht er noch laufen.'
      },
      {
        title: '3. Прийменники з Genitiv: wegen, trotz, während, statt',
        subtitle: 'Як змінюються артикль і сам іменник після цих прийменників',
        headers: ['Прийменник', 'Переклад', 'Чол. / Сер. рід', 'Жін. рід / Множина'],
        rows: [
          ['wegen', 'через, з причини', 'wegen des Regens', 'wegen der Kälte / der Ferien'],
          ['trotz', 'попри, незважаючи на', 'trotz des Sturms', 'trotz der Müdigkeit'],
          ['während', 'під час, протягом', 'während des Films', 'während der Pause'],
          ['statt / anstatt', 'замість', 'statt des Tees', 'statt der Arbeit']
        ],
        example: 'Wegen des starken Regens bleiben wir zu Hause.'
      },
      {
        title: '4. Закінчення іменника в Genitiv та власні назви',
        subtitle: 'Коли додаємо -es, коли -s, а як працюють імена',
        headers: ['Тип слова', 'Правило', 'Приклад'],
        rows: [
          ['Односкладовий іменник (der/das)', 'найчастіше -es', 'des Tages, des Jahres, des Freundes'],
          ['Багатоскладовий / на -er, -el, -en', 'найчастіше -s', 'des Wetters, des Lehrers, des Morgens'],
          ['Власне ім’я / місто', 'ім’я + -s перед іменником (без артикля)', 'Annas Buch, Berlins Straßen'],
          ['Ім’я на -s, -ß, -x, -z', 'апостроф у кінці імені', 'Max’ Fahrrad, Thomas’ Tasche']
        ],
        example: 'Das ist Annas neues Buch und das ist Max’ Fahrrad.'
      }
    ],
    ukrainianTrap:
      'В українській ми кажемо «через дощ» або «під час уроку», тому хочеться сказати «wegen den Regen» або «während dem Unterricht». У німецькій після wegen, trotz, während і statt у нормативній мові й на іспитах потрібен Genitiv: «wegen des Regens» та «während des Unterrichts» + закінчення -(e)s у чоловічого/середнього роду.',
    examTip:
      'У тестах на граматику звертай увагу на пару: артикль des + закінчення -s/-es у самого іменника. Якщо слово жіночого роду чи у множині — в Genitiv буде der.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Через погану погоду ми не їдемо в парк» (das Wetter).',
        options: [
          'Wegen des schlechten Wetters fahren wir nicht in den Park.',
          'Wegen dem schlechten Wetter fahren wir nicht in den Park.',
          'Wegen den schlechten Wetter fahren wir nicht in den Park.'
        ],
        answer: 'Wegen des schlechten Wetters fahren wir nicht in den Park.',
        explanation: 'Wegen вимагає Genitiv. Середній рід das Wetter у Genitiv має артикль des і закінчення -s → des Wetters.'
      },
      {
        type: 'fill',
        prompt: 'Впиши артикль у Genitiv: «Trotz ___ Kälte geht er ohne Jacke spazieren.» (die Kälte — жін. рід)',
        placeholder: 'der / des...',
        answer: 'der',
        explanation: 'Іменник die Kälte жіночого роду, у Genitiv жіночий рід має артикль der.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Під час уроку ми розмовляємо лише німецькою» (der Unterricht).',
        tokens: ['Während', 'des', 'Unterrichts', 'sprechen', 'wir', 'nur', 'Deutsch.'],
        answer: 'Während des Unterrichts sprechen wir nur Deutsch.',
        explanation: 'Während + Genitiv (der Unterricht → des Unterrichts) стоїть на 1-й позиції, далі йде дієслово sprechen (2-га позиція).'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Замість чаю я замовляю каву» (der Tee)?',
        options: [
          'Statt des Tees bestelle ich einen Kaffee.',
          'Statt der Tee bestelle ich einen Kaffee.',
          'Statt den Tee bestelle ich einen Kaffee.'
        ],
        answer: 'Statt des Tees bestelle ich einen Kaffee.',
        explanation: 'Statt вимагає Genitiv: чоловічий рід der Tee у Genitiv → des Tees.'
      },
      {
        type: 'fill',
        prompt: 'Впиши правильну форму артикля в Dativ: «Ich helfe ___ Kollegin bei der Aufgabe.» (die Kollegin)',
        placeholder: 'der / die...',
        answer: 'der',
        explanation: 'Дієслово helfen вимагає Dativ. Жіночий рід die Kollegin у Dativ → der Kollegin.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно передати приналежність з іменем Anna: «Це новий телефон Анни»?',
        options: [
          'Das ist Annas neues Handy.',
          'Das ist der Anna neues Handy.',
          'Das ist Anna neues Handy.'
        ],
        answer: 'Das ist Annas neues Handy.',
        explanation: 'Власні імена у Genitiv ставляться перед іменником без артикля і отримують закінчення -s: Annas neues Handy.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Попри втому, вона ще читає книгу» (die Müdigkeit).',
        tokens: ['Trotz', 'der', 'Müdigkeit', 'liest', 'sie', 'noch', 'ein', 'Buch.'],
        answer: 'Trotz der Müdigkeit liest sie noch ein Buch.',
        explanation: 'Trotz + Genitiv жіночого роду (die Müdigkeit → der Müdigkeit) на 1-му місці, далі дієслово liest.'
      }
    ]
  },

  {
    id: 'a2_2_pronomen_artikelwoerter',
    level: 'A2',
    order: 2,
    isFree: false,
    title: 'Артиклеві слова та присвійні займенники',
    germanTitle: 'Artikelwörter, Indefinitpronomen & Possessivpronomen',
    goal: 'Спокійно розібратися, як змінюються dieser, jeder, welcher, як вживати jemand/niemand/etwas/nichts і як утворювати присвійні займенники без іменника.',
    ruleSummary:
      'Слова dieser (цей), jeder (кожний), welcher (який) та alle (усі) змінюються за відмінками за тим самим принципом, що й означений артикль der/die/das/die. Неозначені займенники etwas (щось) і nichts (нічого) не змінюються; jemand (хтось) і niemand (ніхто) вживаються для людей. Коли присвійний займенник (mein, dein, sein, ihr, unser, euer, ihr/Ihr) стоїть БЕЗ іменника (наприклад, «Це мій» / «Це моє»), він бере відмінкове закінчення на себе.',
    tables: [
      {
        title: '1. Відмінювання dieser / jeder / welcher (як der/die/das)',
        subtitle: 'Закінчення збігаються з означеним артиклем у Nominativ, Akkusativ та Dativ',
        headers: ['Рід / Число', 'Nominativ', 'Akkusativ', 'Dativ'],
        rows: [
          ['Чоловічий', 'dieser / jeder / welcher', 'diesen / jeden / welchen', 'diesem / jedem / welchem'],
          ['Жіночий', 'diese / jede / welche', 'diese / jede / welche', 'dieser / jeder / welcher'],
          ['Середній', 'dieses / jedes / welches', 'dieses / jedes / welches', 'diesem / jedem / welchem'],
          ['Множина', 'diese / alle / welche', 'diese / alle / welche', 'diesen / allen / welchen']
        ],
        example: 'Welchen Film möchtest du heute sehen? — Diesen hier!'
      },
      {
        title: '2. Присвійні займенники БЕЗ іменника (Nominativ та Akkusativ)',
        subtitle: 'Вживаються самостійно, коли сам іменник уже названий раніше або зрозумілий з контексту',
        headers: ['Особа / Рід', 'Nom. чол. (der)', 'Nom. жін. / мн. (die)', 'Nom. сер. (das)', 'Akk. чол. (den)'],
        rows: [
          ['ich (mein)', 'meiner', 'meine', 'meins', 'meinen'],
          ['du (dein)', 'deiner', 'deine', 'deins', 'deinen'],
          ['er/es (sein)', 'seiner', 'seine', 'seins', 'seinen'],
          ['sie/Plural (ihr)', 'ihrer', 'ihre', 'ihres', 'ihren'],
          ['wir (unser)', 'unserer', 'unsere', 'unseres', 'unseren'],
          ['ihr (euer)', 'eurer', 'eure', 'eures', 'euren']
        ],
        example: 'Ist das dein Stift? — Ja, das ist meiner. / Ich habe meinen Schlüssel vergessen. — Nimm meinen!'
      },
      {
        title: '3. Присвійні займенники БЕЗ іменника (Dativ)',
        subtitle: 'Коли займенник-замінник стоїть у Dativ',
        headers: ['Особа', 'Dat. чол. / сер. (dem)', 'Dat. жін. (der)', 'Dat. множина (den)'],
        rows: [
          ['ich (mein)', 'meinem', 'meiner', 'meinen'],
          ['du (dein)', 'deinem', 'deiner', 'deinen'],
          ['er/es (sein)', 'seinem', 'seiner', 'seinen'],
          ['sie/Plural (ihr)', 'ihrem', 'ihrer', 'ihren'],
          ['wir (unser)', 'unserem', 'unserer', 'unseren'],
          ['ihr (euer)', 'eurem', 'eurer', 'euren']
        ],
        example: 'Mit welchem Auto fährst du? — Mit meinem.'
      },
      {
        title: '4. Неозначені займенники: jemand, niemand, etwas, nichts',
        subtitle: 'Правила вживання для осіб і предметів/ідей',
        headers: ['Займенник', 'Значення', 'Особливість вживання'],
        rows: [
          ['jemand', 'хтось', 'Про людей; у непрямих відмінках може мати -en/-em або залишатися без змін'],
          ['niemand', 'ніхто', 'Про людей; дієслово стоїть у 3-й особі однини (Niemand weiß...)'],
          ['etwas', 'щось', 'Не змінюється; прикметник після нього пишеться з великої літери: etwas Neues'],
          ['nichts', 'нічого', 'Не змінюється; прикметник після нього пишеться з великої літери: nichts Gutes']
        ],
        example: 'Hat jemand meinen Regenschirm gesehen? — Nein, niemand.'
      }
    ],
    ukrainianTrap:
      'Коли іменник є (mein Buch, dein Mantel), закінчення в Nominativ немає. Але якщо іменник опускаємо і кажемо «Це моє» або «Це мій», з’являється закінчення: «Das ist meins» (про das Buch/Handy) або «Das ist meiner» (про der Mantel/Stift).',
    examTip:
      'Спочатку подумки визнач рід і відмінок іменника в першому реченні, а вже потім підбирай закінчення для dieser/welcher або присвійного займенника без іменника.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильну відповідь: «Ist das dein Koffer?» (der Koffer) — «Так, це мій».',
        options: [
          'Ja, das ist meiner.',
          'Ja, das ist mein.',
          'Ja, das ist meins.'
        ],
        answer: 'Ja, das ist meiner.',
        explanation: 'Der Koffer — чоловічий рід у Nominativ. Без іменника форма чоловічого роду — meiner.'
      },
      {
        type: 'fill',
        prompt: 'Впиши правильну форму dieser: «Ich kaufe ___ blauen Pullover.» (der Pullover, Akkusativ)',
        placeholder: 'diesen...',
        answer: 'diesen',
        explanation: 'Kaufen вимагає Akkusativ. Для чоловічого роду (der Pullover) форма dieser в Akkusativ — diesen.'
      },
      {
        type: 'builder',
        prompt: 'Склади запитання: «Яку сукню ти вдягнеш на вечірку?» (das Kleid, Akkusativ)',
        tokens: ['Welches', 'Kleid', 'ziehst', 'du', 'zur', 'Party', 'an?'],
        answer: 'Welches Kleid ziehst du zur Party an?',
        explanation: 'Das Kleid — середній рід, тому питальне слово має закінчення -es: Welches Kleid.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Ніхто не знає відповіді»?',
        options: [
          'Niemand weiß die Antwort.',
          'Nichts weiß die Antwort.',
          'Keine weiß die Antwort.'
        ],
        answer: 'Niemand weiß die Antwort.',
        explanation: 'Про людей у значенні «ніхто» вживається niemand; дієслово стоїть у 3-й особі однини (weiß).'
      },
      {
        type: 'fill',
        prompt: 'Доповни відповідь без іменника: «Wem gehört das Handy? — Das ist ___.» (твоє, dein)',
        placeholder: 'deins...',
        answer: 'deins',
        explanation: 'Das Handy — середній рід у Nominativ. Без іменника середній рід має форму deins.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильну форму після etwas: «Ти хочеш чогось теплого попити?»',
        options: [
          'Möchtest du etwas Warmes trinken?',
          'Möchtest du etwas warm trinken?',
          'Möchtest du etwas warmer trinken?'
        ],
        answer: 'Möchtest du etwas Warmes trinken?',
        explanation: 'Після etwas прикметник пишеться з великої літери і найчастіше має закінчення -es: etwas Warmes.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Я не можу знайти свій ключ, позич мені свій» (der Schlüssel, Akkusativ).',
        tokens: ['Ich', 'finde', 'meinen', 'Schlüssel', 'nicht,', 'leih', 'mir', 'deinen.'],
        answer: 'Ich finde meinen Schlüssel nicht, leih mir deinen.',
        explanation: 'Der Schlüssel в Akkusativ чоловічого роду → meinen; без іменника в Akkusativ → deinen.'
      }
    ]
  },

  {
    id: 'a2_3_n_deklination',
    level: 'A2',
    order: 3,
    isFree: false,
    title: 'Слабке відмінювання іменників (n-Deklination)',
    germanTitle: 'Die n-Deklination',
    goal: 'Зрозуміти, які іменники чоловічого роду належать до n-Deklination, і чітко бачити, де додається -(e)n.',
    ruleSummary:
      'У німецькій є особлива група іменників чоловічого роду (переважно назви людей і тварин), яка в усіх відмінках, крім Nominativ однини, отримує закінчення -n або -en. Правило просте: якщо слово закінчується на -e (der Kollege, der Junge, der Kunde), додаємо -n; якщо на приголосний (der Student, der Mensch, der Polizist), найчастіше додаємо -en (або -n, як у der Nachbar). Окремо варто запам’ятати der Herr та der Name.',
    tables: [
      {
        title: '1. Слова на -e → додаємо -n',
        subtitle: 'У Nominativ однини є -e, у всіх непрямих відмінках однини та в множині — -en',
        headers: ['Слово', 'Nom. однина', 'Akk. / Dat. однина', 'Gen. однина / Множина'],
        rows: [
          ['der Kollege (колега)', 'der Kollege', 'den / dem Kollegen', 'des Kollegen / die Kollegen'],
          ['der Junge (хлопець)', 'der Junge', 'den / dem Jungen', 'des Jungen / die Jungen'],
          ['der Kunde (клієнт)', 'der Kunde', 'den / dem Kunden', 'des Kunden / die Kunden'],
          ['der Löwe (лев)', 'der Löwe', 'den / dem Löwen', 'des Löwen / die Löwen']
        ],
        example: 'Ich spreche heute mit meinem Kollegen.'
      },
      {
        title: '2. Слова на приголосний → найчастіше -en або -n',
        subtitle: 'Часті слова рівня A2/B1, які належать до слабкого відмінювання',
        headers: ['Слово', 'Nom. однина', 'Akk. / Dat. однина', 'Gen. однина / Множина'],
        rows: [
          ['der Student (студент)', 'der Student', 'den / dem Studenten', 'des Studenten / die Studenten'],
          ['der Mensch (людина)', 'der Mensch', 'den / dem Menschen', 'des Menschen / die Menschen'],
          ['der Polizist (поліцейський)', 'der Polizist', 'den / dem Polizisten', 'des Polizisten / die Polizisten'],
          ['der Nachbar (сусід)', 'der Nachbar', 'den / dem Nachbarn', 'des Nachbarn / die Nachbarn']
        ],
        example: 'Der Professor hilft dem Studenten.'
      },
      {
        title: '3. Винятки: der Herr та der Name',
        subtitle: 'Ці два слова мають свої особливості форм',
        headers: ['Слово', 'Nom. однина', 'Akk. / Dat. однина', 'Gen. однина / Множина'],
        rows: [
          ['der Herr (пан)', 'der Herr', 'den / dem Herrn', 'des Herrn / die Herren'],
          ['der Name (ім’я)', 'der Name', 'den / dem Namen', 'des Namens / die Namen']
        ],
        example: 'Wie ist Ihr Name? — Ich kenne den Namen nicht.'
      }
    ],
    ukrainianTrap:
      'У Nominativ однини слово виглядає звично: «Der Student lernt Deutsch». Але щойно з’являється Akkusativ, Dativ чи Genitiv однини, з’являється -(e)n: «Ich sehe den Studenten», «Ich helfe dem Studenten». Не плутай зі звичайними іменниками чоловічого роду на кшталт der Tisch або der Lehrer.',
    examTip:
      'Якщо в реченні є іменник чоловічого роду, який означає людину й стоїть після дієслова/прийменника в Akk або Dat (sehen, kennen, fragen, helfen, mit), перевір, чи не належить він до n-Deklination.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Я добре знаю цього колегу» (der Kollege).',
        options: [
          'Ich kenne diesen Kollegen gut.',
          'Ich kenne dieser Kollege gut.',
          'Ich kenne diesem Kollege gut.'
        ],
        answer: 'Ich kenne diesen Kollegen gut.',
        explanation: 'Der Kollege закінчується на -e і належить до n-Deklination: в Akkusativ однини → diesen Kollegen.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму іменника в Dativ: «Der Arzt hilft dem kranken ___.» (der Junge)',
        placeholder: 'Jungen...',
        answer: 'Jungen',
        explanation: 'Der Junge у Dativ однини отримує закінчення -n → dem Jungen.'
      },
      {
        type: 'builder',
        prompt: 'Склади запитання: «Ти знаєш ім’я цього студента?» (der Name, der Student).',
        tokens: ['Kennst', 'du', 'den', 'Namen', 'des', 'Studenten?'],
        answer: 'Kennst du den Namen des Studenten?',
        explanation: 'Der Name (Akk → den Namen) та der Student (Gen → des Studenten) належать до слабкого відмінювання.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно звернутися в офіційному привітанні: «Шановний пане Вебер»?',
        options: [
          'Sehr geehrter Herr Weber,',
          'Sehr geehrter Herrn Weber,',
          'Sehr geehrten Herr Weber,'
        ],
        answer: 'Sehr geehrter Herr Weber,',
        explanation: 'У звертанні стоїть Nominativ однини, де форма має вигляд Herr Weber.'
      },
      {
        type: 'fill',
        prompt: 'Доповни речення в Dativ: «Wir sprechen mit dem neuen ___.» (der Nachbar)',
        placeholder: 'Nachbarn...',
        answer: 'Nachbarn',
        explanation: 'Der Nachbar у непрямих відмінках отримує закінчення -n → dem neuen Nachbarn.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильне речення: «Турист запитує дорогу» (der Tourist).',
        options: [
          'Der Tourist fragt nach dem Weg.',
          'Der Touristen fragt nach dem Weg.',
          'Den Tourist fragt nach dem Weg.'
        ],
        answer: 'Der Tourist fragt nach dem Weg.',
        explanation: 'Тут слово der Tourist виконує роль підмета в Nominativ однини, тому воно без закінчення -en.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Вона допомагає новому клієнту» (der Kunde, Dativ).',
        tokens: ['Sie', 'hilft', 'dem', 'neuen', 'Kunden.'],
        answer: 'Sie hilft dem neuen Kunden.',
        explanation: 'Helfen + Dativ; der Kunde у Dativ однини отримує закінчення -n → dem neuen Kunden.'
      }
    ]
  },

  {
    id: 'a2_4_praeteritum',
    level: 'A2',
    order: 4,
    isFree: false,
    title: 'Минулий час Präteritum',
    germanTitle: 'Das Präteritum (sein, haben, werden, Modalverben & Verben)',
    goal: 'Без стресу вивчити повні таблиці Präteritum для sein, haben, werden, модальних дієслів і навчитися утворювати форми слабких та сильних дієслів.',
    ruleSummary:
      'Präteritum — це проста (однослівна) форма минулого часу. У розмовній німецькій дієслова sein, haben, werden і всі модальні дієслова вживаються в Präteritum щодня, а інші дієслова в цьому часі часто зустрічаються в оповіданнях, статтях і книжках. Уважно стеж за тим, що в 1-й та 3-й особі однини (ich, er/sie/es) закінчення немає, а в модальних дієсловах зникає умлаут.',
    tables: [
      {
        title: '1. sein (бути), haben (мати) та werden (ставати) у Präteritum',
        subtitle: 'Повна таблиця усіх 6 осіб',
        headers: ['Особа', 'sein', 'haben', 'werden'],
        rows: [
          ['ich', 'war', 'hatte', 'wurde'],
          ['du', 'warst', 'hattest', 'wurdest'],
          ['er / sie / es', 'war', 'hatte', 'wurde'],
          ['wir', 'waren', 'hatten', 'wurden'],
          ['ihr', 'wart', 'hattet', 'wurdet'],
          ['sie / Sie', 'waren', 'hatten', 'wurden']
        ],
        example: 'Gestern war ich müde, hatte wenig Zeit und wurde schnell krank.'
      },
      {
        title: '2. Модальні дієслова у Präteritum (БЕЗ умлаута!)',
        subtitle: 'Окремо розписані основи та форми для ключових осіб',
        headers: ['Інфінітив', 'ich / er, sie, es', 'du', 'wir / sie, Sie', 'ihr'],
        rows: [
          ['können (могти)', 'konnte', 'konntest', 'konnten', 'konntet'],
          ['müssen (мусити)', 'musste', 'musstest', 'mussten', 'musstet'],
          ['dürfen (мати дозвіл)', 'durfte', 'durftest', 'durften', 'durftet'],
          ['wollen (хотіти)', 'wollte', 'wolltest', 'wollten', 'wolltet'],
          ['sollen (бути винним/варто)', 'sollte', 'solltest', 'sollten', 'solltet']
        ],
        example: 'Als Kind durfte ich nicht lange fernsehen, aber ich wollte immer lesen.'
      },
      {
        title: '3. Слабкі дієслова: основа + -te + особове закінчення',
        subtitle: 'Якщо основа закінчується на -d, -t, -chn, -ffn, додається -ete (arbeiten → arbeitete)',
        headers: ['Особа', 'Закінчення', 'machen (mach-)', 'arbeiten (arbeit-)'],
        rows: [
          ['ich', '-te / -ete', 'machte', 'arbeitete'],
          ['du', '-test / -etest', 'machtest', 'arbeitetest'],
          ['er / sie / es', '-te / -ete', 'machte', 'arbeitete'],
          ['wir', '-ten / -eten', 'machten', 'arbeiteten'],
          ['ihr', '-tet / -etet', 'machtet', 'arbeitetet'],
          ['sie / Sie', '-ten / -eten', 'machten', 'arbeiteten']
        ],
        example: 'Früher arbeitete er in einem Büro und machte oft Überstunden.'
      },
      {
        title: '4. Сильні дієслова: зміна кореневої голосної',
        subtitle: 'У 1-й і 3-й особі однини (ich / er) закінчення немає; далі — стандартні закінчення (-st, -en, -t)',
        headers: ['Інфінітив', 'ich / er, sie, es', 'du', 'wir / sie, Sie', 'ihr'],
        rows: [
          ['gehen (іти)', 'ging', 'gingst', 'gingen', 'gingt'],
          ['kommen (приходити)', 'kam', 'kamst', 'kamen', 'kamt'],
          ['sehen (бачити)', 'sah', 'sahst', 'sahen', 'saht'],
          ['fahren (їхати)', 'fuhr', 'fuhrst', 'fuhren', 'fuhrt']
        ],
        example: 'Er kam spät nach Hause und ging sofort schlafen.'
      }
    ],
    ukrainianTrap:
      'Не плутай Präteritum модальних дієслів (ich konnte — «я міг», ich musste — «я мусив») із Konjunktiv II (ich könnte — «я міг би», ich müsste — «мені довелося б»). У Präteritum умлаута немає!',
    examTip:
      'У розповіді про минуле (лист про відпустку чи текст на іспиті) звертай увагу на war, hatte, wurde та konnte/musste/wollte — вони вже передають минулий час без haben/sein.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильну форму Präteritum: «Учора я мусив довго працювати» (müssen).',
        options: [
          'Gestern musste ich lange arbeiten.',
          'Gestern müsste ich lange arbeiten.',
          'Gestern muss ich lange arbeiten.'
        ],
        answer: 'Gestern musste ich lange arbeiten.',
        explanation: 'У Präteritum модальне дієслово müssen втрачає умлаут і має форму musste.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму sein у Präteritum для «ihr»: «Wo ___ ihr am Wochenende?»',
        placeholder: 'wart...',
        answer: 'wart',
        explanation: 'Для ihr дієслово sein у Präteritum має форму wart.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «У дитинстві я хотів стати пілотом» (wollen).',
        tokens: ['Als', 'Kind', 'wollte', 'ich', 'Pilot', 'werden.'],
        answer: 'Als Kind wollte ich Pilot werden.',
        explanation: 'Wollte стоїть на 2-му місці, інфінітив werden — у кінці.'
      },
      {
        type: 'choice',
        prompt: 'Яка форма Präteritum правильна для дієслова gehen (він пішов)?',
        options: [
          'Er ging nach Hause.',
          'Er gehte nach Hause.',
          'Er gegangen nach Hause.'
        ],
        answer: 'Er ging nach Hause.',
        explanation: 'Gehen — сильне дієслово; його форма в Präteritum — ging.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму haben у Präteritum для «wir»: «Wir ___ leider kein Geld dabei.»',
        placeholder: 'hatten...',
        answer: 'hatten',
        explanation: 'Haben у Präteritum для wir має форму hatten.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильну форму werden у Präteritum для «ich»: «Мені стало холодно».',
        options: [
          'Mir wurde kalt.',
          'Mir werde kalt.',
          'Mir worde kalt.'
        ],
        answer: 'Mir wurde kalt.',
        explanation: 'Werden у Präteritum для 1-ї та 3-ї особи однини має форму wurde.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Вона вчора прийшла додому о восьмій» (kommen).',
        tokens: ['Sie', 'kam', 'gestern', 'um', 'acht', 'Uhr', 'nach', 'Hause.'],
        answer: 'Sie kam gestern um acht Uhr nach Hause.',
        explanation: 'Kommen — сильне дієслово; форма Präteritum для sie — kam.'
      }
    ]
  },

  {
    id: 'a2_5_perfekt_plusquamperfekt',
    level: 'A2',
    order: 5,
    isFree: false,
    title: 'Складний Perfekt та Plusquamperfekt',
    germanTitle: 'Komplexes Perfekt & Plusquamperfekt',
    goal: 'Розібратися з утворенням Partizip II у складних випадках, вибором haben/sein і послідовністю дій у минулому через Plusquamperfekt.',
    ruleSummary:
      'Perfekt утворюється з допоміжного дієслова haben або sein у теперішньому часі (на 2-му місці) та Partizip II (у кінці речення). На рівні A2 важливо знати, як ставиться частка -ge- у дієсловах із префіксами та на -ieren, коли вживається sein vs haben, і як Plusquamperfekt (hatte/war + Partizip II) показує дію, що сталася раніше за іншу минулу дію.',
    tables: [
      {
        title: '1. Утворення Partizip II: префікси та суфікси',
        subtitle: 'Куди ставиться -ge- і коли його взагалі немає',
        headers: ['Тип дієслова', 'Правило утворення', 'Приклади'],
        rows: [
          ['Відокремлювані префікси (ab-, an-, auf-, ein-, mit-, vor-)', 'префікс + ge + основа + -(e)t / -en', 'aufgestanden, abgeschickt, eingekauft'],
          ['Невідділювані префікси (be-, ge-, er-, ver-, zer-, ent-, emp-)', 'БЕЗ ge-', 'bestellt, erklärt, vergessen, verstanden'],
          ['Дієслова на -ieren', 'БЕЗ ge- (основа + -t)', 'studiert, repariert, organisiert, telefoniert'],
          ['Звичайні сильні / слабкі без префіксів', 'ge + основа + -en або -t', 'gegangen, gelesen, gemacht, gekocht']
        ],
        example: 'Ich bin um 7 Uhr aufgestanden und habe danach das Paket abgeschickt.'
      },
      {
        title: '2. haben чи sein у Perfekt?',
        subtitle: 'Як визначити допоміжне дієслово без здогадок',
        headers: ['Допоміжне дієслово', 'Коли вживається', 'Приклади'],
        rows: [
          ['sein', 'Рух із точки А в точку Б або зміна стану; також sein, werden, bleiben, passieren', 'ich bin gefahren, er ist eingeschlafen, es ist passiert'],
          ['haben', 'Більшість інших дієслів, перехідні дієслова з Akkusativ, зворотні дієслова та стан спокою', 'ich habe gearbeitet, ich habe mich gefreut, ich habe gelegen']
        ],
        example: 'Das Buch hat auf dem Tisch gelegen, dann bin ich in die Stadt gefahren.'
      },
      {
        title: '3. Plusquamperfekt (передминулий час)',
        subtitle: 'Дія, яка сталася ДО іншої минулої дії (часто в реченнях із nachdem)',
        headers: ['Частина речення', 'Час', 'Приклад'],
        rows: [
          ['Раніша дія (часто після nachdem)', 'Plusquamperfekt: hatte / war + Partizip II', 'Nachdem wir gegessen hatten...'],
          ['Основна минула дія', 'Präteritum або Perfekt', '...gingen wir spazieren.']
        ],
        example: 'Nachdem wir gefrühstückt hatten, verließen wir das Hotel.'
      }
    ],
    ukrainianTrap:
      'Дієслова стану спокою (stehen, liegen, sitzen, hängen) у Perfekt вживаються з haben: «Ich habe im Bett gelegen» (а не «ich bin gelegen»). А дієслова на -ieren не отримують ge-: «Er hat Deutsch studiert».',
    examTip:
      'У завданнях із nachdem звертай увагу на час: якщо в головному реченні дія в минулому (gingen, kam), у підрядному з nachdem часто вживається Plusquamperfekt (hatten / waren + Partizip II).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний Perfekt: «Він вчасно відправив листа» (abschicken).',
        options: [
          'Er hat den Brief pünktlich abgeschickt.',
          'Er hat den Brief pünktlich geabschickt.',
          'Er ist den Brief pünktlich abgeschickt.'
        ],
        answer: 'Er hat den Brief pünktlich abgeschickt.',
        explanation: 'Abschicken має відокремлюваний префікс ab-, тому ge- ставиться всередину: abgeschickt. Допоміжне дієслово — hat.'
      },
      {
        type: 'fill',
        prompt: 'Впиши Partizip II дієслова studieren: «Sie hat in Wien Deutsch ___.»',
        placeholder: 'studiert...',
        answer: 'studiert',
        explanation: 'Дієслова на -ieren утворюють Partizip II без префікса ge-: studiert.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Після того як ми поснідали, ми вийшли з дому».',
        tokens: ['Nachdem', 'wir', 'gefrühstückt', 'hatten,', 'gingen', 'wir', 'aus', 'dem', 'Haus.'],
        answer: 'Nachdem wir gefrühstückt hatten, gingen wir aus dem Haus.',
        explanation: 'Попередня дія в минулому передається через Plusquamperfekt (gefrühstückt hatten), а основна дія — у Präteritum (gingen).'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Вона довго сиділа в кафе» (sitzen)?',
        options: [
          'Sie hat lange im Café gesessen.',
          'Sie ist lange im Café gesessen.',
          'Sie hat lange im Café gesitzt.'
        ],
        answer: 'Sie hat lange im Café gesessen.',
        explanation: 'Gesessen — дієслово стану спокою, у Perfekt воно вживається з haben (hat gesessen), а не з sein.'
      },
      {
        type: 'fill',
        prompt: 'Впиши правильну форму допоміжного дієслова: «___ du gut geschlafen?»',
        placeholder: 'Hast / Bist...',
        answer: 'Hast',
        explanation: 'Schlafen не виражає руху з точки А в точку Б чи зміни стану, тому Perfekt утворюється з haben: Hast du geschlafen?'
      },
      {
        type: 'choice',
        prompt: 'Обери правильне речення зі зміною стану: «Вона швидко заснула» (einschlafen).',
        options: [
          'Sie ist schnell eingeschlafen.',
          'Sie hat schnell eingeschlafen.',
          'Sie ist schnell geeingeschlafen.'
        ],
        answer: 'Sie ist schnell eingeschlafen.',
        explanation: 'Einschlafen означає зміну стану, тому Perfekt утворюється з sein (ist eingeschlafen), а ge- ставиться після префікса ein-.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Він заздалегідь замовив квитки» (bestellen).',
        tokens: ['Er', 'hat', 'die', 'Tickets', 'rechtzeitig', 'bestellt.'],
        answer: 'Er hat die Tickets rechtzeitig bestellt.',
        explanation: 'Bestellen має невідділюваний префікс be-, тому Partizip II утворюється без ge-: bestellt.'
      }
    ]
  },

  {
    id: 'a2_6_futur1_modalverben',
    level: 'A2',
    order: 6,
    isFree: false,
    title: 'Майбутній час Futur I та модальні відтінки',
    germanTitle: 'Futur I & Nuancen der Modalverben',
    goal: 'Вивчити повне відмінювання werden для Futur I, повторити відмінювання модальних дієслів і розрізняти відтінки необхідності, дозволу, заборони та поради.',
    ruleSummary:
      'Futur I утворюється з допоміжного дієслова werden у теперішньому часі (на 2-му місці) та інфінітива основного дієслова (у самому кінці речення). Його вживають для планів, обіцянок і припущень. Модальні дієслова на рівні A2 передають тонкі відтінки: müssen — об’єктивна необхідність, nicht müssen — відсутність обов’язку, dürfen — дозвіл, nicht dürfen — заборона, sollen — порада або чиєсь прохання/правило.',
    tables: [
      {
        title: '1. Відмінювання werden у теперішньому часі (для Futur I)',
        subtitle: 'Зверни увагу на форму для du (wirst) та er/sie/es (wird)',
        headers: ['Особа', 'werden (Präsens)', 'Приклад у Futur I'],
        rows: [
          ['ich', 'werde', 'Morgen werde ich früher aufstehen.'],
          ['du', 'wirst', 'Wirst du am Wochenende kommen?'],
          ['er / sie / es', 'wird', 'Er wird bestimmt bald anrufen.'],
          ['wir', 'werden', 'Bald werden wir die Prüfung ablegen.'],
          ['ihr', 'werdet', 'Werdet ihr heute Abend zu Hause bleiben?'],
          ['sie / Sie', 'werden', 'Sie werden uns morgen informieren.']
        ],
        example: 'Nächsten Sommer werden wir nach Österreich fahren.'
      },
      {
        title: '2. Повна таблиця модальних дієслів у Präsens',
        subtitle: 'В однині (ich, du, er/sie/es) модальні дієслова мають особливі форми',
        headers: ['Дієслово', 'ich', 'du', 'er / sie / es', 'wir / sie, Sie', 'ihr'],
        rows: [
          ['können', 'kann', 'kannst', 'kann', 'können', 'könnt'],
          ['müssen', 'muss', 'musst', 'muss', 'müssen', 'müsst'],
          ['dürfen', 'darf', 'darfst', 'darf', 'dürfen', 'dürft'],
          ['wollen', 'will', 'willst', 'will', 'wollen', 'wollt'],
          ['sollen', 'soll', 'sollst', 'soll', 'sollen', 'sollt']
        ],
        example: 'Hier darf man nicht rauchen, aber man kann draußen Kaffee trinken.'
      },
      {
        title: '3. Відтінки значень та типові пастки',
        subtitle: 'Як розрізняти обов’язок, відсутність обов’язку, заборону та рекомендацію',
        headers: ['Конструкція', 'Значення', 'Приклад'],
        rows: [
          ['müssen', 'об’єктивна необхідність / обов’язок', 'Ich muss heute bis 18 Uhr arbeiten.'],
          ['nicht müssen', 'НЕ обов’язково (є вибір)', 'Du musst heute nicht kochen — wir essen auswärts.'],
          ['nicht dürfen', 'ЗАБОРОНЕНО (правило / закон)', 'Hier darf man nicht parken.'],
          ['sollen', 'порада / чиєсь прохання або правило', 'Der Arzt sagt, ich soll mehr schlafen.']
        ],
        example: 'Du musst das nicht machen, aber du darfst hier nicht stehen.'
      }
    ],
    ukrainianTrap:
      '«Du musst das nicht machen» означає «Тобі не обов’язково це робити», а не «Тобі не можна». Заборона — це «Du darfst das nicht machen». Також у Futur I в кінці речення стоїть інфінітив (fahren, machen), а не Partizip II!',
    examTip:
      'У завданнях на правила, оголошення або поради лікаря/викладача звертай увагу на різницю між müssen, dürfen і sollen.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильне речення у Futur I: «Наступного літа ми поїдемо до Австрії».',
        options: [
          'Nächsten Sommer werden wir nach Österreich fahren.',
          'Nächsten Sommer werden wir nach Österreich gefahren.',
          'Nächsten Sommer sind wir nach Österreich fahren.'
        ],
        answer: 'Nächsten Sommer werden wir nach Österreich fahren.',
        explanation: 'Futur I будується з werden (wir werden) та інфінітива в кінці (fahren).'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму дієслова werden для «er/sie/es»: «Er ___ bestimmt bald anrufen.»',
        placeholder: 'wird...',
        answer: 'wird',
        explanation: 'У теперішньому часі для 3-ї особи однини (er/sie/es) дієслово werden має форму wird.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Тут не можна фотографувати» (заборона).',
        tokens: ['Hier', 'darf', 'man', 'nicht', 'fotografieren.'],
        answer: 'Hier darf man nicht fotografieren.',
        explanation: 'Заборона передається дієсловом dürfen у запереченні: darf man nicht.'
      },
      {
        type: 'choice',
        prompt: 'Як сказати: «Тобі не обов’язково приходити рано» (немає потреби)?',
        options: [
          'Du musst nicht früh kommen.',
          'Du darfst nicht früh kommen.',
          'Du sollst nicht früh kommen.'
        ],
        answer: 'Du musst nicht früh kommen.',
        explanation: 'Відсутність обов’язку виражається через nicht müssen (не обов’язково), тоді як nicht dürfen означає заборону.'
      },
      {
        type: 'fill',
        prompt: 'Впиши модальне дієслово зі значенням поради/доручення: «___ ich das Fenster schließen?»',
        placeholder: 'Soll / Darf...',
        answer: 'Soll',
        explanation: 'Питання «Чи мені зачинити вікно?» (запитуючи про доречність/бажання співрозмовника) природно передається через Soll ich...?'
      },
      {
        type: 'choice',
        prompt: 'Обери правильну форму werden для «du» у Futur I: «Ти прийдеш завтра?»',
        options: [
          'Wirst du morgen kommen?',
          'Wirdst du morgen kommen?',
          'Werst du morgen kommen?'
        ],
        answer: 'Wirst du morgen kommen?',
        explanation: 'Для «du» дієслово werden у теперішньому часі має форму wirst.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Лікар каже, що мені варто пити більше води» (sollen).',
        tokens: ['Der', 'Arzt', 'sagt,', 'ich', 'soll', 'mehr', 'Wasser', 'trinken.'],
        answer: 'Der Arzt sagt, ich soll mehr Wasser trinken.',
        explanation: 'Рекомендація/доручення іншої особи передається через sollen (ich soll).'
      }
    ]
  },

  {
    id: 'a2_7_konjunktiv_2',
    level: 'A2',
    order: 7,
    isFree: false,
    title: 'Умовний спосіб Konjunktiv II',
    germanTitle: 'Konjunktiv II (Höflichkeit, Ratschläge & irreale Wünsche)',
    goal: 'Вивчити основні форми Konjunktiv II та використовувати їх для ввічливих прохань, бажань, порад і нереальних умов у теперішньому часі.',
    ruleSummary:
      'Konjunktiv II у німецькій мові передає ввічливість, м’які поради, бажання та нереальні (уявні) ситуації в теперішньому часі. Найчастіше на рівні A2 використовують готові форми для sein (wäre), haben (hätte), модальних дієслів (könnte, müsste, sollte) та конструкцію «würde + Infinitiv» для більшості інших дієслів.',
    tables: [
      {
        title: '1. Повні таблиці: wäre (sein) та hätte (haben)',
        subtitle: 'Ключові форми для бажань, станів і нереальних умов',
        headers: ['Особа', 'sein → wäre', 'haben → hätte'],
        rows: [
          ['ich', 'wäre', 'hätte'],
          ['du', 'wär(e)st', 'hättest'],
          ['er / sie / es', 'wäre', 'hätte'],
          ['wir', 'wären', 'hätten'],
          ['ihr', 'wärt', 'hättet'],
          ['sie / Sie', 'wären', 'hätten']
        ],
        example: 'Ich hätte gern einen Kaffee und wäre gern in Wien.'
      },
      {
        title: '2. Модальні дієслова у Konjunktiv II (з умлаутом!)',
        subtitle: 'Порівняй з Präteritum: у Konjunktiv II у können, müssen, dürfen з’являється умлаут',
        headers: ['Дієслово', 'ich / er, sie, es', 'du', 'wir / sie, Sie'],
        rows: [
          ['können (могти б)', 'könnte', 'könntest', 'könnten'],
          ['müssen (мусив би)', 'müsste', 'müsstest', 'müssten'],
          ['dürfen (можна було б)', 'dürfte', 'dürftest', 'dürften'],
          ['sollen (варто було б)', 'sollte', 'solltest', 'sollten']
        ],
        example: 'Könntest du mir bitte helfen? — Du solltest mehr schlafen.'
      },
      {
        title: '3. würde + Infinitiv та нереальні умови з wenn',
        subtitle: 'Як будувати речення «Якби ..., то ...»',
        headers: ['Функція', 'Модель', 'Приклад'],
        rows: [
          ['Ввічливе прохання / дія', 'Würden Sie / Würdest du + ... + Infinitiv?', 'Würden Sie mir bitte den Weg zeigen?'],
          ['Порада', 'An deiner Stelle würde ich + ... + Infinitiv.', 'An deiner Stelle würde ich das Angebot annehmen.'],
          ['Нереальна умова (wenn)', 'Wenn + підмет + ... + hätte/wäre, + würde/hätte/wäre + Infinitiv', 'Wenn ich mehr Zeit hätte, würde ich öfter reisen.']
        ],
        example: 'Wenn ich mehr Geld hätte, würde ich ein neues Fahrrad kaufen.'
      }
    ],
    ukrainianTrap:
      'У реченні з нереальною умовою («Якби я мав час...») у німецькій часто ставлять Konjunktiv II (hätte, wäre), хоча в українській ми кажемо теперішнім часом. Також не плутай «konnte» (минулий факт «міг») і «könnte» (умова/ввічливість «міг би»).',
    examTip:
      'Для ввічливих запитів на іспиті або в діловому листуванні найкраще працюють форми Könnten Sie / Würden Sie та Ich hätte gern...',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери ввічливе прохання: «Чи не міг би ти передати мені сіль?»',
        options: [
          'Könntest du mir bitte das Salz geben?',
          'Kannst du mir bitte das Salz geben?',
          'Konntest du mir bitte das Salz geben?'
        ],
        answer: 'Könntest du mir bitte das Salz geben?',
        explanation: 'Для ввічливого прохання використовується форма Konjunktiv II від können — könntest.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму для ввічливого замовлення: «Ich ___ gern ein Wasser ohne Kohlensäure.»',
        placeholder: 'hätte...',
        answer: 'hätte',
        explanation: 'Конструкція «хотів би мати» утворюється з hätte gern (Konjunktiv II від haben).'
      },
      {
        type: 'builder',
        prompt: 'Склади пораду: «Тобі варто більше відпочивати».',
        tokens: ['Du', 'solltest', 'mehr', 'Pause', 'machen.'],
        answer: 'Du solltest mehr Pause machen.',
        explanation: 'Порада передається формою solltest (Konjunktiv II від sollen).'
      },
      {
        type: 'choice',
        prompt: 'Як правильно завершити нереальну умову: «Якби у мене було більше грошей, я б подорожував»?',
        options: [
          'Wenn ich mehr Geld hätte, würde ich reisen.',
          'Wenn ich mehr Geld habe, würde ich reisen.',
          'Wenn ich mehr Geld hätte, werde ich reisen.'
        ],
        answer: 'Wenn ich mehr Geld hätte, würde ich reisen.',
        explanation: 'Нереальна умова в теперішньому часі вимагає Konjunktiv II: hätte у підрядному реченні та würde + Infinitiv у головному.'
      },
      {
        type: 'fill',
        prompt: 'Доповни речення: «An deiner Stelle ___ ich den Job annehmen.»',
        placeholder: 'würde...',
        answer: 'würde',
        explanation: 'Зворот «An deiner Stelle würde ich...» («На твоєму місці я б...») використовується для поради.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильну форму Konjunktiv II від sein: «Я був би радий допомогти».',
        options: [
          'Ich wäre gern bereit zu helfen.',
          'Ich war gern bereit zu helfen.',
          'Ich werde gern bereit zu helfen.'
        ],
        answer: 'Ich wäre gern bereit zu helfen.',
        explanation: 'Форма Konjunktiv II для «ich» від дієслова sein — wäre.'
      },
      {
        type: 'builder',
        prompt: 'Склади ввічливе запитання: «Чи не могли б ви мені допомогти?»',
        tokens: ['Würden', 'Sie', 'mir', 'bitte', 'helfen?'],
        answer: 'Würden Sie mir bitte helfen?',
        explanation: 'Ввічливе звертання на Sie будується через Würden Sie ... + Infinitiv.'
      }
    ]
  }
];

  {
    id: 'a2_8_reflexiv_praepositionen_da_wo',
    level: 'A2',
    order: 8,
    isFree: false,
    title: 'Зворотні дієслова, керування та da-/wo-форми',
    germanTitle: 'Reflexive Verben, Verben mit Präpositionen & Pronominaladverbien',
    goal: 'Розрізняти Akkusativ і Dativ у зворотних дієсловах, вчити дієслівне керування з прийменниками та утворювати daran/woran.',
    ruleSummary:
      'Зворотні дієслова вживаються з займенником sich. Якщо в реченні немає іншого додатка в Akkusativ, sich стоїть в Akkusativ (ich freue mich). Якщо з’являється ще один об’єкт в Akkusativ (наприклад, «щось уявити» або «щось запам’ятати»), sich переходить у Dativ (ich stelle mir etwas vor, ich merke mir etwas). Багато дієслів мають фіксований прийменник (warten auf + Akk., denken an + Akk., teilnehmen an + Dat.). Якщо далі йде не предмет/особа, а ціле речення чи думка, замість прийменника + займенника використовують da(r)- + прийменник (daran, darauf), а в запитаннях — wo(r)- + прийменник (woran, worauf).',
    tables: [
      {
        title: '1. Зворотні займенники: Akkusativ vs Dativ',
        subtitle: 'Відмінність лише в 1-й та 2-й особі однини (mich/mir, dich/dir)',
        headers: ['Особа', 'Akkusativ', 'Dativ', 'Приклад'],
        rows: [
          ['ich', 'mich', 'mir', 'Ich freue mich. / Ich merke mir das.'],
          ['du', 'dich', 'dir', 'Du beeilst dich. / Du stellst dir vor.'],
          ['er / sie / es / мн. / Sie', 'sich', 'sich', 'Er zieht sich an. / Sie merken sich das.'],
          ['wir', 'uns', 'uns', 'Wir treffen uns. / Wir helfen uns.'],
          ['ihr', 'euch', 'euch', 'Ihr setzt euch. / Ihr kauft euch etwas.']
        ],
        example: 'Ich stelle mir das Leben in Berlin vor.'
      },
      {
        title: '2. Популярні дієслова з фіксованим прийменником',
        subtitle: 'Вчимо дієслово одразу разом із його прийменником і відмінком',
        headers: ['Дієслово + прийменник', 'Відмінок', 'Значення'],
        rows: [
          ['warten auf', '+ Akkusativ', 'чекати на когось / щось'],
          ['sich freuen auf / über', '+ Akkusativ', 'радіти майбутньому / уже сталось'],
          ['denken an', '+ Akkusativ', 'думати про когось / щось'],
          ['sprechen über', '+ Akkusativ', 'говорити про щось'],
          ['sich interessieren für', '+ Akkusativ', 'цікавитися чимось'],
          ['teilnehmen an', '+ Dativ', 'брати участь у чомусь']
        ],
        example: 'Wir warten auf den Zug und sprechen über das Projekt.'
      },
      {
        title: '3. Займенникові прислівники da(r)- та wo(r)-',
        subtitle: 'Коли прийменник починається на голосну (an, auf, über, um), додаємо -r-',
        headers: ['Прийменник', 'Відповідь / Вказівка (da(r)-)', 'Питання до неживого (wo(r)-)'],
        rows: [
          ['an (+ Akk)', 'daran', 'woran?'],
          ['auf (+ Akk)', 'darauf', 'worauf?'],
          ['über (+ Akk)', 'darüber', 'worüber?'],
          ['für (+ Akk)', 'dafür', 'wofür?'],
          ['mit (+ Dat)', 'damit', 'womit?']
        ],
        example: 'Woran denkst du gerade? — Ich denke oft daran.'
      }
    ],
    ukrainianTrap:
      'У німецькій прийменник часто не збігається з українським: «чекати на потяг» — «auf den Zug warten» (auf + Akk); «цікавитися музикою» — «sich für Musik interessieren» (für + Akk). І не забувай -r- у daran, darauf, darüber, woran, worauf!',
    examTip:
      'Якщо питання стосується предмета, ідеї чи цілого речення (а не людини), замість «прийменник + wen/wem» ставимо «wo(r)- + прийменник» (worauf wartest du?).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Я добре запам’ятовую нові слова» (sich etwas merken).',
        options: [
          'Ich merke mir neue Wörter gut.',
          'Ich merke mich neue Wörter gut.',
          'Ich erinnere mir neue Wörter gut.'
        ],
        answer: 'Ich merke mir neue Wörter gut.',
        explanation: 'У конструкції «sich etwas merken» є додаток в Akkusativ (neue Wörter), тому зворотний займенник ставиться в Dativ — mir.'
      },
      {
        type: 'fill',
        prompt: 'Впиши правильний прийменник: «Sie interessiert sich sehr ___ Kunst.»',
        placeholder: 'für / an / auf...',
        answer: 'für',
        explanation: 'Дієслово sich interessieren вимагає прийменника für + Akkusativ: sich interessieren für.'
      },
      {
        type: 'builder',
        prompt: 'Склади запитання: «На що ти зараз чекаєш?» (warten auf).',
        tokens: ['Worauf', 'wartest', 'du', 'gerade?'],
        answer: 'Worauf wartest du gerade?',
        explanation: 'Дієслово warten керує прийменником auf. У питанні до неживого предмета/події утворюється форма worauf.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Я з нетерпінням чекаю на відпустку»?',
        options: [
          'Ich freue mich auf den Urlaub.',
          'Ich freue mich über den Urlaub.',
          'Ich freue mich an den Urlaub.'
        ],
        answer: 'Ich freue mich auf den Urlaub.',
        explanation: 'Радіти чомусь майбутньому/очікуваному — це sich freuen auf + Akkusativ.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму з da(r)-: «Das ist ein wichtiges Thema. Wir sprechen morgen ___.» (über)',
        placeholder: 'darüber...',
        answer: 'darüber',
        explanation: 'Sprechen über + Akkusativ. Оскільки über починається на голосну, з da- утворюється darüber.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Вона бере участь у курсі німецької» (teilnehmen an + Dat).',
        options: [
          'Sie nimmt am Deutschkurs teil.',
          'Sie nimmt auf den Deutschkurs teil.',
          'Sie nimmt für den Deutschkurs teil.'
        ],
        answer: 'Sie nimmt am Deutschkurs teil.',
        explanation: 'Teilnehmen керує прийменником an + Dativ: an + dem → am Deutschkurs.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Я часто про це думаю» (denken an).',
        tokens: ['Ich', 'denke', 'oft', 'daran.'],
        answer: 'Ich denke oft daran.',
        explanation: 'Denken an + Akkusativ; з da- та сполучною -r- утворюється daran.'
      }
    ]
  },

  {
    id: 'a2_9_passiv_grundlagen',
    level: 'A2',
    order: 9,
    isFree: false,
    title: 'Пасивний стан (Vorgangspassiv)',
    germanTitle: 'Vorgangspassiv im Präsens & Präteritum',
    goal: 'Розпізнавати та будувати прості речення у пасивному стані з werden + Partizip II у теперішньому і минулому часах.',
    ruleSummary:
      'Пасив (Vorgangspassiv) вживають тоді, коли на першому плані сама дія або процес, а не виконавець. У Präsens він утворюється з дієслова werden + Partizip II, а в Präteritum — з wurde / wurden + Partizip II. Виконавця дії за потреби можна вказати за допомогою von + Dativ або durch + Akkusativ.',
    tables: [
      {
        title: '1. Пасив у Präsens: werden + Partizip II',
        subtitle: 'Дієвідмінна форма werden стоїть на 2-му місці, Partizip II — у кінці речення',
        headers: ['Підмет', 'werden (Präsens)', 'Partizip II (у кінці)'],
        rows: [
          ['Das Haus (одн.)', 'wird', 'gebaut.'],
          ['Die Fenster (мн.)', 'werden', 'geöffnet.'],
          ['Der Brief (одн.)', 'wird', 'geschrieben.']
        ],
        example: 'Hier wird Deutsch gesprochen und die Rechnung wird online bezahlt.'
      },
      {
        title: '2. Пасив у Präteritum: wurde / wurden + Partizip II',
        subtitle: 'Для опису дій або подій у минулому в пасиві',
        headers: ['Підмет', 'werden (Präteritum)', 'Partizip II (у кінці)'],
        rows: [
          ['Das Paket (одн.)', 'wurde', 'geliefert.'],
          ['Die Häuser (мн.)', 'wurden', 'renoviert.']
        ],
        example: 'Das Gebäude wurde im Jahr 1995 gebaut.'
      },
      {
        title: '3. Виконавець дії: von + Dativ vs durch + Akkusativ',
        subtitle: 'Коли важливо вказати, ким або чим виконується дія',
        headers: ['Конструкція', 'Коли вживається', 'Приклад'],
        rows: [
          ['von + Dativ', 'особа або установа/організація', 'Der Text wird vom Lehrer korrigiert.'],
          ['durch + Akkusativ', 'засіб, причина або посередник', 'Das Problem wurde durch den Sturm verursacht.']
        ],
        example: 'Die Pakete werden von der Post zugestellt.'
      }
    ],
    ukrainianTrap:
      'Не плутай пасив (werden + Partizip II: wird repariert) з майбутнім часом Futur I (werden + Infinitiv: wird reparieren). У пасиві в кінці завжди форма Partizip II (gebaut, gekauft, korrigiert).',
    examTip:
      'В оголошеннях, правилах або описах процесів на іспиті пасив часто показує регулярну дію чи інструкцію («Die Tür wird um 20 Uhr geschlossen»).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний пасив у Präsens: «Тут приймають картки».',
        options: [
          'Hier werden Kreditkarten akzeptiert.',
          'Hier sind Kreditkarten akzeptiert.',
          'Hier werden Kreditkarten akzeptieren.'
        ],
        answer: 'Hier werden Kreditkarten akzeptiert.',
        explanation: 'Kreditkarten — множина, тому дієслово werden стоїть у формі werden + Partizip II (akzeptiert).'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму дієслова werden у Präteritum: «Das Paket ___ gestern geliefert.»',
        placeholder: 'wurde...',
        answer: 'wurde',
        explanation: 'Для однини в минулому часі пасиву вживається форма wurde + Partizip II (geliefert).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення у пасиві: «Текст перевіряється викладачем».',
        tokens: ['Der', 'Text', 'wird', 'vom', 'Lehrer', 'korrigiert.'],
        answer: 'Der Text wird vom Lehrer korrigiert.',
        explanation: 'Vom = von dem (Dativ). Дієслово wird стоїть на 2-му місці, Partizip II korrigiert — у кінці.'
      },
      {
        type: 'choice',
        prompt: 'Яке речення передає минулу дію в пасиві: «Будинок побудували взимку»?',
        options: [
          'Das Haus wurde im Winter gebaut.',
          'Das Haus ist im Winter bauen.',
          'Das Haus wird im Winter baut.'
        ],
        answer: 'Das Haus wurde im Winter gebaut.',
        explanation: 'Пасив у Präteritum утворюється з wurde + Partizip II (gebaut).'
      },
      {
        type: 'fill',
        prompt: 'Доповни пасивне речення: «Die Fenster ___ jeden Morgen geöffnet.»',
        placeholder: 'werden...',
        answer: 'werden',
        explanation: 'Die Fenster — множина, регулярна дія в теперішньому часі: werden ... geöffnet.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильне речення: «Посилка доставляється поштою» (von + Dat).',
        options: [
          'Das Paket wird von der Post geliefert.',
          'Das Paket wird von die Post geliefert.',
          'Das Paket ist von der Post geliefert.'
        ],
        answer: 'Das Paket wird von der Post geliefert.',
        explanation: 'Die Post — жіночий рід, у Dativ після von маємо von der Post.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення у пасиві: «Тут розмовляють німецькою».',
        tokens: ['Hier', 'wird', 'Deutsch', 'gesprochen.'],
        answer: 'Hier wird Deutsch gesprochen.',
        explanation: 'Пасив у Präsens: wird (2-ге місце) + gesprochen (Partizip II у кінці).'
      }
    ]
  },

  {
    id: 'a2_10_infinitiv_lassen',
    level: 'A2',
    order: 10,
    isFree: false,
    title: 'Інфінітивні звороти та дієслово lassen',
    germanTitle: 'Infinitiv mit zu, um/ohne/statt ... zu & lassen',
    goal: 'Правильно вживати zu + Infinitiv, звороти um...zu, ohne...zu, statt...zu та конструкції з дієсловом lassen.',
    ruleSummary:
      'Після багатьох дієслів і виразів (vergessen, beginnen, vorhaben, es ist wichtig, Zeit haben) вживається zu + Infinitiv (у дієслів із відокремлюваним префіксом zu ставиться між префіксом і коренем: aufzustehen). Звороти um...zu (щоб / з метою), ohne...zu (без того, щоб) і statt...zu (замість того, щоб) вживаються при однаковій особі й ставлять інфінітив із zu у кінець. Дієслово lassen у базовому значенні A2 часто означає «дозволяти» або «давати щось зробити» (інфінітив іде без zu).',
    tables: [
      {
        title: '1. zu + Infinitiv: звичайні дієслова та відокремлювані префікси',
        subtitle: 'Частка zu ставиться безпосередньо перед інфінітивом або всередині слова після префікса',
        headers: ['Тип дієслова', 'Форма з zu', 'Приклад'],
        rows: [
          ['Звичайне дієслово (lernen, lesen)', 'zu + Infinitiv', 'Es ist wichtig, regelmäßig zu lernen.'],
          ['Відокремлюваний префікс (aufstehen, anrufen)', 'префікс + zu + дієслово', 'Ich habe vergessen, ihn anzurufen.']
        ],
        example: 'Ich habe vor, morgen früh aufzustehen.'
      },
      {
        title: '2. Звороти um ... zu, ohne ... zu, statt ... zu',
        subtitle: 'Вживаються, коли підмет у реченні один і той самий',
        headers: ['Зворот', 'Значення', 'Приклад'],
        rows: [
          ['um ... zu + Infinitiv', 'щоб / для того щоб (мета)', 'Ich lerne Deutsch, um in Deutschland zu arbeiten.'],
          ['ohne ... zu + Infinitiv', 'без того, щоб / не зробивши', 'Er geht aus dem Haus, ohne sich zu verabschieden.'],
          ['statt ... zu + Infinitiv', 'замість того, щоб', 'Statt fernzusehen, liest sie ein Buch.']
        ],
        example: 'Sie ist gegangen, ohne ein Wort zu sagen.'
      },
      {
        title: '3. Дієслово lassen: «дозволяти» або «давати зробити»',
        subtitle: 'Дієвідмінна форма lassen — на 2-му місці, другий інфінітив (без zu) — у кінці',
        headers: ['Значення lassen', 'Приклад', 'Переклад'],
        rows: [
          ['доручити комусь зробити щось', 'Ich lasse mein Auto reparieren.', 'Я віддаю авто в ремонт / мені ремонтують авто.'],
          ['дозволити комусь / чомусь відбутися', 'Er lässt die Kinder draußen spielen.', 'Він дозволяє дітям гратися надворі.'],
          ['залишити десь', 'Ich lasse den Schlüssel zu Hause.', 'Я залишаю ключ удома.']
        ],
        example: 'Er lässt seine Haare schneiden.'
      }
    ],
    ukrainianTrap:
      'Звороти um...zu, ohne...zu, statt...zu вживаються лише при однаковій особі в обох частинах! А після lassen другий інфінітив іде БЕЗ частки zu («Ich lasse mein Handy reparieren»).',
    examTip:
      'Якщо в українському реченні є «щоб» і діє та сама особа — у німецькій найчастіше підійде «um ... zu + Infinitiv».',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Він щодня бігає, щоб бути у формі».',
        options: [
          'Er läuft jeden Tag, um fit zu bleiben.',
          'Er läuft jeden Tag, um fit bleiben.',
          'Er läuft jeden Tag, ohne fit zu bleiben.'
        ],
        answer: 'Er läuft jeden Tag, um fit zu bleiben.',
        explanation: 'Мета дії передається зворотом um ... zu + Infinitiv: um fit zu bleiben.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму з zu для відокремлюваного дієслова aufstehen: «Ich habe vor, morgen früh ___.»',
        placeholder: 'aufzustehen...',
        answer: 'aufzustehen',
        explanation: 'У дієслів з відокремлюваним префіксом частка zu ставиться між префіксом і основою: aufzustehen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Вона пішла, не сказавши ні слова».',
        tokens: ['Sie', 'ist', 'gegangen,', 'ohne', 'ein', 'Wort', 'zu', 'sagen.'],
        answer: 'Sie ist gegangen, ohne ein Wort zu sagen.',
        explanation: 'Значення «не зробивши чогось / без того, щоб» передається через ohne ... zu + Infinitiv.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Я віддаю ремонтувати телефон» (lassen)?',
        options: [
          'Ich lasse mein Handy reparieren.',
          'Ich lasse mein Handy zu reparieren.',
          'Ich lasse mein Handy repariert.'
        ],
        answer: 'Ich lasse mein Handy reparieren.',
        explanation: 'Конструкція lassen + Infinitiv вживається без частки zu: lasse ... reparieren.'
      },
      {
        type: 'fill',
        prompt: 'Впиши зворот заміщення: «___ zu Hause zu bleiben, gehen wir ins Kino.»',
        placeholder: 'Statt...',
        answer: 'Statt',
        explanation: '«Замість того, щоб залишатися вдома» — це Statt ... zu Hause zu bleiben.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Важливо щодня повторювати слова» (wiederholen).',
        options: [
          'Es ist wichtig, Wörter täglich zu wiederholen.',
          'Es ist wichtig, Wörter täglich wiederholen.',
          'Es ist wichtig, zu Wörter täglich wiederholen.'
        ],
        answer: 'Es ist wichtig, Wörter täglich zu wiederholen.',
        explanation: 'Після виразу «Es ist wichtig, ...» вживається zu + Infinitiv у кінці звороту.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Він дозволяє дітям гратися на дворі» (lassen).',
        tokens: ['Er', 'lässt', 'die', 'Kinder', 'im', 'Hof', 'spielen.'],
        answer: 'Er lässt die Kinder im Hof spielen.',
        explanation: 'Lässt стоїть на 2-му місці, інфінітив spielen (без zu) — у кінці речення.'
      }
    ]
  },

  {
    id: 'a2_11_adjektivdeklination',
    level: 'A2',
    order: 11,
    isFree: false,
    title: 'Відмінювання прикметників (Adjektivdeklination)',
    germanTitle: 'Adjektivdeklination (schwach, gemischt, stark)',
    goal: 'Правильно добирати закінчення прикметника перед іменником у слабкому, змішаному та сильному відмінюванні.',
    ruleSummary:
      'Коли прикметник стоїть перед іменником, він отримує закінчення залежно від роду, числа, відмінка та слова перед ним. Слабке відмінювання діє після der/die/das/die та dieser/jeder/welcher. Змішане — після ein/kein та присвійних займенників (mein, dein, sein тощо). Сильне — коли слова-показника перед прикметником немає (або стоїть числівник / etwas / viele).',
    tables: [
      {
        title: '1. Слабке відмінювання (після der/die/das/die, dieser, jeder)',
        subtitle: 'У Nom. однини та Akk. жін./сер. — закінчення -e; в інших формах — -en',
        headers: ['Відмінок / Рід', 'Чоловічий (der)', 'Жіночий (die)', 'Середній (das)', 'Множина (die)'],
        rows: [
          ['Nominativ', 'der neue Wagen', 'die neue Tasche', 'das neue Buch', 'die neuen Bücher'],
          ['Akkusativ', 'den neuen Wagen', 'die neue Tasche', 'das neue Buch', 'die neuen Bücher'],
          ['Dativ', 'dem neuen Wagen', 'der neuen Tasche', 'dem neuen Buch', 'den neuen Büchern']
        ],
        example: 'Der neue Kollege kommt heute und bringt die neuen Unterlagen mit.'
      },
      {
        title: '2. Змішане відмінювання (після ein/kein/mein/dein)',
        subtitle: 'У Nom. чол./сер. та Akk. сер. прикметник показує рід (-er, -es); далі — -en',
        headers: ['Відмінок / Рід', 'Чоловічий (ein)', 'Жіночий (eine)', 'Середній (ein)', 'Множина (meine)'],
        rows: [
          ['Nominativ', 'ein guter Freund', 'eine gute Idee', 'ein gutes Buch', 'meine guten Freunde'],
          ['Akkusativ', 'einen guten Freund', 'eine gute Idee', 'ein gutes Buch', 'meine guten Freunde'],
          ['Dativ', 'einem guten Freund', 'einer guten Idee', 'einem guten Buch', 'meinen guten Freunden']
        ],
        example: 'Ich habe ein neues Handy gekauft und fahre mit meinem alten Auto.'
      },
      {
        title: '3. Сильне відмінювання (без артикля)',
        subtitle: 'Прикметник сам бере закінчення, схожі на означений артикль',
        headers: ['Відмінок / Рід', 'Чоловічий', 'Жіночий', 'Середній', 'Множина'],
        rows: [
          ['Nominativ', 'frischer Kaffee', 'kalte Milch', 'warmes Wasser', 'frische Brötchen'],
          ['Akkusativ', 'frischen Kaffee', 'kalte Milch', 'warmes Wasser', 'frische Brötchen'],
          ['Dativ', 'frischem Kaffee', 'kalter Milch', 'warmem Wasser', 'frischen Brötchen']
        ],
        example: 'Ich trinke morgens gern frischen Kaffee und esse warme Brötchen.'
      }
    ],
    ukrainianTrap:
      'Звертай увагу на Nominativ та Akkusativ після ein/kein/mein: у чоловічому роді в Akkusativ буде «einen guten Freund» (бо артикль уже має -en, тож прикметник теж отримує -en), а в Nominativ — «ein guter Freund».',
    examTip:
      'У Dativ після будь-якого артикля чи присвійного займенника (dem, der, den, einem, einer, meinem) прикметник майже завжди має закінчення -en.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильне закінчення: «Він купив нову куртку» (die Jacke, Akkusativ).',
        options: [
          'Er hat eine neue Jacke gekauft.',
          'Er hat eine neues Jacke gekauft.',
          'Er hat eine neuen Jacke gekauft.'
        ],
        answer: 'Er hat eine neue Jacke gekauft.',
        explanation: 'Die Jacke — жіночий рід, Akkusativ. Після eine прикметник отримує закінчення -e: eine neue Jacke.'
      },
      {
        type: 'fill',
        prompt: 'Впиши закінчення прикметника: «Das ist ein alt___ Haus.» (das Haus, Nominativ)',
        placeholder: 'es...',
        answer: 'es',
        explanation: 'Das Haus — середній рід, Nominativ. Після неозначеного артикля ein прикметник має закінчення -es: ein altes Haus.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Я п’ю свіжу каву» (der Kaffee, без артикля).',
        tokens: ['Ich', 'trinke', 'frischen', 'Kaffee.'],
        answer: 'Ich trinke frischen Kaffee.',
        explanation: 'Без артикля перед чоловічим родом в Akkusativ прикметник отримує сильне закінчення -en: frischen Kaffee.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Ми їдемо з нашим старим другом» (der Freund, Dativ)?',
        options: [
          'Wir fahren mit unserem alten Freund.',
          'Wir fahren mit unserem alter Freund.',
          'Wir fahren mit unserem altes Freund.'
        ],
        answer: 'Wir fahren mit unserem alten Freund.',
        explanation: 'Після mit + Dativ (unserem) у змішаному відмінюванні прикметник отримує закінчення -en: unserem alten Freund.'
      },
      {
        type: 'fill',
        prompt: 'Впиши закінчення: «Der klein___ Junge spielt im Garten.» (der Junge, Nominativ)',
        placeholder: 'e...',
        answer: 'e',
        explanation: 'Після означеного артикля der у Nominativ однини прикметник отримує закінчення -e: Der kleine Junge.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Вона написала цікавий текст» (der Text, Akkusativ).',
        options: [
          'Sie hat einen interessanten Text geschrieben.',
          'Sie hat ein interessanter Text geschrieben.',
          'Sie hat einem interessanten Text geschrieben.'
        ],
        answer: 'Sie hat einen interessanten Text geschrieben.',
        explanation: 'Der Text у чоловічому роді в Akkusativ після ein отримує einen interessanten Text.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Вона п’є холодну воду» (das Wasser, без артикля, Akkusativ).',
        tokens: ['Sie', 'trinkt', 'kaltes', 'Wasser.'],
        answer: 'Sie trinkt kaltes Wasser.',
        explanation: 'Без артикля перед середнім родом в Akkusativ прикметник отримує закінчення -es: kaltes Wasser.'
      }
    ]
  },

  {
    id: 'a2_12_komparation_partikeln',
    level: 'A2',
    order: 12,
    isFree: false,
    title: 'Ступені порівняння та модальні частки',
    germanTitle: 'Komparation, Vergleichssätze & Modalpartikeln',
    goal: 'Утворювати вищий і найвищий ступені порівняння з винятками та доречно вживати прислівники й частки (deshalb, trotzdem, doch, mal).',
    ruleSummary:
      'Вищий ступінь (Komparativ) утворюється за допомогою -er (часто з умлаутом односкладових голосних a/o/u: alt → älter), а «ніж» при порівнянні передається словом als (рівність «такий самий... як» — через so ... wie). Найвищий ступінь (Superlativ) має форму am ... -(e)sten або вживається перед іменником з артиклем. Модальні частки та прислівники (doch, mal, eigentlich, sowieso, deshalb, trotzdem) роблять мовлення живим і зв’язним.',
    tables: [
      {
        title: '1. Нерегулярні ступені порівняння та часті винятки',
        subtitle: 'Ці форми варто запам’ятати напам’ять',
        headers: ['Початкова форма', 'Вищий ступінь (Komparativ)', 'Найвищий ступінь (Superlativ)'],
        rows: [
          ['gut (добрий / добре)', 'besser', 'am besten'],
          ['gern (охоче)', 'lieber', 'am liebsten'],
          ['viel (багато)', 'mehr', 'am meisten'],
          ['hoch (високий)', 'höher', 'am höchsten'],
          ['nah (близький)', 'näher', 'am nächsten']
        ],
        example: 'Ich trinke lieber Tee als Kaffee, aber Wasser schmeckt mir am besten.'
      },
      {
        title: '2. Порівняння: більший, ніж (als) vs такий самий, як (so ... wie)',
        subtitle: 'Як будувати порівняльні звороти',
        headers: ['Тип порівняння', 'Конструкція', 'Приклад'],
        rows: [
          ['Нерівність (більше/менше, ніж)', 'Komparativ + als', 'Berlin ist größer als München.'],
          ['Рівність (такий самий, як)', 'so + прикметник/прислівник + wie', 'Der Zug ist so schnell wie das Auto.']
        ],
        example: 'Meine Wohnung ist größer als deine, aber genauso hell.'
      },
      {
        title: '3. Зв’язки та модальні частки: deshalb, trotzdem, doch, mal',
        subtitle: 'Зверни увагу на порядок слів після deshalb і trotzdem (дієслово — на 2-му місці)',
        headers: ['Слово', 'Значення / Функція', 'Приклад'],
        rows: [
          ['deshalb / darum', 'тому (наслідок)', 'Es regnet. Deshalb bleiben wir zu Hause.'],
          ['trotzdem', 'попри це (протиставлення)', 'Es regnet. Trotzdem gehen wir spazieren.'],
          ['doch / mal', 'м’яке спонукання або підбадьорення', 'Komm doch mal kurz her!'],
          ['eigentlich', 'власне кажучи / насправді', 'Eigentlich wollte ich früher gehen.']
        ],
        example: 'Schau doch mal in das Buch! — Trotzdem habe ich wenig Zeit.'
      }
    ],
    ukrainianTrap:
      'Після вищого ступеня порівняння вживається «als» («більший, ніж» — größer als), а не «wie». А прикметник «hoch» у вищому ступені стає «höher» (без «c» перед «h»).',
    examTip:
      'Коли речення починається з Deshalb або Trotzdem, дієвідмінне дієслово йде одразу після цього слова («Deshalb fahre ich...», «Trotzdem komme ich...»).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний ступінь порівняння: «Найкраще я готую ввечері».',
        options: [
          'Am besten koche ich am Abend.',
          'Am gutesten koche ich am Abend.',
          'Am mehrsten koche ich am Abend.'
        ],
        answer: 'Am besten koche ich am Abend.',
        explanation: 'Gut має нерегулярні форми: gut → besser → am besten.'
      },
      {
        type: 'fill',
        prompt: 'Впиши порівняльне слово: «Meine Wohnung ist größer ___ deine.»',
        placeholder: 'als / wie...',
        answer: 'als',
        explanation: 'Після вищого ступеня порівняння (größer) вживається сполучник als («ніж»).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Попри дощ, ми пішли гуляти».',
        tokens: ['Trotzdem', 'sind', 'wir', 'spazieren', 'gegangen.'],
        answer: 'Trotzdem sind wir spazieren gegangen.',
        explanation: 'Trotzdem на 1-му місці вимагає дієслова (sind) одразу на 2-му місці.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Я охочіше п’ю воду, ніж сік» (gern)?',
        options: [
          'Ich trinke lieber Wasser als Saft.',
          'Ich trinke gerner Wasser als Saft.',
          'Ich trinke mehr gern Wasser als Saft.'
        ],
        answer: 'Ich trinke lieber Wasser als Saft.',
        explanation: 'Порівняльний ступінь від gern — lieber («охочіше»).'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму від hoch: «Der Turm ist ___ als das Haus.»',
        placeholder: 'höher...',
        answer: 'höher',
        explanation: 'Вищий ступінь від hoch — höher.'
      },
      {
        type: 'choice',
        prompt: 'Обери речення зі значенням рівності: «Цей готель такий самий дорогий, як і той».',
        options: [
          'Dieses Hotel ist so teuer wie jenes.',
          'Dieses Hotel ist so teuer als jenes.',
          'Dieses Hotel ist teurer wie jenes.'
        ],
        answer: 'Dieses Hotel ist so teuer wie jenes.',
        explanation: 'Рівність («такий самий ..., як») передається конструкцією so + прикметник + wie.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Тому ми сьогодні залишаємося вдома» (deshalb).',
        tokens: ['Deshalb', 'bleiben', 'wir', 'heute', 'zu', 'Hause.'],
        answer: 'Deshalb bleiben wir heute zu Hause.',
        explanation: 'Після deshalb на 1-й позиції дієслово bleiben стоїть одразу на 2-й позиції.'
      }
    ]
  },

  {
    id: 'a2_13_nebensaetze_konjunktionen',
    level: 'A2',
    order: 13,
    isFree: false,
    title: 'Складнопідрядні речення та сполучники',
    germanTitle: 'Nebensätze mit weil, da, wenn, als, obwohl, dass & ob',
    goal: 'Правильно будувати підрядні речення з дієсловом у кінці та розрізняти сполучники часу, причини, допусту й непрямих питань.',
    ruleSummary:
      'У складнопідрядному реченні після сполучників weil, da (причина), wenn, als, bevor, nachdem, solange, sobald (час/умова), obwohl (допусту), dass (зміст) та ob (непряме запитання «чи») дієвідмінне дієслово переходить у самий кінець підрядного речення. Якщо підрядне речення стоїть перед головним, вони розділяються комою, а головне речення починається одразу з дієслова.',
    tables: [
      {
        title: '1. Причина та допусту: weil, da, obwohl',
        subtitle: 'У всіх підрядних реченнях дієвідмінне дієслово стоїть у самому кінці',
        headers: ['Сполучник', 'Значення', 'Приклад'],
        rows: [
          ['weil', 'тому що (причина)', 'Ich bleibe zu Hause, weil ich krank bin.'],
          ['da', 'оскільки / оскільки вже відомо (причина)', 'Da wir keine Zeit haben, fahren wir mit dem Taxi.'],
          ['obwohl', 'хоча (допусту / протиріччя)', 'Obwohl es regnet, gehen wir spazieren.']
        ],
        example: 'Obwohl er müde ist, arbeitet er noch eine Stunde.'
      },
      {
        title: '2. Час та умова: wenn vs als, bevor, nachdem, sobald, solange',
        subtitle: 'Головна відмінність: wenn (теперішнє/майбутнє/умова/повторення) vs als (минуле)',
        headers: ['Сполучник', 'Коли вживається', 'Приклад'],
        rows: [
          ['wenn', 'умова («якщо») або теперішній/майбутній час («коли»)', 'Wenn ich Zeit habe, rufe ich dich an.'],
          ['als', 'одноразова подія або період у минулому («коли»)', 'Als ich ein Kind war, lebte ich in Lwiw.'],
          ['bevor', 'перш ніж / до того як', 'Bevor wir gehen, trinken wir einen Kaffee.'],
          ['nachdem / sobald / solange', 'після того як / як тільки / поки', 'Sobald er ankommt, schreibt er eine Nachricht.']
        ],
        example: 'Als ich in Berlin wohnte, besuchte ich viele Museen.'
      },
      {
        title: '3. Зміст та непрямі запитання: dass та ob',
        subtitle: 'Як передавати твердження та запитання «чи» в складному реченні',
        headers: ['Сполучник', 'Функція', 'Приклад'],
        rows: [
          ['dass', 'приєднує підрядне речення змісту («що»)', 'Ich hoffe, dass du gut angekommen bist.'],
          ['ob', 'непряме запитання без питального слова («чи»)', 'Ich weiß nicht, ob er heute Zeit hat.']
        ],
        example: 'Kannst du mir sagen, ob der Zug pünktlich abfährt?'
      }
    ],
    ukrainianTrap:
      'Для минулого часу не кажи «Wenn ich gestern kam» — для конкретних подій чи періодів у минулому вживають «als» («Als ich gestern ankam...»). А «wenn» вживається для умов або теперішнього/майбутнього часу.',
    examTip:
      'Якщо дієслово в підрядному реченні має відокремлюваний префікс (наприклад, ankommen), воно пишеться разом у кінці: «...weil der Zug pünktlich ankommt».',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний сполучник часу: «Коли я був маленьким, я жив у селі».',
        options: [
          'Als ich klein war, lebte ich auf dem Dorf.',
          'Wenn ich klein war, lebte ich auf dem Dorf.',
          'Dass ich klein war, lebte ich auf dem Dorf.'
        ],
        answer: 'Als ich klein war, lebte ich auf dem Dorf.',
        explanation: 'Для минулого періоду чи події в минулому використовується сполучник als.'
      },
      {
        type: 'fill',
        prompt: 'Впиши сполучник допусту: «___ es sehr kalt ist, geht er ohne Mütze.»',
        placeholder: 'Obwohl...',
        answer: 'Obwohl',
        explanation: 'Obwohl («хоча») вводить підрядне речення з дієсловом у кінці (ist).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Я не знаю, чи прийде вона сьогодні».',
        tokens: ['Ich', 'weiß', 'nicht,', 'ob', 'sie', 'heute', 'kommt.'],
        answer: 'Ich weiß nicht, ob sie heute kommt.',
        explanation: 'Непряме запитання без питального слова починається з ob, а дієслово kommt стоїть у кінці.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно побудувати речення з weil («тому що я маю час»)?',
        options: [
          'Ich helfe dir gern, weil ich Zeit habe.',
          'Ich helfe dir gern, weil ich habe Zeit.',
          'Ich helfe dir gern, weil habe ich Zeit.'
        ],
        answer: 'Ich helfe dir gern, weil ich Zeit habe.',
        explanation: 'Після weil дієвідмінне дієслово habe стоїть у самому кінці підрядного речення.'
      },
      {
        type: 'fill',
        prompt: 'Впиши сполучник змісту: «Er sagt, ___ er morgen später kommt.»',
        placeholder: 'dass...',
        answer: 'dass',
        explanation: 'Сполучник dass приєднує підрядне речення змісту, дієслово kommt — у кінці.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильне речення з bevor: «Перш ніж вийти, зачини вікно».',
        options: [
          'Bevor du gehst, mach bitte das Fenster zu.',
          'Bevor du gehst, du machst bitte das Fenster zu.',
          'Bevor gehst du, mach bitte das Fenster zu.'
        ],
        answer: 'Bevor du gehst, mach bitte das Fenster zu.',
        explanation: 'У підрядному реченні з bevor дієслово gehst стоїть у кінці, а головне речення починається з дієслова mach.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Оскільки ми поспішаємо, ми їдемо на таксі» (da).',
        tokens: ['Da', 'wir', 'es', 'eilig', 'haben,', 'fahren', 'wir', 'Taxi.'],
        answer: 'Da wir es eilig haben, fahren wir Taxi.',
        explanation: 'У підрядному реченні з da дієслово haben стоїть у кінці, а головне починається з дієслова fahren.'
      }
    ]
  },

  {
    id: 'a2_14_relativsaetze_wortbildung',
    level: 'A2',
    order: 14,
    isFree: false,
    title: 'Відносні речення, парні сполучники та словотвір',
    germanTitle: 'Relativsätze, zweiteilige Konjunktionen & Wortbildung',
    goal: 'Будувати відносні речення з der/die/das, вживати парні сполучники та розпізнавати рід іменників за суфіксами й субстантивацією.',
    ruleSummary:
      'Відносне речення пояснює іменник перед ним і починається з відносного займенника (der/die/das/die), рід і число якого беруться від цього іменника, а відмінок — від ролі в самому підрядному реченні (дієслово — у кінці). Двоскладні сполучники (nicht nur ... sondern auch, entweder ... oder, weder ... noch, zwar ... aber) поєднують однорідні елементи або речення. У словотворі субстантивовані інфінітиви та зменшувальні на -chen/-lein завжди мають рід das, а суфікси -ung, -heit, -keit — рід die.',
    tables: [
      {
        title: '1. Відносні займенники у Nominativ та Akkusativ',
        subtitle: 'Рід береться від іменника, відмінок — від дієслова в самому відносному реченні',
        headers: ['Рід / Число', 'Nominativ', 'Akkusativ', 'Приклад'],
        rows: [
          ['Чоловічий (der)', 'der', 'den', 'Das ist der Kollege, den ich gestern traf.'],
          ['Жіночий (die)', 'die', 'die', 'Das ist die Frau, die Deutsch unterrichtet.'],
          ['Середній (das)', 'das', 'das', 'Das ist das Buch, das ich gerade lese.'],
          ['Множина (die)', 'die', 'die', 'Das sind die Freunde, die mich besuchen.']
        ],
        example: 'Das ist das Buch, das ich sehr gern lese.'
      },
      {
        title: '2. Двоскладні (парні) сполучники',
        subtitle: 'Стійкі пари слів для поєднання ідей і протиставлень',
        headers: ['Пара сполучників', 'Значення', 'Приклад'],
        rows: [
          ['nicht nur ..., sondern auch ...', 'не лише ..., а й ...', 'Er spricht nicht nur Deutsch, sondern auch Englisch.'],
          ['entweder ... oder ...', 'або ..., або ...', 'Wir trinken entweder Kaffee oder Tee.'],
          ['weder ... noch ...', 'ні ..., ні ...', 'Sie trinkt weder Kaffee noch Alkohol.'],
          ['zwar ..., aber ...', 'хоча (з одного боку) ..., але ...', 'Das Zimmer ist zwar klein, aber sehr gemütlich.']
        ],
        example: 'Ich habe weder Zeit noch Lust auf Streit.'
      },
      {
        title: '3. Словотвір: суфікси та субстантивація інфінітивів',
        subtitle: 'Надійні підказки для визначення роду іменника',
        headers: ['Модель / Суфікс', 'Артикль', 'Приклади'],
        rows: [
          ['-ung, -heit, -keit', 'завжди die (жін. рід)', 'die Wohnung, die Gesundheit, die Möglichkeit'],
          ['-chen, -lein', 'завжди das (сер. рід)', 'das Mädchen, das Brötchen, das Büchlein'],
          ['Субстантивований інфінітив', 'завжди das (сер. рід)', 'das Lesen, das Lernen, das Schwimmen']
        ],
        example: 'Das Lernen macht Spaß, und die Anmeldung ist schnell erledigt.'
      }
    ],
    ukrainianTrap:
      'У відносному реченні відмінок займенника залежить від дієслова всередині підрядного речення, а не від головного: «Das ist der Mann, den (Akk) ich sehe». І всі інфінітиви, що стали іменниками, мають артикль «das» (das Essen, das Reisen).',
    examTip:
      'Якщо бачиш суфікси -ung, -heit, -keit — став артикль die; якщо слово з великої літери утворилося від дієслова (das Lernen) або має -chen — сміливо обирай das.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний відносний займенник: «Це книга, яку я зараз читаю» (das Buch, Akkusativ).',
        options: [
          'Das ist das Buch, das ich gerade lese.',
          'Das ist das Buch, der ich gerade lese.',
          'Das ist das Buch, dem ich gerade lese.'
        ],
        answer: 'Das ist das Buch, das ich gerade lese.',
        explanation: 'Das Buch — середній рід, у відносному реченні в Akkusativ форма також das, дієслово lese — у кінці.'
      },
      {
        type: 'fill',
        prompt: 'Впиши артикль субстантивованого дієслова: «___ Schwimmen ist gesund.»',
        placeholder: 'Das...',
        answer: 'Das',
        explanation: 'Усі іменники, утворені від інфінітивів дієслів, мають середній рід: das Schwimmen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Він не п’є ні кави, ні чаю».',
        tokens: ['Er', 'trinkt', 'weder', 'Kaffee', 'noch', 'Tee.'],
        answer: 'Er trinkt weder Kaffee noch Tee.',
        explanation: 'Двоскладний сполучник «ні ..., ні ...» у німецькій — це weder ... noch ...'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Вона володіє не лише німецькою, а й іспанською»?',
        options: [
          'Sie spricht nicht nur Deutsch, sondern auch Spanisch.',
          'Sie spricht nicht nur Deutsch, aber auch Spanisch.',
          'Sie spricht weder Deutsch, sondern auch Spanisch.'
        ],
        answer: 'Sie spricht nicht nur Deutsch, sondern auch Spanisch.',
        explanation: '«Не лише ..., а й ...» передається парою nicht nur ..., sondern auch ...'
      },
      {
        type: 'fill',
        prompt: 'Впиши артикль іменника на -keit: «___ Möglichkeit ist super.»',
        placeholder: 'Die...',
        answer: 'Die',
        explanation: 'Іменники із суфіксом -keit завжди мають жіночий рід: die Möglichkeit.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний відносний займенник: «Ось колега, якого я вчора зустрів» (der Kollege, Akkusativ).',
        options: [
          'Hier ist der Kollege, den ich gestern getroffen habe.',
          'Hier ist der Kollege, der ich gestern getroffen habe.',
          'Hier ist der Kollege, dem ich gestern getroffen habe.'
        ],
        answer: 'Hier ist der Kollege, den ich gestern getroffen habe.',
        explanation: 'Treffen вимагає Akkusativ; чоловічий рід у відносному реченні в Akkusativ — den.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Ми п’ємо або каву, або чай» (entweder ... oder).',
        tokens: ['Wir', 'trinken', 'entweder', 'Kaffee', 'oder', 'Tee.'],
        answer: 'Wir trinken entweder Kaffee oder Tee.',
        explanation: 'Вибір між двома варіантами передається парою entweder ... oder ...'
      }
    ]
  },

  {
    id: 'a2_final_exam',
    level: 'A2',
    order: 15,
    isFree: false,
    isFinalExam: true,
    title: 'Фінальний іспит рівня A2',
    germanTitle: 'Abschlusstest A2 (Alle Themen & Fehler-Training)',
    goal: 'Перевірити засвоєння ключових тем A2 у змішаному тесті та автоматично закріпити теми, у яких виникли помилки.',
    ruleSummary:
      'Цей іспит перевіряє ключові граматичні теми рівня A2: прийменники з Genitiv, n-Deklination, Präteritum та Perfekt, Futur I і модальні відтінки, Konjunktiv II, керування з прийменниками, пасив, інфінітивні звороти та складнопідрядні речення. Якщо ти помилишся в завданні з певної теми, система автоматично додасть 2 додаткові вправи на закріплення цієї теми в кінець іспиту.',
    tables: [
      {
        title: 'Правила проходження фінального іспиту A2',
        subtitle: 'Коротко про формат, бали та автоматичне закріплення помилок',
        headers: ['Параметр', 'Умова'],
        rows: [
          ['Кількість завдань', '10 змішаних завдань із ключових тем A2'],
          ['Авто-закріплення', '+2 додаткові вправи з теми в кінець тесту при кожній помилці'],
          ['Прохідний поріг', 'від 70% правильних відповідей → «Засвоєно ✓» + 75 🪙'],
          ['Нагорода за відповідь', '+10 XP та +10 🪙 за кожну правильну відповідь']
        ],
        example: 'Für die erfolgreiche Prüfung sind mindestens 70% nötig.'
      }
    ],
    ukrainianTrap:
      'Не поспішай: уважно читай, який час або відмінок вимагає дієслово чи прийменник, і перевіряй позицію дієслова в головному та підрядному реченнях.',
    examTip:
      'Якщо якась тема з A2 ще здається непевною, перед іспитом відкрий відповідний урок і переглянь таблиці — це допоможе швидко згадати потрібну форму.',
    exercises: [
      {
        type: 'choice',
        sourceLessonId: 'a2_1_kasus_genitiv',
        topicTag: 'Прийменники з Genitiv',
        prompt: 'Обери правильний варіант: «Через погану погоду ми не їдемо в парк».',
        options: [
          'Wegen des schlechten Wetters fahren wir nicht in den Park.',
          'Wegen dem schlechten Wetter fahren wir nicht in den Park.',
          'Wegen den schlechten Wetter fahren wir nicht in den Park.'
        ],
        answer: 'Wegen des schlechten Wetters fahren wir nicht in den Park.',
        explanation: 'Wegen вимагає Genitiv: des schlechten Wetters.'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_3_n_deklination',
        topicTag: 'Слабке відмінювання (n-Deklination)',
        prompt: 'Обери правильний варіант: «Я добре знаю цього колегу».',
        options: [
          'Ich kenne diesen Kollegen gut.',
          'Ich kenne dieser Kollege gut.',
          'Ich kenne diesem Kollege gut.'
        ],
        answer: 'Ich kenne diesen Kollegen gut.',
        explanation: 'Der Kollege належить до n-Deklination, в Akkusativ однини → diesen Kollegen.'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_4_praeteritum',
        topicTag: 'Минулий час Präteritum',
        prompt: 'Обери правильну форму: «Учора я мусив довго працювати».',
        options: [
          'Gestern musste ich lange arbeiten.',
          'Gestern müsste ich lange arbeiten.',
          'Gestern muss ich lange arbeiten.'
        ],
        answer: 'Gestern musste ich lange arbeiten.',
        explanation: 'У Präteritum модальні дієслова не мають умлаута: müssen → musste.'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_5_perfekt_plusquamperfekt',
        topicTag: 'Складний Perfekt та Plusquamperfekt',
        prompt: 'Обери правильний Perfekt: «Він вчасно відправив листа» (abschicken).',
        options: [
          'Er hat den Brief pünktlich abgeschickt.',
          'Er hat den Brief pünktlich geabschickt.',
          'Er ist den Brief pünktlich abgeschickt.'
        ],
        answer: 'Er hat den Brief pünktlich abgeschickt.',
        explanation: 'Abschicken — відокремлюваний префікс ab-, тому ge- стоїть усередині: abgeschickt.'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_6_futur1_modalverben',
        topicTag: 'Futur I та модальні відтінки',
        prompt: 'Як сказати: «Тобі не обов’язково приходити рано» (немає потреби)?',
        options: [
          'Du musst nicht früh kommen.',
          'Du darfst nicht früh kommen.',
          'Du sollst nicht früh kommen.'
        ],
        answer: 'Du musst nicht früh kommen.',
        explanation: 'Відсутність обов’язку — nicht müssen, заборона — nicht dürfen.'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_7_konjunktiv_2',
        topicTag: 'Умовний спосіб Konjunktiv II',
        prompt: 'Обери ввічливе прохання: «Чи не міг би ти передати мені сіль?»',
        options: [
          'Könntest du mir bitte das Salz geben?',
          'Kannst du mir bitte das Salz geben?',
          'Konntest du mir bitte das Salz geben?'
        ],
        answer: 'Könntest du mir bitte das Salz geben?',
        explanation: 'Для ввічливого прохання вживається форма Konjunktiv II — könntest.'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_8_reflexiv_praepositionen_da_wo',
        topicTag: 'Зворотні дієслова та керування',
        prompt: 'Обери правильний варіант: «Я добре запам’ятовую нові слова» (sich etwas merken).',
        options: [
          'Ich merke mir neue Wörter gut.',
          'Ich merke mich neue Wörter gut.',
          'Ich erinnere mir neue Wörter gut.'
        ],
        answer: 'Ich merke mir neue Wörter gut.',
        explanation: 'При наявності додатка в Akkusativ (neue Wörter) зворотний займенник стоїть у Dativ — mir.'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_9_passiv_grundlagen',
        topicTag: 'Пасивний стан (Vorgangspassiv)',
        prompt: 'Обери правильний пасив у Präsens: «Тут приймають картки».',
        options: [
          'Hier werden Kreditkarten akzeptiert.',
          'Hier sind Kreditkarten akzeptiert.',
          'Hier werden Kreditkarten akzeptieren.'
        ],
        answer: 'Hier werden Kreditkarten akzeptiert.',
        explanation: 'Пасив у Präsens утворюється з werden + Partizip II (akzeptiert).'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_10_infinitiv_lassen',
        topicTag: 'Інфінітивні звороти та lassen',
        prompt: 'Обери правильний варіант: «Він щодня бігає, щоб бути у формі».',
        options: [
          'Er läuft jeden Tag, um fit zu bleiben.',
          'Er läuft jeden Tag, um fit bleiben.',
          'Er läuft jeden Tag, ohne fit zu bleiben.'
        ],
        answer: 'Er läuft jeden Tag, um fit zu bleiben.',
        explanation: 'Мета дії виражається зворотом um ... zu + Infinitiv.'
      },
      {
        type: 'choice',
        sourceLessonId: 'a2_13_nebensaetze_konjunktionen',
        topicTag: 'Складнопідрядні речення',
        prompt: 'Як правильно побудувати речення з weil («тому що я маю час»)?',
        options: [
          'Ich helfe dir gern, weil ich Zeit habe.',
          'Ich helfe dir gern, weil ich habe Zeit.',
          'Ich helfe dir gern, weil habe ich Zeit.'
        ],
        answer: 'Ich helfe dir gern, weil ich Zeit habe.',
        explanation: 'У підрядному реченні з weil дієвідмінне дієслово habe стоїть у самому кінці.'
      }
    ]
  }
];
