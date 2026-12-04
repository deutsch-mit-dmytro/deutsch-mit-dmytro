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
  }
  ];
