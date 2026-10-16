import type { Scenario } from '../types';

/**
 * Short, independently playable cultural simulations.
 *
 * They complement Escape Deutschland (a fixed five-level adventure) by giving
 * the learner a single situation they can finish in two minutes.
 *
 * Design rules:
 *  - A poor choice explains why and lets the learner try again; it is never a
 *    dead end and never shaming.
 *  - Nothing presents social behaviour as a rigid universal rule. Where a
 *    convention is regional or personal, the feedback says so.
 */
export const scenarios: Scenario[] = [
  {
    id: 'scenario-professor',
    title: { de: 'Bei der Professorin', en: 'Meeting the professor' },
    context: {
      de: 'Du möchtest in der Sprechstunde eine Frage zur Prüfung stellen. Es ist dein erstes Gespräch mit ihr.',
      en: 'You want to ask a question about the exam during office hours. It is your first conversation with her.',
    },
    partner: { de: 'Frau Dr. Weber, Dozentin', en: 'Dr. Weber, lecturer' },
    skills: [
      { de: 'Formelle Anrede (Sie)', en: 'Formal address (Sie)' },
      { de: 'Höfliche Fragen', en: 'Polite questions' },
      { de: 'Terminwortschatz', en: 'Appointment vocabulary' },
    ],
    steps: [
      {
        id: 'step-1',
        prompt: 'Guten Tag! Was kann ich für Sie tun?',
        promptEnglish: 'Good day! What can I do for you?',
        options: [
          {
            id: 'opt-formal',
            german: 'Guten Tag, Frau Dr. Weber. Ich habe eine Frage zur Prüfung.',
            english: 'Good day, Dr. Weber. I have a question about the exam.',
            quality: 'good',
            feedback:
              'Perfekt: Begrüßung, Titel und Anliegen in einem Satz. Das ist die Standardform in der Sprechstunde.',
          },
          {
            id: 'opt-informal',
            german: 'Hi! Sag mal, wie war nochmal die Prüfung?',
            english: 'Hi! So, what was the exam again?',
            quality: 'poor',
            feedback:
              '„Hi“ und „sag mal“ sind unter Freunden üblich, aber nicht bei einer Dozentin, die Sie nicht kennen. Hier passt „Guten Tag, Frau Dr. Weber …“. Versuch es noch einmal.',
          },
          {
            id: 'opt-neutral',
            german: 'Guten Tag. Ich hätte eine Frage zur Prüfung.',
            english: 'Good day. I would have a question about the exam.',
            quality: 'acceptable',
            feedback:
              'Höflich und völlig in Ordnung. Mit dem Namen wirkt es persönlicher: „Guten Tag, Frau Dr. Weber …“.',
          },
        ],
        vocabularyIds: ['vocab-education-03', 'vocab-etiquette-01'],
      },
      {
        id: 'step-2',
        prompt: 'Natürlich, gerne. Worum geht es genau?',
        promptEnglish: 'Of course. What exactly is it about?',
        options: [
          {
            id: 'opt-detail',
            german: 'Ich verstehe Aufgabe 3 nicht. Könnten Sie das bitte erklären?',
            english: 'I do not understand task 3. Could you please explain it?',
            quality: 'good',
            feedback:
              'Sehr gut: konkret, und der Konjunktiv „könnten“ macht die Bitte höflich.',
          },
          {
            id: 'opt-vague',
            german: 'Alles. Ich verstehe nichts.',
            english: 'Everything. I understand nothing.',
            quality: 'poor',
            feedback:
              'Zu allgemein — so kann die Dozentin nicht helfen. Nenne die Aufgabe oder den Abschnitt. Versuch es noch einmal.',
          },
          {
            id: 'opt-direct',
            german: 'Erklären Sie Aufgabe 3.',
            english: 'Explain task 3.',
            quality: 'acceptable',
            feedback:
              'Der Imperativ wirkt in dieser Situation schnell fordernd. „Könnten Sie … erklären?“ klingt deutlich freundlicher.',
          },
        ],
        vocabularyIds: ['vocab-education-03', 'vocab-etiquette-06'],
      },
      {
        id: 'step-3',
        prompt: 'Gerne. Haben Sie sonst noch Fragen?',
        promptEnglish: 'Certainly. Do you have any other questions?',
        options: [
          {
            id: 'opt-thanks',
            german: 'Nein, danke. Das hat mir sehr geholfen.',
            english: 'No, thank you. That helped me a lot.',
            quality: 'good',
            feedback:
              'Gute Verabschiedung. „Das hat mir geholfen“ ist ein natürliches Dankeschön im Studium.',
          },
          {
            id: 'opt-appointment',
            german: 'Nein, aber könnte ich noch einen Termin machen?',
            english: 'No, but could I make an appointment as well?',
            quality: 'good',
            feedback:
              'Sehr gut — „einen Termin machen“ ist genau die passende Wendung, wenn du später noch etwas klären möchtest.',
          },
          {
            id: 'opt-abrupt',
            german: 'Nein. Tschüss.',
            english: 'No. Bye.',
            quality: 'acceptable',
            feedback:
              'Verständlich, aber knapp. „Auf Wiedersehen“ oder „Vielen Dank“ passt in einer Sprechstunde besser.',
          },
        ],
        vocabularyIds: ['vocab-everyday-10', 'vocab-etiquette-08'],
      },
    ],
    culturalNote: {
      de: '„Sprechstunde“ ist die übliche Zeit für Fragen an Lehrende. Ein Termin ist manchmal nötig, manchmal kann man einfach kommen — die Aushänge oder die Lernplattform sagen es.',
      en: '“Sprechstunde” is the usual time for questions to teaching staff. Sometimes you need an appointment, sometimes you can simply come — the notice board or learning platform says which.',
    },
    relatedLessonId: 'lesson-education',
  },
  {
    id: 'scenario-wohngemeinschaft',
    title: { de: 'Im deutschen Wohnheim', en: 'In a German hall of residence' },
    context: {
      de: 'Du ziehst in ein Wohnheim ein. Deine Mitbewohnerin stellt dir die wichtigsten Regeln vor.',
      en: 'You are moving into a hall of residence. Your flatmate explains the most important rules.',
    },
    partner: { de: 'Lena, Mitbewohnerin', en: 'Lena, flatmate' },
    skills: [
      { de: 'Informelle Anrede (du)', en: 'Informal address (du)' },
      { de: 'Sich verständigen', en: 'Agreeing on things' },
      { de: 'Haushaltswortschatz', en: 'Household vocabulary' },
    ],
    steps: [
      {
        id: 'step-1',
        prompt: 'Hi! Du bist Arjun, oder? Willkommen in der WG!',
        promptEnglish: 'Hi! You are Arjun, right? Welcome to the flat share!',
        options: [
          {
            id: 'opt-du',
            german: 'Hi Lena! Ja, ich bin Arjun. Freut mich!',
            english: 'Hi Lena! Yes, I am Arjun. Nice to meet you!',
            quality: 'good',
            feedback:
              'Passend: Im Wohnheim duzt man sich fast immer. „Freut mich“ ist genau richtig.',
          },
          {
            id: 'opt-sie',
            german: 'Guten Tag. Ich bin Arjun. Freut mich, Sie kennenzulernen.',
            english: 'Good day. I am Arjun. Nice to meet you.',
            quality: 'acceptable',
            feedback:
              'Korrektes Deutsch, aber im Wohnheim wirkt das „Sie“ distanziert. Lena hat dich geduzt — mit „du“ passt du besser dazu.',
          },
          {
            id: 'opt-terse',
            german: 'Ja.',
            english: 'Yes.',
            quality: 'poor',
            feedback:
              'Die Antwort ist richtig, aber sehr knapp — ein Name und „freut mich“ machen das erste Gespräch viel leichter. Versuch es noch einmal.',
          },
        ],
        vocabularyIds: ['vocab-etiquette-01', 'vocab-everyday-08'],
      },
      {
        id: 'step-2',
        prompt: 'Wir haben einen Putzplan. Kannst du am Samstag putzen?',
        promptEnglish: 'We have a cleaning rota. Can you clean on Saturday?',
        options: [
          {
            id: 'opt-agree',
            german: 'Am Samstag passt gut. Was muss ich putzen?',
            english: 'Saturday works well. What do I have to clean?',
            quality: 'good',
            feedback:
              'Sehr gut: zusagen und gleich nachfragen. So vermeidest du Missverständnisse.',
          },
          {
            id: 'opt-long',
            german: 'Vielleicht. Ich weiß nicht. Kann sein.',
            english: 'Maybe. I do not know. Could be.',
            quality: 'acceptable',
            feedback:
              'Nicht falsch, aber vage. Im deutschen Alltag ist eine klare Antwort hilfreich: „Am Samstag passt gut“ oder „Am Samstag habe ich leider keine Zeit — geht auch Sonntag?“',
          },
          {
            id: 'opt-refuse',
            german: 'Nein, ich putze nie.',
            english: 'No, I never clean.',
            quality: 'poor',
            feedback:
              'Ablehnung ist erlaubt — aber im Wohnheim putzen alle. Besser: „Am Samstag schaffe ich es nicht. Können wir tauschen?“',
          },
        ],
        vocabularyIds: ['vocab-everyday-08', 'vocab-everyday-10'],
      },
      {
        id: 'step-3',
        prompt: 'Und abends machen wir oft zusammen Essen. Magst du mitkommen?',
        promptEnglish: 'And in the evenings we often cook together. Would you like to join?',
        options: [
          {
            id: 'opt-join',
            german: 'Ja, gerne! Ich kann etwas Indisches kochen.',
            english: 'Yes, gladly! I can cook something Indian.',
            quality: 'good',
            feedback:
              'Perfekt — „gerne“ plus ein eigener Beitrag. Beim gemeinsamen Kochen ist genau das die beste Antwort.',
          },
          {
            id: 'opt-maybe',
            german: 'Ich weiß nicht. Ich esse nur zu Hause.',
            english: 'I do not know. I only eat at home.',
            quality: 'acceptable',
            feedback:
              'Verständlich. In einer WG ist gemeinsames Essen ein wichtiger Teil des Zusammenlebens — ein „vielleicht mal“ offen zu lassen, hilft.',
          },
          {
            id: 'opt-polite-no',
            german: 'Danke, aber ich esse lieber allein. Frag mich gern wieder!',
            english: 'Thanks, but I prefer to eat alone. Do ask me again!',
            quality: 'good',
            feedback:
              'Eine höfliche Ablehnung mit offener Tür — genau so bleibt das Verhältnis gut.',
          },
        ],
        vocabularyIds: ['vocab-food-05', 'vocab-etiquette-05'],
      },
    ],
    culturalNote: {
      de: 'Im Wohnheim ist „du“ normal, und ein Putzplan gehört zum Alltag. Anders als in einem Hotelzimmer wird hier erwartet, dass alle mithelfen.',
      en: 'In a hall of residence “du” is normal, and a cleaning rota is part of life. Unlike a hotel room, everyone is expected to help.',
    },
    relatedLessonId: 'lesson-everyday',
  },
  {
    id: 'scenario-einladen',
    title: { de: 'Zum Essen einladen', en: 'Inviting someone for a meal' },
    context: {
      de: 'Du möchtest eine Kommilitonin zum Essen einladen. Einladungen sind in Deutschland oft konkret: mit Datum und Uhrzeit.',
      en: 'You want to invite a fellow student for a meal. Invitations in Germany are often concrete: with a date and time.',
    },
    partner: { de: 'Jana, Kommilitonin', en: 'Jana, fellow student' },
    skills: [
      { de: 'Einladungen aussprechen', en: 'Making invitations' },
      { de: 'Zeit und Ort angeben', en: 'Giving time and place' },
      { de: 'Zusagen und Absagen', en: 'Accepting and declining' },
    ],
    steps: [
      {
        id: 'step-1',
        prompt: 'Oh, hallo! Wie geht’s dir?',
        promptEnglish: 'Oh, hello! How are you?',
        options: [
          {
            id: 'opt-good-open',
            german: 'Gut, danke! Hast du am Freitag Zeit? Ich möchte kochen.',
            english: 'Good, thanks! Do you have time on Friday? I want to cook.',
            quality: 'good',
            feedback:
              'Kurz, freundlich und konkret. Genau so werden Verabredungen in Deutschland üblich gemacht.',
          },
          {
            id: 'opt-vague-invite',
            german: 'Gut. Wir sollten mal etwas machen.',
            english: 'Good. We should do something sometime.',
            quality: 'acceptable',
            feedback:
              'Höflich, aber sehr unverbindlich. Ohne Tag und Uhrzeit bleibt es meistens ein Plan ohne Termin. Konkret ist besser: „Hast du am Freitag Zeit?“',
          },
          {
            id: 'opt-too-long',
            german: 'Gut! Meine ganze Familie kommt aus Indien und ich koche sehr gerne für viele Leute und wir haben drei Zimmer …',
            english: 'Good! My whole family comes from India and I really like cooking for many people and we have three rooms …',
            quality: 'poor',
            feedback:
              'Zu viel Information auf einmal. Fang kurz an und frag nach dem Termin — Details kommen später. Versuch es noch einmal.',
          },
        ],
        vocabularyIds: ['vocab-etiquette-05', 'vocab-everyday-10'],
      },
      {
        id: 'step-2',
        prompt: 'Am Freitag? Ja, warum nicht. Um wie viel Uhr?',
        promptEnglish: 'On Friday? Yes, why not. At what time?',
        options: [
          {
            id: 'opt-time',
            german: 'Um sieben Uhr bei mir. Ich schreibe dir meine Adresse.',
            english: 'At seven at my place. I will send you my address.',
            quality: 'good',
            feedback: 'Perfekt: Uhrzeit und Ort, und du kümmerst dich um die Adresse.',
          },
          {
            id: 'opt-time-vague',
            german: 'Am Abend irgendwann.',
            english: 'In the evening sometime.',
            quality: 'poor',
            feedback:
              'Zu ungenau — so entstehen Missverständnisse. Nenne eine Uhrzeit. Versuch es noch einmal.',
          },
          {
            id: 'opt-time-late',
            german: 'Um zweiundzwanzig Uhr dreißig.',
            english: 'At half past ten in the evening.',
            quality: 'acceptable',
            feedback:
              'Möglich, aber für ein Abendessen mit Kochen sehr spät. Viele sagen: „Um sieben“ oder „um halb acht“.',
          },
        ],
        vocabularyIds: ['vocab-etiquette-05', 'vocab-everyday-08'],
      },
      {
        id: 'step-3',
        prompt: 'Soll ich etwas mitbringen?',
        promptEnglish: 'Should I bring something?',
        options: [
          {
            id: 'opt-bring',
            german: 'Wenn du möchtest, bring gern etwas zu trinken mit.',
            english: 'If you like, feel free to bring something to drink.',
            quality: 'good',
            feedback:
              'Gut: eine offene, kleine Bitte. „Gern etwas mitbringen“ ist in Deutschland üblich und freundlich.',
          },
          {
            id: 'opt-nothing',
            german: 'Nein, mach dir keine Umstände. Ich habe alles.',
            english: 'No, do not go to any trouble. I have everything.',
            quality: 'good',
            feedback:
              'Auch das ist völlig normal — eine Einladung kann „alles da“ bedeuten. Beides ist richtig.',
          },
          {
            id: 'opt-demand',
            german: 'Ja. Bring einen Nachtisch, Brot und Getränke mit.',
            english: 'Yes. Bring a dessert, bread and drinks.',
            quality: 'poor',
            feedback:
              'Als Einladung wirkt das wie eine Liste von Aufgaben. Freundlicher: „Wenn du möchtest, bring gern etwas zu trinken mit.“',
          },
        ],
        vocabularyIds: ['vocab-etiquette-06', 'vocab-food-02'],
      },
    ],
    culturalNote: {
      de: 'In Deutschland ist gemeinsames Kochen zu Hause üblich, nicht nur das Restaurant. Wer eingeladen wird, fragt oft „Soll ich etwas mitbringen?“ — und „nein, nichts“ ist eine echte, freundliche Antwort.',
      en: 'In Germany cooking together at home is common, not only eating out. Guests often ask “Soll ich etwas mitbringen?” — and “no, nothing” is a genuine, friendly answer.',
    },
    relatedLessonId: 'lesson-etiquette',
  },
  {
    id: 'scenario-buero',
    title: { de: 'Erster Tag im Praktikum', en: 'First day at an internship' },
    context: {
      de: 'Du beginnst ein Praktikum in einer Firma. Deine Betreuerin erklärt dir die Regeln des Teams.',
      en: 'You are starting an internship at a company. Your supervisor explains the team’s rules.',
    },
    partner: { de: 'Frau Becker, Betreuerin', en: 'Ms Becker, supervisor' },
    skills: [
      { de: 'Formelle Anrede bei der Arbeit', en: 'Formal address at work' },
      { de: 'Nachfragen stellen', en: 'Asking questions' },
      { de: 'Pausen und Zeiten', en: 'Breaks and working hours' },
    ],
    steps: [
      {
        id: 'step-1',
        prompt: 'Guten Morgen! Sie sind unser neuer Praktikant, richtig?',
        promptEnglish: 'Good morning! You are our new intern, right?',
        options: [
          {
            id: 'opt-morning',
            german: 'Guten Morgen, Frau Becker. Ja, ich bin Arjun. Freut mich!',
            english: 'Good morning, Ms Becker. Yes, I am Arjun. Nice to meet you!',
            quality: 'good',
            feedback:
              'Genau richtig: Begrüßung, Name und „freut mich“. Im Büro ist diese Form nach wie vor die sicherste.',
          },
          {
            id: 'opt-du-office',
            german: 'Morgen! Ja, ich bin der Neue. Sag einfach Arjun.',
            english: 'Morning! Yes, I am the new one. Just call me Arjun.',
            quality: 'acceptable',
            feedback:
              'Locker und freundlich — in Start-ups üblich, in vielen Firmen aber zu früh. Warte, bis die Kollegin das „du“ anbietet, oder frag: „Ist das hier locker oder eher förmlich?“',
          },
          {
            id: 'opt-nothing',
            german: 'Ja.',
            english: 'Yes.',
            quality: 'poor',
            feedback:
              'Nur „ja“ wirkt reserviert. Ein Name und ein kurzer Gruß machen den ersten Eindruck viel besser. Versuch es noch einmal.',
          },
        ],
        vocabularyIds: ['vocab-work-01', 'vocab-etiquette-01'],
      },
      {
        id: 'step-2',
        prompt: 'Wir machen Mittagspause um zwölf. Passt das für Sie?',
        promptEnglish: 'We take a lunch break at twelve. Does that work for you?',
        options: [
          {
            id: 'opt-pause-good',
            german: 'Ja, das passt gut. Wo esst ihr normalerweise?',
            english: 'Yes, that works well. Where do you usually eat?',
            quality: 'good',
            feedback:
              'Gut: zusagen und Interesse zeigen. So kommst du in Kontakt mit dem Team.',
          },
          {
            id: 'opt-pause-decline',
            german: 'Nein, ich arbeite lieber durch.',
            english: 'No, I would rather work through.',
            quality: 'poor',
            feedback:
              'Pausen sind hier wichtig und werden ernst genommen. „Ich arbeite lieber durch“ klingt nach Überforderung, nicht nach Einsatz. Versuch es noch einmal.',
          },
          {
            id: 'opt-pause-flex',
            german: 'Ja, gerne. Ist es flexibel, wenn ich später esse?',
            english: 'Yes, gladly. Is it flexible if I eat later?',
            quality: 'acceptable',
            feedback:
              'Höfliche Frage, aber am ersten Tag ist es besser, sich nach dem Team zu richten. Danach kannst du die Zeiten individuell absprechen.',
          },
        ],
        vocabularyIds: ['vocab-work-08', 'vocab-work-06'],
      },
      {
        id: 'step-3',
        prompt: 'Fragen Sie einfach, wenn etwas unklar ist. Verstanden?',
        promptEnglish: 'Just ask if anything is unclear. Understood?',
        options: [
          {
            id: 'opt-ask-good',
            german: 'Danke. Könnten Sie mir den Wochenbericht genauer erklären?',
            english: 'Thank you. Could you explain the weekly report in more detail?',
            quality: 'good',
            feedback:
              'Sehr gut: „könnten“ plus eine konkrete Frage. Nachfragen ist in deutschen Teams ausdrücklich erwünscht.',
          },
          {
            id: 'opt-say-nothing',
            german: 'Ich habe keine Fragen.',
            english: 'I have no questions.',
            quality: 'acceptable',
            feedback:
              'Am ersten Tag gibt es fast immer Fragen zu Abläufen. Keine Frage zu haben, wirkt eher unsicher als kompetent.',
          },
          {
            id: 'opt-hesitate',
            german: 'Ich melde mich, wenn ich mutig bin.',
            english: 'I will get in touch when I am brave.',
            quality: 'poor',
            feedback:
              'Nachfragen braucht hier keinen Mut — es gehört zum normalen Arbeitsablauf und ist besser als falsch zu arbeiten. Versuch es noch einmal.',
          },
        ],
        vocabularyIds: ['vocab-work-05', 'vocab-work-02'],
      },
    ],
    culturalNote: {
      de: 'In vielen deutschen Firmen gilt: lieber zweimal fragen als einmal falsch abliefern. Nachfragen wird als professionell gelesen, nicht als Schwäche.',
      en: 'In many German companies the rule is: ask twice rather than deliver something wrong. Asking questions reads as professional, not as weakness.',
    },
    relatedLessonId: 'lesson-work',
  },
  {
    id: 'scenario-markt',
    title: { de: 'Auf dem Wochenmarkt', en: 'At the weekly market' },
    context: {
      de: 'Du kaufst Obst und Gemüse auf dem Wochenmarkt — ein gutes Umfeld, um Preise, Mengen und Höflichkeit zu üben.',
      en: 'You are buying fruit and vegetables at the weekly market — a good place to practise prices, quantities and politeness.',
    },
    partner: { de: 'Herr Yilmaz, Standbesitzer', en: 'Mr Yilmaz, stallholder' },
    skills: [
      { de: 'Preise und Mengen', en: 'Prices and quantities' },
      { de: 'Einkaufswortschatz', en: 'Shopping vocabulary' },
      { de: 'Höfliche Bitten', en: 'Polite requests' },
    ],
    steps: [
      {
        id: 'step-1',
        prompt: 'Guten Tag! Was darf es sein?',
        promptEnglish: 'Good day! What would you like?',
        options: [
          {
            id: 'opt-order',
            german: 'Guten Tag! Ein Kilo Tomaten, bitte.',
            english: 'Good day! One kilo of tomatoes, please.',
            quality: 'good',
            feedback:
              'Genau so bestellt man: Ware, Menge, „bitte“. Kurz und höflich.',
          },
          {
            id: 'opt-mochten',
            german: 'Guten Tag, ich möchte ein Kilo Tomaten, bitte.',
            english: 'Good day, I would like one kilo of tomatoes, please.',
            quality: 'good',
            feedback:
              'Sehr höflich und korrekt — mit „möchte“ ist die Bestellung weich und freundlich.',
          },
          {
            id: 'opt-give',
            german: 'Tomaten geben.',
            english: 'Give tomatoes.',
            quality: 'poor',
            feedback:
              'Grammatisch unvollständig und sehr fordernd. Nenne Menge und „bitte“: „Ein Kilo Tomaten, bitte.“',
          },
        ],
        vocabularyIds: ['vocab-food-07', 'vocab-everyday-03'],
      },
      {
        id: 'step-2',
        prompt: 'Tomaten haben wir heute aus Spanien. Ein Kilo kostet 2,50 Euro.',
        promptEnglish: 'Today our tomatoes come from Spain. A kilo costs 2.50 euros.',
        options: [
          {
            id: 'opt-ask-price',
            german: 'Und was kostet die Gurke?',
            english: 'And what do the cucumbers cost?',
            quality: 'good',
            feedback:
              'Gute Frage — auf dem Markt zu fragen ist völlig normal und hilft, das Angebot zu verstehen.',
          },
          {
            id: 'opt-accept',
            german: 'Gut, dann nehme ich ein Kilo.',
            english: 'Fine, then I will take a kilo.',
            quality: 'good',
            feedback: 'Klar und direkt. „Ich nehme …“ ist die übliche Formel beim Kaufen.',
          },
          {
            id: 'opt-complain',
            german: 'Zu teuer! Das ist Diebstahl!',
            english: 'Too expensive! That is theft!',
            quality: 'poor',
            feedback:
              'Preise kann man ruhig kommentieren, aber nicht beschuldigen. Freundlicher: „Das ist mir etwas teuer. Haben Sie etwas Günstigeres?“',
          },
        ],
        vocabularyIds: ['vocab-food-07', 'vocab-everyday-04'],
      },
      {
        id: 'step-3',
        prompt: 'Darf es noch etwas sein?',
        promptEnglish: 'Anything else?',
        options: [
          {
            id: 'opt-thats-all',
            german: 'Nein, danke. Das ist alles.',
            english: 'No, thank you. That is all.',
            quality: 'good',
            feedback: 'Perfekte Schlussformel für jeden Einkauf.',
          },
          {
            id: 'opt-add',
            german: 'Ja, noch eine Tüte, bitte.',
            english: 'Yes, one more bag, please.',
            quality: 'good',
            feedback:
              'Sehr gut — „noch“ plus „bitte“ ist die natürliche Art, etwas hinzuzufügen.',
          },
          {
            id: 'opt-stop',
            german: 'Stopp! Fertig!',
            english: 'Stop! Done!',
            quality: 'poor',
            feedback: 'Das klingt nach Streit, nicht nach Einkauf. „Nein, danke, das ist alles“ ist die normale Formel.',
          },
        ],
        vocabularyIds: ['vocab-everyday-04', 'vocab-etiquette-06'],
      },
    ],
    culturalNote: {
      de: 'Auf dem Wochenmarkt kann man kleine Mengen kaufen und manchmal handeln — in Supermärkten nicht. Das ist ein guter Ort, um Deutsch mit echten Leuten zu üben.',
      en: 'At a weekly market you can buy small quantities and sometimes negotiate — in supermarkets you cannot. It is a great place to practise German with real people.',
    },
    relatedLessonId: 'lesson-food',
  },
];

const scenarioById = new Map(scenarios.map((scenario) => [scenario.id, scenario]));

export function getScenarioById(id: string): Scenario | undefined {
  return scenarioById.get(id);
}
