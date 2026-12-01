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
  }
];
