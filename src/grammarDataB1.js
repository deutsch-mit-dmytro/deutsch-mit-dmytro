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
  },

  {
    id: 'b1_6_verben_praepositionen_reflexiv_da_wo',
    level: 'B1',
    order: 6,
    isFree: false,
    title: 'Керування дієслів, зворотні дієслова та da(r)- / wo(r)-',
    germanTitle: 'Verben mit Präpositionen, Reflexivpronomen (Akk/Dat) & Pronominaladverbien',
    goal: 'Упевнено вживати дієслова з фіксованим прийменником, розрізняти sich у Akkusativ і Dativ та поєднувати підрядні речення через daran/darauf/darüber.',
    ruleSummary:
      'На рівні B1 розширюється словник дієслів із фіксованим прийменником і відмінком (sich kümmern um + Akk., sich beschweren über + Akk., abhängen von + Dat., beitragen zu + Dat.). Якщо далі йде не людина, а предмет, ідея чи ціле підрядне речення з dass/ob/Infinitiv, використовуємо конструкцію da(r)- + прийменник як місток-корелят (Ich freue mich darauf, dass du kommst). Також у зворотних дієсловах стежимо: якщо з’являється прямий додаток у Akkusativ (наприклад, частини тіла чи речі), зворотний займенник sich у 1-й та 2-й особі однини переходить у Dativ (mir / dir).',
    tables: [
      {
        title: '1. Нові дієслова B1 з фіксованим прийменником та відмінком',
        subtitle: 'Вчимо дієслово одразу з прийменником, відмінком та формою для неживого предмета',
        headers: ['Дієслово + прийменник', 'Відмінок', 'Переклад', 'Місток (da(r)-) / Питання (wo(r)-)'],
        rows: [
          ['sich kümmern um', '+ Akkusativ', 'піклуватися про когось / щось', 'darum / worum?'],
          ['sich beschweren über', '+ Akkusativ', 'скаржитися на щось', 'darüber / worüber?'],
          ['verzichten auf', '+ Akkusativ', 'відмовлятися від чогось', 'darauf / worauf?'],
          ['sich gewöhnen an', '+ Akkusativ', 'звикати до чогось', 'daran / woran?'],
          ['abhängen von', '+ Dativ', 'залежати від чогось', 'davon / wovon?'],
          ['beitragen zu', '+ Dativ', 'сприяти чомусь, робити внесок', 'dazu / wozu?']
        ],
        example: 'Es hängt davon ab, ob wir rechtzeitig fertig werden.'
      },
      {
        title: '2. Зворотні дієслова: коли mich/dich, а коли mir/dir?',
        subtitle: 'У 3-й особі однини й множини завжди sich, у wir — uns, у ihr — euch; різниця лише для ich та du',
        headers: ['Ситуація в реченні', 'ich / du', 'Приклад'],
        rows: [
          ['Немає іншого додатка в Akkusativ', 'mich / dich (Akkusativ)', 'Ich beeile mich. / Du kümmerst dich darum.'],
          ['Є прямий додаток у Akkusativ (щось собі)', 'mir / dir (Dativ)', 'Ich putze mir die Zähne. / Du merkst dir das Wort.'],
          ['Стійкі дієслова з Dativ (sich vorstellen, sich leisten, sich überlegen)', 'mir / dir (Dativ)', 'Ich stelle mir die Zukunft vor. / Überleg dir das gut!']
        ],
        example: 'Ich überlege mir das genau und ziehe mir eine warme Jacke an.'
      },
      {
        title: '3. Місток da(r)- перед підрядним реченням (dass / ob / Infinitiv)',
        subtitle: 'Коли після дієслова з прийменником іде ціле підрядне речення, da(r)- + прийменник стоїть у головному реченні',
        headers: ['Головне речення з корелятом da(r)-', 'Підрядне речення / Інфінітив', 'Переклад'],
        rows: [
          ['Ich freue mich darauf,', 'dass du mich am Wochenende besuchst.', 'Я радію тому, що ти приїдеш на вихідних.'],
          ['Er achtet darauf,', 'keine Fehler im Text zu machen.', 'Він стежить за тим, щоб не робити помилок у тексті.'],
          ['Alles hängt davon ab,', 'ob das Wetter morgen gut ist.', 'Усе залежить від того, чи буде завтра гарна погода.']
        ],
        example: 'Wir gewöhnen uns schnell daran, in einer neuen Stadt zu leben.'
      }
    ],
    ukrainianTrap:
      'Коли після дієслова з прийменником (наприклад, sich freuen auf, achten auf, abhängen von) стоїть підрядне речення з dass або об, німці ставлять у головному реченні місток «darauf» або «davon» («Ich verlasse mich darauf, dass du pünktlich kommst»). А у зворотних дієсловах із частинами тіла чи одягом («я мию руки», «я вдягаю куртку») ставимо Dativ: «Ich wasche mir die Hände», «Ich ziehe mir die Jacke an».',
    examTip:
      'У завданнях B1 Sprachbausteine дуже люблять перевіряти пари: дієслово + правильний прийменник + потрібна форма da(r)- або wo(r)- (наприклад, «Wovon hängt das ab? — Das hängt davon ab...»).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний прийменник і форму: «Усе залежить від погоди» (abhängen + Dativ, das Wetter).',
        options: [
          'Alles hängt vom Wetter ab.',
          'Alles hängt auf das Wetter ab.',
          'Alles hängt über dem Wetter ab.'
        ],
        answer: 'Alles hängt vom Wetter ab.',
        explanation: 'Дієслово abhängen вимагає прийменника von + Dativ: von + dem Wetter → vom Wetter.'
      },
      {
        type: 'fill',
        prompt: 'Впиши місток da(r)-: «Ich freue mich ___, dass du die Prüfung bestanden hast.» (sich freuen auf)',
        placeholder: 'darauf...',
        answer: 'darauf',
        explanation: 'Перед підрядним реченням із dass дієслово sich freuen auf вимагає містка darauf.'
      },
      {
        type: 'builder',
        prompt: 'Склади запитання: «На що поскаржився клієнт?» (sich beschweren über).',
        tokens: ['Worüber', 'hat', 'sich', 'der', 'Kunde', 'beschwert?'],
        answer: 'Worüber hat sich der Kunde beschwert?',
        explanation: 'Sich beschweren керує прийменником über; у питанні до неживого об’єкта утворюється worüber.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний зворотний займенник: «Я купую собі нову книгу» (sich etwas kaufen).',
        options: [
          'Ich kaufe mir ein neues Buch.',
          'Ich kaufe mich ein neues Buch.',
          'Ich kaufe sich ein neues Buch.'
        ],
        answer: 'Ich kaufe mir ein neues Buch.',
        explanation: 'У реченні є прямий додаток у Akkusativ (ein neues Buch), тому зворотний займенник стоїть у Dativ — mir.'
      },
      {
        type: 'fill',
        prompt: 'Впиши прийменник: «Während der Diät verzichtet er komplett ___ Süßigkeiten.» (verzichten)',
        placeholder: 'auf / an / für...',
        answer: 'auf',
        explanation: 'Дієслово verzichten («відмовлятися від чогось») завжди керує прийменником auf + Akkusativ.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Ти вже звик до нового графіка?» (sich gewöhnen an + Akkusativ, der Zeitplan)?',
        options: [
          'Hast du dich schon an den neuen Zeitplan gewöhnt?',
          'Hast du dir schon an den neuen Zeitplan gewöhnt?',
          'Hast du dich schon auf dem neuen Zeitplan gewöhnt?'
        ],
        answer: 'Hast du dich schon an den neuen Zeitplan gewöhnt?',
        explanation: 'Sich gewöhnen вимагає sich у Akkusativ (dich) та прийменник an + Akkusativ (an den neuen Zeitplan).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Спорт сприяє міцному здоров’ю» (beitragen zu + Dativ, die Gesundheit).',
        tokens: ['Sport', 'trägt', 'zu', 'einer', 'guten', 'Gesundheit', 'bei.'],
        answer: 'Sport trägt zu einer guten Gesundheit bei.',
        explanation: 'Beitragen має відокремлюваний префікс bei- і керує прийменником zu + Dativ (zu einer guten Gesundheit).'
      }
    ]
  },

  {
    id: 'b1_7_infinitiv_brauchen_zu',
    level: 'B1',
    order: 7,
    isFree: false,
    title: 'Інфінітивні звороти та конструкція brauchen + zu',
    germanTitle: 'Infinitivsätze mit zu, um/ohne/statt ... zu & nicht brauchen zu',
    goal: 'Будувати ускладнені інфінітивні конструкції з відокремлюваними префіксами та впевнено використовувати brauchen + nicht/kein/nur + zu + Infinitiv.',
    ruleSummary:
      'На рівні B1 інфінітивні звороти з zu поєднуються з модальними відтінками, зворотними дієсловами та відокремлюваними префіксами (anzufangen, einzuladen, vorzuschlagen). Особливо важлива конструкція «nicht / kein / nur + brauchen + zu + Infinitiv»: вона означає «не потрібно / не обов’язково» (або «лише потрібно») і є повним синонімом до «nicht müssen». Важливо пам’ятати: саме дієслово brauchen вимагає частки zu перед інфінітивом у кінці речення.',
    tables: [
      {
        title: '1. brauchen + nicht / kein / nur + zu + Infinitiv',
        subtitle: 'Синонім до nicht müssen («не потрібно / не обов’язково») або nur müssen («лише потрібно»)',
        headers: ['Конструкція з brauchen', 'Значення', 'Приклад'],
        rows: [
          ['nicht brauchen + ... + zu + Infinitiv', 'не потрібно / не обов’язково', 'Du brauchst heute nicht zu kochen. (= Du musst nicht kochen.)'],
          ['kein(e/en) + Іменник + zu + Infinitiv', 'немає потреби в чомусь', 'Sie braucht keine Angst zu haben.'],
          ['nur brauchen + ... + zu + Infinitiv', 'потрібно лише / достатньо лише', 'Du brauchst mich nur anzurufen.']
        ],
        example: 'Wir brauchen heute nicht früh aufzustehen, weil Sonntag ist.'
      },
      {
        title: '2. Позиція частки zu у складних дієсловах',
        subtitle: 'Де ставиться zu при відокремлюваних і невідокремлюваних префіксах',
        headers: ['Тип дієслова', 'Правило постановки zu', 'Приклади'],
        rows: [
          ['Відокремлюваний префікс (anfangen, einladen, vorschlagen)', 'префікс + zu + корінь (одним словом)', 'anzufangen, einzuladen, vorzuschlagen'],
          ['Невідділюваний префікс (verstehen, erklären, besuchen)', 'zu стоїть окремо перед дієсловом', 'zu verstehen, zu erklären, zu besuchen'],
          ['Зворотне дієслово (sich konzentrieren, sich erholen)', 'sich іде на початку звороту, zu — перед інфінітивом', 'Es ist wichtig, sich gut zu erholen.']
        ],
        example: 'Ich schlage vor, morgen pünktlich mit der Arbeit anzufangen.'
      },
      {
        title: '3. Коли zu НЕ ставиться (повторення та закріплення)',
        subtitle: 'Перелік дієслів, після яких інфінітив іде без zu',
        headers: ['Група дієслів', 'Приклади дієслів', 'Приклад речення'],
        rows: [
          ['Модальні дієслова', 'können, müssen, dürfen, sollen, wollen, möchten', 'Ich muss heute noch lernen.'],
          ['Дієслова руху та сприйняття', 'gehen, fahren, kommen, sehen, hören, lassen', 'Wir gehen einkaufen. / Ich höre ihn singen.'],
          ['Допоміжне werden (Futur I)', 'werden', 'Morgen wird es regnen.']
        ],
        example: 'Ich lasse mein Fahrrad reparieren, aber ich brauche nichts zu bezahlen.'
      }
    ],
    ukrainianTrap:
      'Учні часто забувають частку zu в конструкції з brauchen і пишуть «Du brauchst nicht kommen» замість нормативного «Du brauchst nicht zu kommen». Запам’ятай: після модального müssen частки zu немає («Du musst nicht kommen»), а після brauchen у цьому значенні частка zu обов’язкова!',
    examTip:
      'У завданнях на трансформацію речень B1 часто просять замінити «müssen + nicht» на «brauchen + nicht + zu» або навпаки (наприклад: «Du musst das Formular nicht ausfüllen» = «Du brauchst das Formular nicht auszufüllen»).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Тобі не потрібно сьогодні готувати вечерю» (brauchen).',
        options: [
          'Du brauchst heute kein Abendessen zu kochen.',
          'Du brauchst heute kein Abendessen kochen.',
          'Du musst heute kein Abendessen zu kochen.'
        ],
        answer: 'Du brauchst heute kein Abendessen zu kochen.',
        explanation: 'Конструкція «kein ... brauchen» вимагає частки zu перед інфінітивом: zu kochen.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму з zu для дієслова vorschlagen (запропонувати): «Ich habe vor, eine Pause ___.»',
        placeholder: 'vorzuschlagen...',
        answer: 'vorzuschlagen',
        explanation: 'Vorschlagen має відокремлюваний префікс vor-, тому zu ставиться всередину: vorzuschlagen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Тобі потрібно лише зателефонувати мені» (nur brauchen, anrufen).',
        tokens: ['Du', 'brauchst', 'mich', 'nur', 'anzurufen.'],
        answer: 'Du brauchst mich nur anzurufen.',
        explanation: 'Nur brauchen + zu + Infinitiv: у відокремлюваному дієслові anrufen частка zu ставиться після an- → anzurufen.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Замість того щоб скаржитися, ми шукаємо рішення» (statt ... zu)?',
        options: [
          'Statt sich zu beschweren, suchen wir eine Lösung.',
          'Statt zu sich beschweren, suchen wir eine Lösung.',
          'Statt sich beschweren, suchen wir eine Lösung.'
        ],
        answer: 'Statt sich zu beschweren, suchen wir eine Lösung.',
        explanation: 'У звороті statt ... zu займенник sich стоїть після statt, а zu — перед невідокремлюваним дієсловом beschweren.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму з zu для дієслова einladen: «Danke für die Idee, alle Kollegen ___.»',
        placeholder: 'einzuladen...',
        answer: 'einzuladen',
        explanation: 'Einladen має відокремлюваний префікс ein-, тому з часткою zu отримуємо einzuladen.'
      },
      {
        type: 'choice',
        prompt: 'У якому реченні частка zu НЕ потрібна?',
        options: [
          'Wir gehen heute Nachmittag im Park spazieren.',
          'Wir haben keine Zeit, im Park spazieren.',
          'Wir freuen uns darauf, im Park spazieren.'
        ],
        answer: 'Wir gehen heute Nachmittag im Park spazieren.',
        explanation: 'Після дієслова руху gehen інфінітив (spazieren) вживається без частки zu.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Вам не потрібно заповнювати цю анкету» (nicht brauchen, ausfüllen).',
        tokens: ['Sie', 'brauchen', 'dieses', 'Formular', 'nicht', 'auszufüllen.'],
        answer: 'Sie brauchen dieses Formular nicht auszufüllen.',
        explanation: 'Nicht brauchen + auszufüllen (zu всередині дієслова ausfüllen).'
      }
    ]
  },

  {
    id: 'b1_8_partizip_1_2_attribut',
    level: 'B1',
    order: 8,
    isFree: false,
    title: 'Дієприкметники Partizip I та Partizip II як означення',
    germanTitle: 'Partizip I & Partizip II als Adjektiv vor dem Nomen',
    goal: 'Утворювати Partizip I та Partizip II і правильно вживати їх перед іменником із закінченнями прикметників.',
    ruleSummary:
      'У німецькій мові дієприкметники часто ставляться між артиклем та іменником і працюють як звичайні прикметники (отримують ті самі закінчення -e, -en, -er, -es, -em). Щоб не плутати Partizip I та Partizip II, розгорни словосполучення у відносне речення: 1) Partizip I (інфінітив + -d: lachend, steigend, lesend) передає АКТИВНУ, ОДНОЧАСНУ дію — тобто сам іменник виконує дію прямо зараз (das weinende Kind = das Kind, das weint — дитина, яка плаче; die sich schnell entwickelnde Technik = die Technik, die sich schnell entwickelt). 2) Partizip II (repariert, gekauft, angekommen) передає ЗАВЕРШЕНУ дію або ПАСИВНИЙ результат — дію вже виконали над предметом або процес уже завершився (das reparierte Fahrrad = das Fahrrad, das repariert wurde — відремонтований велосипед; der angekommene Zug = der Zug, der angekommen ist — потяг, що вже прибув).',
    tables: [
      {
        title: '1. Partizip I vs Partizip II: утворення та значення',
        subtitle: 'Активна незавершена дія (Partizip I) проти завершеного результату (Partizip II)',
        headers: ['Форма', 'Як утворюється', 'Значення', 'Приклад перед іменником'],
        rows: [
          ['Partizip I', 'Infinitiv + -d (+ закінчення прикм.)', 'активна дія, що триває одночасно', 'das weinende Kind (дитина, яка плаче)'],
          ['Partizip I (з sich)', 'sich + Infinitiv + -d (+ закінчення прикм.)', 'активна зворотна дія', 'die sich schnell entwickelnde Technik'],
          ['Partizip II', 'ge-...-(e)t / -en (+ закінчення прикм.)', 'завершена дія / пасивний результат', 'das reparierte Fahrrad (відремонтований велосипед)'],
          ['Partizip II (неперехідні дієслова руху/зміни стану)', 'Partizip II з sein (+ закінчення прикм.)', 'завершений процес / стан', 'der angekommene Zug (потяг, що прибув)']
        ],
        example: 'Die steigenden Preise betreffen viele berufstätige Eltern.'
      },
      {
        title: '2. Відмінювання дієприкметників перед іменником',
        subtitle: 'Закінчення повністю збігаються зі звичайною таблицею прикметників',
        headers: ['Артикль / Відмінок', 'Partizip I (актив)', 'Partizip II (пасив / результат)'],
        rows: [
          ['Nominativ (der / die / das)', 'der lachende Mann / das schlafende Baby', 'der geschriebene Brief / das gekaufte Buch'],
          ['Akkusativ (den / die / das)', 'ich sehe den wartenden Kunden', 'ich lese den geschriebenen Brief'],
          ['Dativ (dem / der / den)', 'mit dem fahrenden Zug', 'in der geschlossenen Tür'],
          ['Множина без артикля (Nom/Akk)', 'steigende Preise / lachende Kinder', 'gekaufte Tickets / geöffnete Fenster']
        ],
        example: 'Wir steigen in den gerade angekommenen Zug ein.'
      }
    ],
    ukrainianTrap:
      'Не плутай активний Partizip I і пасивний Partizip II: «der prüfende Lehrer» — це «викладач, який перевіряє (екзаменує)», а «der geprüfte Student» — «студент, якого перевірили (екзаменували)». Також не забувай про закінчення прикметника після -d у Partizip I (nicht «das weinend Kind», а «das weinende Kind»)!',
    examTip:
      'У текстах B1 (новини, оголошення, статті) часто зустрічаються вирази на кшталт «die steigenden Kosten» (зростаючі витрати) або «die folgenden Punkte» (наступні пункти) — це класичний Partizip I.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильну форму: «Дитина, яка спить, лежить у ліжку» (schlafen → Partizip I, das Kind).',
        options: [
          'Das schlafende Kind liegt im Bett.',
          'Das geschlafene Kind liegt im Bett.',
          'Das schlafend Kind liegt im Bett.'
        ],
        answer: 'Das schlafende Kind liegt im Bett.',
        explanation: 'Дія активна й відбувається зараз → Partizip I (schlafend) + закінчення -e після das → Das schlafende Kind.'
      },
      {
        type: 'fill',
        prompt: 'Впиши Partizip II як означення: «Ich fahre jetzt mit dem ___ Auto.» (reparieren, das Auto, Dativ)',
        placeholder: 'reparierten...',
        answer: 'reparierten',
        explanation: 'Машина вже відремонтована (завершений результат → Partizip II repariert); після dem у Dativ додаємо -en → reparierten.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Зростаючі ціни турбують багатьох людей» (steigen → Partizip I, die Preise).',
        tokens: ['Die', 'steigenden', 'Preise', 'beunruhigen', 'viele', 'Menschen.'],
        answer: 'Die steigenden Preise beunruhigen viele Menschen.',
        explanation: 'Partizip I від steigen (steigend) у множині після die отримує закінчення -en: Die steigenden Preise.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Я показую контролеру куплені квитки» (kaufen → Partizip II, die Tickets, Akkusativ)?',
        options: [
          'Ich zeige dem Kontrolleur die gekauften Tickets.',
          'Ich zeige dem Kontrolleur die kaufenden Tickets.',
          'Ich zeige dem Kontrolleur die gekaufte Tickets.'
        ],
        answer: 'Ich zeige dem Kontrolleur die gekauften Tickets.',
        explanation: 'Квитки вже куплені (Partizip II gekauft) + закінчення -en для множини після die → die gekauften Tickets.'
      },
      {
        type: 'fill',
        prompt: 'Утвори Partizip I від дієслова warten: «Der Arzt ruft den ___ Patienten auf.» (der Patient, Akkusativ)',
        placeholder: 'wartenden...',
        answer: 'wartenden',
        explanation: 'Пацієнт, який чекає (активна дія → Partizip I wartend); після den в Akkusativ додаємо -en → wartenden.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Потяг, що щойно прибув, стоїть на 3-й колії» (ankommen, der Zug).',
        options: [
          'Der gerade angekommene Zug steht auf Gleis 3.',
          'Der gerade ankommende Zug steht auf Gleis 3.',
          'Der gerade angekommen Zug steht auf Gleis 3.'
        ],
        answer: 'Der gerade angekommene Zug steht auf Gleis 3.',
        explanation: 'Потяг уже прибув (завершена дія неперехідного дієслова з sein → Partizip II angekommen) + -e після der → angekommene.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «На столі лежить написаний лист» (schreiben → Partizip II, der Brief).',
        tokens: ['Auf', 'dem', 'Tisch', 'liegt', 'der', 'geschriebene', 'Brief.'],
        answer: 'Auf dem Tisch liegt der geschriebene Brief.',
        explanation: 'Завершений результат (geschrieben) + -e після der у Nominativ чоловічого роду: der geschriebene Brief.'
      }
    ]
  },

  {
    id: 'b1_9_relativsaetze_alle_kasus_was_wo',
    level: 'B1',
    order: 9,
    isFree: false,
    title: 'Відносні речення в усіх 4 відмінках, з прийменниками та was / wo',
    germanTitle: 'Relativsätze (alle Kasus, Präpositionen, dessen/deren, was & wo)',
    goal: 'Будувати відносні речення в Nominativ, Akkusativ, Dativ та Genitiv (dessen/deren), вживати прийменники перед відносним займенником і правильно використовувати was та wo.',
    ruleSummary:
      'Щоб безпомилково обрати відносний займенник у будь-якому з 4 відмінків, розділи речення на дві частини: РІД і ЧИСЛО завжди беремо з лівої частини (від іменника, про який говоримо), а ВІДМІНОК — із правої частини (від дієслова чи прийменника всередині самого відносного речення, де відмінюване дієслово стоїть у кінці). Якщо всередині відносного речення є прийменник (наприклад, sprechen über + Akk. або fahren mit + Dat.), він ставиться безпосередньо перед відносним займенником і визначає його відмінок (das Thema, über das wir sprechen). У Genitiv використовуємо dessen (для чоловічого й середнього роду: «чий / якого») та deren (для жіночого роду й множини: «чия / чиї / яких») — причому іменник одразу після dessen/deren вживається БЕЗ артикля (der Mann, dessen Auto neu ist). Після узагальнюючих слів alles, etwas, nichts, das, vieles або найвищого ступеня (das Beste) замість der/die/das ставимо was, а після назв місць/міст — wo / wohin / woher.',
    tables: [
      {
        title: '1. Повна таблиця відносних займенників у всіх 4 відмінках',
        subtitle: 'Зверни увагу на Dativ множини (denen) та Genitiv (dessen / deren)',
        headers: ['Рід / Число', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
        rows: [
          ['Чоловічий (der)', 'der', 'den', 'dem', 'dessen'],
          ['Жіночий (die)', 'die', 'die', 'der', 'deren'],
          ['Середній (das)', 'das', 'das', 'dem', 'dessen'],
          ['Множина (die)', 'die', 'die', 'denen', 'deren']
        ],
        example: 'Das ist der Kollege, dessen Laptop kaputt ist und dem ich heute helfe.'
      },
      {
        title: '2. Відносні речення з прийменником',
        subtitle: 'Прийменник ставиться БЕЗПОСЕРЕДНЬО перед відносним займенником і задає йому відмінок',
        headers: ['Головне речення', 'Прийменник + Відносний займенник', 'Кінець підрядного речення'],
        rows: [
          ['Das ist das Buch,', 'über das (sprechen über + Akk)', 'wir gestern gesprochen haben.'],
          ['Hier kommt die Freundin,', 'mit der (mit + Dat)', 'ich nach Berlin fahre.'],
          ['Das sind die Freunde,', 'auf die (warten auf + Akk)', 'wir schon lange warten.']
        ],
        example: 'Der Film, für den ich mich interessiere, läuft heute Abend.'
      },
      {
        title: '3. Особливі відносні слова: was та wo / wohin / woher',
        subtitle: 'Коли замість der/die/das потрібне питально-відносне слово',
        headers: ['Відносне слово', 'Після яких слів вживається', 'Приклад'],
        rows: [
          ['was', 'alles, etwas, nichts, vieles, das або найвищий ступінь (das Beste, das Schönste)', 'Alles, was du sagst, stimmt. / Das ist das Beste, was mir passieren konnte.'],
          ['wo / wohin / woher', 'назви міст, країн або загальні слова місця (der Ort, die Stadt)', 'Berlin ist eine Stadt, wo man viel erleben kann.']
        ],
        example: 'Nichts, was er erklärt hat, war unverständlich.'
      }
    ],
    ukrainianTrap:
      'У Genitiv після dessen або deren іменник вживається БЕЗ артикля («der Mann, dessen Auto neu ist» — не «dessen das Auto»!). І не забувай, що рід dessen/deren залежить від власника (der Mann → dessen, die Frau → deren, die Eltern → deren), а не від наступного іменника.',
    examTip:
      'У тестах B1 часто перевіряють два місця у відносних реченнях: 1) вибір dessen vs deren (подивись на рід і число власника перед комою); 2) вживання «was» після слів «alles», «nichts», «etwas» та «das Beste».',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний відносний займенник у Genitiv: «Ось чоловік, чия машина стоїть перед будинком» (der Mann, das Auto).',
        options: [
          'Hier ist der Mann, dessen Auto vor dem Haus steht.',
          'Hier ist der Mann, deren Auto vor dem Haus steht.',
          'Hier ist der Mann, dem Auto vor dem Haus steht.'
        ],
        answer: 'Hier ist der Mann, dessen Auto vor dem Haus steht.',
        explanation: 'Власник — чоловічого роду (der Mann), тому в Genitiv використовуємо dessen (без артикля перед Auto).'
      },
      {
        type: 'fill',
        prompt: 'Впиши відносний займенник у Dativ множини: «Das sind die Freunde, ___ ich sehr vertraue.» (die Freunde, vertrauen + Dativ)',
        placeholder: 'denen...',
        answer: 'denen',
        explanation: 'Дієслово vertrauen вимагає Dativ; для множини (die Freunde) форма відносного займенника в Dativ — denen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з прийменником: «Це тема, про яку ми часто дискутуємо» (das Thema, diskutieren über + Akk).',
        tokens: ['Das', 'ist', 'das', 'Thema,', 'über', 'das', 'wir', 'oft', 'diskutieren.'],
        answer: 'Das ist das Thema, über das wir oft diskutieren.',
        explanation: 'Прийменник über стоїть перед відносним займенником середнього роду в Akkusativ: über das.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильне слово після alles: «Усе, що ти мені пообіцяв, ти виконав».',
        options: [
          'Alles, was du mir versprochen hast, hast du erfüllt.',
          'Alles, das du mir versprochen hast, hast du erfüllt.',
          'Alles, welches du mir versprochen hast, hast du erfüllt.'
        ],
        answer: 'Alles, was du mir versprochen hast, hast du erfüllt.',
        explanation: 'Після узагальнюючого займенника alles завжди вживається відносне слово was.'
      },
      {
        type: 'fill',
        prompt: 'Впиши відносний займенник у Genitiv для жіночого роду: «Die Kollegin, ___ Hilfe ich brauche, ist heute im Urlaub.» (die Kollegin)',
        placeholder: 'deren...',
        answer: 'deren',
        explanation: 'Власниця — жіночого роду (die Kollegin), тому в Genitiv маємо deren.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Це найкраще, що могло статися» (das Beste)?',
        options: [
          'Das ist das Beste, was passieren konnte.',
          'Das ist das Beste, das passieren konnte.',
          'Das ist das Beste, welches passieren konnte.'
        ],
        answer: 'Das ist das Beste, was passieren konnte.',
        explanation: 'Після субстантивованого найвищого ступеня (das Beste) ставимо відносне слово was.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Місто, де я виріс, дуже затишне» (die Stadt, wo, aufwachsen).',
        tokens: ['Die', 'Stadt,', 'wo', 'ich', 'aufgewachsen', 'bin,', 'ist', 'sehr', 'gemütlich.'],
        answer: 'Die Stadt, wo ich aufgewachsen bin, ist sehr gemütlich.',
        explanation: 'Після позначення місця (die Stadt) вживається відносне слово wo, а дієслово bin іде в кінець підрядного речення.'
      }
    ]
  },

  {
    id: 'b1_10_es_funktionen_praepositionen_erweitert',
    level: 'B1',
    order: 10,
    isFree: false,
    title: 'Функції займенника es та розширені прийменники місця й часу',
    germanTitle: 'Funktionen von es (Platzhalter, Korrelat) & Lokale/Temporale Präpositionen',
    goal: 'Розуміти 3 головні ролі займенника es (коли він зникає при інверсії, а коли лишається) та вживати складніші прийменники місця й часу.',
    ruleSummary:
      'Займенник es у німецькій виконує три різні функції: 1) обов’язковий безособовий підмет (Es regnet, Es gibt, Es geht mir gut — не зникає при перестановці слів); 2) формальний заповнювач 1-го місця («Platzhalter»: Es kommen heute viele Gäste — якщо на 1-ше місце поставити viele Gäste або heute, то es зникає: Heute kommen viele Gäste); 3) корелят підрядного речення з dass або Infinitiv + zu (Es freut mich, dass du kommst / Ich finde es wichtig, pünktlich zu sein). Також на B1 розширюємо прийменники місця (entlang + Akk після іменника, gegenüber + Dativ) та часу (ab, seit/seitdem, innerhalb, bis zu).',
    tables: [
      {
        title: '1. Три функції займенника es: коли залишається, а коли зникає',
        subtitle: 'Критично важливо для правильного порядку слів у реченні B1',
        headers: ['Функція es', 'Чи зникає при зміні порядку слів?', 'Приклад (прямий порядок → інверсія)'],
        rows: [
          ['1. Безособовий підмет (погода, es gibt, стан)', 'НІ, завжди залишається', 'Es regnet heute. → Heute regnet es.'],
          ['2. Заповнювач 1-ї позиції (Platzhalter)', 'ТАК, зникає, якщо 1-ше місце зайняте', 'Es warten draußen viele Leute. → Draußen warten viele Leute.'],
          ['3. Корелят (представник підрядного dass / zu + Inf.)', 'У середині речення залишається; на 1-му місці зникає', 'Ich finde es toll, dass du lernst. / Es ist toll, dass du lernst. → Dass du lernst, ist toll.']
        ],
        example: 'Es freut mich sehr, dass du kommst. — Ich halte es für wichtig, täglich zu üben.'
      },
      {
        title: '2. Розширені прийменники місця (B1)',
        subtitle: 'Зверни увагу на позицію entlang та відмінок після gegenüber',
        headers: ['Прийменник', 'Відмінок і позиція', 'Значення та приклад'],
        rows: [
          ['entlang', '+ Akkusativ, стоїть ПІСЛЯ іменника', 'Wir gehen den Fluss entlang. (вздовж річки)'],
          ['gegenüber', '+ Dativ, може стояти до або після іменника', 'Gegenüber dem Bahnhof / Dem Bahnhof gegenüber liegt ein Hotel.'],
          ['an ... vorbei', '+ Dativ, обіймає іменник з обох боків', 'Wir fahren am Park vorbei. (повз парк)'],
          ['bis zu', '+ Dativ (до певної точки / межі)', 'Wir gehen bis zum Rathaus. (до ратуші)']
        ],
        example: 'Wir gehen die Straße entlang und biegen gegenüber der Post links ab.'
      },
      {
        title: '3. Уточнення часових прийменників (B1)',
        subtitle: 'Коли беремо ab, seit, innerhalb, während, vor, nach',
        headers: ['Прийменник', 'Відмінок', 'Значення та приклад'],
        rows: [
          ['ab', '+ Dativ (або без артикля)', 'починаючи з (теперішнього чи майбутнього): Ab nächster Woche arbeite ich voll.'],
          ['seit', '+ Dativ', 'вже протягом / з минулого дотепер: Seit einem Jahr wohne ich hier.'],
          ['innerhalb', '+ Genitiv', 'протягом / в межах строку: Innerhalb von drei Tagen / Innerhalb einer Woche.'],
          ['während', '+ Genitiv', 'під час: Während der Konferenz war das Handy aus.']
        ],
        example: 'Ab dem ersten Mai beginnt der neue Kurs und dauert innerhalb eines Semesters.'
      }
    ],
    ukrainianTrap:
      'У конструкціях типу «Я вважаю важливим...» або «Мені подобається, що...» у середині головного речення потрібен корелят es: «Ich finde es wichtig, Deutsch zu lernen» (не «Ich finde wichtig...»). А прийменник entlang у значенні «вздовж» ставиться ПІСЛЯ іменника в Akkusativ: «den Weg entlang».',
    examTip:
      'У завданнях на B1 часто перевіряють слово «es» після дієслів оцінки й думки: finden, halten für, ermöglichen, verbieten (наприклад: «Ich finde es super, dass...»).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант із корелятом es: «Я вважаю важливим вивчати іноземні мови».',
        options: [
          'Ich finde es wichtig, Fremdsprachen zu lernen.',
          'Ich finde wichtig, Fremdsprachen zu lernen.',
          'Ich finde das wichtig, Fremdsprachen lernen.'
        ],
        answer: 'Ich finde es wichtig, Fremdsprachen zu lernen.',
        explanation: 'Дієслово finden у поєднанні з прикметником та інфінітивним зворотом вимагає корелята es: Ich finde es wichtig, ...'
      },
      {
        type: 'fill',
        prompt: 'Впиши прийменник місця після іменника: «Wir spazieren den Strand ___.» (вздовж пляжу)',
        placeholder: 'entlang...',
        answer: 'entlang',
        explanation: 'Прийменник entlang у значенні «вздовж» ставиться після іменника в Akkusativ: den Strand entlang.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення (інверсія без es): «Сьогодні на концерт приходить багато гостей» (kommen, viele Gäste).',
        tokens: ['Heute', 'kommen', 'viele', 'Gäste', 'zum', 'Konzert.'],
        answer: 'Heute kommen viele Gäste zum Konzert.',
        explanation: 'Коли 1-ше місце зайняте словом Heute, формальне es (з варіанта «Es kommen heute viele Gäste...») зникає.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Навпроти вокзалу знаходиться аптека» (gegenüber + Dativ, der Bahnhof)?',
        options: [
          'Gegenüber dem Bahnhof befindet sich eine Apotheke.',
          'Gegenüber den Bahnhof befindet sich eine Apotheke.',
          'Gegenüber des Bahnhofs befindet sich eine Apotheke.'
        ],
        answer: 'Gegenüber dem Bahnhof befindet sich eine Apotheke.',
        explanation: 'Прийменник gegenüber керує відмінком Dativ: der Bahnhof → gegenüber dem Bahnhof.'
      },
      {
        type: 'fill',
        prompt: 'Впиши прийменник часу для майбутнього старту: «___ nächsten Montag gilt der neue Fahrplan.» (починаючи з)',
        placeholder: 'Ab / Seit...',
        answer: 'Ab',
        explanation: 'Для точки відліку в майбутньому («починаючи з наступного понеділка») вживається прийменник ab.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Ми проходимо повз музей» (an ... vorbei + Dativ, das Museum).',
        options: [
          'Wir gehen am Museum vorbei.',
          'Wir gehen ans Museum vorbei.',
          'Wir gehen auf dem Museum vorbei.'
        ],
        answer: 'Wir gehen am Museum vorbei.',
        explanation: 'Конструкція an + Dativ + vorbei: an + dem Museum → am Museum vorbei.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Мене дуже тішить, що ти знайшов нову роботу» (freuen, es).',
        tokens: ['Es', 'freut', 'mich', 'sehr,', 'dass', 'du', 'einen', 'neuen', 'Job', 'gefunden', 'hast.'],
        answer: 'Es freut mich sehr, dass du einen neuen Job gefunden hast.',
        explanation: 'Корелят Es на 1-му місці представляє підрядне речення з dass.'
      }
    ]
  },

  {
    id: 'b1_11_adjektivdeklination_komparation_b1',
    level: 'B1',
    order: 11,
    isFree: false,
    title: 'Повне відмінювання прикметників (з Genitiv) та je ..., desto ...',
    germanTitle: 'Adjektivdeklination (alle 4 Kasus) & Komparation (immer + Komparativ, je ... desto)',
    goal: 'Безпомилково відмінювати прикметники у всіх чотирьох відмінках (включно з Genitiv та множиною) і будувати порівняння з immer та je ..., desto/umso ...',
    ruleSummary:
      'На рівні B1 до відмінювання прикметників додається Genitiv: після будь-якого артикля чи присвійного займенника (des, der, eines, einer, meines) прикметник має закінчення -en, а в Genitiv без артикля (сильне відмінювання) — -en у чоловічому/середньому роді та -er у жіночому роді та множині. У порівняннях з’являються дві важливі конструкції: «immer + Komparativ» (поступове зростання: immer schneller — дедалі швидше) та «je + Komparativ ..., desto / umso + Komparativ» (пропорційна залежність: «Чим більше я тренуюся, тим краще я говорю»). У частині з «je» дієслово стоїть у кінці (підрядне речення), а після «desto / umso» — одразу після прикметника!',
    tables: [
      {
        title: '1. Повна таблиця закінчень прикметників у всіх 4 відмінках',
        subtitle: 'Включно з Genitiv та множиною (слабке / змішане / сильне відмінювання)',
        headers: ['Відмінок', 'Чоловічий (der / ein / —)', 'Жіночий (die / eine / —)', 'Середній (das / ein / —)', 'Множина (die / meine / —)'],
        rows: [
          ['Nominativ', '-e / -er / -er', '-e / -e / -e', '-e / -es / -es', '-en / -en / -e'],
          ['Akkusativ', '-en / -en / -en', '-e / -e / -e', '-e / -es / -es', '-en / -en / -e'],
          ['Dativ', '-en / -en / -em', '-en / -en / -er', '-en / -en / -em', '-en / -en / -en'],
          ['Genitiv', '-en / -en / -en', '-en / -en / -er', '-en / -en / -en', '-en / -en / -er']
        ],
        example: 'Trotz des starken Regens kaufen wir frische Brötchen und trinken heißen Kaffee.'
      },
      {
        title: '2. Градація та пропорційне порівняння: immer + Komparativ та je ..., desto/umso ...',
        subtitle: 'Зверни увагу на порядок слів у реченні з je ..., desto/umso ...',
        headers: ['Конструкція', 'Порядок слів', 'Приклад'],
        rows: [
          ['immer + Komparativ', 'звичайний порядок слів (дедалі більше/швидше)', 'Die Tage werden im Frühling immer länger.'],
          ['je + Komparativ ..., desto / umso + Komparativ', 'Je + Komp. + ... + ДІЄСЛОВО (кінець), desto + Komp. + ДІЄСЛОВО + підмет', 'Je mehr ich übe, desto besser spreche ich Deutsch.']
        ],
        example: 'Je früher wir losfahren, umso schneller kommen wir an.'
      }
    ],
    ukrainianTrap:
      'У конструкції «je ..., desto ...» учні часто ставлять дієслово після підмета в другій частині («desto ich spreche besser» — помилка!). Запам’ятай: «desto / umso + Komparativ» разом займають 1-шу позицію головного речення, тому дієслово йде одразу після них: «desto besser spreche ich». А в Genitiv множини без артикля прикметник має закінчення -er («der Preis frischer Lebensmittel»), а після артикля — -en («der Preis der frischen Lebensmittel»).',
    examTip:
      'Якщо перед прикметником у Genitiv стоїть des, der, eines, einer, meines або meiner — сміливо став закінчення -en!',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний порядок слів: «Чим більше ти читаєш, тим більшим стає твій словниковий запас».',
        options: [
          'Je mehr du liest, desto größer wird dein Wortschatz.',
          'Je mehr du liest, desto größer dein Wortschatz wird.',
          'Je mehr liest du, desto größer wird dein Wortschatz.'
        ],
        answer: 'Je mehr du liest, desto größer wird dein Wortschatz.',
        explanation: 'У частині з je дієслово liest стоїть у кінці, а в частині з desto дієслово wird стоїть одразу після desto größer.'
      },
      {
        type: 'fill',
        prompt: 'Впиши закінчення прикметника у Genitiv: «Wegen des stark___ Sturms fielen viele Bäume um.» (der Sturm)',
        placeholder: 'en...',
        answer: 'en',
        explanation: 'Після des у Genitiv прикметник завжди отримує закінчення -en: des starken Sturms.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Життя у великих містах стає дедалі дорожчим» (immer teurer).',
        tokens: ['Das', 'Leben', 'in', 'Großstädten', 'wird', 'immer', 'teurer.'],
        answer: 'Das Leben in Großstädten wird immer teurer.',
        explanation: 'Поступове зростання ознаки передається через immer + Komparativ: immer teurer.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати в Genitiv без артикля: «Запах свіжої кави» (der Kaffee, Genitiv без артикля)?',
        options: [
          'Der Duft frischen Kaffees',
          'Der Duft frischer Kaffees',
          'Der Duft frischem Kaffees'
        ],
        answer: 'Der Duft frischen Kaffees',
        explanation: 'У Genitiv чоловічого/середнього роду без артикля прикметник отримує закінчення -en (оскільки -s уже є в іменнику Kaffees): frischen Kaffees.'
      },
      {
        type: 'fill',
        prompt: 'Впиши другу частину парного порівняння: «Je länger man wartet, ___ schwieriger wird die Entscheidung.»',
        placeholder: 'desto / umso...',
        answer: 'desto',
        explanation: 'Після підрядної частини з je головне речення вводиться словом desto (або umso) + Komparativ.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильне закінчення у множині без артикля (Nominativ): «Важливі рішення потребують часу» (die Entscheidung).',
        options: [
          'Wichtige Entscheidungen brauchen Zeit.',
          'Wichtigen Entscheidungen brauchen Zeit.',
          'Wichtiger Entscheidungen brauchen Zeit.'
        ],
        answer: 'Wichtige Entscheidungen brauchen Zeit.',
        explanation: 'У множині в Nominativ та Akkusativ без артикля прикметник має сильне закінчення -e: Wichtige Entscheidungen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Чим швидше ми працюємо, тим раніше ми закінчимо» (je ..., umso ...).',
        tokens: ['Je', 'schneller', 'wir', 'arbeiten,', 'umso', 'früher', 'sind', 'wir', 'fertig.'],
        answer: 'Je schneller wir arbeiten, umso früher sind wir fertig.',
        explanation: 'У частині з je дієслово arbeiten у кінці, а після umso früher одразу стоїть дієслово sind.'
      }
    ]
  },

  {
    id: 'b1_12_nebensaetze_konnektoren_b1',
    level: 'B1',
    order: 12,
    isFree: false,
    title: 'Складнопідрядні речення B1: час, наслідок, мета, умова та допусту',
    germanTitle: 'Nebensätze B1: während, solange, sobald, seitdem, sodass, damit, falls & selbst wenn',
    goal: 'Точно поєднувати думки у складнопідрядних реченнях і розрізняти damit vs um ... zu, sodass vs weil та falls vs wenn.',
    ruleSummary:
      'На рівні B1 з’являється повний набір сполучників для точних логічних зв’язків (у всіх них дієслово йде в самий кінець підрядного речення): 1) час: während (під час / у той час як), solange (поки / доти, доки), sobald (як тільки), seit / seitdem (відтоді як), bis (поки не), bevor / ehe (перш ніж), nachdem (після того як); 2) наслідок: sodass або so + прикметник ..., dass («так ..., що»); 3) мета: damit («щоб» — обов’язково, коли підмети в головному й підрядному реченнях РІЗНІ!); 4) умова й допусту: falls («у разі якщо»), obwohl («хоча») та auch wenn / selbst wenn («навіть якщо»).',
    tables: [
      {
        title: '1. Розширені часові сполучники (дієслово у кінці підрядного речення)',
        subtitle: 'Точне позначення одночасності, передування або моменту старту дії',
        headers: ['Сполучник', 'Значення', 'Приклад'],
        rows: [
          ['während', 'під час того як / у той час як (одночасність або протиставлення)', 'Während ich koche, deckt er den Tisch.'],
          ['solange', 'поки / доти, доки триває стан', 'Solange es regnet, bleiben wir im Café.'],
          ['sobald', 'як тільки (одразу після завершення дії)', 'Sobald ich zu Hause bin, rufe ich dich an.'],
          ['seit / seitdem', 'відтоді як (почалося в минулому й триває досі)', 'Seitdem er in Wien wohnt, spricht er viel besser Deutsch.'],
          ['bis / ehe', 'поки не / перш ніж', 'Wir warten, bis der Regen aufhört. / Ehe wir gehen, prüfen wir alles.']
        ],
        example: 'Sobald der Kurs endet, fahren wir nach Hause, weil wir seitdem viel gelernt haben.'
      },
      {
        title: '2. Мета: damit (різні підмети) vs um ... zu (однаковий підмет)',
        subtitle: 'Головне правило вибору конструкції зі значенням «щоб»',
        headers: ['Ситуація', 'Конструкція', 'Приклад'],
        rows: [
          ['РІЗНІ підмети (я роблю, щоб ти/він...)', 'damit + підмет 2 + ... + дієслово (кінець)', 'Ich erkläre es langsam, damit du alles verstehst.'],
          ['ОДНАКОВИЙ підмет (я роблю, щоб я...)', 'um ... zu + Infinitiv (або damit)', 'Ich lerne viel, um die Prüfung zu bestehen.']
        ],
        example: 'Die Eltern arbeiten viel, damit ihre Kinder studieren können.'
      },
      {
        title: '3. Наслідок (sodass / so ... dass), умова (falls) та допусту (auch wenn / selbst wenn)',
        subtitle: 'Як виразити результат дії, гіпотетичну умову та поступку',
        headers: ['Сполучник', 'Значення', 'Приклад'],
        rows: [
          ['sodass / so ..., dass', 'так що / настільки ..., що (наслідок)', 'Es war so kalt, dass der See zufror.'],
          ['falls', 'у разі якщо / раптом (менш імовірна умова)', 'Falls du Hilfe brauchst, melde dich bitte.'],
          ['auch wenn / selbst wenn', 'навіть якщо (посилений допусту)', 'Selbst wenn es regnet, findet das Konzert statt.']
        ],
        example: 'Der Film war so spannend, sodass / dass niemand eingeschlafen ist.'
      }
    ],
    ukrainianTrap:
      'Найчастіша помилка на іспиті B1 — вживати «um ... zu» при різних дійових особах («Ich gebe dir das Buch, um du es liest» — груба помилка!). Якщо в головному реченні одна особа (ich), а в підрядному інша (du/er/die Kinder), дозволений ТІЛЬКИ сполучник «damit»: «Ich gebe dir das Buch, damit du es liest».',
    examTip:
      'У частині Schreiben B1 пара «damit» (при різних особах) та «sodass» / «so ..., dass» (для опису наслідку) одразу піднімає оцінку за граматичну різноманітність.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний сполучник мети (різні підмети): «Я говорю повільніше, щоб ти мене краще розумів».',
        options: [
          'Ich spreche langsamer, damit du mich besser verstehst.',
          'Ich spreche langsamer, um du mich besser zu verstehen.',
          'Ich spreche langsamer, sodass du mich besser verstehst.'
        ],
        answer: 'Ich spreche langsamer, damit du mich besser verstehst.',
        explanation: 'Підмети різні (ich і du), тому для вираження мети потрібен сполучник damit із дієсловом у кінці.'
      },
      {
        type: 'fill',
        prompt: 'Впиши сполучник («як тільки»): «___ der Zug ankommt, steigen wir sofort aus.»',
        placeholder: 'Sobald...',
        answer: 'Sobald',
        explanation: '«Як тільки» у німецькій — sobald; дієслово ankommt пишеться разом у кінці підрядного речення.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення наслідку: «Він говорив так тихо, що я нічого не зрозумів» (so leise, dass).',
        tokens: ['Er', 'sprach', 'so', 'leise,', 'dass', 'ich', 'nichts', 'verstanden', 'habe.'],
        answer: 'Er sprach so leise, dass ich nichts verstanden habe.',
        explanation: 'Корелят so + прислівник leise у головному реченні поєднується з підрядним наслідку через dass.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Відтоді як я регулярно бігаю, я почуваюся значно бадьорішим»?',
        options: [
          'Seitdem ich regelmäßig jogge, fühle ich mich viel fitter.',
          'Sobald ich regelmäßig jogge, fühle ich mich viel fitter.',
          'Bevor ich regelmäßig jogge, fühle ich mich viel fitter.'
        ],
        answer: 'Seitdem ich regelmäßig jogge, fühle ich mich viel fitter.',
        explanation: 'Дія почалася в минулому і триває досі — використовуємо сполучник seitdem (або seit).'
      },
      {
        type: 'fill',
        prompt: 'Впиши сполучник умови («у разі якщо»): «___ du morgen keine Zeit hast, verschieben wir den Termin.»',
        placeholder: 'Falls...',
        answer: 'Falls',
        explanation: 'Falls означає «у разі якщо» і ставить дієслово hast у кінець підрядного речення.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Навіть якщо квитки дорогі, ми все одно поїдемо на концерт».',
        options: [
          'Selbst wenn die Tickets teuer sind, fahren wir zum Konzert.',
          'Selbst wenn die Tickets sind teuer, fahren wir zum Konzert.',
          'Damit die Tickets teuer sind, fahren wir zum Konzert.'
        ],
        answer: 'Selbst wenn die Tickets teuer sind, fahren wir zum Konzert.',
        explanation: 'Посилений допусту «навіть якщо» передається через selbst wenn (або auch wenn) з дієсловом у кінці.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Поки ти готуєш каву, я швидко перегляну пошту» (während).',
        tokens: ['Während', 'du', 'Kaffee', 'kochst,', 'checke', 'ich', 'kurz', 'meine', 'E-Mails.'],
        answer: 'Während du Kaffee kochst, checke ich kurz meine E-Mails.',
        explanation: 'Одночасність двох дій: während + дієслово kochst у кінці, а головне речення починається з дієслова checke.'
      }
    ]
  },

  {
    id: 'b1_13_doppelkonnektoren_adverbien_ersatzinfinitiv',
    level: 'B1',
    order: 13,
    isFree: false,
    title: 'Двоскладні сполучники, прислівники-зв’язки та Ersatzinfinitiv',
    germanTitle: 'Zweiteilige Konnektoren, Konjunktionaladverbien & Ersatzinfinitiv',
    goal: 'Вільно поєднувати аргументи парними сполучниками (sowohl ... als auch, einerseits ... andererseits) і будувати Perfekt із модальними дієсловами (Ersatzinfinitiv).',
    ruleSummary:
      'Для логічної аргументації на рівні B1 ключові парні сполучники: sowohl ... als auch (як ..., так і ...), nicht nur ..., sondern auch (не лише ..., а й ...), entweder ... oder (або ..., або ...), weder ... noch (ні ..., ні ...), zwar ..., aber (хоча ..., але ...) та einerseits ..., andererseits (з одного боку ..., з іншого боку ...). Прислівники-зв’язки (infolgedessen — внаслідок цього, dadurch — завдяки цьому, dagegen/hingegen — натомість, immerhin — принаймні/все-таки, übrigens — до речі, schließlich — зрештою, jedenfalls — у будь-якому разі) займають 1-шу позицію в реченні, тому дієвідмінне дієслово стоїть одразу після них на 2-му місці. Окрема важлива конструкція B1 — Ersatzinfinitiv (подвійний інфінітив): коли модальне дієслово стоїть у Perfekt разом з іншим дієсловом, замість Partizip II модального дієслова (gekonnt/gemusst) у кінці стоять два інфінітиви: «Ich habe das nicht machen können». У підрядному реченні (з weil, dass тощо) у цій конструкції діє особливе правило порядку слів: відмінюване дієслово haben НЕ йде в самий кінець, а стає ПЕРЕД двома інфінітивами: «..., weil ich das nicht habe machen können».',
    tables: [
      {
        title: '1. Двоскладні сполучники для аргументації (B1)',
        subtitle: 'Особливо корисні для висловлення власної думки (Sprechen & Schreiben Teil 2)',
        headers: ['Парний сполучник', 'Переклад', 'Приклад'],
        rows: [
          ['sowohl ..., als auch ...', 'як ..., так і ...', 'Das Angebot ist sowohl günstig als auch flexibel.'],
          ['nicht nur ..., sondern auch ...', 'не лише ..., а й ...', 'Sie spricht nicht nur Deutsch, sondern auch Französisch.'],
          ['einerseits ..., andererseits ...', 'з одного боку ..., з іншого боку ...', 'Einerseits spart man Zeit, andererseits kostet es mehr Geld.'],
          ['zwar ..., aber ...', 'хоча (правда) ..., але ...', 'Die Arbeit ist zwar anstrengend, aber macht viel Spaß.'],
          ['weder ... noch / entweder ... oder', 'ні ... ні / або ... або', 'Er hat weder angerufen noch geschrieben.']
        ],
        example: 'Einerseits ist Homeoffice bequem, andererseits fehlt der direkte Kontakt zu Kollegen.'
      },
      {
        title: '2. Прислівники-зв’язки у тексті (дієслово на 2-му місці!)',
        subtitle: 'Вони займають 1-шу позицію в реченні, тому після них одразу йде дієслово',
        headers: ['Прислівник', 'Значення', 'Приклад'],
        rows: [
          ['infolgedessen / dadurch', 'внаслідок цього / завдяки цьому', 'Er hat viel geübt. Dadurch hat er die Prüfung geschafft.'],
          ['dagegen / hingegen', 'натомість, на противагу цьому', 'Mein Bruder mag Sport, ich hingegen lese lieber.'],
          ['immerhin', 'принаймні, все-таки (позитивна оцінка)', 'Es hat geregnet, immerhin war es nicht kalt.'],
          ['übrigens / schließlich / jedenfalls', 'до речі / зрештою / у будь-якому разі', 'Übrigens beginnt der Kurs schon morgen.']
        ],
        example: 'Der Zug hatte Verspätung; infolgedessen habe ich den Anschluss verpasst.'
      },
      {
        title: '3. Ersatzinfinitiv (Perfekt модальних дієслів у складному реченні)',
        subtitle: 'Замість Partizip II модального дієслова в кінці стоять два інфінітиви!',
        headers: ['Ситуація', 'Формула', 'Приклад'],
        rows: [
          ['Головне речення в Perfekt', 'haben + ... + Infinitiv (основний) + Infinitiv (модальний)', 'Ich habe gestern leider nicht kommen können.'],
          ['Підрядне речення з weil/dass', '..., weil + підмет + ... + haben + Infinitiv + Infinitiv', 'Er war traurig, weil er nicht hat mitfahren dürfen.']
        ],
        example: 'Wir haben das Problem zum Glück schnell lösen können.'
      }
    ],
    ukrainianTrap:
      'У минулому часі Perfekt із модальним дієсловом ніколи не кажуть «Ich habe das nicht machen gekonnt»! Замість «gekonnt» ставимо інфінітив «können»: «Ich habe das nicht machen können» (два інфінітиви підряд у кінці речення).',
    examTip:
      'На усному іспиті Goethe/telc B1 (частина обговорення теми «За і проти») зв’язка «Einerseits ..., andererseits ...» та «Sowohl ..., als auch ...» одразу структурує твою відповідь і додає балів.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний Ersatzinfinitiv: «Я вчора, на жаль, не зміг прийти» (Perfekt + können).',
        options: [
          'Ich habe gestern leider nicht kommen können.',
          'Ich habe gestern leider nicht kommen gekonnt.',
          'Ich bin gestern leider nicht kommen können.'
        ],
        answer: 'Ich habe gestern leider nicht kommen können.',
        explanation: 'У Perfekt модального дієслова разом з основним дієсловом використовується подвійний інфінітив: kommen können.'
      },
      {
        type: 'fill',
        prompt: 'Доповни парний сполучник: «Er beherrscht sowohl Englisch ___ auch Spanisch.»',
        placeholder: 'als...',
        answer: 'als',
        explanation: 'Стійка пара «як ..., так і ...» — це sowohl ..., als auch ...'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з аргументацією: «З одного боку робота цікава, з іншого боку вона вимагає багато часу».',
        tokens: ['Einerseits', 'ist', 'die', 'Arbeit', 'interessant,', 'andererseits', 'braucht', 'sie', 'viel', 'Zeit.'],
        answer: 'Einerseits ist die Arbeit interessant, andererseits braucht sie viel Zeit.',
        explanation: 'Після einerseits і andererseits дієвідмінне дієслово стоїть на 2-му місці (ist / braucht).'
      },
      {
        type: 'choice',
        prompt: 'Яке слово означає «принаймні / все-таки» в реченні: «Ми не виграли, але принаймні добре зіграли»?',
        options: [
          'Wir haben nicht gewonnen, aber immerhin haben wir gut gespielt.',
          'Wir haben nicht gewonnen, aber infolgedessen haben wir gut gespielt.',
          'Wir haben nicht gewonnen, aber übrigens haben wir gut gespielt.'
        ],
        answer: 'Wir haben nicht gewonnen, aber immerhin haben wir gut gespielt.',
        explanation: 'Immerhin вводить втішний або позитивний підсумок («принаймні / все ж таки»).'
      },
      {
        type: 'fill',
        prompt: 'Впиши інфінітив модального дієслова в кінці: «Sie hat den Vertrag gestern noch unterschreiben ___.» (müssen)',
        placeholder: 'müssen...',
        answer: 'müssen',
        explanation: 'Ersatzinfinitiv: після unterschreiben у Perfekt ставимо інфінітив müssen (а не gemusst).'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний порядок слів після «dadurch» («завдяки цьому»): «Він багато читав. Завдяки цьому він покращив свій стиль».',
        options: [
          'Dadurch hat er seinen Stil verbessert.',
          'Dadurch er hat seinen Stil verbessert.',
          'Dadurch seinen Stil hat er verbessert.'
        ],
        answer: 'Dadurch hat er seinen Stil verbessert.',
        explanation: 'Dadurch займає 1-шу позицію в реченні, тому допоміжне дієслово hat стоїть на 2-му місці.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Вона не лише розумна, а й дуже працьовита» (nicht nur ..., sondern auch).',
        tokens: ['Sie', 'ist', 'nicht', 'nur', 'klug,', 'sondern', 'auch', 'sehr', 'fleißig.'],
        answer: 'Sie ist nicht nur klug, sondern auch sehr fleißig.',
        explanation: 'Парний сполучник nicht nur ..., sondern auch ... поєднує два однорідні прикметники.'
      }
    ]
  },

  {
    id: 'b1_14_wortbildung_suffixe_komposita',
    level: 'B1',
    order: 14,
    isFree: false,
    title: 'Словотвір B1: суфікси іменників і прикметників та Komposita',
    germanTitle: 'Wortbildung: Suffixe, Präfixe (un-, -los, -bar, -voll) & Komposita',
    goal: 'Визначати рід іменників за розширеним списком суфіксів, утворювати прикметники з префіксами й суфіксами та правильно з’єднувати складні іменники (Komposita).',
    ruleSummary:
      'На рівні B1 знання словотвору дозволяє розуміти сотні незнайомих слів без словника: 1) рід іменника надійно підказують суфікси (-ung, -heit, -keit, -schaft, -tät, -ion, -ik → die; -chen, -lein, -ment, -um → das; -er, -ling, -ismus → der); 2) прикметники утворюються за допомогою префікса un- (заперечення) та суфіксів -lich, -ig, -isch, -sam, -bar (можливість), -los (відсутність чогось = «без...»), -voll (наповненість = «сповнений...»); 3) у складних іменниках (Komposita) рід і множину визначає ОСТАННЄ слово, а між частинами часто ставиться сполучна морфема -s-, -n- або -en-.',
    tables: [
      {
        title: '1. Прогнозований рід іменників за суфіксами (B1)',
        subtitle: 'Додаємо інтернаціональні та абстрактні суфікси до базового списку A2',
        headers: ['Артикль', 'Суфікси', 'Приклади слів B1'],
        rows: [
          ['die (жіночий рід)', '-ung, -heit, -keit, -schaft, -tät, -ion, -ik', 'die Freundschaft, die Universität, die Diskussion, die Technik'],
          ['das (середній рід)', '-chen, -lein, -ment, -um', 'das Dokument, das Instrument, das Zentrum, das Datum'],
          ['der (чоловічий рід)', '-er (дійова особа/прилад), -ling, -ismus', 'der Empfänger, der Frühling, der Optimismus, der Tourismus']
        ],
        example: 'Die Diskussion über den Tourismus im Zentrum war sehr interessant.'
      },
      {
        title: '2. Утворення прикметників: суфікси та префікс un-',
        subtitle: 'Зверни увагу на антоніми з -voll та -los',
        headers: ['Морфема', 'Значення', 'Приклади'],
        rows: [
          ['un- (префікс)', 'заперечення («не-»)', 'unmöglich, unfreundlich, unzufrieden, unglaublich'],
          ['-los (суфікс)', 'відсутність («без-»)', 'arbeitslos, kostenlos, fehlerlos, endlos'],
          ['-voll (суфікс)', 'наявність / повнота', 'wertvoll, sinnvoll, liebevoll, hoffnungsvoll'],
          ['-bar (суфікс)', 'можливість дії', 'machbar, erreichbar, essbar, bezahlbar'],
          ['-lich / -ig / -isch / -sam', 'ознака / приналежність / схильність', 'freundlich, ruhig, typisch, sparsam, aufmerksam']
        ],
        example: 'Der Kurs ist kostenlos, sehr sinnvoll und für alle erreichbar.'
      },
      {
        title: '3. Складні іменники (Komposita) та сполучні морфеми',
        subtitle: 'Головне слово — ОСТАННЄ; між частинами часто з’являється -s-, -n- або -en-',
        headers: ['Складові слова', 'Сполучний елемент', 'Складне слово + артикль останнього слова'],
        rows: [
          ['die Arbeit + der Platz', '-s- (після -ung, -heit, -keit, -ion, -tät)', 'der Arbeitsplatz (чол. рід за der Platz)'],
          ['die Prüfung + die Angst', '-s-', 'die Prüfungsangst (жін. рід за die Angst)'],
          ['die Straße + die Bahn', '-n-', 'die Straßenbahn (жін. рід за die Bahn)'],
          ['das Wort + das Buch', 'без сполучника', 'das Wörterbuch (сер. рід за das Buch)']
        ],
        example: 'Die Straßenbahn hält direkt vor meinem neuen Arbeitsplatz.'
      }
    ],
    ukrainianTrap:
      'У складному іменнику рід завжди визначається за ОСТАННІМ словом: «die Arbeit + der Platz = der Arbeitsplatz» (чоловічий рід, хоча die Arbeit жіночого роду!). І не плутай суфікси -los (arbeitslos — безробітний, kostenfrei/kostenlos — безкоштовний) та -voll (wertvoll — цінний, sinnvoll — змістовний).',
    examTip:
      'Якщо на іспиті B1 трапилося довге складне слово, поділи його з кінця: останнє слово дасть тобі і головне значення, і точний рід (der/die/das).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Який артикль має слово «die/der/das Dokument» (суфікс -ment)?',
        options: ['das Dokument', 'die Dokument', 'der Dokument'],
        answer: 'das Dokument',
        explanation: 'Іменники із суфіксом -ment (das Dokument, das Instrument, das Medikament) мають середній рід (das).'
      },
      {
        type: 'fill',
        prompt: 'Утвори прикметник зі значенням «без роботи / безробітний»: «Er ist seit zwei Monaten ___.» (Arbeit + -los)',
        placeholder: 'arbeitslos...',
        answer: 'arbeitslos',
        explanation: 'Суфікс -los означає відсутність чогось («без»): die Arbeit + -s- + -los → arbeitslos.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення зі складним іменником (die Prüfung + -s- + die Angst): «У багатьох студентів є страх перед іспитами».',
        tokens: ['Viele', 'Studenten', 'haben', 'große', 'Prüfungsangst.'],
        answer: 'Viele Studenten haben große Prüfungsangst.',
        explanation: 'Після суфікса -ung у складному слові завжди ставиться сполучна -s-: die Prüfungsangst.'
      },
      {
        type: 'choice',
        prompt: 'Якого роду складне слово «Arbeitsplatz» (die Arbeit + der Platz)?',
        options: ['der Arbeitsplatz', 'die Arbeitsplatz', 'das Arbeitsplatz'],
        answer: 'der Arbeitsplatz',
        explanation: 'Рід складного іменника визначає останнє слово: der Platz → der Arbeitsplatz.'
      },
      {
        type: 'fill',
        prompt: 'Утвори антонім до слова «möglich» за допомогою префікса un-: «Das ist leider ___.»',
        placeholder: 'unmöglich...',
        answer: 'unmöglich',
        explanation: 'Префікс un- надає прикметнику протилежного значення: möglich → unmöglich (неможливий).'
      },
      {
        type: 'choice',
        prompt: 'Обери прикметник зі значенням «змістовний / доцільний» (der Sinn + -voll):',
        options: ['sinnvoll', 'sinnlos', 'sinnbar'],
        answer: 'sinnvoll',
        explanation: 'Суфікс -voll передає повноту якості: sinnvoll («сповнений сенсу, доцільний»), а sinnlos — «безглуздий».'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Дискусія про туризм була дуже цікавою» (die Diskussion, der Tourismus).',
        tokens: ['Die', 'Diskussion', 'über', 'den', 'Tourismus', 'war', 'sehr', 'interessant.'],
        answer: 'Die Diskussion über den Tourismus war sehr interessant.',
        explanation: 'Суфікс -ion → die Diskussion (жін. рід); суфікс -ismus → der Tourismus (чол. рід, в Akk. den Tourismus).'
      }
    ]
  },

  {
    id: 'b1_final_exam',
    level: 'B1',
    order: 15,
    isFree: false,
    isFinalExam: true,
    title: 'Фінальний іспит рівня B1',
    germanTitle: 'Abschlusstest B1 (Goethe / telc B1 Niveau & Fehler-Training)',
    goal: 'Комплексна перевірка всіх тем рівня B1: Genitiv, n-Deklination, субстантивація, часи й пасив, Konjunktiv I/II, Partizip I/II, відносні речення, складнопідрядні речення та словотвір.',
    ruleSummary:
      'Цей підсумковий тест охоплює всі ключові теми граматики рівня B1. Як і в попередніх рівнях, якщо ти припустишся помилки в завданні з певної теми, система автоматично додасть 2 додаткові вправи на закріплення цієї теми в кінець іспиту. Для успішного зарахування рівня потрібно набрати від 70% правильних відповідей.',
    tables: [
      {
        title: 'Правила фінального іспиту рівня B1',
        subtitle: 'Формат перевірки та автоматичне відпрацювання слабких тем',
        headers: ['Параметр', 'Умова'],
        rows: [
          ['Кількість завдань', '12 змішаних завдань з усіх розділів курсу B1'],
          ['Розумне закріплення', 'Помилка в темі X → +2 додаткові вправи з теми X у кінець тесту'],
          ['Прохідний поріг', 'від 70% правильних відповідей → «Засвоєно ✓» + 75 🪙'],
          ['Нагорода за відповідь', '+10 XP та +10 🪙 за кожну правильну відповідь']
        ],
        example: 'Wer alle Themen gut beherrscht, besteht die B1-Prüfung problemlos.'
      }
    ],
    ukrainianTrap:
      'На рівні B1 помилки найчастіше виникають на стику двох правил: наприклад, коли потрібно одночасно обрати правильний сполучник (damit vs um...zu, obwohl vs trotzdem) і поставити дієслово в потрібну позицію або форму (Ersatzinfinitiv, Konjunktiv II, Passiv).',
    examTip:
      'Перед натисканням відповіді перевір: 1) де стоїть відмінюване дієслово (2-ге місце чи кінець); 2) який відмінок вимагає прийменник/дієслово; 3) чи збігаються підмети для damit / um ... zu.',
    exercises: [
      {
        type: 'choice',
        sourceLessonId: 'b1_1_kasus_genitiv_ndekl',
        topicTag: 'Genitiv та n-Deklination',
        prompt: 'Обери правильний варіант: «На підставі поганої погоди рейс скасували» (aufgrund + Genitiv).',
        options: [
          'Aufgrund des schlechten Wetters wurde der Flug abgesagt.',
          'Aufgrund dem schlechten Wetter wurde der Flug abgesagt.',
          'Aufgrund den schlechten Wetter wurde der Flug abgesagt.'
        ],
        answer: 'Aufgrund des schlechten Wetters wurde der Flug abgesagt.',
        explanation: 'Aufgrund вимагає Genitiv: das Wetter → des schlechten Wetters.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_2_nominalisierung_indefinita',
        topicTag: 'Субстантивація прикметників і дієприкметників',
        prompt: 'Обери правильну форму: «Новий службовець працює тут із понеділка» (ein Angestellter).',
        options: [
          'Ein neuer Angestellter arbeitet seit Montag hier.',
          'Ein neuer Angestellte arbeitet seit Montag hier.',
          'Ein neuen Angestellter arbeitet seit Montag hier.'
        ],
        answer: 'Ein neuer Angestellter arbeitet seit Montag hier.',
        explanation: 'Після ein у Nominativ чоловічого роду субстантивований дієприкметник отримує -er: ein neuer Angestellter.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_3_tempora_vergangenheit_zukunft',
        topicTag: 'Часи B1 (Plusquamperfekt / Futur II)',
        prompt: 'Обери правильний Plusquamperfekt: «Після того як вона склала іспит, вона поїхала у відпустку».',
        options: [
          'Nachdem sie die Prüfung bestanden hatte, fuhr sie in Urlaub.',
          'Nachdem sie die Prüfung bestand hatte, fuhr sie in Urlaub.',
          'Nachdem sie die Prüfung bestanden war, fuhr sie in Urlaub.'
        ],
        answer: 'Nachdem sie die Prüfung bestanden hatte, fuhr sie in Urlaub.',
        explanation: 'Попередня дія в минулому передається через Plusquamperfekt: bestanden hatte.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_4_passiv_alle_formen_alternativen',
        topicTag: 'Пасив та альтернативи пасиву',
        prompt: 'Обери правильний Perfekt пасиву: «Лист уже відправили».',
        options: [
          'Der Brief ist schon abgeschickt worden.',
          'Der Brief ist schon abgeschickt geworden.',
          'Der Brief hat schon abgeschickt worden.'
        ],
        answer: 'Der Brief ist schon abgeschickt worden.',
        explanation: 'У Perfekt пасиву вживається форма worden (без ge-): ist abgeschickt worden.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_5_konjunktiv2_vergangenheit_konjunktiv1',
        topicTag: 'Konjunktiv II (минулий час) та Konjunktiv I',
        prompt: 'Обери правильний Konjunktiv II минулого часу: «Якби я це знав, я б не прийшов».',
        options: [
          'Wenn ich das gewusst hätte, wäre ich nicht gekommen.',
          'Wenn ich das wusste, würde ich nicht kommen.',
          'Wenn ich das gewusst wäre, hätte ich nicht gekommen.'
        ],
        answer: 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.',
        explanation: 'Нереальна умова в минулому будується через hätte/wäre + Partizip II в обох частинах.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_6_verben_praepositionen_reflexiv_da_wo',
        topicTag: 'Керування дієслів та da(r)- / wo(r)-',
        prompt: 'Обери правильний варіант: «Усе залежить від погоди» (abhängen von + Dativ).',
        options: [
          'Alles hängt vom Wetter ab.',
          'Alles hängt auf das Wetter ab.',
          'Alles hängt über dem Wetter ab.'
        ],
        answer: 'Alles hängt vom Wetter ab.',
        explanation: 'Abhängen керує прийменником von + Dativ: von + dem Wetter → vom Wetter.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_7_infinitiv_brauchen_zu',
        topicTag: 'Інфінітивні звороти та brauchen + zu',
        prompt: 'Обери правильний варіант: «Тобі не потрібно сьогодні готувати вечерю» (brauchen).',
        options: [
          'Du brauchst heute kein Abendessen zu kochen.',
          'Du brauchst heute kein Abendessen kochen.',
          'Du musst heute kein Abendessen zu kochen.'
        ],
        answer: 'Du brauchst heute kein Abendessen zu kochen.',
        explanation: 'Конструкція nicht/kein ... brauchen вимагає частки zu перед інфінітивом у кінці.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_8_partizip_1_2_attribut',
        topicTag: 'Partizip I та Partizip II як означення',
        prompt: 'Обери правильну форму: «Дитина, яка спить, лежить у ліжку» (Partizip I, das Kind).',
        options: [
          'Das schlafende Kind liegt im Bett.',
          'Das geschlafene Kind liegt im Bett.',
          'Das schlafend Kind liegt im Bett.'
        ],
        answer: 'Das schlafende Kind liegt im Bett.',
        explanation: 'Активна одночасна дія передається через Partizip I (schlafend) + закінчення -e після das.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_9_relativsaetze_alle_kasus_was_wo',
        topicTag: 'Відносні речення (Genitiv / was / wo)',
        prompt: 'Обери правильний відносний займенник у Genitiv: «Ось чоловік, чия машина стоїть перед будинком».',
        options: [
          'Hier ist der Mann, dessen Auto vor dem Haus steht.',
          'Hier ist der Mann, deren Auto vor dem Haus steht.',
          'Hier ist der Mann, dem Auto vor dem Haus steht.'
        ],
        answer: 'Hier ist der Mann, dessen Auto vor dem Haus steht.',
        explanation: 'Власник чоловічого роду (der Mann) → у Genitiv вживається dessen (без артикля перед Auto).'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_11_adjektivdeklination_komparation_b1',
        topicTag: 'Відмінювання прикметників та je ..., desto ...',
        prompt: 'Обери правильний порядок слів: «Чим більше ти читаєш, тим більшим стає твій словниковий запас».',
        options: [
          'Je mehr du liest, desto größer wird dein Wortschatz.',
          'Je mehr du liest, desto größer dein Wortschatz wird.',
          'Je mehr liest du, desto größer wird dein Wortschatz.'
        ],
        answer: 'Je mehr du liest, desto größer wird dein Wortschatz.',
        explanation: 'Після desto größer одразу стоїть дієслово wird (2-га позиція головного речення).'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_12_nebensaetze_konnektoren_b1',
        topicTag: 'Складнопідрядні речення (damit / sodass / sobald)',
        prompt: 'Обери правильний сполучник мети (різні підмети): «Я говорю повільніше, щоб ти мене краще розумів».',
        options: [
          'Ich spreche langsamer, damit du mich besser verstehst.',
          'Ich spreche langsamer, um du mich besser zu verstehen.',
          'Ich spreche langsamer, sodass du mich besser verstehst.'
        ],
        answer: 'Ich spreche langsamer, damit du mich besser verstehst.',
        explanation: 'При різних підметах (ich і du) для мети вживається сполучник damit.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b1_13_doppelkonnektoren_adverbien_ersatzinfinitiv',
        topicTag: 'Двоскладні сполучники та Ersatzinfinitiv',
        prompt: 'Обери правильний Ersatzinfinitiv: «Я вчора, на жаль, не зміг прийти» (Perfekt + können).',
        options: [
          'Ich habe gestern leider nicht kommen können.',
          'Ich habe gestern leider nicht kommen gekonnt.',
          'Ich bin gestern leider nicht kommen können.'
        ],
        answer: 'Ich habe gestern leider nicht kommen können.',
        explanation: 'У Perfekt модального дієслова разом з інфінітивом використовується подвійний інфінітив: kommen können.'
      }
    ]
  }
];
