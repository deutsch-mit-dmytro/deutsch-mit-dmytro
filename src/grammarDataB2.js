export const GRAMMAR_LESSONS_B2 = [
  {
    id: 'b2_1_tempora_system_futur2',
    level: 'B2',
    order: 1,
    isFree: true,
    title: 'Повна система 6 часів, стилістика та обидві функції Futur II',
    germanTitle: 'Das Tempussystem (alle 6 Tempora), Stilistik & Futur II',
    goal: 'Упевнено розмежовувати стилістичне вживання всіх 6 часів у писемній та розмовній мові та безпомилково будувати Futur II у двох його функціях.',
    ruleSummary:
      'На рівні B2 володіння часами означає не лише знання форм, а й стилістичну точність: у розмовній мові для минулого домінує Perfekt (крім sein, haben, werden та модальних дієслів, які вживаються у Präteritum), тоді як у публіцистиці, літературі, новинах та офіційних звітах базовим часом розповіді є Präteritum. Plusquamperfekt передає передування в минулому (особливо у зв’язках із nachdem, bevor, kaum dass), а Präsens у живій мові часто замінює Futur I, якщо в реченні є чіткий маркер майбутнього часу (morgen, nächste Woche). Особливу увагу на B2 приділяють часу Futur II (werden + Partizip II + haben/sein): він виконує дві принципово різні функції — 1) виражає дію, яка буде повністю завершена до певного моменту в майбутньому (часто з bis + час); 2) виражає припущення мовця щодо події, яка вже відбулася в минулому (часто з wohl, bestimmt, sicher).',
    tables: [
      {
        title: '1. Повна система всіх 6 часів німецької мови (на прикладі schreiben та fahren)',
        subtitle: 'Зведена таблиця утворення всіх часових форм із допоміжними дієсловами haben та sein',
        headers: ['Час', 'Формула утворення', 'Приклад із haben (schreiben)', 'Приклад із sein (fahren)'],
        rows: [
          ['Präsens', 'Основа + особове закінчення', 'Ich schreibe den Bericht.', 'Er fährt nach München.'],
          ['Präteritum', 'Основа Prät. + закінчення', 'Ich schrieb den Bericht.', 'Er fuhr nach München.'],
          ['Perfekt', 'haben / sein (Präs.) + Partizip II', 'Ich habe den Bericht geschrieben.', 'Er ist nach München gefahren.'],
          ['Plusquamperfekt', 'hatte / war (Prät.) + Partizip II', 'Ich hatte den Bericht geschrieben.', 'Er war nach München gefahren.'],
          ['Futur I', 'werden (Präs.) + Infinitiv', 'Ich werde den Bericht schreiben.', 'Er wird nach München fahren.'],
          ['Futur II', 'werden (Präs.) + Partizip II + haben/sein', 'Ich werde den Bericht geschrieben haben.', 'Er wird nach München gefahren sein.']
        ],
        example: 'Bis Freitag werde ich alle Unterlagen geprüft haben, nachdem ich sie gestern erhalten hatte.'
      },
      {
        title: '2. Стилістичне розмежування часів (писемна/офіційна vs розмовна мова)',
        subtitle: 'Як носії обирають час залежно від жанру тексту та комунікативної ситуації',
        headers: ['Час / Контраст', 'Сфера вживання (Стилістика)', 'Приклад'],
        rows: [
          ['Präteritum vs Perfekt', 'Präteritum — новини, біографії, романи, офіційні звіти; Perfekt — діалоги, особисті листи, усні розповіді', 'Zeitung: „Der Minister trat zurück.“ / Gespräch: „Der Minister ist zurückgetreten.“'],
          ['Präsens для майбутнього vs Futur I', 'Präsens — запланована дія з обставиною часу; Futur I — обіцянка, прогноз, намір або припущення', 'Morgen fliege ich nach Wien. / Es wird morgen sicher regnen.'],
          ['Plusquamperfekt', 'Обов’язкове узгодження передування в минулому (часто після nachdem)', 'Nachdem die Sitzung beendet war, verließen alle den Saal.']
        ],
        example: 'Während man im Alltag sagt „Ich habe das Buch gelesen“, schreibt man in einer Rezension „Der Autor verfasste das Werk 2024“.'
      },
      {
        title: '3. Дві функції Futur II та порядок слів у підрядному реченні',
        subtitle: 'Увага на рамку в кінці речення: Partizip II + haben/sein (а в підрядному — werden у самому кінці)',
        headers: ['Функція Futur II', 'Маркери в реченні', 'Приклад (головне та підрядне речення)'],
        rows: [
          ['1. Завершена дія в майбутньому (до певного дедлайну)', 'bis morgen, bis Ende der Woche, in zwei Jahren', 'Bis morgen Abend werde ich das Projekt abgeschlossen haben.'],
          ['2. Припущення щодо події в минулому', 'wohl, bestimmt, sicher, vermutlich, wahrscheinlich', 'Er wird den Zug wohl verpasst haben. / Sie wird schon angekommen sein.'],
          ['Порядок слів у підрядному реченні (weil, dass)', '..., dass + підмет + ... + Partizip II + haben/sein + werden', 'Ich bin sicher, dass er die E-Mail schon gelesen haben wird.']
        ],
        example: 'Bis nächste Woche wird das Team die Aufgabe erledigt haben.'
      }
    ],
    ukrainianTrap:
      'У Futur II в кінці речення завжди стоять два елементи: Partizip II основного дієслова + інфінітив haben або sein («Er wird das Buch gelesen haben», «Sie wird nach Hause gefahren sein»). Не плутай вибір haben/sein у кінці Futur II — він такий самий, як у звичайному Perfekt! А в підрядному реченні відмінюване werden стає в самий кінець після haben/sein («..., weil er den Zug verpasst haben wird»).',
    examTip:
      'У завданнях B2 Lesen та Sprachbausteine конструкція «bis + момент у майбутньому + werden + Partizip II + haben/sein» є класичним маркером Futur II (завершена дія в майбутньому), а слова «wohl / bestimmt» без майбутнього часу вказують на припущення про минуле.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильну форму Futur II (завершена дія до певного моменту в майбутньому): «До завтрашнього вечора я вже закінчу звіт» (abschließen).',
        options: [
          'Bis morgen Abend werde ich den Bericht abgeschlossen haben.',
          'Bis morgen Abend werde ich den Bericht abschließen haben.',
          'Bis morgen Abend habe ich den Bericht abgeschlossen werden.'
        ],
        answer: 'Bis morgen Abend werde ich den Bericht abgeschlossen haben.',
        explanation: 'Futur II утворюється за формулою: werden (werde) + Partizip II (abgeschlossen) + haben.'
      },
      {
        type: 'fill',
        prompt: 'Впиши інфінітив допоміжного дієслова в кінці Futur II (припущення про минуле): «Sie wird bestimmt schon in Berlin angekommen ___.» (ankommen)',
        placeholder: 'sein / haben...',
        answer: 'sein',
        explanation: 'Дієслово ankommen позначає рух і в перфектних часах вимагає sein, тому у Futur II в кінці стоїть інфінітив sein.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення у Futur II (припущення про минуле): «Він, мабуть, забув про нашу зустріч» (vergessen, wohl).',
        tokens: ['Er', 'wird', 'unser', 'Treffen', 'wohl', 'vergessen', 'haben.'],
        answer: 'Er wird unser Treffen wohl vergessen haben.',
        explanation: 'Припущення про минулу дію: wird + ... + Partizip II (vergessen) + haben.'
      },
      {
        type: 'choice',
        prompt: 'Який порядок слів правильний у підрядному реченні з Futur II: «Я впевнений, що до п’ятниці вони вже підпишуть договір» (unterschreiben)?',
        options: [
          'Ich bin sicher, dass sie den Vertrag bis Freitag unterschrieben haben werden.',
          'Ich bin sicher, dass sie den Vertrag bis Freitag werden unterschrieben haben.',
          'Ich bin sicher, dass sie den Vertrag bis Freitag unterschrieben werden haben.'
        ],
        answer: 'Ich bin sicher, dass sie den Vertrag bis Freitag unterschrieben haben werden.',
        explanation: 'У підрядному реченні з Futur II в самому кінці стоїть ланцюжок: Partizip II (unterschrieben) + haben + werden.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму Plusquamperfekt у публіцистичному реченні: «Nachdem die Regierung das Gesetz verabschiedet ___, traten neue Regeln in Kraft.»',
        placeholder: 'hatte / war...',
        answer: 'hatte',
        explanation: 'Передування в минулому (verabschieden бере haben): verabschiedet hatte.'
      },
      {
        type: 'choice',
        prompt: 'Який час стилістично найдоречніший у газетній статті про подію, що сталася вчора?',
        options: [
          'Präteritum (z. B. „Die Konferenz begann um 9 Uhr.“)',
          'Futur II (z. B. „Die Konferenz wird um 9 Uhr begonnen haben.“)',
          'Plusquamperfekt у кожному реченні тексту'
        ],
        answer: 'Präteritum (z. B. „Die Konferenz begann um 9 Uhr.“)',
        explanation: 'У новинах, статтях і писемних повідомленнях базовим часом розповіді про минуле є Präteritum.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення у Futur II: «Через два роки вона вже завершить своє навчання» (abschließen, das Studium).',
        tokens: ['In', 'zwei', 'Jahren', 'wird', 'sie', 'ihr', 'Studium', 'abgeschlossen', 'haben.'],
        answer: 'In zwei Jahren wird sie ihr Studium abgeschlossen haben.',
        explanation: 'Завершена дія в майбутньому до певного моменту: wird + ... + abgeschlossen haben.'
      }
    ]
  },

  {
    id: 'b2_2_doppelte_rektion_praefixe',
    level: 'B2',
    order: 2,
    isFree: false,
    title: 'Дієслова з подвійним керуванням та префікси з однаковим коренем',
    germanTitle: 'Transitive vs. intransitive Verben & trennbare/untrennbare Präfixe',
    goal: 'Розрізняти перехідні й неперехідні пари дієслів (hängen, stecken, erschrecken, schaffen, bewegen, wiegen) та правильно ставити наголос і префікси в дієсловах на кшталт übersetzen, umfahren, unterhalten.',
    ruleSummary:
      'На рівні B2 критично важливо розрізняти дві групи дієслів-пасток. Перша група — дієслова з подвійним керуванням (перехідні з Akkusativ vs неперехідні): у багатьох із них змінюється не лише керування, а й тип відмінювання (слабке vs сильне) та допоміжне дієслово в Perfekt (haben vs sein)! Наприклад: hängen (вішати → hängte, hat gehängt vs висіти → hing, hat gehangen), erschrecken (налякати когось → erschreckte, hat erschreckt vs злякатися самому → erschrak, ist erschrocken), schaffen (створити/витворити → schuf, hat geschaffen vs впоратися/встигнути → schaffte, hat geschafft). Друга група — дієслова з префіксами über-, unter-, um-, durch-, wieder-: коли наголос падає на префікс, дієслово відокремлюване і має буквальне/просторове значення (übersetzen — переправляти на інший берег), а коли наголос на корені — дієслово невідокремлюване і має переносне значення (übersetzen — перекладати текст).',
    tables: [
      {
        title: '1. Пари «дія (перехідне, Akkusativ)» vs «стан / процес (неперехідне)»',
        subtitle: 'Зверни увагу на зміну відмінювання (слабке vs сильне) та вибір haben / sein',
        headers: ['Інфінітив', 'Перехідне (хтось робить щось → Akk.)', 'Неперехідне (стан / зміна стану)'],
        rows: [
          ['hängen', 'вішати: hängte — hat gehängt (Ich hänge das Bild an die Wand.)', 'висіти: hing — hat gehangen (Das Bild hing an der Wand.)'],
          ['stecken', 'встромляти/класти: steckte — hat gesteckt (Er steckte den Schlüssel ins Schloss.)', 'стирчати/знаходитися: steckte/stak — hat gesteckt (Der Schlüssel steckte im Schloss.)'],
          ['legen / liegen', 'класти: legte — hat gelegt', 'лежати: lag — hat gelegen'],
          ['stellen / stehen', 'ставити: stellte — hat gestellt', 'стояти: stand — hat gestanden'],
          ['setzen / sitzen', 'садити: setzte — hat gesetzt', 'сидіти: saß — hat gesessen']
        ],
        example: 'Er hängte den Mantel an den Haken, und der Mantel hing dort bis zum Abend.'
      },
      {
        title: '2. Дієслова зі зміною значення, відмінювання та haben/sein (B2)',
        subtitle: 'erschrecken, schaffen, bewegen, wiegen — класичні пастки рівня B2',
        headers: ['Дієслово', 'Значення 1 (слабке / перехідне)', 'Значення 2 (сильне або інше керування)'],
        rows: [
          ['erschrecken', 'налякати когось (+ Akk): erschreckte — hat erschreckt', 'злякатися самому (неперех.): erschrak — ist erschrocken'],
          ['schaffen', 'впоратися, встигнути, подолати: schaffte — hat geschafft', 'створити, витворити (мистецтво/умови): schuf — hat geschaffen'],
          ['bewegen', 'рухати, ворушити (фізично): bewegte — hat bewegt', 'спонукати когось до чогось (zu + Dat): bewog — hat bewogen'],
          ['wiegen', 'зважувати щось (+ Akk) або важити (мати вагу): wog — hat gewogen', 'гойдати, заколисувати (дитину): wiegte — hat gewiegt']
        ],
        example: 'Der laute Knall erschreckte das Kind, und es ist sehr erschrocken.'
      },
      {
        title: '3. Відокремлювані vs невідділювані префікси з однаковим коренем',
        subtitle: 'Наголос на префіксі = відокремлюване (буквальне); наголос на корені = невідокремлюване (переносне)',
        headers: ['Дієслово', 'Відокремлюване (наголос на префіксі)', 'Невідокремлюване (наголос на корені)'],
        rows: [
          ['übersetzen', 'переправляти на інший берег: Er setzt uns über. (hat übergesetzt)', 'перекладати (мову): Sie übersetzt den Text. (hat übersetzt)'],
          ['umfahren', 'збити / наїхати: Er fährt das Schild um. (hat umgefahren)', 'об’їхати навколо: Er umfährt den Stau. (hat umfahren)'],
          ['unterhalten', 'тримати під чимось: Er hält die Hand unter.', 'розважати / спілкуватися (sich): Wir unterhalten uns gut. (hat unterhalten)'],
          ['durchbrechen', 'переламати навпіл: Er bricht den Stock durch. (hat durchgebrochen)', 'прорвати (блокаду/тишу): Die Sonne durchbricht die Wolken. (hat durchbrochen)'],
          ['wiederholen', 'принести назад / забрати знову: Er holt den Ball wieder. (hat wiedergeholt)', 'повторювати (матеріал): Wir wiederholen die Regel. (hat wiederholt)']
        ],
        example: 'Der Fahrer umfuhr die Baustelle, ohne das Verkehrsschild umzufahren.'
      }
    ],
    ukrainianTrap:
      'Найчастіші помилки на B2: 1) вживати сильну форму «erschrocken» замість «erschreckt», коли хтось налякав іншу людину («Der Hund hat mich erschreckt», але «Ich bin vor dem Hund erschrocken»); 2) казати «hat geschafften/geschaffen» у значенні «впорався з іспитом» — у значенні «впоратися/успішно скласти» дієслово schaffen завжди слабке: «Ich habe die Prüfung geschafft»! А «geschaffen» — це «створив (шедевр, робочі місця)».',
    examTip:
      'Для перевірки префіксів über-, um-, unter-, durch- подивись на Partizip II у тексті: якщо всередині є -ge- (umgefahren, durchgebrochen), префікс відокремлюваний і значення буквальне/фізичне; якщо -ge- немає (umfahren, durchbrochen), значення переносне або обхідне.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний Perfekt: «Собака несподівано налякав дитину» (jemanden erschrecken — перехідне дієслово).',
        options: [
          'Der Hund hat das Kind plötzlich erschreckt.',
          'Der Hund ist das Kind plötzlich erschrocken.',
          'Der Hund hat das Kind plötzlich erschrocken.'
        ],
        answer: 'Der Hund hat das Kind plötzlich erschreckt.',
        explanation: 'Коли хтось лякає когось (перехідне дієслово з Akkusativ), erschrecken відмінюється як слабке дієслово: hat erschreckt.'
      },
      {
        type: 'fill',
        prompt: 'Впиши Partizip II від schaffen у значенні «створити нові робочі місця»: «Die Firma hat 200 neue Arbeitsplätze ___.»',
        placeholder: 'geschaffen / geschafft...',
        answer: 'geschaffen',
        explanation: 'У значенні «створити, заснувати, витворити» schaffen відмінюється як сильне дієслово: schuf — hat geschaffen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з невідокремлюваним префіксом: «Водій об’їхав затор на автобані» (umfahren — об’їжджати, Präteritum).',
        tokens: ['Der', 'Fahrer', 'umfuhr', 'den', 'Stau', 'auf', 'der', 'Autobahn.'],
        answer: 'Der Fahrer umfuhr den Stau auf der Autobahn.',
        explanation: 'У значенні «об’їхати навколо» дієслово umfahren невідокремлюване (наголос на корені): umfuhr.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати в Präteritum: «Картина висіла над диваном» (hängen — стан, неперехідне)?',
        options: [
          'Das Bild hing über dem Sofa.',
          'Das Bild hängte über dem Sofa.',
          'Das Bild gehangen über dem Sofa.'
        ],
        answer: 'Das Bild hing über dem Sofa.',
        explanation: 'У значенні стану («висіти») дієслово hängen сильне: hing — hat gehangen.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму Präteritum від bewegen у значенні «спонукати до рішення»: «Was ___ dich zu diesem Schritt?»',
        placeholder: 'bewog / bewegte...',
        answer: 'bewog',
        explanation: 'У переносному значенні «спонукати когось до дії» bewegen відмінюється як сильне дієслово: bewog — hat bewogen.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант: «Перекладачка вже переклала статтю німецькою» (übersetzen).',
        options: [
          'Die Dolmetscherin hat den Artikel schon ins Deutsche übersetzt.',
          'Die Dolmetscherin hat den Artikel schon ins Deutsche übergesetzt.',
          'Die Dolmetscherin ist den Artikel schon ins Deutsche übersetzt.'
        ],
        answer: 'Die Dolmetscherin hat den Artikel schon ins Deutsche übersetzt.',
        explanation: 'У значенні «перекладати з мови на мову» übersetzen невідокремлюване (без -ge-): übersetzt.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Вона дуже злякалася, коли почула грім» (erschrecken — неперехідне, Perfekt).',
        tokens: ['Sie', 'ist', 'sehr', 'erschrocken,', 'als', 'sie', 'den', 'Donner', 'hörte.'],
        answer: 'Sie ist sehr erschrocken, als sie den Donner hörte.',
        explanation: 'Коли людина сама злякалася (неперехідне дієслово), вживається сильна форма з sein: ist erschrocken.'
      }
    ]
  },

  {
    id: 'b2_3_modalverben_subjektiv',
    level: 'B2',
    order: 3,
    isFree: false,
    title: 'Суб’єктивне значення модальних дієслів (Vermutung & Redewiedergabe)',
    germanTitle: 'Subjektive Bedeutung der Modalverben (Gegenwart & Vergangenheit)',
    goal: 'Виражати ступінь упевненості, припущення, чутки та скепсис за допомогою модальних дієслів у теперішньому та минулому часах.',
    ruleSummary:
      'Окрім основного (об’єктивного) значення, модальні дієслова на рівні B2 мають суб’єктивне значення — вони показують, наскільки мовець упевнений у сказаному або звідки він узяв інформацію. Граматична формула проста й стабільна: для припущення про ТЕПЕРІШНІЙ час беремо «Modalverb (Präsens або K-II) + Infinitiv I» (Er muss krank sein — Він, напевно/точно, хворий), а для припущення про МИНУЛИЙ час — «Modalverb (у теперішньому часі!) + Infinitiv II (Partizip II + haben/sein)» (Er muss krank gewesen sein — Він, напевно, був хворий). Зверни увагу: саме модальне дієслово в минулий час (musste) тут НЕ ставиться, бо факт відбувся в минулому, а припущення мовець робить ЗАРАЗ!',
    tables: [
      {
        title: '1. Шкала впевненості: müssen, dürften, können/könnten, mögen',
        subtitle: 'Від майже повної впевненості (95–100%) до обережного припущення (~50%)',
        headers: ['Модальне дієслово', 'Ступінь упевненості', 'Припущення про теперішнє', 'Припущення про минуле (Infinitiv II)'],
        rows: [
          ['müssen (Präsens)', '~95–100% (майже напевно, логічний висновок)', 'Das Licht brennt — er muss zu Hause sein.', 'Er muss den Zug verpasst haben.'],
          ['dürften (ТІЛЬКИ Konjunktiv II!)', '~75–85% (дуже ймовірно)', 'Das dürfte richtig sein. / Sie dürfte bald ankommen.', 'Das dürfte ein Missverständnis gewesen sein.'],
          ['können / könnten', '~50% (можливо, не виключено)', 'Er kann / könnte schon im Büro sein.', 'Sie könnte den Brief übersehen haben.'],
          ['mögen (Präsens)', 'припущення з поступкою («можливо, і так, але...»)', 'Das mag stimmen, aber ich bin skeptisch.', 'Er mag recht gehabt haben, trotzdem bleibe ich dabei.'],
          ['nicht können / unmöglich', '~0% (не може бути, виключено)', 'Das kann nicht wahr sein!', 'Er kann das unmöglich gewusst haben.']
        ],
        example: 'Die Straße ist nass — es muss in der Nacht geregnet haben, und es dürfte bald wieder trocken sein.'
      },
      {
        title: '2. Переказ чужої інформації та дистанціювання: sollen vs wollen',
        subtitle: 'Критична різниця між чутками / повідомленнями (sollen) та самохвальством / виправданням суб’єкта (wollen)',
        headers: ['Дієслово', 'Хто джерело інформації та яке ставлення мовця?', 'Приклад (теперішнє / минуле)'],
        rows: [
          ['sollen (Präsens)', 'Чутки, преса, «кажуть, що...» (мовець передає чужі слова нейтрально)', 'Der neue Film soll sehr spannend sein. / Er soll früher in Paris gelebt haben.'],
          ['wollen (Präsens)', 'Сам суб’єкт стверджує це про себе, а мовець ставиться СКЕПТИЧНО («він стверджує, ніби...»)', 'Er will nichts von dem Vorfall gewusst haben. (= Він каже, що нічого не знав, але я в це не вірю.)']
        ],
        example: 'Der Zeuge will den Täter nicht gesehen haben, obwohl er direkt daneben stand.'
      }
    ],
    ukrainianTrap:
      'Дві найчастіші пастки на B2: 1) для припущення про минуле не став модальне дієслово в Präteritum («Er musste krank sein» = об’єктивний обов’язок «він мусив бути хворим»), а вживай теперішній час модального + Partizip II + haben/sein: «Er muss krank gewesen sein»; 2) дієслово dürfen у значенні припущення (~80% імовірності) вживається ВИКЛЮЧНО у формі Konjunktiv II — dürfte / dürften («Das dürfte stimmen», ніколи не «Das darf stimmen»).',
    examTip:
      'У завданнях на вибір модального дієслова B2 шукай контекстні підказки: «Man sagt / Laut Medien» → sollen; «Er behauptet, aber niemand glaubt ihm» → wollen; цифра відсотків або сильний логічний аргумент → müssen / dürfte.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант (припущення про минуле, ~95% впевненості): «Вулиця мокра — вночі, напевно, йшов дощ».',
        options: [
          'Die Straße ist nass — es muss in der Nacht geregnet haben.',
          'Die Straße ist nass — es musste in der Nacht regnen.',
          'Die Straße ist nass — es muss in der Nacht regnen.'
        ],
        answer: 'Die Straße ist nass — es muss in der Nacht geregnet haben.',
        explanation: 'Припущення в момент мовлення про подію в минулому: muss + Partizip II (geregnet) + haben.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму дієслова dürfen для ймовірності (~80%): «Das Problem ___ bald gelöst sein.»',
        placeholder: 'dürfte...',
        answer: 'dürfte',
        explanation: 'У суб’єктивному значенні ймовірності dürfen завжди стоїть у Konjunktiv II: dürfte.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення зі скепсисом (wollen): «Він стверджує, що не бачив аварії» (den Unfall, sehen).',
        tokens: ['Er', 'will', 'den', 'Unfall', 'nicht', 'gesehen', 'haben.'],
        answer: 'Er will den Unfall nicht gesehen haben.',
        explanation: 'Скептичне ставлення мовця до слів самого суб’єкта про минуле: will + ... + gesehen haben.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно передати чутки / повідомлення медіа: «Кажуть, що цей ресторан дуже дорогий»?',
        options: [
          'Dieses Restaurant soll sehr teuer sein.',
          'Dieses Restaurant will sehr teuer sein.',
          'Dieses Restaurant dürfte sehr teuer sein.'
        ],
        answer: 'Dieses Restaurant soll sehr teuer sein.',
        explanation: 'Повідомлення з третіх джерел («кажуть, що...») передається через суб’єктивне sollen.'
      },
      {
        type: 'fill',
        prompt: 'Впиши інфінітив допоміжного дієслова в кінці: «Sie könnte den letzten Bus verpasst ___.»',
        placeholder: 'haben / sein...',
        answer: 'haben',
        explanation: 'Verpassen утворює перфект із haben, тому в суб’єктивному минулому: verpasst haben.'
      },
      {
        type: 'choice',
        prompt: 'Обери речення зі значенням повної неможливості (~0%): «Не може бути, щоб він уже поїхав!» (abfahren).',
        options: [
          'Er kann unmöglich schon abgefahren sein!',
          'Er soll unmöglich schon abgefahren sein!',
          'Er will unmöglich schon abgefahren sein!'
        ],
        answer: 'Er kann unmöglich schon abgefahren sein!',
        explanation: 'Заперечення ймовірності (~0%) передається через nicht können / unmöglich können + Infinitiv II (abgefahren sein).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з поступкою (mögen): «Можливо, він і має рацію, але я бачу це інакше» (recht haben).',
        tokens: ['Er', 'mag', 'recht', 'haben,', 'aber', 'ich', 'sehe', 'das', 'anders.'],
        answer: 'Er mag recht haben, aber ich sehe das anders.',
        explanation: 'Суб’єктивне mögen виражає обережну згоду/припущення перед запереченням з aber.'
      }
    ]
  },

  {
    id: 'b2_4_modale_infinitivkonstruktionen',
    level: 'B2',
    order: 4,
    isFree: false,
    title: 'Модальні інфінітивні конструкції (sein/haben + zu, scheinen, drohen)',
    germanTitle: 'Modalitätsverben & modale Infinitivkonstruktionen',
    goal: 'Вільно використовувати конструкції sein + zu + Infinitiv, haben + zu + Infinitiv, brauchen + zu у всіх часах та дієслова scheinen, drohen, versprechen, pflegen + zu + Infinitiv.',
    ruleSummary:
      'У діловій, юридичній та публіцистичній німецькій мові замість звичайних модальних дієслів активно використовують модальні інфінітивні конструкції: 1) «sein + zu + Infinitiv» має ПАСИВНЕ значення і передає або необхідність («потрібно зробити / має бути зробленим» = müssen/sollen + Passiv), або можливість («можна зробити» = können + Passiv); 2) «haben + zu + Infinitiv» має АКТИВНЕ значення і виражає суворий обов’язок підмета («мусить зробити» = müssen + Aktiv); 3) «brauchen + nicht/kein/nur + zu + Infinitiv» на рівні B2 вживається в усіх часах, включно з Perfekt через Ersatzinfinitiv (Du hättest nicht zu kommen brauchen); 4) дієслова scheinen (здаватися), drohen (загрожувати / ось-ось статися), versprechen (обіцяти / подавати надію) та pflegen (мати звичку) також утворюють рамку з «zu + Infinitiv».',
    tables: [
      {
        title: '1. sein + zu + Infinitiv (пасивне значення) vs haben + zu + Infinitiv (активне значення)',
        subtitle: 'Критична відмінність у направленні дії (пасив проти активу)',
        headers: ['Конструкція', 'Стан і значення', 'Синонім із модальним дієсловом', 'Приклад'],
        rows: [
          ['sein + zu + Infinitiv (необхідність)', 'ПАСИВ: щось має бути зробленим', 'muss / soll + Partizip II + werden', 'Die Rechnung ist sofort zu bezahlen. (= muss bezahlt werden)'],
          ['sein + zu + Infinitiv (можливість)', 'ПАСИВ: щось можна зробити (часто з nicht / kaum / leicht)', 'kann + Partizip II + werden', 'Die Schrift ist kaum zu lesen. (= kann kaum gelesen werden)'],
          ['haben + zu + Infinitiv', 'АКТИВ: підмет суворо зобов’язаний щось зробити', 'muss + Infinitiv (Aktiv)', 'Alle Mitarbeiter haben pünktlich zu erscheinen. (= müssen erscheinen)']
        ],
        example: 'Die Regeln sind von allen einzuhalten, und jeder hat seinen Beitrag zu leisten.'
      },
      {
        title: '2. brauchen + zu + Infinitiv у всіх часах та з Ersatzinfinitiv',
        subtitle: 'Як змінюється конструкція в Präteritum, Perfekt та Konjunktiv II',
        headers: ['Час / Спосіб', 'Формула', 'Приклад'],
        rows: [
          ['Präsens', 'braucht + nicht/nur + zu + Infinitiv', 'Er braucht heute nicht zu arbeiten.'],
          ['Präteritum', 'brauchte + nicht/nur + zu + Infinitiv', 'Er brauchte gestern nicht zu arbeiten.'],
          ['Perfekt (Ersatzinfinitiv!)', 'hat + nicht + zu + Infinitiv + brauchen', 'Er hat gestern nicht zu arbeiten brauchen.'],
          ['Konjunktiv II минулого часу', 'hätte + nicht + zu + Infinitiv + brauchen', 'Du hättest dich nicht zu beeilen brauchen.']
        ],
        example: 'Sie hat das Formular nicht auszufüllen brauchen, weil alles online erledigt wurde.'
      },
      {
        title: '3. Модальні дієслова оцінки й тенденції: scheinen, drohen, versprechen, pflegen + zu',
        subtitle: 'Дієслова, які модифікують основну дію через рамку з zu + Infinitiv',
        headers: ['Дієслово', 'Значення з zu + Infinitiv', 'Приклад'],
        rows: [
          ['scheinen + zu + Inf.', 'здається, що... (оцінка мовця)', 'Er scheint das Problem nicht verstanden zu haben.'],
          ['drohen + zu + Inf.', 'загрожує (небезпека негативного розвитку подій)', 'Das Projekt droht zu scheitern. / Der Baum droht umzustürzen.'],
          ['versprechen + zu + Inf.', 'обіцяє бути / подає надію на позитивний результат', 'Das Wetter verspricht am Wochenende schön zu werden.'],
          ['pflegen + zu + Inf.', 'мати звичку (книжний / піднесений стиль)', 'Mein Großvater pflegte nach dem Essen spazieren zu gehen.']
        ],
        example: 'Die Lage scheint sich zu entspannen, obwohl die Kosten weiter zu steigen drohen.'
      }
    ],
    ukrainianTrap:
      'У Perfekt дієслова brauchen разом з інфінітивом («hat nicht zu kommen brauchen») частка zu залишається перед основним дієсловом, а саме brauchen стоїть у самому кінці у формі інфінітива (не «gebraucht»)! І розрізняй: «Das ist zu machen» (пасив: «це треба зробити»), але «Er hat das zu machen» (актив: «він мусить це зробити»).',
    examTip:
      'В офіційних інструкціях, договорах та оголошеннях B2 конструкції «ist zu beachten», «sind abzugeben», «hat zu zahlen» трапляються постійно — це стандарт ділової німецької мови.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант (пасивне значення необхідності): «Цей договір має бути підписаний до п’ятниці» (unterschreiben).',
        options: [
          'Dieser Vertrag ist bis Freitag zu unterschreiben.',
          'Dieser Vertrag hat bis Freitag zu unterschreiben.',
          'Dieser Vertrag ist bis Freitag unterschreiben.'
        ],
        answer: 'Dieser Vertrag ist bis Freitag zu unterschreiben.',
        explanation: 'Договір є об’єктом дії (пасивне значення), тому використовуємо sein + zu + Infinitiv: ist zu unterschreiben.'
      },
      {
        type: 'fill',
        prompt: 'Впиши дієслово в конструкцію суворого обов’язку в активі: «Jeder Teilnehmer ___ seinen Ausweis mitzubringen.» (haben, Präsens)',
        placeholder: 'hat...',
        answer: 'hat',
        explanation: 'Активний обов’язок суб’єкта передається конструкцією haben + zu + Infinitiv: Jeder Teilnehmer hat ... mitzubringen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення (Perfekt із brauchen + Ersatzinfinitiv): «Йому не потрібно було вчора рано вставати» (aufstehen).',
        tokens: ['Er', 'hat', 'gestern', 'nicht', 'früh', 'aufzustehen', 'brauchen.'],
        answer: 'Er hat gestern nicht früh aufzustehen brauchen.',
        explanation: 'У Perfekt конструкції nicht brauchen + zu + Infinitiv у кінці стоять: aufzustehen + brauchen (Ersatzinfinitiv).'
      },
      {
        type: 'choice',
        prompt: 'Як правильно сказати: «Здається, що вона вже поїхала додому» (scheinen + zu + Infinitiv II)?',
        options: [
          'Sie scheint schon nach Hause gefahren zu sein.',
          'Sie scheint schon nach Hause zu fahren sein.',
          'Sie scheint schon nach Hause gefahren sein.'
        ],
        answer: 'Sie scheint schon nach Hause gefahren zu sein.',
        explanation: 'Минулий час після scheinen передається інфінітивом II: Partizip II (gefahren) + zu + sein.'
      },
      {
        type: 'fill',
        prompt: 'Впиши дієслово зі значенням «загрожує / ось-ось станеться»: «Wegen der Krise ___ viele kleine Firmen insolvent zu werden.» (drohen, 3 ос. мн.)',
        placeholder: 'drohen...',
        answer: 'drohen',
        explanation: 'Небезпека негативного розвитку подій виражається дієсловом drohen + zu + Infinitiv.'
      },
      {
        type: 'choice',
        prompt: 'Що означає речення «Dieser Fehler ist leicht zu vermeiden»?',
        options: [
          'Цієї помилки можна легко уникнути (можливість у пасиві).',
          'Ця помилка зобов’язана когось уникнути.',
          'Цієї помилки вже уникнули в минулому.'
        ],
        answer: 'Цієї помилки можна легко уникнути (можливість у пасиві).',
        explanation: 'sein + zu + Infinitiv у поєднанні з прислівником leicht/kaum/nicht передає пасивну можливість (= kann leicht vermieden werden).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення (Konjunktiv II минулого з brauchen): «Тобі не потрібно було так хвилюватися» (sich Sorgen machen).',
        tokens: ['Du', 'hättest', 'dir', 'nicht', 'so', 'viele', 'Sorgen', 'zu', 'machen', 'brauchen.'],
        answer: 'Du hättest dir nicht so viele Sorgen zu machen brauchen.',
        explanation: 'У минулому Konjunktiv II: hättest + ... + zu machen + brauchen.'
      }
    ]
  },

    {
    id: 'b2_5_funktionsverbgefuege',
    level: 'B2',
    order: 5,
    isFree: false,
    title: 'Funktionsverbgefüge (дієслівно-іменникові сполучення офіційного стилю)',
    germanTitle: 'Funktionsverbgefüge: Bedeutung, Rektion & Verbalisierung',
    goal: 'Розпізнавати та активно вживати стійкі дієслівно-іменникові сполучення офіційного, наукового та публіцистичного стилів, розрізняти активні й пасивні пари та замінювати їх простими дієсловами.',
    ruleSummary:
      'Funktionsverbgefüge (FVG) — це стійкі сполучення іменника (який несе головний лексичний зміст) та «функціонального» дієслова (bringen, kommen, stellen, stehen, nehmen, treffen, üben, leisten, ziehen), яке втратило своє буквальне значення й виконує лише граматичну роль (вказує на час, особу, активний чи пасивний характер дії). На рівні B2 володіння FVG критично важливе для розуміння офіційних текстів, новин і академічних дискусій, а також для трансформування тексту (FVG ↔ просте дієслово). Особливу увагу звертай на пари «активна дія (causative)» проти «пасивного процесу або стану» (наприклад, zur Diskussion stellen — винести на обговорення vs zur Diskussion stehen — обговорюватися / стояти на порядку денному) та на фіксовані прийменники після таких конструкцій (Kritik üben an + Dat., Einfluss nehmen auf + Akk., einen Beitrag leisten zu + Dat.).',
    tables: [
      {
        title: '1. Топ-конструкції Funktionsverbgefüge із прямим додатком (Akkusativ)',
        subtitle: 'Стійкі сполучення офіційного стилю та їхні прості дієслівні відповідники',
        headers: ['Funktionsverbgefüge', 'Керування (додаток)', 'Просте дієслово (синонім)', 'Переклад і приклад'],
        rows: [
          ['eine Entscheidung treffen', 'über + Akk. (або ohne)', 'entscheiden', 'прийняти рішення: Die Kommission hat eine Entscheidung getroffen.'],
          ['Kritik üben', 'an + Dativ', 'kritisieren', 'критикувати: Viele Experten üben Kritik an dem neuen Gesetz.'],
          ['Einfluss nehmen', 'auf + Akkusativ', 'beeinflussen', 'впливати на: Medien nehmen großen Einfluss auf die öffentliche Meinung.'],
          ['einen Beitrag leisten', 'zu + Dativ', 'beitragen zu + Dat.', 'зробити внесок у: Jeder kann einen Beitrag zum Umweltschutz leisten.'],
          ['Rücksicht nehmen', 'auf + Akkusativ', 'berücksichtigen', 'зважати на, рахуватися з: Wir müssen Rücksicht auf die Nachbarn nehmen.'],
          ['eine Frage stellen / einen Antrag stellen', 'an + Akk. / auf + Akk.', 'fragen / beantragen', 'поставити запитання / подати заяву: Sie hat einen Antrag auf Stipendium gestellt.']
        ],
        example: 'Die Regierung hat eine wichtige Entscheidung getroffen, an der nun scharfe Kritik geübt wird.'
      },
      {
        title: '2. Прийменникові FVG: активна дія (stellen / bringen / ziehen) vs пасив/стан (stehen / kommen)',
        subtitle: 'Протиставлення за характером дії: хтось ініціює дію проти щось перебуває у процесі/стані',
        headers: ['Активна дія (хтось робить)', 'Пасивний процес / стан (відбувається / є)', 'Значення та синонім'],
        rows: [
          ['etwas zur Verfügung stellen (+ Dat.)', 'etwas steht (+ Dat.) zur Verfügung', 'надати в розпорядження / бути в розпорядженні (bereitstellen / bereitstehen)'],
          ['etwas zur Diskussion stellen', 'etwas steht zur Diskussion', 'винести на обговорення / обговорюватися (diskutieren)'],
          ['etwas in Betracht ziehen', 'etwas kommt in Betracht', 'взяти до уваги, розглядати / розглядатися як варіант (erwägen)'],
          ['etwas in Kraft setzen', 'etwas tritt in Kraft', 'ввести в дію (закон) / набути чинності (gültig werden)'],
          ['jemanden / etwas in Gefahr bringen', 'in Gefahr geraten / sein', 'наражати на небезпеку / опинитися в небезпеці (gefährden)'],
          ['etwas zum Ausdruck bringen', 'etwas kommt zum Ausdruck', 'висловити (думку/почуття) / виражатися (ausdrücken)']
        ],
        example: 'Uns stehen moderne Geräte zur Verfügung, die die Firma bereitgestellt hat.'
      },
      {
        title: '3. Граматичні правила вживання FVG (артиклі, заперечення, означення)',
        subtitle: 'Чим FVG відрізняються від вільних словосполучень у граматиці',
        headers: ['Граматична ознака', 'Правило', 'Приклад'],
        rows: [
          ['Фіксований артикль / злиття', 'Артикль не змінюється довільно: часто вживається без артикля, з ein або зі злиттям (zur, zum, ins)', 'zur Verfügung stellen, in Betracht ziehen, eine Rolle spielen'],
          ['Заперечення (nicht vs kein)', 'Прийменникові FVG заперечуються через nicht (перед прийменником); іменникові з ein/без артикля — через kein', 'Das kommt nicht in Betracht. / Er hat keine Rücksicht genommen.'],
          ['Розширення прикметником', 'Замість прислівника при дієслові вживається прикметник перед іменником у FVG', 'heftig kritisieren → heftige Kritik üben']
        ],
        example: 'Dieser Vorschlag kommt überhaupt nicht in Betracht, weil er große Kritik hervorruft.'
      }
    ],
    ukrainianTrap:
      'У FVG не можна довільно замінювати функціональне дієслово (наприклад, казати «eine Entscheidung machen» замість «eine Entscheidung treffen» або «Kritik machen» замість «Kritik üben» — це типова помилка калькування). Також уважно стеж за прийменниками: «Kritik üben AN + Dativ» (критикувати когось/щось), але «Einfluss nehmen AUF + Akkusativ» (впливати на когось/щось).',
    examTip:
      'У частині B2 Sprachbausteine дуже часто пропущене саме функціональне дієслово (treffen, üben, leisten, ziehen, stellen) або правильний прийменник після іменника. Запам’ятовуй FVG цілими блоками разом із прийменником.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильне функціональне дієслово: «Після тривалих переговорів сторони нарешті прийняли рішення».',
        options: [
          'Nach langen Verhandlungen haben die Parteien endlich eine Entscheidung getroffen.',
          'Nach langen Verhandlungen haben die Parteien endlich eine Entscheidung gemacht.',
          'Nach langen Verhandlungen haben die Parteien endlich eine Entscheidung gezogen.'
        ],
        answer: 'Nach langen Verhandlungen haben die Parteien endlich eine Entscheidung getroffen.',
        explanation: 'Стійке офіційне сполучення зі значенням «вирішити / прийняти рішення» — eine Entscheidung treffen.'
      },
      {
        type: 'fill',
        prompt: 'Впиши прийменник у конструкцію: «Viele Bürger üben scharfe Kritik ___ den neuen Sparmaßnahmen.» (Kritik üben)',
        placeholder: 'an / auf / über...',
        answer: 'an',
        explanation: 'Конструкція Kritik üben завжди керує прийменником an + Dativ (an den neuen Sparmaßnahmen).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Ми обов’язково візьмемо вашу пропозицію до уваги» (in Betracht ziehen).',
        tokens: ['Wir', 'werden', 'Ihren', 'Vorschlag', 'auf', 'jeden', 'Fall', 'in', 'Betracht', 'ziehen.'],
        answer: 'Wir werden Ihren Vorschlag auf jeden Fall in Betracht ziehen.',
        explanation: 'Стійкий зворот «взяти до уваги / розглянути варіант» — etwas in Betracht ziehen.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильну пару (пасивний/стативний варіант): «У готелі гостям безкоштовно надається Wi-Fi (є в розпорядженні)».',
        options: [
          'Den Gästen steht im Hotel kostenloses WLAN zur Verfügung.',
          'Den Gästen stellt im Hotel kostenloses WLAN zur Verfügung.',
          'Den Gästen bringt im Hotel kostenloses WLAN zur Verfügung.'
        ],
        answer: 'Den Gästen steht im Hotel kostenloses WLAN zur Verfügung.',
        explanation: 'Бути в чиємусь розпорядженні — jemandem (Dat.) zur Verfügung stehen (а надати в розпорядження — zur Verfügung stellen).'
      },
      {
        type: 'fill',
        prompt: 'Впиши функціональне дієслово: «Mit diesem Projekt möchten wir einen wichtigen Beitrag zum Klimaschutz ___.»',
        placeholder: 'leisten...',
        answer: 'leisten',
        explanation: '«Зробити внесок у щось» — einen Beitrag leisten zu + Dativ.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно заперечити прийменникове FVG: «Такий варіант узагалі не розглядається (не береться до уваги)»?',
        options: [
          'Eine solche Option kommt überhaupt nicht in Betracht.',
          'Eine solche Option kommt überhaupt kein in Betracht.',
          'Eine solche Option zieht überhaupt nicht in Betracht.'
        ],
        answer: 'Eine solche Option kommt überhaupt nicht in Betracht.',
        explanation: 'Прийменникові FVG заперечуються часткою nicht перед прийменником: nicht in Betracht kommen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Новий закон набуде чинності першого січня» (in Kraft treten, Futur I).',
        tokens: ['Das', 'neue', 'Gesetz', 'wird', 'am', 'ersten', 'Januar', 'in', 'Kraft', 'treten.'],
        answer: 'Das neue Gesetz wird am ersten Januar in Kraft treten.',
        explanation: '«Набути чинності» — in Kraft treten (а ввести в дію — in Kraft setzen).'
      }
    ]
  },

  {
    id: 'b2_6_passiv_alle_zeiten_besonderheiten',
    level: 'B2',
    order: 6,
    isFree: false,
    title: 'Повна система пасиву (усі 6 часів, Zustandspassiv, Dativ- та безособовий пасив)',
    germanTitle: 'Vorgangspassiv (alle 6 Tempora), Zustandspassiv & unpersönliches Passiv',
    goal: 'Упевнено будувати Vorgangspassiv в усіх 6 часах та з модальними дієсловами, розрізняти процес (Vorgangspassiv), результат стану (Zustandspassiv) і загальний стан (Zustandsreflexiv) та утворювати пасив із Dativ і безособовий пасив.',
    ruleSummary:
      'На рівні B2 пасивний стан охоплює всі 6 часових форм і складні синтаксичні випадки: 1) Vorgangspassiv (пасив дії/процесу) будується за допомогою форми werden у відповідному часі + Partizip II (у Perfekt, Plusquamperfekt та Futur II використовується форма worden без ge-!). З модальними дієсловами у Perfekt виникає потрійна рамка з Ersatzinfinitiv: «Das Problem hat gelöst werden müssen»; 2) Zustandspassiv (пасив стану: sein + Partizip II) позначає стан як результат попередньої дії (Das Fenster ist geöffnet — вікно відчинене, бо його відчинили), на відміну від загального стану / Zustandsreflexiv (Die Straße ist vereist / Er ist erkältet); 3) дієслова, що керують Dativ або прийменником (helfen, danken, diskutieren über), при трансформації в пасив НЕ мають підмета в Nominativ — додаток у Dativ або прийменникова група зберігаються без змін, а дієслово werden стоїть у 3-й особі однини (Ihm wird geholfen; Über das Thema wird diskutiert); 4) безособовий пасив (es wird + Partizip II) при інверсії втрачає формальне es (Es wird viel gearbeitet → Hier wird viel gearbeitet).',
    tables: [
      {
        title: '1. Vorgangspassiv (пасив процесу) в усіх 6 часах та з модальними дієсловами',
        subtitle: 'Зверни увагу на форму «worden» у перфектних часах та потрійний інфінітив із модальними',
        headers: ['Час / Конструкція', 'Формула', 'Приклад (das Haus / bauen)'],
        rows: [
          ['Präsens', 'wird / werden + Partizip II', 'Das Haus wird gebaut.'],
          ['Präteritum', 'wurde / wurden + Partizip II', 'Das Haus wurde gebaut.'],
          ['Perfekt', 'ist / sind + Partizip II + worden', 'Das Haus ist gebaut worden.'],
          ['Plusquamperfekt', 'war / waren + Partizip II + worden', 'Das Haus war gebaut worden.'],
          ['Futur I', 'wird / werden + Partizip II + werden', 'Das Haus wird gebaut werden.'],
          ['Futur II', 'wird / werden + Partizip II + worden sein', 'Das Haus wird gebaut worden sein.'],
          ['Модальне (Präsens / Perfekt)', 'muss gebaut werden / hat gebaut werden müssen', 'Das Haus muss gebaut werden. / Es hat gebaut werden müssen.']
        ],
        example: 'Bis Ende des Jahres wird die neue Brücke fertiggestellt worden sein.'
      },
      {
        title: '2. Процес (Vorgangspassiv) vs Результат (Zustandspassiv) vs Загальний стан',
        subtitle: 'Як розрізняти динаміку дії, наслідок дії та статичну характеристику',
        headers: ['Форма', 'Конструкція', 'Суть і приклад'],
        rows: [
          ['Vorgangspassiv (процес)', 'werden + Partizip II (Präs., Prät., Perf.)', 'Дія відбувається над об’єктом: Die Tür wird gerade gestrichen.'],
          ['Zustandspassiv (результат дії)', 'sein + Partizip II (ist / war / wird ... sein)', 'Результат попередньої дії: Die Tür ist frisch gestrichen. (її пофарбували, тепер вона пофарбована)'],
          ['Загальний стан / Zustandsreflexiv', 'sein + Partizip II (без попередньої пасивної дії)', 'Опис стану суб’єкта: Er ist erkältet. / Die Stadt ist von Bergen umgeben.']
        ],
        example: 'Gestern wurde der Brief geschrieben (процес), und jetzt ist er unterschrieben (результат).'
      },
      {
        title: '3. Пасив з Dativ, пасив з прийменником та безособовий пасив',
        subtitle: 'Підмета в Nominativ немає → дієслово werden ЗАВЖДИ у 3-й особі однини (wird / wurde / ist ... worden)',
        headers: ['Тип пасиву', 'Активне речення', 'Пасивне речення (збереження відмінка / зникнення es)'],
        rows: [
          ['Дієслово з Dativ (helfen, danken, gratulieren)', 'Man hilft den Verletzten sofort.', 'Den Verletzten wird sofort geholfen. (НЕ „Die Verletzten werden...“!)'],
          ['Дієслово з прийменником (diskutieren über)', 'Man diskutiert lange über das Gesetz.', 'Über das Gesetz wird lange diskutiert.'],
          ['Безособовий пасив (1-ше місце: es vs інше слово)', 'Man arbeitet hier sehr konzentriert.', 'Es wird hier sehr konzentriert gearbeitet. → Hier wird sehr konzentriert gearbeitet.']
        ],
        example: 'Dem Kunden wurde schnell geholfen, und über seine Beschwerde wird noch gesprochen.'
      }
    ],
    ukrainianTrap:
      'Найпідступніша помилка на B2 — перетворювати додаток у Dativ на підмет у Nominativ при переході в пасив! В українській ми кажемо «Йому допомогли» (безособово), але іноді хочеться сказати «Er wird geholfen». У німецькій це груба помилка: Dativ залишається незмінним, а дієслово стоїть в однині: «Ihm wird geholfen», «Den Studenten wird erklärt». Так само у безособовому пасиві «es» стоїть ТІЛЬКИ на 1-му місці і зникає при інверсії!',
    examTip:
      'У завданнях B2 на трансформацію речень (Aktiv → Passiv) одразу перевіряй керування дієслова: якщо воно вимагає Dativ (helfen, folgen, widersprechen, gratulieren) або прийменник (warten auf, sprechen über), підмета в Nominativ у пасиві не буде.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний пасив від активного речення: «Man hilft den älteren Menschen gern.» (helfen + Dativ)',
        options: [
          'Den älteren Menschen wird gern geholfen.',
          'Die älteren Menschen werden gern geholfen.',
          'Den älteren Menschen werden gern geholfen.'
        ],
        answer: 'Den älteren Menschen wird gern geholfen.',
        explanation: 'Helfen керує Dativ, тому den älteren Menschen зберігається у Dativ, а дієслово wird стоїть в однині.'
      },
      {
        type: 'fill',
        prompt: 'Впиши допоміжне дієслово у Plusquamperfekt пасиву: «Nachdem das Gebäude renoviert ___ war, wurde es wieder eröffnet.»',
        placeholder: 'worden...',
        answer: 'worden',
        explanation: 'Plusquamperfekt пасиву: war + Partizip II (renoviert) + worden.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення (Perfekt пасиву з модальним дієсловом): «Усі документи довелося надіслати повторно» (schicken, müssen).',
        tokens: ['Alle', 'Unterlagen', 'haben', 'erneut', 'geschickt', 'werden', 'müssen.'],
        answer: 'Alle Unterlagen haben erneut geschickt werden müssen.',
        explanation: 'У Perfekt пасиву з модальним дієсловом будується рамка: haben + Partizip II + werden + Infinitiv (müssen).'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант безособового пасиву з обставиною на 1-му місці: «На цій конференції багато дискутують».',
        options: [
          'Auf dieser Konferenz wird viel diskutiert.',
          'Auf dieser Konferenz es wird viel diskutiert.',
          'Auf dieser Konferenz werden viel diskutiert.'
        ],
        answer: 'Auf dieser Konferenz wird viel diskutiert.',
        explanation: 'Коли 1-ше місце зайняте обставиною місця, формальне es зникає, а дієслово стоїть в однині: wird.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму Futur II пасиву: «Bis morgen wird die Straße vollständig repariert worden ___.»',
        placeholder: 'sein...',
        answer: 'sein',
        explanation: 'Futur II пасиву закінчується зв’язкою: Partizip II + worden + sein.'
      },
      {
        type: 'choice',
        prompt: 'Яке речення описує результат стану (Zustandspassiv) у минулому: «Коли ми прийшли, музей уже був зачинений»?',
        options: [
          'Als wir ankamen, war das Museum schon geschlossen.',
          'Als wir ankamen, wurde das Museum schon geschlossen.',
          'Als wir ankamen, ist das Museum schon geschlossen worden.'
        ],
        answer: 'Als wir ankamen, war das Museum schon geschlossen.',
        explanation: 'Стан як результат уже завершеної дії в минулому передається через Präteritum від sein + Partizip II: war geschlossen.'
      },
      {
        type: 'builder',
        prompt: 'Склади пасивне речення з прийменником: «Про цю проблему вже давно сперечаються» (streiten über + Akk.).',
        tokens: ['Über', 'dieses', 'Problem', 'wird', 'schon', 'lange', 'gestritten.'],
        answer: 'Über dieses Problem wird schon lange gestritten.',
        explanation: 'Прийменниковий додаток (Über dieses Problem) зберігається на 1-му місці, далі wird + ... + gestritten.'
      }
    ]
  },

  {
    id: 'b2_7_passiversatzformen',
    level: 'B2',
    order: 7,
    isFree: false,
    title: 'Усі альтернативи пасиву (Passiversatzformen)',
    germanTitle: 'Passiversatzformen: sich lassen, -bar/-lich/-abel, sein + zu, bekommen-Passiv & Reflexiv',
    goal: 'Вільно замінювати пасивні конструкції на всі основні альтернативи пасиву (sich lassen, прикметники на -bar/-lich/-abel, sein + zu + Infinitiv, bekommen/erhalten/kriegen + Partizip II, man та зворотні конструкції).',
    ruleSummary:
      'У німецькій мові високого рівня надмірне повторення пасиву з werden вважається стилістично важким, тому носії активно використовують 6 альтернатив пасиву (Passiversatzformen): 1) «sich lassen + Infinitiv» (= können + Passiv: виражає можливість дії над предметом); 2) прикметники із суфіксами -bar, -lich, -abel (= können + Passiv: lösbar, verständlich, akzeptabel); 3) «sein + zu + Infinitiv» (= müssen/sollen або können + Passiv); 4) Rezipientenpassiv / Adressatenpassiv із дієсловами «bekommen / erhalten / kriegen + Partizip II» (коли особа, яка в активі стояла в Dativ, стає підметом у Nominativ: Man schenkt ihm ein Buch → Er bekommt ein Buch geschenkt); 5) конструкція з неозначено-особовим займенником «man»; 6) зворотні конструкції з пасивним відтінком (Das Buch verkauft sich gut — Книга добре продається).',
    tables: [
      {
        title: '1. Альтернативи пасиву зі значенням МОЖЛИВОСТІ (können + Passiv)',
        subtitle: 'Чотири способи сказати «це можна зробити / це піддається дії» без werden',
        headers: ['Альтернатива пасиву', 'Приклад', 'Еквівалент у пасиві'],
        rows: [
          ['sich lassen + Infinitiv', 'Dieses Problem lässt sich schnell lösen.', 'Dieses Problem kann schnell gelöst werden.'],
          ['Прикметник на -bar', 'Das Wasser ist hier trinkbar. / Die Aufgabe ist machbar.', 'Das Wasser kann getrunken werden. / Die Aufgabe kann gemacht werden.'],
          ['Прикметник на -lich / -abel', 'Seine Schrift ist unleserlich. / Der Preis ist akzeptabel.', 'Seine Schrift kann nicht gelesen werden. / Der Preis kann akzeptiert werden.'],
          ['sein + zu + Infinitiv (з nicht / kaum / leicht)', 'Der Text ist leicht zu verstehen.', 'Der Text kann leicht verstanden werden.']
        ],
        example: 'Die Theorie lässt sich leicht erklären und ist für alle Studierenden gut verständlich.'
      },
      {
        title: '2. Альтернативи пасиву зі значенням НЕОБХІДНОСТІ та ОТРИМАННЯ РЕЗУЛЬТАТУ',
        subtitle: 'sein + zu + Infinitiv (обов’язок) та Rezipientenpassiv (bekommen / erhalten / kriegen)',
        headers: ['Альтернатива пасиву', 'Механіка побудови', 'Приклад і еквівалент'],
        rows: [
          ['sein + zu + Infinitiv (необхідність)', 'Підмет (об’єкт дії) + sein + zu + Infinitiv', 'Die Frist ist unbedingt einzuhalten. (= muss eingehalten werden)'],
          ['bekommen / erhalten / kriegen + Partizip II', 'Отримувач (був у Dativ) стає підметом у Nominativ + Partizip II у кінці', 'Er bekommt / erhält die Kosten erstattet. (= Ihm werden die Kosten erstattet.)'],
          ['man + Aktiv', 'Виконавець узагальнений → man + дієслово в активі', 'Hier spricht man Deutsch. (= Hier wird Deutsch gesprochen.)'],
          ['Зворотна конструкція (sich + прислівник)', 'Предмет + дієслово + sich + оцінка (gut, leicht, schlecht)', 'Dieser Stoff wäscht sich gut. (= lässt sich gut waschen)']
        ],
        example: 'Alle Teilnehmer erhalten das Zertifikat per Post zugeschickt.'
      }
    ],
    ukrainianTrap:
      'У Rezipientenpassiv («Er bekommt das Geld überwiesen» — «Йому переказують гроші») дієслово erhalten є більш офіційним синонімом до bekommen, а kriegen — розмовним. Зверни увагу, що у фразі «Der Text ist unverständlich» прикметник має заперечний префікс un- і суфікс -lich (не плутай із Partizip!).',
    examTip:
      'На іспиті Goethe/telc B2 (Lesen та Sprachbausteine) вміння миттєво розпізнати, що «erhält zugeschickt», «lässt sich vermeiden» і «ist zu berücksichtigen» — це пасивні за змістом конструкції, допомагає уникнути помилок у розумінні суб’єкта й об’єкта дії.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний варіант Rezipientenpassiv від речення: «Die Versicherung erstattet ihm den Schaden.» (erhalten)',
        options: [
          'Er erhält den Schaden von der Versicherung erstattet.',
          'Ihm erhält den Schaden von der Versicherung erstattet.',
          'Er wird den Schaden von der Versicherung erstattet.'
        ],
        answer: 'Er erhält den Schaden von der Versicherung erstattet.',
        explanation: 'У Rezipientenpassiv адресат дії (ihm) стає підметом у Nominativ (Er) + erhalten + Partizip II (erstattet).'
      },
      {
        type: 'fill',
        prompt: 'Заміни «kann leicht repariert werden» конструкцією з sich lassen: «Das Gerät ___ sich leicht reparieren.»',
        placeholder: 'lässt...',
        answer: 'lässt',
        explanation: 'Пасив із können замінюється формою: das Gerät (однина) → lässt sich leicht reparieren.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення зі зворотною альтернативою пасиву: «Цей новий роман дуже добре продається» (sich verkaufen).',
        tokens: ['Dieser', 'neue', 'Roman', 'verkauft', 'sich', 'sehr', 'gut.'],
        answer: 'Dieser neue Roman verkauft sich sehr gut.',
        explanation: 'Зворотна конструкція «verkauft sich gut» виражає пасивну здатність предмета до дії.'
      },
      {
        type: 'choice',
        prompt: 'Який прикметник правильно замінює пасив «kann nicht akzeptiert werden»?',
        options: [
          'Diese Bedingungen sind völlig inakzeptabel.',
          'Diese Bedingungen sind völlig akzeptierend.',
          'Diese Bedingungen sind völlig akzeptiert worden.'
        ],
        answer: 'Diese Bedingungen sind völlig inakzeptabel.',
        explanation: 'Суфікс -abel із префіксом in- (inakzeptabel) передає неможливість пасивної дії.'
      },
      {
        type: 'fill',
        prompt: 'Впиши дієслово в конструкцію необхідності: «Alle Sicherheitsvorschriften ___ streng zu beachten.» (sein, мн.)',
        placeholder: 'sind...',
        answer: 'sind',
        explanation: 'Alle Sicherheitsvorschriften (множина) + sind + zu + Infinitiv (zu beachten).'
      },
      {
        type: 'choice',
        prompt: 'Що означає речення «Wir bekommen das Paket morgen geliefert»?',
        options: [
          'Нам доставлять посилку завтра (ми отримаємо її доставленою).',
          'Ми самі повинні доставити посилку завтра.',
          'Посилку вже доставили вчора.'
        ],
        answer: 'Нам доставлять посилку завтра (ми отримаємо її доставленою).',
        explanation: 'bekommen + Akkusativ + Partizip II позначає отримання результату дії іншої особи.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Цю складну тему можна зрозуміло пояснити» (sich lassen, verständlich).',
        tokens: ['Dieses', 'komplexe', 'Thema', 'lässt', 'sich', 'verständlich', 'erklären.'],
        answer: 'Dieses komplexe Thema lässt sich verständlich erklären.',
        explanation: 'sich lassen + прислівник (verständlich) + Infinitiv (erklären) замінює пасив із können.'
      }
    ]
  },

  {
    id: 'b2_8_konjunktiv_1_indirekte_rede',
    level: 'B2',
    order: 8,
    isFree: false,
    title: 'Konjunktiv I: повна система непрямої мови (Indirekte Rede)',
    germanTitle: 'Konjunktiv I: Formenbildung, Ersatzregel, Zeitstufen & Aufforderungen',
    goal: 'Вільно будувати та розпізнавати непряму мову у пресі та офіційному стилі, застосовувати правило заміни (Ersatzregel), узгоджувати часи (одночасність, передування, майбутнє) та передавати непрямі спонукання.',
    ruleSummary:
      'Konjunktiv I — це стандартний спосіб передачі непрямої мови (Indirekte Rede) у журналістиці, звітах і наукових текстах, коли мовець нейтрально переказує чужі слова. 1) Утворення: беремо основу інфінітива (без -en) і додаємо закінчення: ich -e, du -est, er/sie/es -e, wir -en, ihr -et, sie/Sie -en (дієслово sein має особливу основу sei-: ich sei, du sei(e)st, er sei, wir seien, ihr seiet, sie seien). 2) Правило заміни (Ersatzregel): якщо форма Konjunktiv I збігається з Indikativ Präsens (наприклад, ich gehe, wir haben, sie kommen), вона ОБОВ’ЯЗКОВО замінюється на Konjunktiv II (ich ginge, wir hätten, sie kämen); якщо ж і форма Konjunktiv II збігається з Präteritum (як у слабких дієслів: sie machten), використовуємо «würde + Infinitiv» (sie würden machen). 3) У непрямій мові немає «узгодження часів» за англійським зразком — важливе лише співвідношення з моментом висловлювання автора: одночасність → K-I Präsens; дія, що вже відбулася раніше → K-I Perfekt (er habe gemacht / sei gefahren); майбутня дія → K-I Futur I (er werde machen). 4) Непрямі накази та прохання передаються через дієслова sollen або mögen у Konjunktiv I (solle / möge).',
    tables: [
      {
        title: '1. Повне відмінювання Konjunktiv I та правило заміни (Ersatzregel)',
        subtitle: 'У дужках показано обов’язкову заміну на Konjunktiv II або würde + Infinitiv при збігу з Präsens!',
        headers: ['Особа', 'Закінчення', 'sein', 'haben', 'können', 'kommen (сильне)', 'machen (слабке)'],
        rows: [
          ['ich', '-e', 'sei', 'habe (→ hätte)', 'könne', 'komme (→ käme)', 'mache (→ würde machen)'],
          ['du', '-est', 'sei(e)st', 'habest', 'könnest', 'kommest', 'machest'],
          ['er / sie / es', '-e', 'sei', 'habe', 'könne', 'komme', 'mache'],
          ['wir', '-en', 'seien', 'haben (→ hätten)', 'können (→ könnten)', 'kommen (→ kämen)', 'machen (→ würden machen)'],
          ['ihr', '-et', 'seiet', 'habet', 'könnet', 'kommet', 'machet'],
          ['sie / Sie', '-en', 'seien', 'haben (→ hätten)', 'können (→ könnten)', 'kommen (→ kämen)', 'machen (→ würden machen)']
        ],
        example: 'Die Ministerin erklärte, sie sei optimistisch, ihre Kollegen hätten jedoch noch Bedenken.'
      },
      {
        title: '2. Часові співвідношення в непрямій мові (Zeitstufen)',
        subtitle: 'Час у непрямій мові залежить від того, чи дія одночасна, попередня чи майбутня щодо слів автора',
        headers: ['Співвідношення дій', 'Пряма мова (Indikativ)', 'Непряма мова (Konjunktiv I / заміна)'],
        rows: [
          ['Одночасність', 'Er sagt: „Ich arbeite an einem neuen Projekt.“', 'Er sagt, er arbeite an einem neuen Projekt.'],
          ['Передування (дія вже відбулася)', 'Er sagte: „Ich habe den Vertrag gestern unterschrieben.“ / „Ich fuhr nach Wien.“', 'Er sagte, er habe den Vertrag gestern unterschrieben. / er sei nach Wien gefahren.'],
          ['Майбутнє (план / прогноз)', 'Sie betonte: „Wir werden das Problem bald lösen.“', 'Sie betonte, sie würden das Problem bald lösen. (3 ос. одн.: er werde lösen)']
        ],
        example: 'Der Zeuge berichtete, er habe den Mann gegen 22 Uhr gesehen, kenne ihn aber nicht.'
      },
      {
        title: '3. Непрямі запитання та непрямі спонукання / прохання',
        subtitle: 'Як переказувати запитання та імператив у непрямій мові',
        headers: ['Тип висловлювання', 'Пряма мова', 'Непряма мова'],
        rows: [
          ['W-запитання', 'Sie fragte: „Wann beginnt die Sitzung?“', 'Sie fragte, wann die Sitzung beginne.'],
          ['Запитання Так/Ні (ob)', 'Er fragte: „Haben Sie Zeit?“', 'Er fragte, ob sie Zeit hätten (заміна!).'],
          ['Наказ / вимога (sollen)', 'Der Chef sagte: „Schicken Sie den Bericht sofort!“', 'Der Chef sagte, ich solle den Bericht sofort schicken.'],
          ['Ввічливе прохання (mögen)', 'Sie bat mich: „Helfen Sie mir bitte!“', 'Sie bat mich, ich möge ihr helfen.']
        ],
        example: 'Der Arzt riet dem Patienten, er solle mehr Wasser trinken und sich ausruhen.'
      }
    ],
    ukrainianTrap:
      'У непрямій мові для позначення минулої дії (незалежно від того, чи в прямій мові був Präteritum, Perfekt чи Plusquamperfekt) вживається ОДНА форма — Konjunktiv I Perfekt («er habe gemacht» / «er sei gekommen»)! Не існує ніякого «Konjunktiv I Präteritum»! А у множині («sie sagen, sie ...») форми K-I майже завжди збігаються з Präsens, тому спрацьовує заміна: «sie hätten», «sie kämen», «sie würden machen».',
    examTip:
      'У прес-оглядах і завданнях B2 часто трапляються безсполучникові речення непрямої мови (без dass, з прямим порядком слів): «Der Sprecher teilte mit, die Verhandlungen seien erfolgreich verlaufen.» Зберігай прямий порядок слів після коми!',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильну форму непрямої мови для передування в минулому: «Der Zeuge sagte: „Ich bin um 20 Uhr nach Hause gegangen.“»',
        options: [
          'Der Zeuge sagte, er sei um 20 Uhr nach Hause gegangen.',
          'Der Zeuge sagte, er wäre um 20 Uhr nach Hause ging.',
          'Der Zeuge sagte, er ist um 20 Uhr nach Hause gegangen.'
        ],
        answer: 'Der Zeuge sagte, er sei um 20 Uhr nach Hause gegangen.',
        explanation: 'Попередня дія з дієсловом руху (gehen) у непрямій мові передається через Konjunktiv I Perfekt: sei ... gegangen.'
      },
      {
        type: 'fill',
        prompt: 'Застосуй правило заміни (Ersatzregel) для множини: «Die Experten sagen: „Wir haben noch keine Lösung.“» → Die Experten sagen, sie ___ noch keine Lösung.',
        placeholder: 'hätten...',
        answer: 'hätten',
        explanation: 'Форма K-I для множини (sie haben) збігається з Indikativ Präsens, тому обов’язково замінюється на Konjunktiv II: hätten.'
      },
      {
        type: 'builder',
        prompt: 'Склади непряме спонукання: «Лікар сказав, щоб я приймав ці ліки двічі на день» (sollen, nehmen).',
        tokens: ['Der', 'Arzt', 'sagte,', 'ich', 'solle', 'dieses', 'Medikament', 'zweimal', 'täglich', 'nehmen.'],
        answer: 'Der Arzt sagte, ich solle dieses Medikament zweimal täglich nehmen.',
        explanation: 'Непрямий наказ або рекомендація передається формою Konjunktiv I від sollen — solle.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно передати майбутній час у 3-й особі однини: «Die Direktorin betonte: „Die Firma wird neue Mitarbeiter einstellen.“»?',
        options: [
          'Die Direktorin betonte, die Firma werde neue Mitarbeiter einstellen.',
          'Die Direktorin betonte, die Firma wird neue Mitarbeiter einstellen.',
          'Die Direktorin betonte, die Firma wurde neue Mitarbeiter einstellen.'
        ],
        answer: 'Die Direktorin betonte, die Firma werde neue Mitarbeiter einstellen.',
        explanation: 'У 3-й особі однини форма Konjunktiv I від werden відрізняється від Präsens (wird → werde): werde ... einstellen.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму заміни для слабкого дієслова у множині: «Die Teilnehmer erklärten: „Wir unterstützen diesen Plan.“» → Die Teilnehmer erklärten, sie ___ diesen Plan unterstützen.',
        placeholder: 'würden...',
        answer: 'würden',
        explanation: 'І K-I (unterstützen), і K-II (unterstützten) збігаються з індикативом, тому беремо würde + Infinitiv: würden ... unterstützen.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант непрямого прохання з mögen: «Вона попросила мене, щоб я їй зателефонував».',
        options: [
          'Sie bat mich, ich möge sie anrufen.',
          'Sie bat mich, ich mag sie anrufen.',
          'Sie bat mich, ich mochte sie anrufen.'
        ],
        answer: 'Sie bat mich, ich möge sie anrufen.',
        explanation: 'Ввічливе непряме прохання виражається через Konjunktiv I від mögen: möge.'
      },
      {
        type: 'builder',
        prompt: 'Склади непряме речення: «Міністр заявив, що ситуація в країні стабільна» (sein, stabil).',
        tokens: ['Der', 'Minister', 'erklärte,', 'die', 'Lage', 'im', 'Land', 'sei', 'stabil.'],
        answer: 'Der Minister erklärte, die Lage im Land sei stabil.',
        explanation: 'Безсполучникове підрядне непрямої мови зі збереженням прямого порядку слів і формою sei.'
      }
    ]
  },

  {
    id: 'b2_9_konjunktiv_2_fortgeschritten',
    level: 'B2',
    order: 9,
    isFree: false,
    title: 'Konjunktiv II (високий рівень: синтетичні форми, інверсія без wenn, als ob, zu ... als dass)',
    germanTitle: 'Konjunktiv II: Synthetische Formen, uneingeleitete Konditionalsätze, als ob & zu ... als dass',
    goal: 'Упевнено володіти синтетичними формами сильних дієслів, будувати безсполучникові умовні речення з інверсією та вживати конструкції als ob / als, zu ..., als dass і wenn ... doch / bloß / nur.',
    ruleSummary:
      'На рівні B2 умовний спосіб Konjunktiv II виходить на стилістично довершений рівень: 1) окрім універсальної форми «würde + Infinitiv», у писемній та освіченій розмовній мові активно вживаються синтетичні форми сильних і змішаних дієслів (käme, ginge, wüsste, brächte, ließe, fände, gäbe, nähme, stünde, täte); 2) нереальні умовні речення часто будуються БЕЗ сполучника wenn — тоді відмінюване дієслово у Konjunktiv II виходить на 1-ше місце (Hätte ich das gewusst, wäre ich zu Hause geblieben); 3) нереальні порівняння вводяться через «als ob» / «als wenn» (дієслово в кінці) або скорочено через «als» з негайною інверсією дієслова (Er tut so, als wüsste er nichts); 4) нереальний наслідок виражається конструкцією «zu + прикметник/прислівник ..., als dass + Konjunktiv II» («надто ..., щоб...»: Er ist zu müde, als dass er noch arbeiten könnte); 5) нереальні бажання підсилюються частками doch, bloß або nur (Wenn er doch endlich käme! / Käme er doch endlich!).',
    tables: [
      {
        title: '1. Синтетичні форми Konjunktiv II (сильні та мішані дієслова)',
        subtitle: 'Утворюються від основи Präteritum + умлаут (для a, o, u) + закінчення -e (для ich та er/sie/es)',
        headers: ['Інфінітив', 'Präteritum', 'Konjunktiv II (ich / er)', 'Переклад у K-II'],
        rows: [
          ['kommen / gehen', 'kam / ging', 'käme / ginge', 'прийшов би / пішов би'],
          ['wissen / bringen', 'wusste / brachte', 'wüsste / brächte', 'знав би / приніс би'],
          ['lassen / finden', 'ließ / fand', 'ließe / fände', 'дозволив би / вважав би (знайшов би)'],
          ['geben / nehmen', 'gab / nahm', 'gäbe / nähme', 'дав би / взяв би'],
          ['stehen / tun', 'stand / tat', 'stünde (stände) / täte', 'стояв би / зробив би']
        ],
        example: 'Wenn es mehr solcher Angebote gäbe, kämen sicher viele Interessenten.'
      },
      {
        title: '2. Безсполучникові умовні речення (інверсія без wenn)',
        subtitle: 'Замість «Wenn + ... + дієслово» ставимо дієслово Konjunktiv II на 1-ше місце!',
        headers: ['Варіант зі сполучником wenn', 'Безсполучниковий варіант (B2 стиль)', 'Головне речення (часто з so / dann)'],
        rows: [
          ['Wenn ich mehr Zeit hätte,', 'Hätte ich mehr Zeit,', '(so / dann) würde ich eine Weltreise machen.'],
          ['Wenn wir früher losgefahren wären,', 'Wären wir früher losgefahren,', 'hätten wir den Flug nicht verpasst.'],
          ['Wenn er den Vertrag prüfen ließe,', 'Ließe er den Vertrag prüfen,', 'wäre er auf der sicheren Seite.']
        ],
        example: 'Wüsste ich die Antwort, (so) würde ich sie dir sofort sagen.'
      },
      {
        title: '3. Нереальні порівняння (als ob / als), наслідок (zu ... als dass) та бажання',
        subtitle: 'Точні синтаксичні схеми для кожної конструкції рівня B2',
        headers: ['Конструкція', 'Порядок слів', 'Приклад'],
        rows: [
          ['als ob / als wenn', 'Головне речення, als ob + підмет + ... + K-II (кінець)', 'Er spricht so, als ob er alles wüsste.'],
          ['als (без ob — інверсія!)', 'Головне речення, als + дієслово K-II + підмет + ...', 'Er spricht so, als wüsste er alles.'],
          ['zu ..., als dass + K-II', 'Головне речення з zu + Прикм., als dass + підмет + ... + K-II (кінець)', 'Das Problem ist zu komplex, als dass man es sofort lösen könnte.'],
          ['Нереальне бажання', 'Wenn + підмет + doch / bloß / nur + ... + K-II! (або інверсія без wenn)', 'Wenn ich doch mehr Zeit hätte! / Hätte ich bloß auf dich gehört!']
        ],
        example: 'Es sah so aus, als hätte niemand den Fehler bemerkt, und die Zeit war zu knapp, als dass wir alles hätten prüfen können.'
      }
    ],
    ukrainianTrap:
      'Увага на два тонкі моменти: 1) у порівнянні без ob («als» замість «als ob») дієслово стоїть ОДРАЗУ після als («als wäre er krank», ніколи не «als er krank wäre»!); 2) у конструкції «zu ..., als dass» у підрядному реченні з als dass вживається ствердна форма модального дієслова könnten/würden БЕЗ заперечення nicht, хоча українською ми перекладаємо «надто складне, щоб його НЕ можна було вирішити / щоб його вирішити»: «zu schwer, als dass ich es schaffen könnte».',
    examTip:
      'У завданнях B2 на трансформацію речень заміна «Wenn + Konjunktiv II» на безсполучникову інверсію («Hätte / Wäre / Käme ...») та перетворення «als ob» на «als + інверсія» — класичні екзаменаційні вправи.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний безсполучниковий умовний варіант (інверсія без wenn): «Якби я це знав заздалегідь, я б не погодився» (wissen, zustimmen).',
        options: [
          'Hätte ich das vorher gewusst, hätte ich nicht zugestimmt.',
          'Wenn hätte ich das vorher gewusst, hätte ich nicht zugestimmt.',
          'Gewusst hätte ich das vorher, hätte ich nicht zugestimmt.'
        ],
        answer: 'Hätte ich das vorher gewusst, hätte ich nicht zugestimmt.',
        explanation: 'При опущенні сполучника wenn відмінюване дієслово у Konjunktiv II (Hätte) виходить на 1-ше місце.'
      },
      {
        type: 'fill',
        prompt: 'Впиши синтетичну форму Konjunktiv II від geben: «Wenn es weniger Stau ___, wären wir schneller am Ziel.»',
        placeholder: 'gäbe...',
        answer: 'gäbe',
        explanation: 'Синтетична форма Konjunktiv II від geben (es gibt) — es gäbe.'
      },
      {
        type: 'builder',
        prompt: 'Склади нереальне порівняння без ob (інверсія після als): «Він поводиться так, ніби він тут шеф» (als, sein).',
        tokens: ['Er', 'benimmt', 'sich', 'so,', 'als', 'wäre', 'er', 'hier', 'der', 'Chef.'],
        answer: 'Er benimmt sich so, als wäre er hier der Chef.',
        explanation: 'Після als (без ob) відмінюване дієслово у Konjunktiv II (wäre) стоїть одразу після als.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильну конструкцію нереального наслідку: «Він надто втомлений, щоб ще могти працювати» (zu ..., als dass).',
        options: [
          'Er ist zu müde, als dass er noch arbeiten könnte.',
          'Er ist zu müde, als dass er noch arbeiten nicht könnte.',
          'Er ist zu müde, als dass er noch arbeiten kann.'
        ],
        answer: 'Er ist zu müde, als dass er noch arbeiten könnte.',
        explanation: 'Конструкція zu ..., als dass вимагає Konjunktiv II (könnte) у підрядному реченні без заперечення nicht.'
      },
      {
        type: 'fill',
        prompt: 'Впиши синтетичну форму Konjunktiv II від stehen: «An deiner Stelle ___ ich morgen früh auf.» (aufstehen)',
        placeholder: 'stünde...',
        answer: 'stünde',
        explanation: 'Синтетична форма Konjunktiv II від stehen — stünde (або рідше stände).'
      },
      {
        type: 'choice',
        prompt: 'Як правильно висловити нереальне бажання про минуле: «Якби ж я тільки тоді не підписав цей договір!» (bloß)?',
        options: [
          'Hätte ich diesen Vertrag damals bloß nicht unterschrieben!',
          'Habe ich diesen Vertrag damals bloß nicht unterschrieben!',
          'Unterschriebe ich diesen Vertrag damals bloß nicht!'
        ],
        answer: 'Hätte ich diesen Vertrag damals bloß nicht unterschrieben!',
        explanation: 'Нереальне бажання про минуле з інверсією та часткою bloß: Hätte + підмет + ... + bloß + Partizip II!'
      },
      {
        type: 'builder',
        prompt: 'Склади речення із синтетичною формою від bringen: «Ця зміна принесла б нам багато переваг» (viele Vorteile).',
        tokens: ['Diese', 'Änderung', 'brächte', 'uns', 'viele', 'Vorteile.'],
        answer: 'Diese Änderung brächte uns viele Vorteile.',
        explanation: 'Синтетична форма Konjunktiv II від bringen (brachte + умлаут + -e) — brächte.'
      }
    ]
  },

    {
    id: 'b2_10_partizipien_erweitertes_attribut_gerundiv',
    level: 'B2',
    order: 10,
    isFree: false,
    title: 'Поширені дієприкметникові означення, субстантивація та Gerundiv',
    germanTitle: 'Erweitertes Partizipialattribut, Nominalisierung & Gerundiv (zu + Partizip I)',
    goal: 'Розгортати та згортати поширені означення перед іменником, відмінювати субстантивовані дієприкметники та будувати герундив (zu + Partizip I).',
    ruleSummary:
      'У науковій, діловій та публіцистичній німецькій мові рівня B2 замість довгих підрядних означальних речень використовують синтаксичну компресію — поширене означення (Erweitertes Partizipialattribut): усі залежні слова (час, місце, виконавець із von/durch, об’єкт) ставляться МІЖ артиклем та дієприкметником, а сам дієприкметник (Partizip I або Partizip II) стоїть безпосередньо перед іменником і отримує звичайне закінчення прикметника! Окрема важлива конструкція B2 — герундив (Gerundiv): «zu + Partizip I» перед іменником (die noch zu erledigenden Aufgaben), який має ПАСИВНЕ значення необхідності або можливості (= die Aufgaben, die noch erledigt werden müssen/können). Також дієприкметники регулярно переходять у розряд іменників (der Abgeordnete, die Auszubildende, das Gesagte, das Folgende) і відмінюються за правилами прикметників.',
    tables: [
      {
        title: '1. Поширене означення (Erweitertes Partizipialattribut): трансформація Relativsatz → Attribut',
        subtitle: 'Уся інформація підрядного речення стискається в рамку між артиклем і головним іменником',
        headers: ['Підрядне означальне речення (Relativsatz)', 'Поширене означення (Erweitertes Attribut)', 'Тип дієприкметника'],
        rows: [
          ['der Gesetzentwurf, der gestern von der Regierung verabschiedet wurde', 'der gestern von der Regierung verabschiedete Gesetzentwurf', 'Partizip II (пасивна дія в минулому)'],
          ['die Kosten für Energie, die zurzeit schnell wachsen', 'die zurzeit schnell wachsenden Kosten für Energie', 'Partizip I (активна дія в теперішньому)'],
          ['eine Studie, die weltweit großes Aufsehen erregt hat', 'eine weltweit großes Aufsehen erregende Studie', 'Partizip I + об’єкт у Akkusativ'],
          ['die vor Kurzem in Berlin eröffnete Ausstellung', 'die Ausstellung, die vor Kurzem in Berlin eröffnet wurde', 'Partizip II (від неперехідного / пасивного)']
        ],
        example: 'Der gestern vom Parlament verabschiedete Gesetzentwurf tritt nächste Woche in Kraft.'
      },
      {
        title: '2. Герундив (Gerundiv): zu + Partizip I перед іменником',
        subtitle: 'Вживається ТІЛЬКИ від перехідних дієслів і завжди має ПАСИВНЕ значення («який треба / можна зробити»)',
        headers: ['Підрядне речення з müssen / können + Passiv', 'Герундив (zu + Partizip I + закінчення прикм.)', 'Переклад'],
        rows: [
          ['die Aufgaben, die noch erledigt werden müssen', 'die noch zu erledigenden Aufgaben', 'завдання, які ще потрібно виконати'],
          ['ein Problem, das kaum gelöst werden kann', 'ein kaum zu lösendes Problem', 'проблема, яку навряд чи можна вирішити'],
          ['die Regeln, die von allen beachtet werden müssen', 'die von allen zu beachtenden Regeln', 'правила, яких усі повинні дотримуватися'],
          ['bei відокремлюваних префіксах (ausfüllen, einreichen)', 'die bis Freitag einzureichenden Unterlagen', 'документи, які слід подати до п’ятниці']
        ],
        example: 'Die bis morgen einzureichenden Anträge liegen auf dem Schreibtisch.'
      },
      {
        title: '3. Субстантивовані дієприкметники (особи та абстрактні поняття)',
        subtitle: 'Відмінюються як прикметники залежно від артикля (der/ein/—)',
        headers: ['Слово', 'З означеним артиклем (Nom. / Akk.)', 'З неозначеним артиклем (Nom. / Akk.)', 'Множина (означ. / без арт.)'],
        rows: [
          ['der/die Abgeordnete (депутат/-ка)', 'der / den Abgeordneten (жін.: die)', 'ein Abgeordneter / einen Abgeordneten', 'die Abgeordneten / Abgeordnete'],
          ['der/die Auszubildende (стажер/-ка)', 'der / den Auszubildenden (жін.: die)', 'eine Auszubildende (жін.)', 'die Auszubildenden / Auszubildende'],
          ['das Gesagte / das Folgende (сказане / наступне)', 'das Gesagte / des Gesagten (Gen.)', 'viel Gesagtes / nichts Folgendes', '—']
        ],
        example: 'Ein Abgeordneter diskutierte mit der neuen Auszubildenden über das zuvor Gesagte.'
      }
    ],
    ukrainianTrap:
      'У герундиві («die zu lösende Aufgabe») форма виглядає як Partizip I (з закінченням -d-), тому учні часто помилково перекладають її активно («завдання, яке вирішує...»). Запам’ятай: щойно перед Partizip I з’являється частка zu («zu + Partizip I»), значення стає суто ПАСИВНИМ — «завдання, яке має бути вирішене / яке можна вирішити»! А в дієсловах із відокремлюваним префіксом частка zu ставиться всередину: «einzureichende», «auszufüllende».',
    examTip:
      'Щоб швидко зрозуміти довге поширене означення під час читання тексту B2, знайди артикль на початку (наприклад, der / die / das) і стрибни одразу до іменника в кінці групи, а потім читай дієприкметник перед іменником справа наліво.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний герундив від речення: «die Probleme, die dringend gelöst werden müssen» (дієслово lösen).',
        options: [
          'die dringend zu lösenden Probleme',
          'die dringend gelösten Probleme',
          'die dringend lösenden Probleme'
        ],
        answer: 'die dringend zu lösenden Probleme',
        explanation: 'Необхідність у пасиві перед іменником виражається герундивом: zu + Partizip I (zu lösend) + закінчення множини -en.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму герундива для відокремлюваного дієслова ausfüllen: «Hier liegt das noch ___ Formular.» (das Formular, Nominativ)',
        placeholder: 'auszufüllende...',
        answer: 'auszufüllende',
        explanation: 'У дієслів з відокремлюваним префіксом zu ставиться всередину: auszufüllend + -e після das → auszufüllende.'
      },
      {
        type: 'builder',
        prompt: 'Склади поширене означення: «Законопроєкт, ухвалений учора урядом» (der Gesetzentwurf, gestern, von der Regierung, verabschieden).',
        tokens: ['der', 'gestern', 'von', 'der', 'Regierung', 'verabschiedete', 'Gesetzentwurf'],
        answer: 'der gestern von der Regierung verabschiedete Gesetzentwurf',
        explanation: 'Між артиклем der та іменником Gesetzentwurf стоять обставини та Partizip II (verabschiedete).'
      },
      {
        type: 'choice',
        prompt: 'Обери правильну форму субстантивованого дієприкметника: «У фірмі працює один новий стажер» (ein Auszubildender, Nominativ).',
        options: [
          'In der Firma arbeitet ein neuer Auszubildender.',
          'In der Firma arbeitet ein neuer Auszubildende.',
          'In der Firma arbeitet ein neuen Auszubildender.'
        ],
        answer: 'In der Firma arbeitet ein neuer Auszubildender.',
        explanation: 'Після неозначеного артикля ein у Nominativ чоловічого роду субстантивований дієприкметник отримує -er: ein neuer Auszubildender.'
      },
      {
        type: 'fill',
        prompt: 'Впиши Partizip I у поширеному означенні: «Die seit Jahren stetig ___ Temperaturen besorgen Klimaforscher.» (steigen, die Temperaturen)',
        placeholder: 'steigenden...',
        answer: 'steigenden',
        explanation: 'Активна тривала дія → Partizip I (steigend) + закінчення -en для множини після die → steigenden.'
      },
      {
        type: 'choice',
        prompt: 'Як розгорнути поширене означення «die vom Kunden unterschriebenen Verträge» у підрядне речення?',
        options: [
          'die Verträge, die vom Kunden unterschrieben wurden',
          'die Verträge, die den Kunden unterschrieben haben',
          'die Verträge, die vom Kunden unterschreiben werden'
        ],
        answer: 'die Verträge, die vom Kunden unterschrieben wurden',
        explanation: 'Partizip II (unterschrieben) + виконавець із von (vom Kunden) відповідає пасивному підрядному реченню в минулому часі.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з субстантивованим Partizip II: «Усе сказане раніше залишається чинним» (alles, zuvor, sagen → das Gesagte / alles Gesagte).',
        tokens: ['Alles', 'zuvor', 'Gesagte', 'bleibt', 'weiterhin', 'gültig.'],
        answer: 'Alles zuvor Gesagte bleibt weiterhin gültig.',
        explanation: 'Після alles субстантивований Partizip II отримує закінчення -e: Alles zuvor Gesagte.'
      }
    ]
  },

  {
    id: 'b2_11_partizipialsaetze',
    level: 'B2',
    order: 11,
    isFree: false,
    title: 'Дієприкметникові звороти (Partizipialsätze)',
    germanTitle: 'Partizipialsätze (Partizip I & Partizip II als verkürzte Nebensätze)',
    goal: 'Замінювати підрядні речення часу, причини, умови та способу дії на стислі дієприкметникові звороти без сполучника та стежити за тотожністю підмета.',
    ruleSummary:
      'Дієприкметникові звороти (Partizipialsätze) — це скорочені обставинні підрядні речення, у яких немає сполучника і немає відмінюваного дієслова, а сам дієприкметник (Partizip I або Partizip II) стоїть у самому кінці звороту без закінчень прикметника! Головна умова граматичної коректності: підмет дієприкметникового звороту ОБОВ’ЯЗКОВО має збігатися з підметом головного речення. 1) Partizip I (lachend, überlegend) виражає одночасну активну дію (спосіб дії, час або причину: «Laut lachend betrat sie den Raum» = «Während sie laut lachte...»). 2) Partizip II (angekommen, erschöpft, überzeugt) виражає дію, що передувала головній (після завершення дії або причину в пасиві/стані: «In Berlin angekommen, rief er sofort seine Eltern an» = «Nachdem er in Berlin angekommen war...»).',
    tables: [
      {
        title: '1. Partizip I vs Partizip II у дієприкметникових зворотах',
        subtitle: 'Дієприкметник у кінці звороту НЕ має відмінкових закінчень (незмінна форма!)',
        headers: ['Тип звороту', 'Смисловий зв’язок', 'Дієприкметниковий зворот', 'Повне підрядне речення'],
        rows: [
          ['Partizip I (одночасність / спосіб дії)', 'Як? Під час чого? (indem / während)', 'Auf eine Antwort wartend, blätterte er in einer Zeitschrift.', 'Während er auf eine Antwort wartete, blätterte er in einer Zeitschrift.'],
          ['Partizip I (причина в активі)', 'Чому? (weil / da)', 'Die Gefahr erkennend, bremste der Fahrer rechtzeitig.', 'Da der Fahrer die Gefahr erkannte, bremste er rechtzeitig.'],
          ['Partizip II (передування в часі)', 'Коли / Після того як? (nachdem)', 'Am Bahnhof angekommen, kaufte sie zuerst eine Fahrkarte.', 'Nachdem sie am Bahnhof angekommen war, kaufte sie zuerst eine Fahrkarte.'],
          ['Partizip II (причина / стан у пасиві)', 'Чому? (weil / da + Passiv / Zustand)', 'Von der langen Reise erschöpft, ging er sofort schlafen.', 'Weil er von der langen Reise erschöpft war, ging er sofort schlafen.'],
          ['Partizip II (умова в пасиві)', 'За якої умови? (wenn + Passiv)', 'Richtig angewendet, spart diese Methode viel Zeit.', 'Wenn diese Methode richtig angewendet wird, spart sie viel Zeit.']
        ],
        example: 'In Wien angekommen, besichtigte er gut gelaunt die Altstadt.'
      },
      {
        title: '2. Правило тотожності підмета та заперечення у Partizipialsatz',
        subtitle: 'Критична перевірка, щоб уникнути синтаксичної помилки',
        headers: ['Правило', 'Неправильно (помилка підмета)', 'Правильно'],
        rows: [
          ['Підмет звороту = підмет головного речення', 'In Berlin angekommen, regnete es stark. (Дощ не прибував у Берлін!)', 'In Berlin angekommen, stellte er fest, dass es stark regnete.'],
          ['Заперечення через nicht / kein', '—', 'Die Regeln nicht kennend, machte er einen Fehler.'],
          ['Кома', 'Дієприкметниковий зворот зазвичай відокремлюється комою (особливо поширений)', 'Von allen unterstützt, setzte sie das Projekt um.']
        ],
        example: 'Die Konsequenzen nicht bedenkend, unterschrieb er das Dokument.'
      }
    ],
    ukrainianTrap:
      'Ніколи не додавай відмінкові закінчення (-e, -en) до дієприкметника в дієприкметниковому звороті! Перед іменником ми пишемо «das laut lachende Kind», але в дієприкметниковому звороті в кінці стоїть незмінна форма: «Laut lachend, betrat das Kind den Raum». І завжди перевіряй, чи саме підмет головного речення виконує дію звороту.',
    examTip:
      'У письмовій частині іспиту B2 (Schreiben) один-два влучні дієприкметникові звороти на кшталт «Zusammenfassend lässt sich sagen...» або «Davon ausgehend, dass...» одразу демонструють володіння академічним стилем.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний дієприкметниковий зворот від речення: «Nachdem er das Studium abgeschlossen hatte, zog er nach Hamburg.»',
        options: [
          'Das Studium abgeschlossen, zog er nach Hamburg.',
          'Das Studium abgeschlossene, zog er nach Hamburg.',
          'Das Studium abschließend, zog er nach Hamburg.'
        ],
        answer: 'Das Studium abgeschlossen, zog er nach Hamburg.',
        explanation: 'Дія завершилася перед головною дією → незмінний Partizip II (abgeschlossen) без закінчень.'
      },
      {
        type: 'fill',
        prompt: 'Впиши незмінний Partizip I: «Nach einer Lösung ___, las sie den Artikel noch einmal.» (suchen)',
        placeholder: 'suchend...',
        answer: 'suchend',
        explanation: 'Одночасна активна дія передається через Partizip I без закінчень: suchend.'
      },
      {
        type: 'builder',
        prompt: 'Склади дієприкметниковий зворот: «Переконаний у своєму успіху, він почав презентацію» (überzeugt von + Dat., der Erfolg).',
        tokens: ['Von', 'seinem', 'Erfolg', 'überzeugt,', 'begann', 'er', 'die', 'Präsentation.'],
        answer: 'Von seinem Erfolg überzeugt, begann er die Präsentation.',
        explanation: 'Partizip II (überzeugt) у кінці звороту виражає стан/причину, підмет er збігається.'
      },
      {
        type: 'choice',
        prompt: 'Яке з наведених речень побудоване БЕЗ помилки тотожності підмета?',
        options: [
          'Am Flughafen angekommen, holte Anna ihren Koffer ab.',
          'Am Flughafen angekommen, war das Wetter leider sehr schlecht.',
          'Am Flughafen angekommen, wartete schon ein Taxi auf Anna.'
        ],
        answer: 'Am Flughafen angekommen, holte Anna ihren Koffer ab.',
        explanation: 'Прибула в аеропорт саме Анна (Anna), тому вона має бути підметом головного речення.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму дієприкметника: «Richtig ___, kann dieses Medikament schnell helfen.» (dosieren — дозувати, пасивна умова)',
        placeholder: 'dosiert...',
        answer: 'dosiert',
        explanation: 'Пасивна умова («якщо його правильно дозувати») передається через незмінний Partizip II: Richtig dosiert.'
      },
      {
        type: 'choice',
        prompt: 'Як перетворити підрядне речення «Indem sie freundlich lächelte, begrüßte sie die Gäste» на дієприкметниковий зворот?',
        options: [
          'Freundlich lächelnd, begrüßte sie die Gäste.',
          'Freundlich gelächelt, begrüßte sie die Gäste.',
          'Freundlich lächelnde, begrüßte sie die Gäste.'
        ],
        answer: 'Freundlich lächelnd, begrüßte sie die Gäste.',
        explanation: 'Спосіб дії (одночасна активна дія) передається через Partizip I без закінчень: Freundlich lächelnd.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Виходячи з того, що всі згодні, ми завершуємо засідання» (davon ausgehen, dass).',
        tokens: ['Davon', 'ausgehend,', 'dass', 'alle', 'einverstanden', 'sind,', 'beenden', 'wir', 'die', 'Sitzung.'],
        answer: 'Davon ausgehend, dass alle einverstanden sind, beenden wir die Sitzung.',
        explanation: 'Стійкий зворот рівня B2: Davon ausgehend, dass ... (Partizip I ausgehend).'
      }
    ]
  },

  {
    id: 'b2_12_konnektoren_gruppe1_kausal_konsekutiv_konzessiv_konditional',
    level: 'B2',
    order: 12,
    isFree: false,
    title: 'Складнопідрядні речення та сполучники (Причина, Наслідок, Допуст, Умова)',
    germanTitle: 'Satzverbindungen I: Kausal, Konsekutiv, Konzessiv & Konditional',
    goal: 'Вільно використовувати повний набір синонімічних сполучників, прислівників і прийменників для вираження причини, наслідку, допусту та умови.',
    ruleSummary:
      'На рівні B2 недостатньо знати лише weil, deshalb, obwohl і wenn — потрібно вміти виражати кожен смисловий зв’язок трьома способами: через підрядний сполучник (Nebensatz — дієслово в кінці), сурядний сполучник / прислівник (Hauptsatz — дієслово на 2-му місці) та прийменник (Nominalstil). Зверни увагу на нові одиниці B2: 1) причина: nämlich (стоїть у середині головного речення після дієслова!), dank (+ Gen./Dat. — позитивна причина), aus (+ Dat. — внутрішній мотив без артикля: aus Angst), vor (+ Dat. — мимовільна реакція: vor Freude); 2) наслідок: folglich, demnach, infolgedessen; 3) допуст: obgleich, obschon, wenngleich, dennoch, dessen ungeachtet, ungeachtet (+ Gen.); 4) умова: sofern, vorausgesetzt (dass) («за умови, що») та es sei denn (dass) («хіба що / якщо тільки не» — після es sei denn дієслово стоїть на 2-му місці, а після es sei denn, dass — у кінці!).',
    tables: [
      {
        title: '1. Причина (Kausal) та Наслідок (Konsekutiv)',
        subtitle: 'Зверни увагу на позицію nämlich (після дієслова) та різницю між aus, vor, dank і wegen',
        headers: ['Категорія', 'Підрядні сполучники (дієслово в кінці)', 'Сурядні / прислівники (дієслово на 2-му місці)', 'Прийменники (Nominalstil)'],
        rows: [
          ['Причина (Kausal)', 'weil, da, zumal («тим більше, що»)', 'denn (поз. 0); nämlich (після дієслова: Er kommt nicht, er ist nämlich krank.)', 'wegen (+ Gen.), aufgrund (+ Gen.), dank (+ Gen./Dat. — позитив), aus (+ Dat. — мотив: aus Neid), vor (+ Dat. — емоція: vor Wut)'],
          ['Наслідок (Konsekutiv)', 'sodass, so ..., dass / solch ein ..., dass', 'deshalb, darum, deswegen, daher, folglich («отже»), demnach («відповідно»), infolgedessen («внаслідок цього»)', 'infolge (+ Gen. — внаслідок чогось)']
        ],
        example: 'Dank seiner guten Vorbereitung bestand er die Prüfung; folglich erhielt er das Stipendium.'
      },
      {
        title: '2. Допуст (Konzessiv): всупереч очікуванням',
        subtitle: 'Синоніми до obwohl та trotzdem у публіцистичному та офіційному стилях',
        headers: ['Тип засобу', 'Одиниці рівня B2', 'Приклад'],
        rows: [
          ['Підрядні сполучники (дієслово в кінці)', 'obwohl, obgleich, obschon, wenngleich, auch wenn, selbst wenn', 'Obgleich / Wenngleich das Angebot teuer war, nahmen wir es an.'],
          ['Прислівники (дієслово на 2-му місці)', 'trotzdem, dennoch («проте»), dessen ungeachtet («незважаючи на це»)', 'Das Wetter war schlecht; dennoch / dessen ungeachtet fand das Fest statt.'],
          ['Прийменники (+ Genitiv)', 'trotz, ungeachtet (може стояти до або після іменника)', 'Ungeachtet der großen Risiken investierte die Firma in das Projekt.']
        ],
        example: 'Wenngleich die Zeit knapp war, konnte das Team alle Aufgaben erledigen.'
      },
      {
        title: '3. Умова (Konditional): sofern, vorausgesetzt (dass), es sei denn (dass)',
        subtitle: 'Увага на порядок слів після es sei denn (без dass — прямий порядок слів!)',
        headers: ['Сполучник / Прийменник', 'Значення та порядок слів', 'Приклад'],
        rows: [
          ['sofern / vorausgesetzt (dass)', 'за умови, якщо (дієслово у кінці)', 'Wir fahren ans Meer, sofern / vorausgesetzt, dass das Wetter mitspielt.'],
          ['angenommen (dass)', 'припустімо, що (дієслово у кінці)', 'Angenommen, dass er zustimmt, beginnen wir morgen.'],
          ['es sei denn (без dass vs з dass)', 'хіба що / якщо тільки не (без dass → дієслово на 2-му місці!)', 'Ich komme morgen, es sei denn, ich werde krank. (= es sei denn, dass ich krank werde.)'],
          ['bei (+ Dat.) / im Falle (+ Gen.)', 'при / у разі (прийменникова група)', 'Bei Regen / Im Falle eines Streiks fällt die Veranstaltung aus.']
        ],
        example: 'Das Treffen findet draußen statt, es sei denn, es regnet.'
      }
    ],
    ukrainianTrap:
      'Три класичні пастки рівня B2: 1) сполучник «nämlich» («адже / річ у тім, що») НІКОЛИ не ставиться на 1-ше місце перед дієсловом — він стоїть у середині другого речення: «Ich bleibe zu Hause, ich habe nämlich Fieber»; 2) після «es sei denn» (без dass) зберігається прямий порядок слів: «..., es sei denn, ich habe keine Zeit»; 3) розрізняй «aus» (свідомий мотив: aus Höflichkeit — із ввічливості) та «vor» (неконтрольована реакція: vor Angst — від страху, vor Lachen — від сміху).',
    examTip:
      'У завданнях B2 Sprachbausteine часто ставлять вибір між «nämlich», «denn» та «weil» за позицією в реченні: перед підметом → denn; у середині після дієслова → nämlich; дієслово в кінці → weil / da / zumal.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильне слово за позицією в реченні: «Він не прийде на вечірку, адже йому треба готуватися до іспиту».',
        options: [
          'Er kommt nicht zur Party, er muss nämlich für die Prüfung lernen.',
          'Er kommt nicht zur Party, nämlich er muss für die Prüfung lernen.',
          'Er kommt nicht zur Party, weil er muss für die Prüfung lernen.'
        ],
        answer: 'Er kommt nicht zur Party, er muss nämlich für die Prüfung lernen.',
        explanation: 'Сполучник nämlich стоїть у середині головного речення після відмінюваного дієслова (muss).'
      },
      {
        type: 'fill',
        prompt: 'Впиши прийменник мимовільної емоційної реакції: «Sie konnte ___ Aufregung kaum ein Wort sagen.» (die Aufregung)',
        placeholder: 'vor / aus / dank...',
        answer: 'vor',
        explanation: 'Неконтрольована реакція чи сильна емоція (від хвилювання, від страху) передається через vor + Dativ: vor Aufregung.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з «es sei denn» (без dass, прямий порядок слів): «Ми поїдемо на велосипедах, якщо тільки не піде дощ».',
        tokens: ['Wir', 'fahren', 'mit', 'dem', 'Rad,', 'es', 'sei', 'denn,', 'es', 'regnet.'],
        answer: 'Wir fahren mit dem Rad, es sei denn, es regnet.',
        explanation: 'Після es sei denn (без dass) підрядне речення має прямий порядок слів: es regnet.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно висловити позитивну причину: «Завдяки вашій швидкій допомозі ми встигли вчасно» (die schnelle Hilfe)?',
        options: [
          'Dank Ihrer schnellen Hilfe sind wir rechtzeitig angekommen.',
          'Wegen Ihrer schnellen Hilfe sind wir rechtzeitig angekommen.',
          'Vor Ihrer schnellen Hilfe sind wir rechtzeitig angekommen.'
        ],
        answer: 'Dank Ihrer schnellen Hilfe sind wir rechtzeitig angekommen.',
        explanation: 'Позитивна причина («завдяки») виражається прийменником dank + Genitiv або Dativ.'
      },
      {
        type: 'fill',
        prompt: 'Впиши підрядний сполучник допусту (синонім до obwohl): «___ die Prognose schlecht war, schien den ganzen Tag die Sonne.»',
        placeholder: 'Obgleich / Wenngleich...',
        answer: 'Obgleich',
        explanation: 'Obgleich (або obschon, wenngleich) — стилістичний синонім до obwohl для писемної мови.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант умови: «Я підпишу договір за умови, що всі пункти будуть чітко сформульовані» (sofern).',
        options: [
          'Ich unterschreibe den Vertrag, sofern alle Punkte klar formuliert sind.',
          'Ich unterschreibe den Vertrag, sofern sind alle Punkte klar formuliert.',
          'Ich unterschreibe den Vertrag, infolgedessen alle Punkte klar formuliert sind.'
        ],
        answer: 'Ich unterschreibe den Vertrag, sofern alle Punkte klar formuliert sind.',
        explanation: 'Sofern («за умови, якщо») — підрядний сполучник, який ставить дієслово (sind) у кінець.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з «dessen ungeachtet» («незважаючи на це»): «Було багато заперечень; незважаючи на це, план реалізували».',
        tokens: ['Es', 'gab', 'viele', 'Einwände;', 'dessen', 'ungeachtet', 'wurde', 'der', 'Plan', 'umgesetzt.'],
        answer: 'Es gab viele Einwände; dessen ungeachtet wurde der Plan umgesetzt.',
        explanation: 'Dessen ungeachtet займає 1-шу позицію в реченні, тому дієслово wurde стоїть на 2-му місці.'
      }
    ]
  },

  {
    id: 'b2_13_konnektoren_gruppe2_nominalisierung_verbalisierung',
    level: 'B2',
    order: 13,
    isFree: false,
    title: 'Сполучники (Мета, Протиставлення, Спосіб, Час) та Номіналізація / Вербалізація',
    germanTitle: 'Satzverbindungen II & Systematische Nominalisierung / Verbalisierung',
    goal: 'Володіти сполучниками мети, протиставлення, способу дії та часу (indem, dadurch dass, wohingegen, kaum dass) і системно перетворювати підрядні речення на іменникові групи та навпаки.',
    ruleSummary:
      'Друга група логічних зв’язків рівня B2 включає: 1) мету (Final): damit, um ... zu, прийменники zu (+ Dat.), zwecks (+ Gen. — офіційно «з метою»), für (+ Akk.); 2) протиставлення (Adversativ): aber, sondern, doch, jedoch, allerdings, hingegen, demgegenüber, підрядні während та wohingegen («тоді як / на противагу тому, що»), прийменник im Gegensatz zu (+ Dat.); 3) спосіб дії та засіб (Modal/Instrumental): indem («тим, що / шляхом того, що»), dadurch, dass («завдяки тому, що»), ohne dass / ohne ... zu, anstatt dass / anstatt ... zu, прийменники durch (+ Akk.), mittels (+ Gen.), mithilfe (+ Gen.); 4) час (Temporal): während, solange, sobald, sowie («як тільки»), kaum dass («ледве / щойно»), nachdem, bevor, ehe, seit/seitdem, bis. Головне практичне вміння рівня B2 — номіналізація (перетворення дієслівного підрядного речення на прийменникову групу з іменником, часто на -ung або субстантивований інфінітив) та вербалізація (зворотний перехід у підрядне речення).',
    tables: [
      {
        title: '1. Мета (Final), Протиставлення (Adversativ) та Спосіб/Засіб (Modal/Instrumental)',
        subtitle: 'Усі рівні вираження: підрядне речення, прислівник і прийменникова група',
        headers: ['Категорія', 'Підрядні сполучники / Інфінітив', 'Прислівники / Сурядні', 'Прийменники (Nominalstil)'],
        rows: [
          ['Мета (Final)', 'damit (різні підмети), um ... zu (однаковий підмет)', 'dafür, dazu (для цього)', 'zu (+ Dat.: zur Verbesserung), zwecks (+ Gen.: zwecks Klärung), für (+ Akk.)'],
          ['Протиставлення (Adversativ)', 'während («тоді як»), wohingegen («на противагу тому, що»)', 'aber, sondern, doch, jedoch, allerdings, hingegen, demgegenüber', 'im Gegensatz zu (+ Dat.: im Gegensatz zu meinem Bruder)'],
          ['Спосіб дії / Засіб (Modal / Instrumental)', 'indem, dadurch, dass (засіб); ohne dass / ohne ... zu; anstatt dass / anstatt ... zu', 'dadurch (завдяки цьому / таким чином)', 'durch (+ Akk.: durch regelmäßiges Üben), mittels (+ Gen.), mithilfe (+ Gen.)']
        ],
        example: 'Man lernt eine Sprache am besten, indem man sie täglich anwendet (= durch tägliche Anwendung).'
      },
      {
        title: '2. Розширені часові зв’язки B2: sowie, kaum dass, ehe, bis',
        subtitle: 'Тонкі відтінки послідовності та миттєвої зміни дій',
        headers: ['Сполучник', 'Значення та особливість', 'Приклад'],
        rows: [
          ['sowie / sobald', 'як тільки (дієслово у кінці)', 'Sowie die Ergebnisse vorliegen, informieren wir Sie.'],
          ['kaum dass', 'ледве / щойно (миттєва наступна дія)', 'Kaum dass er das Haus verlassen hatte, fing es an zu regnen.'],
          ['ehe / bevor', 'перш ніж / до того як', 'Ehe man einen Vertrag unterschreibt, sollte man ihn genau lesen.'],
          ['bei (+ Dat.) / nach (+ Dat.) / vor (+ Dat.) / während (+ Gen.)', 'часові прийменники для номіналізації', 'Bei der Ankunft (Als er ankam) / Nach dem Abschluss (Nachdem er abgeschlossen hatte)']
        ],
        example: 'Kaum dass die Sitzung begonnen hatte, kam es zu einer heftigen Diskussion.'
      },
      {
        title: '3. Системна таблиця Номіналізації та Вербалізації (B2)',
        subtitle: 'Як перетворити підрядне речення (Verbalstil) у прийменникову конструкцію (Nominalstil) і навпаки',
        headers: ['Зв’язок', 'Verbalstil (підрядне речення)', 'Nominalstil (прийменник + іменник)'],
        rows: [
          ['Причина', 'Weil die Preise gestiegen sind, kaufen viele weniger.', 'Aufgrund / Wegen des Preisanstiegs kaufen viele weniger.'],
          ['Допуст', 'Obwohl es stark regnete, gingen wir wandern.', 'Trotz des starken Regens gingen wir wandern.'],
          ['Час (одночасність)', 'Während die Operation durchgeführt wurde, wartete die Familie.', 'Während der Durchführung der Operation wartete die Familie.'],
          ['Час (після)', 'Nachdem das Projekt beendet worden war, feierte das Team.', 'Nach der Beendigung des Projekts feierte das Team.'],
          ['Умова', 'Wenn die Zahlung nicht rechtzeitig eingeht, wird der Vertrag gekündigt.', 'Bei nicht rechtzeitigem Zahlungseingang wird der Vertrag gekündigt.'],
          ['Мета', 'Um die Qualität zu sichern, führt man Kontrollen durch.', 'Zur Sicherung der Qualität führt man Kontrollen durch.'],
          ['Засіб', 'Indem man neue Technologien einsetzt, spart man Energie.', 'Durch den Einsatz neuer Technologien spart man Energie.']
        ],
        example: 'Um die Kosten zu senken (= Zur Senkung der Kosten), optimieren wir die Prozesse.'
      }
    ],
    ukrainianTrap:
      'Під час номіналізації звертай увагу на дві речі: 1) прислівник при дієслові стає прикметником перед іменником («stark regnen» → «der starke Regen»; «schnell handeln» → «durch schnelles Handeln»); 2) додаток у Akkusativ при перехідному дієслові перетворюється на Genitiv після іменника («die Qualität sichern» → «zur Sicherung der Qualität»)!',
    examTip:
      'У частині B2 Lesen (наукові й ділові тексти) переважає Nominalstil, а в завданнях на перефразування потрібно перевести його назад у Verbalstil (розгорнути прийменник + іменник у підрядне речення з weil, obwohl, nachdem, indem або um ... zu).',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний сполучник засобу дії: «Можна заощадити багато грошей, тим що порівнюєш ціни перед покупкою».',
        options: [
          'Man kann viel Geld sparen, indem man vor dem Kauf die Preise vergleicht.',
          'Man kann viel Geld sparen, wohingegen man vor dem Kauf die Preise vergleicht.',
          'Man kann viel Geld sparen, kaum dass man vor dem Kauf die Preise vergleicht.'
        ],
        answer: 'Man kann viel Geld sparen, indem man vor dem Kauf die Preise vergleicht.',
        explanation: 'Спосіб або засіб досягнення результату («шляхом того, що / тим, що») передається сполучником indem.'
      },
      {
        type: 'fill',
        prompt: 'Номіналізуй речення «Obwohl der Verkehr dicht war...»: «Trotz ___ dicht___ Verkehrs kamen wir pünktlich an.» (der Verkehr, Genitiv)',
        placeholder: 'des dichten...',
        answer: 'des dichten',
        explanation: 'Trotz + Genitiv чоловічого роду (der Verkehr) + прикметник з закінченням -en → Trotz des dichten Verkehrs.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з протиставленням (wohingegen): «У місті багато культурних заходів, тоді як у селі тихіше».',
        tokens: ['In', 'der', 'Stadt', 'gibt', 'es', 'viele', 'Events,', 'wohingegen', 'es', 'auf', 'dem', 'Land', 'ruhiger', 'ist.'],
        answer: 'In der Stadt gibt es viele Events, wohingegen es auf dem Land ruhiger ist.',
        explanation: 'Wohingegen вводить протиставлення двох фактів і ставить дієслово ist у кінець підрядного речення.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно номіналізувати мету «Um die Daten zu schützen...» (schützen → der Schutz, die Daten — мн.)?',
        options: [
          'Zum Schutz der Daten wurden neue Passwörter eingeführt.',
          'Zum Schutz den Daten wurden neue Passwörter eingeführt.',
          'Bei dem Schutz die Daten wurden neue Passwörter eingeführt.'
        ],
        answer: 'Zum Schutz der Daten wurden neue Passwörter eingeführt.',
        explanation: 'Мета в Nominalstil передається через zu + Dativ (zu + dem Schutz → Zum Schutz), а об’єкт стає у Genitiv (der Daten).'
      },
      {
        type: 'fill',
        prompt: 'Впиши прийменник засобу (+ Genitiv): «___ einer speziellen Software lässt sich der Fehler schnell finden.»',
        placeholder: 'Mittels / Mithilfe...',
        answer: 'Mittels',
        explanation: 'Mittels або Mithilfe + Genitiv («за допомогою чогось») виражає засіб дії.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант зі сполучником «kaum dass» («ледве / щойно»):',
        options: [
          'Kaum dass wir das Haus verlassen hatten, begann es zu schneien.',
          'Kaum dass wir hatten das Haus verlassen, begann es zu schneien.',
          'Kaum dass wir das Haus verlassen hatten, es begann zu schneien.'
        ],
        answer: 'Kaum dass wir das Haus verlassen hatten, begann es zu schneien.',
        explanation: 'Після kaum dass дієслово hatten стоїть у кінці підрядного речення, а головне починається з дієслова begann.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення в Nominalstil (причина): «Через тривалу хворобу він пропустив багато занять» (aufgrund, die lange Krankheit).',
        tokens: ['Aufgrund', 'der', 'langen', 'Krankheit', 'hat', 'er', 'viel', 'Unterricht', 'verpasst.'],
        answer: 'Aufgrund der langen Krankheit hat er viel Unterricht verpasst.',
        explanation: 'Aufgrund + Genitiv жіночого роду (die lange Krankheit → der langen Krankheit).'
      }
    ]
  },

  {
    id: 'b2_14_relativsaetze_doppelkonnektoren_topologie',
    level: 'B2',
    order: 14,
    isFree: false,
    title: 'Високий синтаксис: складні відносні речення, парні сполучники та топологія (Nachfeld)',
    germanTitle: 'Komplexe Relativsätze (was, wer...der, Genitiv + Präp.), Doppelkonnektoren & Topologie',
    goal: 'Будувати відносні речення з Genitiv після прийменника, виражати оцінку всього речення через was/worauf/womit, вживати парні сполучники високого регістру та керувати Mittelfeld і Nachfeld.',
    ruleSummary:
      'На рівні B2 синтаксис стає гнучким і стилістично багатим: 1) у відносних реченнях прийменник може стояти перед Genitiv (der Kollege, auf dessen Hilfe ich mich verlasse — прийменник auf керує Akkusativ слова Hilfe, а dessen стоїть незмінно перед іменником без артикля!); 2) коли відносне речення стосується НЕ одного слова, а ВСЬОГО попереднього речення, вживаємо «was» (у Nom./Akk.) або «wo(r)- + прийменник» (worauf, womit, wofür, worüber: «Er hat die Prüfung bestanden, was mich sehr freut / worüber ich mich sehr freue»); 3) узагальнюючі підрядні речення будуються за моделлю «Wer ..., der ...» («Хто ..., той ...»); 4) до двоскладних сполучників додаються стилістичні пари «teils ... teils» (частково ..., частково ...), «mal ... mal» (то ..., то ...), «sei es ... sei es» (чи то ..., чи то ...); 5) у топології речення довгі порівняння (als/wie), інфінітивні звороти та важкі прийменникові групи природно виносяться за праву дієслівну рамку в Nachfeld, а у підрядних реченнях з Ersatzinfinitiv дієслово haben/werden ставиться ПЕРЕД подвійним інфінітивом.',
    tables: [
      {
        title: '1. Складні відносні речення B2: Genitiv + прийменник, was / wo(r)- до всього речення та wer ... der',
        subtitle: 'Точні моделі для підрядних означальних і узагальнюючих речень',
        headers: ['Модель', 'Граматичне правило', 'Приклад'],
        rows: [
          ['Прийменник + dessen / deren + Іменник', 'Прийменник задає відмінок іменнику, а dessen/deren стоїть без артикля між ними', 'Das ist die Kollegin, auf deren Unterstützung (Akk.) ich mich immer verlassen kann.'],
          ['..., was / worauf / womit / worüber ...', 'Відноситься до ВСЬОГО головного речення (оцінка чи коментар)', 'Sie hat das Angebot abgelehnt, was niemand verstanden hat / womit niemand gerechnet hatte.'],
          ['Wer ..., der ... / Wem ..., dem ...', 'Узагальнюючий суб’єкт або об’єкт («Хто ..., той ...»)', 'Wer nicht wagt, der nicht gewinnt. / Wem das nicht gefällt, der kann gehen.']
        ],
        example: 'Er hat pünktlich abgesagt, wofür wir ihm sehr dankbar sind.'
      },
      {
        title: '2. Двоскладні сполучники високого регістру (B2)',
        subtitle: 'Додаємо teils ... teils, mal ... mal, sei es ... sei es до базового набору B1',
        headers: ['Парний сполучник', 'Значення', 'Приклад'],
        rows: [
          ['teils ..., teils ...', 'частково ..., частково ...', 'Die Teilnehmer kamen teils aus Deutschland, teils aus Österreich.'],
          ['mal ..., mal ...', 'то ..., то ... (чергування)', 'Das Wetter war mal sonnig, mal regnerisch.'],
          ['sei es ..., sei es ...', 'чи то ..., чи то ... (байдуже який варіант)', 'Jeder kann mitmachen, sei es als Student, sei es als Berufstätiger.'],
          ['sowohl ... als auch / weder ... noch / einerseits ... andererseits', 'як ... так і / ні ... ні / з одного боку ... з іншого', 'Einerseits bietet die Stadt viele Chancen, andererseits sind die Mieten hoch.']
        ],
        example: 'Alle Gäste waren begeistert, sei es wegen der Musik, sei es wegen des Essens.'
      },
      {
        title: '3. Топологія речення (Vorfeld – Linke Klammer – Mittelfeld – Rechte Klammer – Nachfeld)',
        subtitle: 'Що виноситься в Nachfeld (після дієслова в кінці) і як працює Ersatzinfinitiv у підрядному реченні',
        headers: ['Поле речення', 'Правило розміщення', 'Приклад'],
        rows: [
          ['Mittelfeld (TeKaMoLo + тема-рема)', 'Займенники → відома інформація (тема) → нова важлива інформація (рема)', 'Ich habe ihm gestern wegen des Fehlers eine E-Mail geschickt.'],
          ['Nachfeld (за правою дієслівною рамкою)', 'Довгі порівняння з als/wie, інфінітивні групи та поширені уточнення ставлять ПІСЛЯ дієслова в кінці', 'Er hat heute schneller gearbeitet als alle anderen Kollegen im Team.'],
          ['Ersatzinfinitiv у підрядному реченні', 'Відмінюване haben/werden стоїть ПЕРЕД двома інфінітивами в кінці підрядного речення!', 'Ich bin froh, dass ich dir gestern habe helfen können.']
        ],
        example: 'Es ärgert mich, dass wir das Problem nicht früher haben lösen können.'
      }
    ],
    ukrainianTrap:
      'Коли відносне речення коментує всю попередню думку («Він запізнився, що мене розлютило»), не вживай «das» або «welches» — після цілого речення дозволене ТІЛЬКИ «was» (або «worüber / worauf / womit», якщо дієслово вимагає прийменника: «..., worüber ich mich geärgert habe»)! І пам’ятай про порядок слів у підрядному реченні з Ersatzinfinitiv: «..., weil er nicht HAT kommen können» (дієслово hat перед двома інфінітивами!).',
    examTip:
      'У письмовій роботі B2 винесення довгих порівнянь із «als / wie» у Nachfeld («Wir haben mehr erreicht, als wir erwartet hatten») та коментування думки через «..., was ...» / «..., womit ...» робить речення легкими для читання і природними для носіїв.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний відносний займенник, що стосується всього речення: «Вона успішно захистила дипломну роботу, чим ми дуже пишаємося» (stolz sein auf + Akk.).',
        options: [
          'Sie hat ihre Diplomarbeit erfolgreich verteidigt, worauf wir sehr stolz sind.',
          'Sie hat ihre Diplomarbeit erfolgreich verteidigt, auf das wir sehr stolz sind.',
          'Sie hat ihre Diplomarbeit erfolgreich verteidigt, auf was wir sehr stolz sind.'
        ],
        answer: 'Sie hat ihre Diplomarbeit erfolgreich verteidigt, worauf wir sehr stolz sind.',
        explanation: 'Коли відносне речення коментує всю попередню думку і дієслово керує прийменником (stolz auf), вживаємо wo(r)- + прийменник: worauf.'
      },
      {
        type: 'fill',
        prompt: 'Впиши відносний займенник у Genitiv після прийменника: «Das ist der Freund, mit ___ Hilfe ich den Umzug geschafft habe.» (der Freund)',
        placeholder: 'dessen...',
        answer: 'dessen',
        explanation: 'Власник чоловічого роду (der Freund) → dessen (стоїть між прийменником mit та іменником Hilfe без артикля).'
      },
      {
        type: 'builder',
        prompt: 'Склади підрядне речення з Ersatzinfinitiv: «Він вибачився за те, що не зміг вчасно зателефонувати» (weil, rechtzeitig, anrufen, können).',
        tokens: ['Er', 'entschuldigte', 'sich,', 'weil', 'er', 'nicht', 'rechtzeitig', 'hat', 'anrufen', 'können.'],
        answer: 'Er entschuldigte sich, weil er nicht rechtzeitig hat anrufen können.',
        explanation: 'У підрядному реченні з Ersatzinfinitiv відмінюване hat стоїть перед подвійним інфінітивом (anrufen können).'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний парний сполучник: «Доповіді були частково дуже цікавими, частково надто довгими».',
        options: [
          'Die Vorträge waren teils sehr interessant, teils zu lang.',
          'Die Vorträge waren weder sehr interessant, teils zu lang.',
          'Die Vorträge waren je sehr interessant, desto zu lang.'
        ],
        answer: 'Die Vorträge waren teils sehr interessant, teils zu lang.',
        explanation: 'Парний сполучник «частково ..., частково ...» — teils ..., teils ...'
      },
      {
        type: 'fill',
        prompt: 'Впиши узагальнюючий відносний займенник: «___ nicht rechtzeitig bucht, der muss oft höhere Preise zahlen.»',
        placeholder: 'Wer...',
        answer: 'Wer',
        explanation: 'Узагальнююча модель «Хто ..., той ...» будується за схемою: Wer ..., der ...'
      },
      {
        type: 'choice',
        prompt: 'Яке речення природно використовує Nachfeld (винесення довгого порівняння за праву дієслівну рамку)?',
        options: [
          'Dieses Jahr haben sich viel mehr Teilnehmer angemeldet als im letzten Jahr.',
          'Dieses Jahr haben sich viel mehr Teilnehmer als im letzten Jahr angemeldet.',
          'Dieses Jahr haben sich angemeldet viel mehr Teilnehmer als im letzten Jahr.'
        ],
        answer: 'Dieses Jahr haben sich viel mehr Teilnehmer angemeldet als im letzten Jahr.',
        explanation: 'Довге порівняння з als (als im letzten Jahr) у німецькій виноситься в Nachfeld після Partizip II (angemeldet).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з «sei es ..., sei es ...»: «Ми підтримаємо тебе в будь-якому разі, чи то порадою, чи то ділом» (mit Rat, mit Tat).',
        tokens: ['Wir', 'unterstützen', 'dich,', 'sei', 'es', 'mit', 'Rat,', 'sei', 'es', 'mit', 'Tat.'],
        answer: 'Wir unterstützen dich, sei es mit Rat, sei es mit Tat.',
        explanation: 'Парний сполучник високого стилю «чи то ..., чи то ...» — sei es ..., sei es ...'
      }
    ]
  },

    {
    id: 'b2_15_nomen_deklination_genitiv_besonderheiten',
    level: 'B2',
    order: 15,
    isFree: false,
    title: 'Особливості відмінювання іменників: мішаний тип та Genitiv в однині',
    germanTitle: 'Besonderheiten der Substantivdeklination & Genitiv Singular',
    goal: 'Безпомилково відмінювати іменники мішаного типу (der Name, der Gedanke, das Herz) та знати всі тонкощі Genitiv в однині (-s vs -es, запозичення, географічні та власні назви).',
    ruleSummary:
      'Окрім слабкого відмінювання (n-Deklination), на рівні B2 важливо знати мішаний тип відмінювання іменників: невелика група слів чоловічого роду (der Name, der Gedanke, der Buchstabe, der Wille, der Glaube, der Friede, der Funke, der Same) у Nominativ однини закінчується на -e (іноді -en), у Akkusativ та Dativ однини отримує -n (den/dem Namen, Gedanken), а в Genitiv однини бере одразу два закінчення — -ns (des Namens, des Gedankens)! Окремий виняток середнього роду — das Herz (Nom./Akk. das Herz, Dat. dem Herzen, Gen. des Herzens). У Genitiv однини звичайних іменників чоловічого й середнього роду діють чіткі правила вибору -es або -s, а також особливі норми для іноземних запозичень, географічних і власних назв.',
    tables: [
      {
        title: '1. Мішаний тип відмінювання (der Name, der Gedanke, das Herz тощо)',
        subtitle: 'Поєднує ознаки слабкого (-n) та сильного (-s) відмінювання: у Genitiv однини маємо -ns!',
        headers: ['Іменник', 'Nominativ Sg.', 'Akkusativ Sg.', 'Dativ Sg.', 'Genitiv Sg. / Plural'],
        rows: [
          ['der Name (ім’я)', 'der Name', 'den Namen', 'dem Namen', 'des Namens / die Namen'],
          ['der Gedanke (думка)', 'der Gedanke', 'den Gedanken', 'dem Gedanken', 'des Gedankens / die Gedanken'],
          ['der Buchstabe (літера)', 'der Buchstabe', 'den Buchstaben', 'dem Buchstaben', 'des Buchstabens / die Buchstaben'],
          ['der Wille / der Glaube', 'der Wille / der Glaube', 'den Willen / den Glauben', 'dem Willen / dem Glauben', 'des Willens / des Glaubens'],
          ['der Friede(n) (мир)', 'der Friede / Frieden', 'den Frieden', 'dem Frieden', 'des Friedens'],
          ['das Herz (серце — виняток)', 'das Herz', 'das Herz', 'dem Herzen', 'des Herzens / die Herzen']
        ],
        example: 'Er äußerte den Gedanken, dass die Bedeutung des Namens oft unterschätzt wird.'
      },
      {
        title: '2. Тонкощі Genitiv в однині (-es vs -s та іноземні запозичення)',
        subtitle: 'Коли обов’язкове -es, коли переважно -s, а де закінчення може опускатися',
        headers: ['Категорія іменників (der / das)', 'Правило Genitiv Singular', 'Приклади'],
        rows: [
          ['Слова на свистячі/шиплячі (-s, -ß, -x, -z, -sch, -tz)', 'обов’язково -es', 'des Hauses, des Platzes, des Gesetzes, des Tisches'],
          ['Односкладові іменники', 'найчастіше -es (у сталих зворотах обов’язково)', 'des Tages, des Jahres, des Kindes (im Laufe des Jahres)'],
          ['Багатоскладові та слова на -er, -el, -en, -ling, -chen, -lein', 'найчастіше -s', 'des Lehrers, des Mädchens, des Fensters, des Frühlings'],
          ['Іншомовні слова (на -us, -ismus, -os або нові англіцизми)', 'слова на -us/-ismus/-os не змінюються; інші запозичення можуть мати -s або без закінчення', 'des Tourismus, des Rhythmus, des Chaos / des Laptops (або des Internet/Internets)']
        ],
        example: 'Im Laufe des Jahres stieg die Bedeutung des Tourismus und des Internets.'
      },
      {
        title: '3. Географічні та власні назви в Genitiv (з артиклем та без нього)',
        subtitle: 'Вплив артикля й означення на закінчення власних назв',
        headers: ['Тип назви', 'Правило', 'Приклад'],
        rows: [
          ['Власне ім’я / місто БЕЗ артикля', 'Перед іменником + -s (після -s/-z/-x → апостроф)', 'Goethes Werke, Berlins Sehenswürdigkeiten, Max’ Auto'],
          ['Власне ім’я / місто З артиклем (бо є прикметник або країна має рід)', 'Прикметник бере закінчення; сама назва часто без -s (у країн з артиклем — залежить від роду)', 'die Werke des jungen Goethe, die Straßen des alten Prag, die Hauptstadt der Schweiz / des Irak(s)'],
          ['Титул + ім’я (Herr, Doktor, Professor)', 'З артиклем відмінюється титул, ім’я без -s; без артикля — ім’я бере -s', 'das Büro des Herrn Müller / Herrn Müllers Büro']
        ],
        example: 'Die Museen des heutigen Berlin ziehen Millionen Besucher aus aller Welt an.'
      }
    ],
    ukrainianTrap:
      'У словах мішаного типу (der Name, der Gedanke, der Buchstabe, der Wille) учні часто пишуть у Genitiv однини «des Namen» або «des Gedanken» (забуваючи фінальне -s!). Обов’язково запам’ятай: «des Namens», «des Gedankens», «des Buchstabens», «des Herzens». А в іншомовних словах на -ismus (der Tourismus, der Optimismus) закінчення в Genitiv ніколи не додається: «des Tourismus» (не «des Tourismusses»!).',
    examTip:
      'Якщо перед назвою міста або відомого автора стоїть означений артикль через прикметник («des modernen Wien», «des berühmten Mozart»), закінчення -s до самої назви зазвичай не додається.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильну форму Genitiv від слова der Gedanke (думка): «Ця ідея здається мені логічною — сила цієї думки переконує».',
        options: [
          'Die Kraft dieses Gedankens überzeugt mich.',
          'Die Kraft dieses Gedanken überzeugt mich.',
          'Die Kraft dieses Gedanke überzeugt mich.'
        ],
        answer: 'Die Kraft dieses Gedankens überzeugt mich.',
        explanation: 'Der Gedanke належить до мішаного типу відмінювання: у Genitiv однини має закінчення -ns → dieses Gedankens.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму Genitiv від das Herz: «Die Operation ___ dauerte drei Stunden.» (das Herz, Genitiv)',
        placeholder: 'des Herzens...',
        answer: 'des Herzens',
        explanation: 'Виняток середнього роду das Herz у Genitiv однини має форму des Herzens (у Dativ — dem Herzen).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Визначні пам’ятки старого Праги вражають усіх туристів» (das alte Prag, Genitiv).',
        tokens: ['Die', 'Sehenswürdigkeiten', 'des', 'alten', 'Prag', 'begeistern', 'alle', 'Touristen.'],
        answer: 'Die Sehenswürdigkeiten des alten Prag begeistern alle Touristen.',
        explanation: 'Коли географічна назва вживається з артиклем та прикметником, закінчення -s до назви міста не додається.'
      },
      {
        type: 'choice',
        prompt: 'Як правильно утворити Genitiv від іменника der Platz (місце/площа)?',
        options: [
          'in der Mitte des Platzes',
          'in der Mitte des Platzs',
          'in der Mitte des Platz'
        ],
        answer: 'in der Mitte des Platzes',
        explanation: 'Іменники на -z, -tz, -s, -ß, -x у Genitiv однини обов’язково отримують -es: des Platzes.'
      },
      {
        type: 'fill',
        prompt: 'Впиши форму від der Buchstabe у Akkusativ однини: «Du hast einen ___ vergessen.»',
        placeholder: 'Buchstaben...',
        answer: 'Buchstaben',
        explanation: 'Der Buchstabe (мішаний тип): у Akkusativ і Dativ однини — Buchstaben, у Genitiv — Buchstabens.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант Genitiv для іншомовного слова der Optimismus:',
        options: [
          'trotz seines großen Optimismus',
          'trotz seines großen Optimismusses',
          'trotz seines großen Optimismuses'
        ],
        answer: 'trotz seines großen Optimismus',
        explanation: 'Іменники на -ismus і -us у Genitiv однини не отримують додаткового закінчення -s/-es.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Кабінет пана Вебера знаходиться на третьому поверсі» (der Herr, Genitiv з артиклем).',
        tokens: ['Das', 'Büro', 'des', 'Herrn', 'Weber', 'befindet', 'sich', 'im', 'dritten', 'Stock.'],
        answer: 'Das Büro des Herrn Weber befindet sich im dritten Stock.',
        explanation: 'З артиклем відмінюється слово Herr (des Herrn), а прізвище Weber залишається без -s.'
      }
    ]
  },

  {
    id: 'b2_16_rektion_nomen_adjektive_praepositionen',
    level: 'B2',
    order: 16,
    isFree: false,
    title: 'Керування іменників і прикметників та складні похідні прийменники',
    germanTitle: 'Rektion der Nomen & Adjektive & komplexe Präpositionen (Genitiv / Dativ)',
    goal: 'Упевнено вживати іменники та прикметники з фіксованими прийменниками чи відмінками й володіти складними похідними прийменниками рівня B2.',
    ruleSummary:
      'На рівні B2 керування поширюється не лише на дієслова, а й на іменники та прикметники: багато іменників зберігають прийменник спорідненого дієслова (das Interesse an + Dat., die Angst vor + Dat., der Zweifel an + Dat., die Hoffnung auf + Akk., der Einfluss auf + Akk.), а прикметники вимагають конкретного прийменника (stolz auf + Akk., abhängig von + Dat., interessiert an + Dat., böse auf + Akk., bekannt für + Akk., dankbar für + Akk.) або безпосередньо відмінка Genitiv (sich einer Sache bewusst sein, einer Sache sicher sein, einer Sache verdächtig sein). Також у діловій та публіцистичній мові B2 активно використовуються похідні прийменники з Genitiv (oberhalb, unterhalb, diesseits, jenseits, anhand, anlässlich, angesichts, infolge, mangels, mittels) та прийменники з Dativ і постпозицією (laut, zufolge, entsprechend, gemäß).',
    tables: [
      {
        title: '1. Керування іменників (Nomen mit festen Präpositionen)',
        subtitle: 'Вчимо іменник разом з артиклем, прийменником і відмінком',
        headers: ['Іменник + прийменник', 'Відмінок', 'Переклад', 'Приклад'],
        rows: [
          ['das Interesse an', '+ Dativ', 'інтерес до чогось', 'Er zeigt großes Interesse an moderner Kunst.'],
          ['die Angst vor', '+ Dativ', 'страх перед чимось / кимось', 'Viele Menschen haben Angst vor Veränderungen.'],
          ['der Zweifel an', '+ Dativ', 'сумнів у чомусь', 'Es besteht kein Zweifel an seiner Kompetenz.'],
          ['die Hoffnung auf', '+ Akkusativ', 'надія на щось', 'Wir geben die Hoffnung auf eine schnelle Lösung nicht auf.'],
          ['der Einfluss auf / die Kritik an', '+ Akk. / + Dat.', 'вплив на / критика чогось', 'Der Einfluss auf die Jugend / die Kritik an dem Plan']
        ],
        example: 'Angesichts der Kritik an dem Projekt wächst der Zweifel an seinem Erfolg.'
      },
      {
        title: '2. Керування прикметників (з прийменником або напряму з Genitiv)',
        subtitle: 'Прикметники, які вимагають конкретного прийменника або родового відмінка',
        headers: ['Прикметник', 'Керування', 'Значення та приклад'],
        rows: [
          ['stolz auf / böse auf', '+ Akkusativ', 'гордий за / злий на: Sie ist stolz auf ihren Sohn. / Sei mir nicht böse!'],
          ['bekannt für / dankbar für', '+ Akkusativ', 'відомий чимось / вдячний за: Die Stadt ist bekannt für ihre Museen.'],
          ['abhängig von / interessiert an', '+ Dativ', 'залежний від / зацікавлений у: Wir sind von Ihrer Hilfe abhängig.'],
          ['(sich) bewusst / sicher / fähig / müde', '+ Genitiv', 'свідомий чогось / упевнений у чомусь: Ich bin mir meines Fehlers bewusst.']
        ],
        example: 'Wir sind Ihnen für Ihre Unterstützung dankbar und sind uns der Verantwortung bewusst.'
      },
      {
        title: '3. Складні похідні прийменники рівня B2 (Genitiv vs Dativ / постпозиція)',
        subtitle: 'Точні прийменники для офіційних, наукових і новинних текстів',
        headers: ['Прийменник', 'Відмінок і позиція', 'Значення та приклад'],
        rows: [
          ['oberhalb / unterhalb', '+ Genitiv', 'вище / нижче (рівня, межі): oberhalb der Grenze / unterhalb des Durchschnitts'],
          ['diesseits / jenseits', '+ Genitiv', 'по цей бік / по той бік: jenseits des Flusses / diesseits der Grenze'],
          ['anhand / mittels', '+ Genitiv', 'на основі, за допомогою (матеріалів/засобів): anhand dieser Beispiele / mittels eines Tests'],
          ['anlässlich / angesichts', '+ Genitiv', 'з нагоди / з огляду на (обставини): anlässlich des Jubiläums / angesichts der Krise'],
          ['infolge / mangels', '+ Genitiv', 'внаслідок / через брак, за відсутності: infolge des Unfalls / mangels Beweisen (мн. без арт. Dat.) / mangels Geldes'],
          ['laut / gemäß / entsprechend', '+ Dativ (або Genitiv); відповідно до / згідно з', 'laut dem Bericht / gemäß den Vorschriften (може стояти до або після іменника)'],
          ['zufolge', '+ Dativ, зазвичай ПІСЛЯ іменника (постпозиція!)', 'dem Bericht zufolge («згідно зі звітом»); перед іменником: zufolge + Genitiv']
        ],
        example: 'Anlässlich des Firmenjubiläums wurde anhand aktueller Zahlen Bilanz gezogen.'
      }
    ],
    ukrainianTrap:
      'Увага на три тонкі деталі: 1) прикметник «bewusst» вимагає зворотного займенника в Dativ (mir/dir/sich) + об’єкта в Genitiv: «Ich bin MIR des Risikos bewusst» («Я усвідомлюю ризик»); 2) прийменник «zufolge» вживається переважно в постпозиції (ПІСЛЯ іменника) із Dativ: «einer Studie zufolge» («згідно з дослідженням»), «seinen Angaben zufolge» («за його даними»); 3) «mangels» («через брак чогось») керує Genitiv, але якщо іменник у множині вжито без артикля, то ставиться Dativ: «mangels Beweisen».',
    examTip:
      'У завданнях B2 Lesen та Sprachbausteine прийменники «angesichts» (з огляду на), «anlässlich» (з нагоди), «anhand» (на основі) та «zufolge» (згідно з, після іменника) зустрічаються майже в кожному варіанті тесту.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний прийменник і позицію: «Згідно з новим дослідженням, усе більше людей працюють дистанційно» (die neue Studie, zufolge).',
        options: [
          'Einer neuen Studie zufolge arbeiten immer mehr Menschen im Homeoffice.',
          'Zufolge eine neue Studie arbeiten immer mehr Menschen im Homeoffice.',
          'Eines neuen Studiums zufolge arbeiten immer mehr Menschen im Homeoffice.'
        ],
        answer: 'Einer neuen Studie zufolge arbeiten immer mehr Menschen im Homeoffice.',
        explanation: 'Прийменник zufolge у постпозиції (після іменника) вимагає Dativ: die Studie → Einer neuen Studie zufolge.'
      },
      {
        type: 'fill',
        prompt: 'Впиши прийменник для іменника der Zweifel: «Ich habe keinen Zweifel ___ seiner Ehrlichkeit.»',
        placeholder: 'an / auf / vor...',
        answer: 'an',
        explanation: 'Іменник der Zweifel (як і дієслово zweifeln) керує прийменником an + Dativ: Zweifel an + Dativ.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з прикметником bewusst + Genitiv: «Ми повністю усвідомлюємо складність цієї ситуації» (sich bewusst sein, die Schwierigkeit).',
        tokens: ['Wir', 'sind', 'uns', 'der', 'Schwierigkeit', 'dieser', 'Situation', 'voll', 'bewusst.'],
        answer: 'Wir sind uns der Schwierigkeit dieser Situation voll bewusst.',
        explanation: 'Sich (Dativ: uns) + Genitiv (der Schwierigkeit) + bewusst sein.'
      },
      {
        type: 'choice',
        prompt: 'Який прийменник означає «з огляду на / перед обличчям» у реченні: «З огляду на високі ціни на енергію багато фірм економлять»? ',
        options: [
          'Angesichts der hohen Energiepreise sparen viele Firmen.',
          'Anlässlich der hohen Energiepreise sparen viele Firmen.',
          'Unterhalb der hohen Energiepreise sparen viele Firmen.'
        ],
        answer: 'Angesichts der hohen Energiepreise sparen viele Firmen.',
        explanation: 'Angesichts + Genitiv означає «з огляду на, зважаючи на серйозні обставини», тоді як anlässlich — «з нагоди (події/свята)».'
      },
      {
        type: 'fill',
        prompt: 'Впиши прийменник для прикметника stolz: «Die Eltern sind sehr stolz ___ die Leistungen ihrer Tochter.»',
        placeholder: 'auf / über / für...',
        answer: 'auf',
        explanation: 'Прикметник stolz («гордий за») завжди керує прийменником auf + Akkusativ.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант зі словом «anhand» («на основі, за допомогою» + Genitiv, die Beispiele):',
        options: [
          'Anhand konkreter Beispiele lässt sich die Regel leicht erklären.',
          'Anhand konkrete Beispiele lässt sich die Regel leicht erklären.',
          'Anhand konkreten Beispielen lässt sich die Regel leicht erklären.'
        ],
        answer: 'Anhand konkreter Beispiele lässt sich die Regel leicht erklären.',
        explanation: 'Anhand вимагає Genitiv: у множині без артикля прикметник має сильне закінчення -er → anhand konkreter Beispiele.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Через брак доказів процес було припинено» (mangels, die Beweise, einstellen).',
        tokens: ['Mangels', 'Beweisen', 'wurde', 'das', 'Verfahren', 'eingestellt.'],
        answer: 'Mangels Beweisen wurde das Verfahren eingestellt.',
        explanation: 'Прийменник mangels («через брак / за відсутності») із множиною без артикля вживається з Dativ: Mangels Beweisen.'
      }
    ]
  },

  {
    id: 'b2_17_modalpartikeln_satzadverbien',
    level: 'B2',
    order: 17,
    isFree: false,
    title: 'Модальні частки (Modalpartikeln) та суб’єктивні прислівники (Satzadverbien)',
    germanTitle: 'Modalpartikeln (ja, doch, mal, eben, halt, denn, etwa...) & Satzadverbien',
    goal: 'Точно розуміти емоційні та прагматичні відтінки модальних часток у діалогах і розрізняти суб’єктивні прислівники оцінки (зокрема anscheinend vs scheinbar).',
    ruleSummary:
      'Модальні частки (Modalpartikeln / Abtönungspartikeln: ja, doch, mal, eben, halt, schon, eigentlich, denn, etwa, bloß, nur, wohl, ruhig) не змінюють граматичної будови речення, але передають ставлення мовця (здивування, нетерпіння, очевидність, заспокоєння, надію). Вони завжди ненаголошені, стоять у Mittelfeld (після дієслова та особових займенників, але перед запереченням nicht і ремою) і не можуть стояти на 1-му місці. Окремий пласт лексики B2 — оціночні та суб’єктивні прислівники (Satzadverbien: bekanntlich, erfreulicherweise, bedauerlicherweise, glücklicherweise, möglicherweise, vermutlich, zweifellos, offensichtlich, anscheinend, scheinbar), які коментують усе речення цілком.',
    tables: [
      {
        title: '1. Семантичні відтінки ключових модальних часток (Modalpartikeln)',
        subtitle: 'Як одна маленька частка змінює емоційний підтекст фрази',
        headers: ['Частка', 'Тип речення', 'Прагматичний відтінок (значення)', 'Приклад'],
        rows: [
          ['ja', 'Розповідне / Окличне', 'відомий обом факт («адже») або здивування («ого, та ти ж...»)', 'Das weißt du ja! / Du bist ja schon da!'],
          ['doch', 'Розповідне / Imperativ / Питання', 'нагадування («та ж»), заперечення заперечення або нетерпляче прохання', 'Komm doch endlich! / Das ist doch klar!'],
          ['eben / halt', 'Розповідне', 'неминучість, змирення з фактом («ну що поробиш, так уже є»)', 'Das Leben ist eben / halt nicht immer einfach.'],
          ['denn / eigentlich', 'Питальне', 'живий інтерес («а...?»), зміна теми («власне кажучи / до речі»)', 'Wie heißt du denn? / Hast du eigentlich morgen Zeit?'],
          ['etwa', 'Питання Так/Ні', 'тривожне припущення, сподівання на «ні» («невже...?»)', 'Bist du etwa schon wieder krank?'],
          ['bloß / nur', 'Окличне / W-питання / Imperativ', 'посилення бажання, відчаю або застереження («тільки / ж»)', 'Wo bleibt er bloß? / Mach das bloß nicht!'],
          ['ruhig / mal / schon', 'Imperativ / Розповідне', 'заспокоєння («сміливо»), пом’якшення («-но») або впевненість («та все буде добре»)', 'Du kannst ruhig fragen. / Es wird schon klappen.']
        ],
        example: 'Mach dir doch keine Sorgen, es wird schon alles gut gehen!'
      },
      {
        title: '2. Синтаксична позиція модальних часток у реченні',
        subtitle: 'Модальні частки стоять у Mittelfeld і НІКОЛИ не займають 1-ше місце (Vorfeld)',
        headers: ['Елемент речення', 'Позиція', 'Приклад правильного порядку слів'],
        rows: [
          ['Перед часткою', 'Підмет (1) + Дієслово (2) + Особовий займенник (mir, dich, ihm)', 'Ich habe es dir doch schon gestern gesagt!'],
          ['Модальна частка', 'Стоїть ПІСЛЯ особових займенників, але ПЕРЕД запереченням nicht і новою інформацією', 'Warum hast du mir denn nicht Bescheid gegeben?']
        ],
        example: 'Er hat sich ja gestern gar nicht gemeldet.'
      },
      {
        title: '3. Суб’єктивні та оціночні прислівники (Satzadverbien) + anscheinend vs scheinbar',
        subtitle: 'Критична різниця між тим, що відповідає дійсності (anscheinend), і тим, що лише здається (scheinbar)',
        headers: ['Прислівник', 'Значення', 'Приклад'],
        rows: [
          ['anscheinend', 'судячи з усього, вочевидь (мовець вважає це ПРАВДОЮ на основі фактів)', 'Die Straße ist nass — es hat anscheinend geregnet.'],
          ['scheinbar', 'на позір, удавано (лише так виглядає, але НАСПРАВДІ це НЕ так!)', 'Er hörte scheinbar aufmerksam zu, dachte aber an etwas ganz anderes.'],
          ['bekanntlich / zweifellos / offensichtlich', 'як відомо / безсумнівно / очевидно', 'Bekanntlich ist Übung der Schlüssel zum Erfolg.'],
          ['erfreulicherweise / bedauerlicherweise / glücklicherweise', 'на радість / на жаль / на щастя', 'Bedauerlicherweise muss der Termin verschoben werden.'],
          ['möglicherweise / vermutlich', 'можливо / ймовірно, мабуть', 'Vermutlich hat er den Brief noch nicht erhalten.']
        ],
        example: 'Anscheinend ist der Zug pünktlich, obwohl die Anzeige scheinbar defekt ist.'
      }
    ],
    ukrainianTrap:
      'Дві класичні помилки на B2: 1) плутати «anscheinend» і «scheinbar»! Якщо ви бачите мокрий асфальт і робите логічний висновок, що йшов дощ — це «anscheinend» («вочевидь, судячи з усього»). Якщо ж людина вдає, що спить, хоча насправді не спить — це «scheinbar» («удавано, на позір»); 2) ставити модальну частку на 1-ше місце в реченні («Doch weiß ich das» — у значенні частки неправильно; правильно: «Ich weiß das doch»).',
    examTip:
      'У частині B2 Hören (діалоги носіїв) модальні частки etwa («Невже...?»), doch, ja та halt часто підказують справжній настрій співрозмовника (роздратування, співчуття або здивування), що напряму перевіряється в тестових питаннях.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильне слово: «Він удавано спокійно кивав головою, хоча всередині страшенно злився» (лише так виглядало, але насправді ні).',
        options: [
          'Er nickte scheinbar ruhig, obwohl er innerlich wütend war.',
          'Er nickte anscheinend ruhig, obwohl er innerlich wütend war.',
          'Er nickte bekanntlich ruhig, obwohl er innerlich wütend war.'
        ],
        answer: 'Er nickte scheinbar ruhig, obwohl er innerlich wütend war.',
        explanation: 'Scheinbar вказує на удаваність («на позір»), тоді як anscheinend — на обґрунтоване припущення, що це правда.'
      },
      {
        type: 'fill',
        prompt: 'Впиши модальну частку тривожного припущення («невже»): «Hast du ___ deinen Schlüssel schon wieder verloren?»',
        placeholder: 'etwa...',
        answer: 'etwa',
        explanation: 'У питаннях Так/Ні частка etwa виражає тривожне здивування або сподівання на негативну відповідь («Невже ти знову загубив ключ?»).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з правильним місцем модальної частки doch: «Я ж тобі це вчора вже пояснював!»',
        tokens: ['Ich', 'habe', 'es', 'dir', 'doch', 'gestern', 'schon', 'erklärt!'],
        answer: 'Ich habe es dir doch gestern schon erklärt!',
        explanation: 'Модальна частка doch стоїть у Mittelfeld після особових займенників (es dir).'
      },
      {
        type: 'choice',
        prompt: 'Яка частка передає заспокоєння та дозвіл: «Ти можеш сміливо зайти, я зараз не зайнятий»?',
        options: [
          'Du kannst ruhig hereinkommen, ich bin gerade nicht beschäftigt.',
          'Du kannst etwa hereinkommen, ich bin gerade nicht beschäftigt.',
          'Du kannst bloß hereinkommen, ich bin gerade nicht beschäftigt.'
        ],
        answer: 'Du kannst ruhig hereinkommen, ich bin gerade nicht beschäftigt.',
        explanation: 'Модальна частка ruhig у поєднанні з können/dürfen означає «сміливо, без вагань».'
      },
      {
        type: 'fill',
        prompt: 'Впиши оціночний прислівник («на жаль»): «___ können wir Ihre Bewerbung diesmal nicht berücksichtigen.»',
        placeholder: 'Bedauerlicherweise / Leider...',
        answer: 'Bedauerlicherweise',
        explanation: 'Офіційний оціночний прислівник високого стилю зі значенням «на жаль» — bedauerlicherweise.'
      },
      {
        type: 'choice',
        prompt: 'Що виражає частка «halt» у реченні: «Der Zug ist weg — da müssen wir halt auf den nächsten warten»?',
        options: [
          'Змирення з неминучим фактом («ну що ж, доведеться почекати»).',
          'Радісне здивування від несподіванки.',
          'Сувору заборону чекати.'
        ],
        answer: 'Змирення з неминучим фактом («ну що ж, доведеться почекати»).',
        explanation: 'Частки halt та eben виражають прийняття обставин, які неможливо змінити.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення з «anscheinend»: «Судячи з усього, усі квитки на сьогоднішній вечір уже розпродані».',
        tokens: ['Anscheinend', 'sind', 'alle', 'Tickets', 'für', 'heute', 'Abend', 'schon', 'ausverkauft.'],
        answer: 'Anscheinend sind alle Tickets für heute Abend schon ausverkauft.',
        explanation: 'Оціночний прислівник Anscheinend на 1-й позиції вимагає дієслова sind на 2-му місці.'
      }
    ]
  },

  {
    id: 'b2_18_wortbildung_praefixe_suffixe_b2',
    level: 'B2',
    order: 18,
    isFree: false,
    title: 'Словотвір високого рівня: семантика префіксів дієслів і прикметників',
    germanTitle: 'Wortbildung B2: Verbpräfixe (ver-, zer-, ent-, er-, miss-...) & Adjektivaffixe',
    goal: 'Розшифровувати значення незнайомих дієслів за семантичними моделями префіксів (ver-, zer-, ent-, er-, be-, miss-, wider-) та утворювати точні відтінки прикметників за допомогою префіксів і напівсуфіксів (-frei, -arm, -reich, -wert, -würdig, -fähig).',
    ruleSummary:
      'На рівні B2 словотвір працює як ключ до розуміння тисяч нових слів без словника. Продуктивні дієслівні префікси мають сталі семантичні моделі: 1) zer- — руйнування, поділ на шматки (zerbrechen, zerreißen, zerstören); 2) ent- — видалення, позбавлення або початок процесу (entdecken, entfernen, entstehen, enttäuschen); 3) ver- — зміна стану, помилка/неправильна дія або доведення до кінця (sich verlaufen, sich versprechen, verbessern, verbrauchen); 4) er- — досягнення результату або початок (erreichen, erfinden, erkranken); 5) be- — перетворення неперехідного дієслова на перехідне з Akkusativ (antworten auf → etwas beantworten; wohnen in → ein Haus bewohnen); 6) miss- — невдача або протилежність (missverstehen, misslingen); 7) wider- — опір або відображення (widersprechen + Dat., widerspiegeln). У прикметниках додаються підсилювальні префікси (hoch-, tief-, super-, ultra-), заперечні (un-, miss-, non-, anti-, pseudo-) та продуктивні напівсуфікси (-frei, -arm, -reich, -wert, -würdig, -fähig).',
    tables: [
      {
        title: '1. Семантичні моделі невідокремлюваних дієслівних префіксів (B2)',
        subtitle: 'Як префікс змінює значення кореневого дієслова та його керування',
        headers: ['Префікс', 'Типові значення', 'Приклади дієслів'],
        rows: [
          ['zer-', 'руйнування, розпад на частини', 'zerbrechen (розбити), zerreißen (розірвати), zerstören (зруйнувати), zerschneiden'],
          ['ent-', 'позбавлення, віддалення, виникнення', 'entfernen (видалити), entdecken (відкрити), entstehen (виникнути), entlasten (розвантажити)'],
          ['ver-', 'помилка (з sich), витрата до кінця, перетворення', 'sich verlaufen (заблукати), sich versprechen (обмовитися), verbrauchen (витратити), verlängern'],
          ['er-', 'досягнення мети, завершення, початок стану', 'erreichen (досягти), erarbeiten (опрацювати), erkranken (захворіти), erkennen (впізнати)'],
          ['be-', 'робить дієслово перехідним (+ Akkusativ без прийменника!)', 'eine Frage beantworten (замість antworten auf), ein Thema besprechen (замість sprechen über)'],
          ['miss- / wider-', 'помилка, невдача / опір, відображення', 'misslingen (не вдатися), missbrauchen (зловживати), widersprechen (суперечити + Dat.), widerspiegeln']
        ],
        example: 'Er hat sich versprochen, aber die Aufgabe trotzdem erfolgreich erarbeitet.'
      },
      {
        title: '2. Напівсуфікси прикметників (-frei, -arm, -reich, -wert, -würdig, -fähig)',
        subtitle: 'Точні смислові відтінки для опису характеристик, якості та придатності',
        headers: ['Напівсуфікс', 'Значення', 'Приклади'],
        rows: [
          ['-frei', 'повна відсутність (позитивно/нейтрально: «без...»)', 'fehlerfrei (безпомилковий), alkoholfrei, barrierfrei (безбар’єрний), kostenfrei'],
          ['-arm', 'низький вміст («бідний на..., з низьким вмістом»)', 'fettarm (нежирний), zuckerarm (з низьким вмістом цукру), kalorienarm, regenarm'],
          ['-reich', 'високий вміст («багатий на...»)', 'vitaminreich (багатий на вітаміни), erfolgreich, abwechslungsreich (різноманітний)'],
          ['-wert / -würdig', 'вартий чогось / гідний чогось', 'sehenswert (вартий уваги/огляду), lesenswert, glaubwürdig (достовірний), merkwürdig (дивний)'],
          ['-fähig', 'здатний до чогось / придатний', 'teamfähig (здатний працювати в команді), leistungsfähig, funktionsfähig']
        ],
        example: 'Eine abwechslungsreiche, vitaminreiche und fettarme Ernährung ist sehr empfehlenswert.'
      },
      {
        title: '3. Підсилювальні та заперечні префікси прикметників (B2)',
        subtitle: 'Стилістичне підсилення або заперечення якості',
        headers: ['Група префіксів', 'Префікси', 'Приклади'],
        rows: [
          ['Підсилювальні (високий ступінь)', 'hoch-, tief-, super-, ultra-', 'hochaktuell (надзвичайно актуальний), hochqualifiziert, tieftraurig, ultramodern'],
          ['Заперечні / протилежні', 'un-, miss-, non-, anti-, pseudo-', 'unabhängig, missverständlich (двозначний), nonverbal, antiautoritär, pseudowissenschaftlich']
        ],
        example: 'Diese hochaktuelle Studie liefert glaubwürdige und keineswegs missverständliche Ergebnisse.'
      }
    ],
    ukrainianTrap:
      'Не плутай напівсуфікси «-frei» та «-arm»: «zuckerfrei» означає 0% цукру («без цукру»), а «zuckerarm» — «зі зниженим вмістом цукру»! Так само важлива різниця між «fehlerfrei» (зовсім без помилок) та «fehlerarm» (із невеликою кількістю помилок). А дієслово «widersprechen» (наголос на префіксі wider-!) вимагає Dativ і невідокремлюване: «Ich widerspreche dir» (а не «Ich spreche dir wider»).',
    examTip:
      'У частині B2 Lesen вміння розкласти слово на префікс + корінь + суфікс (наприклад, «missverständlich» = miss + versteh + lich = «той, що може бути неправильно зрозумілим») дозволяє легко вгадати значення без словника.',
    exercises: [
      {
        type: 'choice',
        prompt: 'Обери правильний напівсуфікс: «Цей йогурт містить мало жиру, але багато білка» (fett___, eiweiß___).',
        options: [
          'Dieser Joghurt ist fettarm und eiweißreich.',
          'Dieser Joghurt ist fettfrei und eiweißarm.',
          'Dieser Joghurt ist fettvoll und eiweißlos.'
        ],
        answer: 'Dieser Joghurt ist fettarm und eiweißreich.',
        explanation: 'Низький вміст позначається напівсуфіксом -arm (fettarm), а високий вміст — -reich (eiweißreich).'
      },
      {
        type: 'fill',
        prompt: 'Утвори дієслово з префіксом обмовки/помилки (ver- + sich): «Entschuldigung, ich habe mich ___.» (sprechen → обмовитися)',
        placeholder: 'versprochen...',
        answer: 'versprochen',
        explanation: 'Префікс ver- із зворотним sich виражає помилку в дії: sich versprechen → hat sich versprochen.'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Виставка в центрі міста справді варта уваги» (sehenswert, die Ausstellung).',
        tokens: ['Die', 'Ausstellung', 'im', 'Stadtzentrum', 'ist', 'wirklich', 'sehenswert.'],
        answer: 'Die Ausstellung im Stadtzentrum ist wirklich sehenswert.',
        explanation: 'Напівсуфікс -wert означає «вартий чогось»: sehenswert («вартий того, щоб подивитися»).'
      },
      {
        type: 'choice',
        prompt: 'Який префікс надає дієслову значення «розділити на шматки / зруйнувати» (наприклад, папір або скло)?',
        options: [
          'zer- (zerreißen, zerbrechen)',
          'ent- (entstehen, entdecken)',
          'be- (besprechen, beantworten)'
        ],
        answer: 'zer- (zerreißen, zerbrechen)',
        explanation: 'Префікс zer- має стале значення руйнування або поділу на дрібні частини.'
      },
      {
        type: 'fill',
        prompt: 'Впиши напівсуфікс придатності: «Für diesen Job muss man sehr ___ sein.» (das Team → здатний працювати в команді)',
        placeholder: 'teamfähig...',
        answer: 'teamfähig',
        explanation: 'Здатність до певної діяльності виражається напівсуфіксом -fähig: teamfähig.'
      },
      {
        type: 'choice',
        prompt: 'Обери правильний варіант керування з дієсловом widersprechen (+ Dativ): «Я змушений тобі заперечити (суперечити)».',
        options: [
          'Ich muss dir leider widersprechen.',
          'Ich muss dich leider widersprechen.',
          'Ich muss dir leider wider sprechen.'
        ],
        answer: 'Ich muss dir leider widersprechen.',
        explanation: 'Widersprechen невідокремлюване і завжди керує відмінком Dativ (dir).'
      },
      {
        type: 'builder',
        prompt: 'Склади речення: «Ця тема є надзвичайно актуальною для нашого суспільства» (hochaktuell, die Gesellschaft).',
        tokens: ['Dieses', 'Thema', 'ist', 'für', 'unsere', 'Gesellschaft', 'hochaktuell.'],
        answer: 'Dieses Thema ist für unsere Gesellschaft hochaktuell.',
        explanation: 'Підсилювальний префікс hoch- виражає високий ступінь ознаки: hochaktuell.'
      }
    ]
  },

  {
    id: 'b2_final_exam',
    level: 'B2',
    order: 19,
    isFree: false,
    isFinalExam: true,
    title: 'Фінальний іспит рівня B2 (Goethe / telc B2 / TestDaF)',
    germanTitle: 'Abschlusstest B2 (Alle 18 Module & Intelligentes Fehler-Training)',
    goal: 'Комплексна фінальна перевірка всіх граматичних модулів рівня B2: Futur II, подвійне керування та префікси, суб’єктивні модальні дієслова, інфінітивні конструкції, Funktionsverbgefüge, пасив та його альтернативи, Konjunktiv I і II, поширені означення, герундив, дієприкметникові звороти, номіналізація, складний синтаксис, частки та словотвір.',
    ruleSummary:
      'Цей фінальний іспит охоплює всі 18 граматичних модулів рівня B2. Як і в попередніх рівнях, якщо ти припустишся помилки в завданні з певної теми, система автоматично додасть 2 додаткові тренувальні вправи саме з цієї теми в кінець іспиту. Для успішного завершення рівня B2 необхідно набрати від 70% правильних відповідей.',
    tables: [
      {
        title: 'Правила фінального іспиту рівня B2',
        subtitle: 'Формат підсумкового контролю та автоматичне відпрацювання помилок',
        headers: ['Параметр', 'Умова'],
        rows: [
          ['Кількість завдань', '16 комплексних завдань з усіх розділів курсу B2'],
          ['Авто-закріплення', 'Помилка в темі X → +2 додаткові вправи з теми X у кінець тесту'],
          ['Прохідний поріг', 'від 70% правильних відповідей → «Засвоєно ✓» + 75 🪙'],
          ['Нагорода за відповідь', '+10 XP та +10 🪙 за кожну правильну відповідь']
        ],
        example: 'Wer die B2-Grammatik sicher beherrscht, ist bestens auf C1 und TestDaF vorbereitet.'
      }
    ],
    ukrainianTrap:
      'На рівні B2 кожне речення поєднує кілька граматичних механізмів одночасно (наприклад, номіналізацію з Genitiv, пасив із модальним дієсловом або непряму мову з правилом заміни). Перевіряй форму кожного слова в ланцюжку.',
    examTip:
      'Перед фінальною відповіддю аналізуй структуру речення: 1) стан і час (актив/пасив, Futur II, K-I/K-II); 2) керування дієслова, іменника або прийменника; 3) позицію дієслів у головному й підрядному реченнях.',
    exercises: [
      {
        type: 'choice',
        sourceLessonId: 'b2_1_tempora_system_futur2',
        topicTag: 'Система часів та Futur II',
        prompt: 'Обери правильний Futur II: «До завтрашнього вечора я вже завершу цей проєкт» (abschließen).',
        options: [
          'Bis morgen Abend werde ich dieses Projekt abgeschlossen haben.',
          'Bis morgen Abend werde ich dieses Projekt abschließen haben.',
          'Bis morgen Abend habe ich dieses Projekt abgeschlossen werden.'
        ],
        answer: 'Bis morgen Abend werde ich dieses Projekt abgeschlossen haben.',
        explanation: 'Завершена дія в майбутньому до певного моменту передається через Futur II: werde + ... + abgeschlossen haben.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_2_doppelte_rektion_praefixe',
        topicTag: 'Подвійне керування та префікси',
        prompt: 'Обери правильний Perfekt: «Собака несподівано налякав дитину» (jemanden erschrecken).',
        options: [
          'Der Hund hat das Kind plötzlich erschreckt.',
          'Der Hund ist das Kind plötzlich erschrocken.',
          'Der Hund hat das Kind plötzlich erschrocken.'
        ],
        answer: 'Der Hund hat das Kind plötzlich erschreckt.',
        explanation: 'Перехідне дієслово erschrecken (налякати когось) відмінюється як слабке: hat erschreckt.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_3_modalverben_subjektiv',
        topicTag: 'Суб’єктивні модальні дієслова',
        prompt: 'Обери речення зі скепсисом мовця (wollen): «Він стверджує, що не бачив аварії».',
        options: [
          'Er will den Unfall nicht gesehen haben.',
          'Er soll den Unfall nicht gesehen haben.',
          'Er wollte den Unfall nicht gesehen haben.'
        ],
        answer: 'Er will den Unfall nicht gesehen haben.',
        explanation: 'Скептичний переказ слів самого суб’єкта про минуле: will + ... + gesehen haben.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_4_modale_infinitivkonstruktionen',
        topicTag: 'Модальні інфінітивні конструкції',
        prompt: 'Обери правильний варіант із пасивним значенням необхідності: «Договір має бути підписаний до п’ятниці».',
        options: [
          'Der Vertrag ist bis Freitag zu unterschreiben.',
          'Der Vertrag hat bis Freitag zu unterschreiben.',
          'Der Vertrag ist bis Freitag unterschreiben.'
        ],
        answer: 'Der Vertrag ist bis Freitag zu unterschreiben.',
        explanation: 'Пасивна необхідність виражається конструкцією sein + zu + Infinitiv.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_5_funktionsverbgefuege',
        topicTag: 'Funktionsverbgefüge',
        prompt: 'Обери правильне функціональне дієслово: «Після переговорів сторони прийняли рішення».',
        options: [
          'Nach den Verhandlungen haben die Parteien eine Entscheidung getroffen.',
          'Nach den Verhandlungen haben die Parteien eine Entscheidung gemacht.',
          'Nach den Verhandlungen haben die Parteien eine Entscheidung gezogen.'
        ],
        answer: 'Nach den Verhandlungen haben die Parteien eine Entscheidung getroffen.',
        explanation: 'Стійке сполучення офіційного стилю — eine Entscheidung treffen.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_6_passiv_alle_zeiten_besonderheiten',
        topicTag: 'Повна система пасиву (Dativ-пасив)',
        prompt: 'Обери правильний пасив від «Man hilft den Verletzten sofort» (helfen + Dativ):',
        options: [
          'Den Verletzten wird sofort geholfen.',
          'Die Verletzten werden sofort geholfen.',
          'Den Verletzten werden sofort geholfen.'
        ],
        answer: 'Den Verletzten wird sofort geholfen.',
        explanation: 'У пасиві дієслово з Dativ зберігає додаток у Dativ, а дієслово werden стоїть у 3-й особі однини (wird).'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_7_passiversatzformen',
        topicTag: 'Альтернативи пасиву (Passiversatzformen)',
        prompt: 'Обери правильний Rezipientenpassiv від «Die Versicherung erstattet ihm den Schaden» (erhalten):',
        options: [
          'Er erhält den Schaden von der Versicherung erstattet.',
          'Ihm erhält den Schaden von der Versicherung erstattet.',
          'Er wird den Schaden von der Versicherung erstattet.'
        ],
        answer: 'Er erhält den Schaden von der Versicherung erstattet.',
        explanation: 'У Rezipientenpassiv отримувач дії стає підметом у Nominativ (Er) + erhalten + Partizip II.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_8_konjunktiv_1_indirekte_rede',
        topicTag: 'Konjunktiv I та правило заміни',
        prompt: 'Обери правильну форму непрямої мови для множини (Ersatzregel): «Die Experten sagen: „Wir haben noch keine Lösung.“»',
        options: [
          'Die Experten sagen, sie hätten noch keine Lösung.',
          'Die Experten sagen, sie haben noch keine Lösung.',
          'Die Experten sagen, sie seien noch keine Lösung.'
        ],
        answer: 'Die Experten sagen, sie hätten noch keine Lösung.',
        explanation: 'Оскільки форма K-I для множини (haben) збігається з Präsens, обов’язково вживається заміна на Konjunktiv II: hätten.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_9_konjunktiv_2_fortgeschritten',
        topicTag: 'Konjunktiv II (високий рівень)',
        prompt: 'Обери правильний безсполучниковий умовний варіант (без wenn): «Якби я це знав заздалегідь, я б не погодився».',
        options: [
          'Hätte ich das vorher gewusst, hätte ich nicht zugestimmt.',
          'Wenn hätte ich das vorher gewusst, hätte ich nicht zugestimmt.',
          'Gewusst hätte ich das vorher, hätte ich nicht zugestimmt.'
        ],
        answer: 'Hätte ich das vorher gewusst, hätte ich nicht zugestimmt.',
        explanation: 'При опущенні сполучника wenn дієслово у Konjunktiv II (Hätte) ставиться на 1-ше місце.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_10_partizipien_erweitertes_attribut_gerundiv',
        topicTag: 'Поширені означення та Gerundiv',
        prompt: 'Обери правильний герундив від «die Probleme, die dringend gelöst werden müssen»:',
        options: [
          'die dringend zu lösenden Probleme',
          'die dringend gelösten Probleme',
          'die dringend lösenden Probleme'
        ],
        answer: 'die dringend zu lösenden Probleme',
        explanation: 'Герундив будується за формулою: zu + Partizip I + закінчення прикметника (die dringend zu lösenden Probleme).'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_11_partizipialsaetze',
        topicTag: 'Дієприкметникові звороти',
        prompt: 'Обери правильний дієприкметниковий зворот від «Nachdem er das Studium abgeschlossen hatte, zog er nach Hamburg»:',
        options: [
          'Das Studium abgeschlossen, zog er nach Hamburg.',
          'Das Studium abgeschlossene, zog er nach Hamburg.',
          'Das Studium abschließend, zog er nach Hamburg.'
        ],
        answer: 'Das Studium abgeschlossen, zog er nach Hamburg.',
        explanation: 'Попередня завершена дія передається через незмінний Partizip II у кінці звороту (abgeschlossen).'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_12_konnektoren_gruppe1_kausal_konsekutiv_konzessiv_konditional',
        topicTag: 'Сполучники (Причина, Наслідок, Допуст, Умова)',
        prompt: 'Обери правильне слово за позицією в реченні: «Він не прийде, адже йому треба вчитися» (nämlich).',
        options: [
          'Er kommt nicht, er muss nämlich lernen.',
          'Er kommt nicht, nämlich er muss lernen.',
          'Er kommt nicht, weil er muss lernen.'
        ],
        answer: 'Er kommt nicht, er muss nämlich lernen.',
        explanation: 'Сполучник nämlich стоїть у середині другого речення після відмінюваного дієслова (muss).'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_13_konnektoren_gruppe2_nominalisierung_verbalisierung',
        topicTag: 'Номіналізація та вербалізація',
        prompt: 'Як правильно номіналізувати мету «Um die Daten zu schützen...»?',
        options: [
          'Zum Schutz der Daten wurden neue Passwörter eingeführt.',
          'Zum Schutz den Daten wurden neue Passwörter eingeführt.',
          'Bei dem Schutz die Daten wurden neue Passwörter eingeführt.'
        ],
        answer: 'Zum Schutz der Daten wurden neue Passwörter eingeführt.',
        explanation: 'Мета в Nominalstil: zu + Dativ (Zum Schutz) + Genitiv об’єкта (der Daten).'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_14_relativsaetze_doppelkonnektoren_topologie',
        topicTag: 'Складні відносні речення та топологія',
        prompt: 'Обери правильний відносний займенник, що стосується всього попереднього речення: «Вона успішно захистила роботу, чим ми дуже пишаємося».',
        options: [
          'Sie hat ihre Arbeit erfolgreich verteidigt, worauf wir sehr stolz sind.',
          'Sie hat ihre Arbeit erfolgreich verteidigt, auf das wir sehr stolz sind.',
          'Sie hat ihre Arbeit erfolgreich verteidigt, auf was wir sehr stolz sind.'
        ],
        answer: 'Sie hat ihre Arbeit erfolgreich verteidigt, worauf wir sehr stolz sind.',
        explanation: 'Коментар до всього речення з прийменником (stolz auf) вимагає форми wo(r)- + прийменник: worauf.'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_15_nomen_deklination_genitiv_besonderheiten',
        topicTag: 'Відмінювання іменників (мішаний тип та Genitiv)',
        prompt: 'Обери правильну форму Genitiv від слова der Gedanke (думка):',
        options: [
          'Die Kraft dieses Gedankens überzeugt mich.',
          'Die Kraft dieses Gedanken überzeugt mich.',
          'Die Kraft dieses Gedanke überzeugt mich.'
        ],
        answer: 'Die Kraft dieses Gedankens überzeugt mich.',
        explanation: 'Der Gedanke належить до мішаного типу відмінювання: у Genitiv однини має закінчення -ns (dieses Gedankens).'
      },
      {
        type: 'choice',
        sourceLessonId: 'b2_16_rektion_nomen_adjektive_praepositionen',
        topicTag: 'Керування іменників/прикметників та похідні прийменники',
        prompt: 'Обери правильний прийменник і позицію: «Згідно з новим дослідженням, дедалі більше людей працюють дистанційно» (zufolge).',
        options: [
          'Einer neuen Studie zufolge arbeiten immer mehr Menschen im Homeoffice.',
          'Zufolge eine neue Studie arbeiten immer mehr Menschen im Homeoffice.',
          'Eines neuen Studiums zufolge arbeiten immer mehr Menschen im Homeoffice.'
        ],
        answer: 'Einer neuen Studie zufolge arbeiten immer mehr Menschen im Homeoffice.',
        explanation: 'Прийменник zufolge у постпозиції вимагає відмінка Dativ: Einer neuen Studie zufolge.'
      }
    ]
  }
];
