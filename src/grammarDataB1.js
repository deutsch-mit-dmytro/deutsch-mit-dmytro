export const GRAMMAR_LESSONS_B1 = [
  {
    id: 'b1_1_kasus_genitiv_ndekl',
    level: 'B1',
    order: 1,
    isFree: true,
    title: 'Система 4 відмінків, розширений Genitiv та n-Deklination',
    germanTitle: 'Kasus-System, Genitiv-Präpositionen & n-Deklination',
    goal: 'Упевнено володіти всіма чотирма відмінками, вживати розширені прийменники з Genitiv та безпомилково відмінювати іменники n-Deklination.',
    ruleSummary:
      'На рівні B1 система відмінків працює в складніших конструкціях: Genitiv використовується не лише для належності чи після wegen, trotz, während, statt, а й після innerhalb (у межах), außerhalb (поза межами) та aufgrund (на підставі / через). Також активізується слабке відмінювання іменників (n-Deklination): особи чоловічого роду та деякі тварини й терміни отримують закінчення -n або -en у всіх відмінках, крім Nominativ однини.',
    tables: [
      {
        title: '1. Розширені прийменники з Genitiv (B1)',
        subtitle: 'Додаємо innerhalb, außerhalb та aufgrund до базової четвірки A2',
        headers: ['Прийменник', 'Переклад', 'Чол. / Сер. рід', 'Жін. рід / Множина'],
        rows: [
          ['aufgrund', 'на підставі, через', 'aufgrund des Fehlers', 'aufgrund der Situation'],
          ['innerhalb', 'у межах, протягом (часу/простору)', 'innerhalb eines Monats', 'innerhalb der Stadt / der Grenzen'],
          ['außerhalb', 'поза межами, за межами', 'außerhalb des Zentrums', 'außerhalb der Arbeitszeit'],
          ['wegen / trotz / während / statt', 'через / попри / під час / замість', 'trotz des Regens', 'während der Ferien']
        ],
        example: 'Aufgrund des starken Verkehrs wohnen viele Leute außerhalb des Zentrums.'
      },
      {
        title: '2. Слабке відмінювання (n-Deklination): люди, тварини, терміни',
        subtitle: 'Закінчення -(e)n у Akkusativ, Dativ, Genitiv однини та в множині',
        headers: ['Група слів', 'Nom. однина', 'Akk. / Dat. однина', 'Gen. однина / Множина'],
        rows: [
          ['Особи на -e (Kollege, Zeuge, Kunde)', 'der Zeuge (свідок)', 'den / dem Zeugen', 'des Zeugen / die Zeugen'],
          ['Особи на приголосний (Präsident, Student, Nachbar)', 'der Präsident', 'den / dem Präsidenten', 'des Präsidenten / die Präsidenten'],
          ['Тварини (Elefant, Bär, Löwe)', 'der Elefant / der Bär', 'den / dem Elefanten / Bären', 'des Elefanten / die Bären'],
          ['Винятки (Herr, Name, Herz)', 'der Herr / das Herz', 'den / dem Herrn | das / dem Herzen', 'des Herrn | des Herzens']
        ],
        example: 'Die Polizei befragt den Zeugen und hilft dem Nachbarn.'
      },
      {
        title: '3. Зведена таблиця всіх 4 відмінків (означений / неозначений артикль)',
        subtitle: 'Швидкий орієнтир для побудови складних речень B1',
        headers: ['Рід / Число', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
        rows: [
          ['Чоловічий', 'der / ein', 'den / einen', 'dem / einem', 'des / eines (+ -(e)s)'],
          ['Жіночий', 'die / eine', 'die / eine', 'der / einer', 'der / einer'],
          ['Середній', 'das / ein', 'das / ein', 'dem / einem', 'des / eines (+ -(e)s)'],
          ['Множина', 'die / keine', 'die / keine', 'den / keinen (+ -n)', 'der / keiner']
        ],
        example: 'Innerhalb einer Woche hat der Kunde den Vertrag des Präsidenten unterschrieben.'
      }
    ],
    ukrainianTrap:
      'Слова der Zeuge (свідок), der Präsident (президент), der Elefant (слон) і der Bär (ведмідь) у непрямих відмінках обов’язково отримують -n/-en («Ich sehe den Elefanten», «Wir sprechen mit dem Präsidenten»). А після innerhalb/außerhalb/aufgrund у письмовій нормі ставимо Genitiv.',
    examTip:
      'У завданнях B1 Sprachbausteine часто перевіряють закінчення -(e)n у слів n-Deklination після дієслів і прийменників (mit dem Kollegen, für den Kunden, die Rede des Präsidenten).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «На підставі поганої погоди рейс скасували» (das Wetter).',
        options: [
          'Aufgrund des schlechten Wetters wurde der Flug abgesagt.',
          'Aufgrund dem schlechten Wetter wurde der Flug abgesagt.',
          'Aufgrund den schlechten Wetter wurde der Flug abgesagt.'
        ],
        answer: 'Aufgrund des schlechten Wetters wurde der Flug abgesagt.',
        explanation: 'Прийменник aufgrund вимагає Genitiv: das Wetter → des schlechten Wetters.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму іменника n-Deklination: «Die Polizei hat den ___ lange befragt.» (der Zeuge — свідок, Akkusativ)',
        placeholder: 'Zeugen...',
        answer: 'Zeugen',
        explanation: 'Der Zeuge належить до слабкого відмінювання; в Akkusativ однини він отримує закінчення -n: den Zeugen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «У межах одного тижня ми надішлемо відповідь» (eine Woche, Genitiv).',
        tokens: ['Innerhalb', 'einer', 'Woche', 'schicken', 'wir', 'die', 'Antwort.'],
        answer: 'Innerhalb einer Woche schicken wir die Antwort.',
        explanation: 'Innerhalb + Genitiv жіночого роду (eine Woche → einer Woche) стоїть на 1-му місці, далі дієслово schicken.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «У зоопарку діти годують слона» (der Elefant, Akkusativ)?',
        options: [
          'Im Zoo füttern die Kinder den Elefanten.',
          'Im Zoo füttern die Kinder den Elefant.',
          'Im Zoo füttern die Kinder dem Elefant.'
        ],
        answer: 'Im Zoo füttern die Kinder den Elefanten.',
        explanation: 'Der Elefant належить до n-Deklination, тому в Akkusativ однини має форму den Elefanten.'
      },
      {
        type: 'fill',
        prompt: 'Впиши артикль у Genitiv: «Sie wohnt außerhalb ___ Stadt.» (die Stadt)',
        placeholder: 'der / des...',
        answer: 'der',
        explanation: 'Außerhalb вимагає Genitiv; жіночий рід die Stadt у Genitiv має артикль der.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Промова президента була дуже переконливою» (der Präsident, Genitiv).',
        options: [
          'Die Rede des Präsidenten war sehr überzeugend.',
          'Die Rede des Präsident war sehr überzeugend.',
          'Die Rede dem Präsidenten war sehr überzeugend.'
        ],
        answer: 'Die Rede des Präsidenten war sehr überzeugend.',
        explanation: 'Der Präsident належить до n-Deklination, у Genitiv однини має форму des Präsidenten.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Попри великий стрес, він допоміг своєму колезі» (der Stress, der Kollege).',
        tokens: ['Trotz', 'des', 'großen', 'Stresses', 'half', 'er', 'seinem', 'Kollegen.'],
        answer: 'Trotz des großen Stresses half er seinem Kollegen.',
        explanation: 'Trotz + Genitiv (des großen Stresses), а helfen вимагає Dativ + n-Deklination (seinem Kollegen).'
      }
    ]
  },

  {
    id: 'b1_2_nominalisierung_indefinita',
    level: 'B1',
    order: 2,
    isFree: false,
    title: 'Субстантивація та розширені займенники',
    germanTitle: 'Nominalisierung von Adjektiven/Partizipien & Indefinitpronomen',
    goal: 'Правильно відмінювати субстантивовані прикметники та дієприкметники (der Deutsche, etwas Neues, der Reisende) і вживати beide, sämtliche, einzelne, mancher, irgend-.',
    ruleSummary:
      'Прикметники та дієприкметники можуть переходити в розряд іменників (пишуться з великої літери): der/die Deutsche (німець/німкеня), der/die Angestellte (службовець), der/die Reisende (подорожній), das Wichtigste (найважливіше), etwas Neues (щось нове). Вони відмінюються ТОЧНО за правилами прикметників (залежно від артикля перед ними!). Також на B1 активно вживаються займенники beide, sämtliche, einzelne, mancher та слова з irgend-.',
    tables: [
      {
        title: '1. Субстантивовані особи (der/die Deutsche, Angestellte, Reisende)',
        subtitle: 'Закінчення змінюються як у звичайного прикметника після der/die чи ein/eine!',
        headers: ['Відмінок', 'З означеним артиклем (чол. / жін.)', 'З неозначеним артиклем (чол. / жін.)', 'Множина (означ. / без арт.)'],
        rows: [
          ['Nominativ', 'der Deutsche / die Deutsche', 'ein Deutscher / eine Deutsche', 'die Deutschen / Deutsche'],
          ['Akkusativ', 'den Deutschen / die Deutsche', 'einen Deutschen / eine Deutsche', 'die Deutschen / Deutsche'],
          ['Dativ', 'dem Deutschen / der Deutschen', 'einem Deutschen / einer Deutschen', 'den Deutschen / Deutschen'],
          ['Genitiv', 'des Deutschen / der Deutschen', 'eines Deutschen / einer Deutschen', 'der Deutschen / Deutscher']
        ],
        example: 'Ein Angestellter hilft der Reisenden am Schalter.'
      },
      {
        title: '2. Абстрактні поняття: das Wichtigste, etwas Neues, nichts Gutes',
        subtitle: 'Пишуться з великої літери; після etwas/nichts/viel/wenig закінчення сильне (-es)',
        headers: ['Конструкція', 'Відмінювання', 'Приклад'],
        rows: [
          ['das Wichtigste / das Beste', 'слабке відмінювання (як після das)', 'Das Wichtigste ist die Gesundheit.'],
          ['etwas / nichts / viel / wenig + Прикм.', 'сильне відмінювання: Nom/Akk -es, Dat -em', 'Ich wünsche dir alles Gute! / Mit etwas Glück...']
        ],
        example: 'Gibt es etwas Neues? — Nein, nichts Besonderes.'
      },
      {
        title: '3. Розширені займенники: beide, sämtliche, einzelne, mancher, irgend-',
        subtitle: 'Точні відтінки кількості та невизначеності на рівні B1',
        headers: ['Слово', 'Значення', 'Приклад'],
        rows: [
          ['beide', 'обидва / обидві (змінюється як множина)', 'Beide Vorschläge sind gut. / Wir beide kommen.'],
          ['sämtliche', 'усі без винятку (відмінюється як diese)', 'Sämtliche Unterlagen liegen bereit.'],
          ['einzelne', 'окремі, поодинокі (як прикметник)', 'Nur einzelne Teilnehmer hatten Fragen.'],
          ['mancher / manche / manches', 'дехто, деякий (як dieser)', 'Mancher Fehler lässt sich leicht vermeiden.'],
          ['irgendein / irgendetwas / irgendwann / irgendwo', 'який-небудь / що-небудь / колись / де-небудь', 'Hast du irgendwann Zeit für ein Treffen?']
        ],
        example: 'Irgendwann finden wir für beide Probleme eine Lösung.'
      }
    ],
    ukrainianTrap:
      'Багато хто забуває, що «ein Angestellter» (службовець) у Nominativ чоловічого роду має закінчення -er, але після означеного артикля «der Angestellte» — закінчення -e! Це не звичайний іменник, а субстантивований дієприкметник, тому він завжди слухається правил відмінювання прикметників.',
    examTip:
      'У листах B1 фрази «Ich wünsche dir alles Gute» (Akkusativ, сильне -e після alles) та «Gibt es etwas Neues?» трапляються постійно — запам’ятай їхні закінчення.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильну форму: «Новий службовець працює тут із понеділка» (ein Angestellter, Nominativ).',
        options: [
          'Ein neuer Angestellter arbeitet seit Montag hier.',
          'Ein neuer Angestellte arbeitet seit Montag hier.',
          'Ein neuen Angestellter arbeitet seit Montag hier.'
        ],
        answer: 'Ein neuer Angestellter arbeitet seit Montag hier.',
        explanation: 'Після неозначеного артикля ein у Nominativ чоловічого роду субстантивований дієприкметник отримує -er: ein neuer Angestellter.'
      },
      {
        type: 'fill',
        prompt: 'Впиши закінчення субстантивованого прикметника: «Hast du etwas Interessant___ erlebt?»',
        placeholder: 'es...',
        answer: 'es',
        explanation: 'Після etwas прикметник пишеться з великої літери й отримує закінчення -es: etwas Interessantes.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Найважливіше — це регулярна практика» (das Wichtigste).',
        tokens: ['Das', 'Wichtigste', 'ist', 'regelmäßige', 'Praxis.'],
        answer: 'Das Wichtigste ist regelmäßige Praxis.',
        explanation: 'Das Wichtigste — субстантивований найвищий ступінь прикметника середнього роду в Nominativ.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Я розмовляю з німкенею» (eine Deutsche, Dativ)?',
        options: [
          'Ich spreche mit einer Deutschen.',
          'Ich spreche mit einer Deutsche.',
          'Ich spreche mit eine Deutschen.'
        ],
        answer: 'Ich spreche mit einer Deutschen.',
        explanation: 'Після mit + Dativ жіночого роду (einer) прикметник/субстантивований прикметник отримує -en: einer Deutschen.'
      },
      {
        type: 'fill',
        prompt: 'Впиши слово зі значенням «колись / будь-коли»: «Wir besuchen dich ___ in Wien.»',
        placeholder: 'irgendwann...',
        answer: 'irgendwann',
        explanation: '«Колись (невизначено)» у німецькій передається словом irgendwann.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Обидва рішення є правильними» (beide).',
        options: [
          'Beide Lösungen sind richtig.',
          'Beides Lösungen sind richtig.',
          'Beiden Lösungen sind richtig.'
        ],
        answer: 'Beide Lösungen sind richtig.',
        explanation: 'Перед іменником у множині в Nominativ форма — beide: Beide Lösungen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «З деяким щастям ми знайдемо квитки» (etwas Glück, Dativ).',
        tokens: ['Mit', 'etwas', 'Glück', 'finden', 'wir', 'noch', 'Tickets.'],
        answer: 'Mit etwas Glück finden wir noch Tickets.',
        explanation: 'etwas перед незлічуваним іменником не змінюється: Mit etwas Glück.'
      }
    ]
  },

  {
    id: 'b1_3_tempora_vergangenheit_zukunft',
    level: 'B1',
    order: 3,
    isFree: false,
    title: 'Часи B1: Präteritum, Plusquamperfekt, Futur I та Futur II',
    germanTitle: 'Tempora: Präteritum, Plusquamperfekt, Futur I & Futur II',
    goal: 'Вільно володіти писемним Präteritum, будувати передісторію через Plusquamperfekt та виражати плани й припущення через Futur I і Futur II.',
    ruleSummary:
      'На рівні B1 важливо впевнено комбінувати часи: Präteritum — основний час для зв’язних розповідей, біографій і новин; Plusquamperfekt (hatte/war + Partizip II) — позначає дію, що завершилася ДО іншої минулої дії (часто з nachdem або bevor); Futur I (werden + Infinitiv) — виражає плани або припущення про теперішнє; Futur II (werden + Partizip II + haben/sein) — виражає припущення про вже завершену подію в минулому.',
    tables: [
      {
        title: '1. Präteritum сильних та мішаних дієслів у розповідях',
        subtitle: 'Мішані дієслова змінюють голосну кореня І мають закінчення -te (denken → dachte)',
        headers: ['Інфінітив', 'Präteritum (ich / er)', 'Partizip II', 'Переклад'],
        rows: [
          ['denken (мішане)', 'dachte', 'gedacht', 'думати'],
          ['bringen (мішане)', 'brachte', 'gebracht', 'приносити'],
          ['wissen (мішане)', 'wusste', 'gewusst', 'знати'],
          ['schreiben (сильне)', 'schrieb', 'geschrieben', 'писати'],
          ['bleiben (сильне)', 'blieb', 'geblieben', 'залишатися'],
          ['finden (сильне)', 'fand', 'gefunden', 'знаходити']
        ],
        example: 'Er schrieb den Bericht, brachte ihn ins Büro und blieb dort bis 18 Uhr.'
      },
      {
        title: '2. Plusquamperfekt у реченнях із nachdem та bevor',
        subtitle: 'Чітка послідовність двох минулих подій',
        headers: ['Сполучник', 'Схема часів', 'Приклад'],
        rows: [
          ['nachdem (після того як)', 'Nachdem + Plusquamperfekt, Präteritum', 'Nachdem ich das Buch gelesen hatte, gab ich es zurück.'],
          ['bevor (перш ніж)', 'Plusquamperfekt, bevor + Präteritum', 'Ich hatte alles erledigt, bevor der Chef kam.']
        ],
        example: 'Nachdem wir eingekauft hatten, kochten wir zusammen.'
      },
      {
        title: '3. Futur I та Futur II: плани й припущення',
        subtitle: 'Різниця між припущенням про теперішнє/майбутнє та припущенням про минуле',
        headers: ['Час', 'Формула', 'Значення та приклад'],
        rows: [
          ['Futur I', 'werden + ... + Infinitiv', 'План або припущення зараз: Er ist nicht da — er wird wohl krank sein.'],
          ['Futur II', 'werden + ... + Partizip II + haben/sein', 'Припущення про минуле: Er wird den Zug schon verpasst haben.']
        ],
        example: 'Sie wird die E-Mail bestimmt schon gelesen haben.'
      }
    ],
    ukrainianTrap:
      'У Futur II в кінці речення стоять одразу два дієслова: спочатку Partizip II, а в самому кінці інфінітив допоміжного дієслова haben або sein («Er wird das schon gehört haben», «Sie wird schon angekommen sein»).',
    examTip:
      'У завданнях на B1 часто зустрічається слово «wohl» або «bestimmt» разом із Futur I / Futur II — це сигнал припущення («Мабуть, він уже приїхав» → «Er wird wohl schon angekommen sein»).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний Plusquamperfekt: «Після того як вона склала іспит, вона поїхала у відпустку» (bestehen).',
        options: [
          'Nachdem sie die Prüfung bestanden hatte, fuhr sie in Urlaub.',
          'Nachdem sie die Prüfung bestand hatte, fuhr sie in Urlaub.',
          'Nachdem sie die Prüfung bestanden war, fuhr sie in Urlaub.'
        ],
        answer: 'Nachdem sie die Prüfung bestanden hatte, fuhr sie in Urlaub.',
        explanation: 'Попередня дія в минулому передається через Plusquamperfekt із haben: bestanden hatte.'
      },
      {
        type: 'fill',
        prompt: 'Впиши Präteritum мішаного дієслова wissen: «Niemand ___ die genaue Adresse.»',
        placeholder: 'wusste...',
        answer: 'wusste',
        explanation: 'Wissen у Präteritum для 3-ї особи однини має форму wusste.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення у Futur II (припущення про минуле): «Він, мабуть, уже прочитав цього листа».',
        tokens: ['Er', 'wird', 'den', 'Brief', 'schon', 'gelesen', 'haben.'],
        answer: 'Er wird den Brief schon gelesen haben.',
        explanation: 'Futur II будується за формулою: wird + ... + Partizip II (gelesen) + haben.'
      },
      {
        type: 'choice',
        prompt: 'Яка форма Präteritum правильна для дієслова bringen (вона принесла)?',
        options: [
          'Sie brachte mir einen Kaffee.',
          'Sie bringte mir einen Kaffee.',
          'Sie gebringt mir einen Kaffee.'
        ],
        answer: 'Sie brachte mir einen Kaffee.',
        explanation: 'Bringen — мішане дієслово, у Präteritum має форму brachte.'
      },
      {
        type: 'fill',
        prompt: 'Впиши допоміжне дієслово у Plusquamperfekt: «Nachdem der Zug abgefahren ___, kam er am Bahnhof an.»',
        placeholder: 'war / hatte...',
        answer: 'war',
        explanation: 'Abfahren (відправлятися) позначає рух, тому Plusquamperfekt утворюється з war: abgefahren war.'
      },
      {
        type: 'choice',
        prompt: 'Обери речення з припущенням про теперішнє (Futur I): «Де Петер? — Мабуть, він зараз працює».',
        options: [
          'Er wird jetzt wohl im Büro arbeiten.',
          'Er wird jetzt wohl im Büro gearbeitet.',
          'Er wurde jetzt wohl im Büro arbeiten.'
        ],
        answer: 'Er wird jetzt wohl im Büro arbeiten.',
        explanation: 'Припущення про теперішній момент передається через Futur I: wird + Infinitiv (arbeiten).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Він залишився вдома і написав книгу» (Präteritum: bleiben, schreiben).',
        tokens: ['Er', 'blieb', 'zu', 'Hause', 'und', 'schrieb', 'ein', 'Buch.'],
        answer: 'Er blieb zu Hause und schrieb ein Buch.',
        explanation: 'Обидва дієслова в писемній розповіді стоять у Präteritum: blieb та schrieb.'
      }
    ]
  },

  {
    id: 'b1_4_passiv_alle_formen_alternativen',
    level: 'B1',
    order: 4,
    isFree: false,
    title: 'Усі форми пасиву, Zustandspassiv та альтернативи пасиву',
    germanTitle: 'Vorgangspassiv (alle Zeiten), Zustandspassiv & Passiversatzformen',
    goal: 'Утворювати пасив у Perfekt і з модальними дієсловами, розрізняти пасив процесу й пасив стану та використовувати альтернативи пасиву.',
    ruleSummary:
      'На B1 пасив дії (Vorgangspassiv) розширюється на Perfekt (ist/sind + Partizip II + worden — без ge- у worden!) та пасив із модальними дієсловами (muss gebaut werden). Також додається пасив стану (Zustandspassiv: sein + Partizip II — результат уже завершеної дії), безособовий пасив (Es wird getanzt) та альтернативи пасиву: sich lassen + Infinitiv, прикметники на -bar і конструкція bekommen + Partizip II.',
    tables: [
      {
        title: '1. Vorgangspassiv (пасив процесу) у всіх часах і з модальними',
        subtitle: 'Зверни увагу: у Perfekt пасиву вживається «worden» (а не geworden!)',
        headers: ['Час / Конструкція', 'Формула', 'Приклад'],
        rows: [
          ['Präsens', 'wird / werden + Partizip II', 'Das Haus wird gebaut.'],
          ['Präteritum', 'wurde / wurden + Partizip II', 'Das Haus wurde gebaut.'],
          ['Perfekt', 'ist / sind + Partizip II + worden', 'Das Haus ist gebaut worden.'],
          ['З модальним дієсловом', 'Modalverb + Partizip II + werden', 'Das Haus muss gebaut werden.']
        ],
        example: 'Die Rechnung ist schon bezahlt worden, aber der Vertrag muss noch unterschrieben werden.'
      },
      {
        title: '2. Vorgangspassiv (процес) vs Zustandspassiv (стан / результат)',
        subtitle: 'Різниця між тим, що відбувається, і тим, який результат уже є',
        headers: ['Вид пасиву', 'Допоміжне дієслово', 'Приклад і значення'],
        rows: [
          ['Vorgangspassiv (процес)', 'werden + Partizip II', 'Das Fenster wird geöffnet. (Вікно зараз відчиняють.)'],
          ['Zustandspassiv (стан)', 'sein + Partizip II', 'Das Fenster ist geöffnet. (Вікно вже відчинене.)']
        ],
        example: 'Um 18 Uhr wird der Laden geschlossen; um 19 Uhr ist er geschlossen.'
      },
      {
        title: '3. Безособовий пасив та альтернативи пасиву (Passiversatz)',
        subtitle: 'Як сказати без пасиву, що щось «можна зробити» або «отримують зробленим»',
        headers: ['Конструкція', 'Значення', 'Приклад'],
        rows: [
          ['Безособовий пасив', 'Es wird + Partizip II / Обставина + wird + Partizip II', 'Es wird viel getanzt. / Hier wird nicht geraucht.'],
          ['sich lassen + Infinitiv', 'може бути зробленим / піддається дії', 'Das Problem lässt sich leicht lösen. (= kann gelöst werden)'],
          ['Прикметник на -bar', 'придатний до дії / можливий', 'Das Wasser ist trinkbar. (= kann getrunken werden)'],
          ['bekommen / kriegen + Partizip II', 'отримати щось зробленим (Rezipientenpassiv)', 'Er bekommt das Buch geschenkt.']
        ],
        example: 'Diese Aufgabe lässt sich schnell lösen und ist gut machbar.'
      }
    ],
    ukrainianTrap:
      'У Perfekt пасиву завжди стоїть «worden» без префікса ge- («Das Auto ist repariert worden»). А в безособовому пасиві слово «Es» стоїть тільки на 1-му місці: якщо на 1-ше місце поставити інше слово, «es» зникає («Es wird hier nicht geraucht» → «Hier wird nicht geraucht»).',
    examTip:
      'Перефразування «kann + Partizip II + werden» ↔ «lässt sich + Infinitiv» ↔ «ist + прикметник на -bar» — один із найулюбленіших прийомів у тесті B1 Sprachbausteine.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний Perfekt пасиву: «Лист уже відправили».',
        options: [
          'Der Brief ist schon abgeschickt worden.',
          'Der Brief ist schon abgeschickt geworden.',
          'Der Brief hat schon abgeschickt worden.'
        ],
        answer: 'Der Brief ist schon abgeschickt worden.',
        explanation: 'Perfekt пасиву утворюється за допомогою ist/sind + Partizip II + worden (без ge-).'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму інфінітива в кінці пасиву з модальним дієсловом: «Das Formular muss ausgefüllt ___.»',
        placeholder: 'werden...',
        answer: 'werden',
        explanation: 'Пасив з модальним дієсловом у теперішньому часі має рамку: muss + Partizip II + werden.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з альтернативою пасиву (sich lassen): «Цю помилку можна легко виправити».',
        tokens: ['Dieser', 'Fehler', 'lässt', 'sich', 'leicht', 'korrigieren.'],
        answer: 'Dieser Fehler lässt sich leicht korrigieren.',
        explanation: 'sich lassen + Infinitiv замінює пасив із können (kann leicht korrigiert werden).'
      },
      {
        type: 'choice',
        prompt: 'Яке речення описує СТАН (Zustandspassiv): «Магазин уже зачинений»?',
        options: [
          'Der Laden ist schon geschlossen.',
          'Der Laden wird schon geschlossen.',
          'Der Laden wurde schon geschlossen.'
        ],
        answer: 'Der Laden ist schon geschlossen.',
        explanation: 'Стан/результат дії передається через sein + Partizip II: ist geschlossen.'
      },
      {
        type: 'fill',
        prompt: 'Утвори прикметник на -bar (альтернатива пасиву): «Die Schrift ist gut ___.» (lesen → можна прочитати)',
        placeholder: 'lesbar...',
        answer: 'lesbar',
        explanation: 'Від дієслова lesen утворюється прикметник на -bar: lesbar («читабельний / той, що можна прочитати»).'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант безособового пасиву: «На святі багато танцювали».',
        options: [
          'Auf dem Fest wurde viel getanzt.',
          'Auf dem Fest wurden viel getanzt.',
          'Auf dem Fest es wurde viel getanzt.'
        ],
        answer: 'Auf dem Fest wurde viel getanzt.',
        explanation: 'Коли 1-ше місце зайняте обставиною (Auf dem Fest), формальне es опускається, а дієслово стоїть в однині: wurde.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з bekommen: «Він отримує ноутбук у подарунок» (schenken).',
        tokens: ['Er', 'bekommt', 'einen', 'Laptop', 'geschenkt.'],
        answer: 'Er bekommt einen Laptop geschenkt.',
        explanation: 'Конструкція bekommen + Akkusativ + Partizip II передає отримання результату дії.'
      }
    ]
  },
  
  {
    id: 'b1_5_konjunktiv2_vergangenheit_konjunktiv1',
    level: 'B1',
    order: 5,
    isFree: false,
    title: 'Konjunktiv II (теперішній і минулий час) та Konjunktiv I',
    germanTitle: 'Konjunktiv II (Gegenwart & Vergangenheit), als ob & Konjunktiv I',
    goal: 'Зрозуміти механіку Konjunktiv II (теперішній/минулий час, нереальні умови й порівняння з als ob) та навчитися впізнавати й базово відмінювати Konjunktiv I для непрямої мови.',
    ruleSummary:
      'У німецькій мові є два умовні способи: Konjunktiv II (уява, нереальність, ввічливість, поради) та Konjunktiv I (переказ чужих слів / непряма мова в новинах і звітах). Щоб не загубитися на B1, важливо бачити сам принцип: Konjunktiv II зазвичай утворюється від основи Präteritum (часто з умлаутом + закінчення -e) або через «würde + Infinitiv», а Konjunktiv I утворюється від основи інфінітива (без -en) + закінчення -e, -est, -e, -en, -et, -en. Якщо форма Konjunktiv I збігається з теперішнім часом (Präsens), на B1 її просто замінюють на Konjunktiv II або würde + Infinitiv, а глибші тонкощі розбираємо вже на B2.',
    tables: [
      {
        title: '1. Як працює Konjunktiv II у теперішньому часі: таблиця форм і відмінювання',
        subtitle: 'У більшості дієслів беремо основу Präteritum (з умлаутом для a/o/u) та додаємо закінчення Konjunktiv II',
        headers: ['Особа / Форма', 'Закінчення K-II', 'sein → wäre', 'haben → hätte', 'können → könnte', 'machen → würde + Inf.'],
        rows: [
          ['ich', '-e', 'wäre', 'hätte', 'könnte', 'würde machen'],
          ['du', '-est', 'wär(e)st', 'hättest', 'könntest', 'würdest machen'],
          ['er / sie / es', '-e', 'wäre', 'hätte', 'könnte', 'würde machen'],
          ['wir', '-en', 'wären', 'hätten', 'könnten', 'würden machen'],
          ['ihr', '-et', 'wärt', 'hättet', 'könntet', 'würdet machen'],
          ['sie / Sie', '-en', 'wären', 'hätten', 'könnten', 'würden machen']
        ],
        example: 'Wenn ich mehr Zeit hätte, würde ich öfter reisen, und ich könnte dir gern helfen.'
      },
      {
        title: '2. Konjunktiv II у минулому часі (нереальні умови в минулому)',
        subtitle: 'Дія вже відбулася в минулому, але ми уявляємо інший сценарій: hätte / wäre + Partizip II',
        headers: ['Тип дієслова в реченні', 'Формула минулого K-II', 'Приклад'],
        rows: [
          ['Дієслова з haben (machen, wissen, anrufen)', 'hätte / hättest / hätten + ... + Partizip II', 'Wenn ich das gewusst hätte, hätte ich anders reagiert.'],
          ['Дієслова з sein (fahren, kommen, gehen)', 'wäre / wärst / wären + ... + Partizip II', 'Wenn er früher losgefahren wäre, wäre er nicht zu spät gekommen.']
        ],
        example: 'Wenn ich mehr gelernt hätte, hätte ich die Prüfung bestanden.'
      },
      {
        title: '3. Нереальні порівняння з als ob / als wenn',
        subtitle: '«Виглядає так, ніби...» — у підрядному реченні дієслово йде в кінець у Konjunktiv II',
        headers: ['Варіант побудови', 'Порядок слів', 'Приклад'],
        rows: [
          ['... als ob ...', 'als ob + підмет + ... + форма Konjunktiv II (у кінці)', 'Er tut so, als ob er alles wüsste.'],
          ['... als ob ... (з würde)', 'als ob + підмет + ... + würde + Infinitiv (у кінці)', 'Es sieht aus, als ob es gleich regnen würde.'],
          ['... als ... (без ob)', 'als + дієслово Konjunktiv II + підмет + ...', 'Es sieht aus, als hätte er keine Zeit.']
        ],
        example: 'Sie spricht so, als ob sie schon jahrelang in München leben würde.'
      },
      {
        title: '4. Як працює Konjunktiv I: утворення, відмінювання та застосування до дієслів',
        subtitle: 'Основа інфінітива (без -en) + закінчення -e, -est, -e, -en, -et, -en; вживається для непрямої мови',
        headers: ['Особа / Дієслово', 'Закінчення K-I', 'sein (особлива основа sei-)', 'haben (основа hab-)', 'kommen (основа komm-)'],
        rows: [
          ['ich', '-e', 'sei', 'habe', 'komme'],
          ['du', '-est', 'sei(e)st', 'habest', 'kommest'],
          ['er / sie / es', '-e', 'sei', 'habe', 'komme'],
          ['wir', '-en', 'seien', 'haben (→ hätten)', 'kommen (→ würden kommen)'],
          ['ihr', '-et', 'seiet', 'habet', 'kommet'],
          ['sie / Sie', '-en', 'seien', 'haben (→ hätten)', 'kommen (→ würden kommen)']
        ],
        example: 'Der Kollege sagt, er habe wenig Zeit, aber er komme morgen bestimmt.'
      },
      {
        title: '5. Як розпізнати Konjunktiv I у тексті та коли спрацьовує заміна',
        subtitle: 'Практичне правило для B1: впізнаємо за закінченням/-e- та замінюємо збіги з Präsens',
        headers: ['Ситуація', 'Як розпізнати / Що робити на B1', 'Приклад'],
        rows: [
          ['Форми з «sei» (sei, seien)', 'Майже завжди чіткий маркер непрямої мови (на відміну від ist/sind)', 'Er berichtet, das Projekt sei erfolgreich.'],
          ['Форми однини «habe, könne, wolle, müsse»', 'У 3-й особі однини немає -t і немає умлаута у können/müssen (könne, не kann)', 'Sie erklärt, sie könne heute nicht teilnehmen.'],
          ['Збіг з Präsens (наприклад, у множині)', 'Якщо форма K-I збігається з Präsens, на B1 беремо Konjunktiv II або würde + Inf.', 'Sie sagen, sie hätten keine Zeit.']
        ],
        example: 'In den Nachrichten heißt es, die Preise seien gestiegen.'
      }
    ],
    ukrainianTrap:
      'Учні часто плутають форми: «er kann» (факт у Präsens: «він уміє/може») і «er könne» (непряма мова в Konjunktiv I: «він каже, що може»), або ставлять у нереальній умові минулого часу лише одну частину в минулий час. Пам’ятай: нереальне минуле («Якби знав — зробив би») вимагає hätte/wäre + Partizip II в обох частинах, а Konjunktiv I для переказу будується від основи інфінітива з -e у 3-й особі однини (sei, habe, könne, wolle).',
    examTip:
      'На іспиті B1 звертай увагу на дієслова мовлення й думки (sagen, berichten, erklären, meinen, schreiben): якщо далі стоїть «sei», «habe» чи «könne», перед тобою непряма мова (переказ чиїхось слів).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний Konjunktiv II минулого часу: «Якби я це знав, я б не прийшов».',
        options: [
          'Wenn ich das gewusst hätte, wäre ich nicht gekommen.',
          'Wenn ich das wusste, würde ich nicht kommen.',
          'Wenn ich das gewusst wäre, hätte ich nicht gekommen.'
        ],
        answer: 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.',
        explanation: 'Wissen бере haben (gewusst hätte), а kommen бере sein (wäre gekommen) — обидва у минулому Konjunktiv II.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму Konjunktiv I від sein: «Er sagt, er ___ krank und könne nicht kommen.»',
        placeholder: 'sei...',
        answer: 'sei',
        explanation: 'Для 3-ї особи однини (er) у непрямій мові дієслово sein має форму Konjunktiv I — sei.'
      },
      {
        type: 'builder',
        prompt: 'Склади нереальне порівняння: «Він поводиться так, ніби він усе знає» (als ob, wissen).',
        tokens: ['Er', 'tut', 'so,', 'als', 'ob', 'er', 'alles', 'wüsste.'],
        answer: 'Er tut so, als ob er alles wüsste.',
        explanation: 'Після als ob дієслово стоїть у кінці у формі Konjunktiv II (wüsste).'
      },
      {
        type: 'choice',
        prompt: 'Як правильно передати непряму мову з haben (3-тя особа однини): «Вона каже, що в неї немає грошей»?',
        options: [
          'Sie sagt, sie habe kein Geld.',
          'Sie sagt, sie hat kein Geld.',
          'Sie sagt, sie haben kein Geld.'
        ],
        answer: 'Sie sagt, sie habe kein Geld.',
        explanation: 'У непрямій мові для однини (sie) форма Konjunktiv I від haben — habe.'
      },
      {
        type: 'fill',
        prompt: 'Впиши допоміжне дієслово у Konjunktiv II минулого часу: «Wenn wir früher abgefahren ___, hätten wir den Zug erreicht.»',
        placeholder: 'wären...',
        answer: 'wären',
        explanation: 'Abfahren вимагає sein, тому для wir у Konjunktiv II минулого часу маємо wären.'
      },
      {
        type: 'choice',
        prompt: 'Яка форма Konjunktiv I правильна для дієслова können у 3-й особі однини (непряма мова)?',
        options: [
          'Er erklärt, er könne morgen helfen.',
          'Er erklärt, er kann morgen helfen.',
          'Er erklärt, er konnte morgen helfen.'
        ],
        answer: 'Er erklärt, er könne morgen helfen.',
        explanation: 'Konjunktiv I від können утворюється від основи інфінітива + -e: könne (без умлаута у K-II та без -n у Präsens).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення (Konjunktiv II минулого): «Я б тобі охоче допоміг, якби ти мені зателефонував».',
        tokens: ['Ich', 'hätte', 'dir', 'gern', 'geholfen,', 'wenn', 'du', 'mich', 'angerufen', 'hättest.'],
        answer: 'Ich hätte dir gern geholfen, wenn du mich angerufen hättest.',
        explanation: 'Обидві частини описують нереальну ситуацію в минулому через hätte/hättest + Partizip II.'
      }
    ]
  }
  ];
