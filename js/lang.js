(function () {
  'use strict';

  var SUPPORTED = ['en', 'pt', 'es', 'fr', 'de', 'nl', 'ru', 'ar', 'tr'];

  var NATIVE = {
    en: 'English', pt: 'Português', es: 'Español', fr: 'Français', de: 'Deutsch',
    nl: 'Nederlands', ru: 'Русский', ar: 'العربية', tr: 'Türkçe'
  };

  // Country (from IP) -> language of that country.
  var COUNTRY_LANG = {
    PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
    ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es', GT: 'es',
    CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es',
    UY: 'es', PR: 'es',
    FR: 'fr', SN: 'fr', CI: 'fr', ML: 'fr', BF: 'fr', NE: 'fr', TG: 'fr', BJ: 'fr', CM: 'fr',
    MG: 'fr', CD: 'fr',
    DE: 'de', AT: 'de', LI: 'de',
    NL: 'nl',
    RU: 'ru', BY: 'ru', KZ: 'ru',
    AE: 'ar', SA: 'ar', EG: 'ar', QA: 'ar', KW: 'ar', BH: 'ar', OM: 'ar', JO: 'ar', LB: 'ar',
    IQ: 'ar', DZ: 'ar', MA: 'ar', TN: 'ar', LY: 'ar', SD: 'ar', YE: 'ar', SY: 'ar', PS: 'ar',
    TR: 'tr'
  };

  // Countries with several official languages: the phone setting chooses among them.
  var COUNTRY_MULTI = {
    BE: ['nl', 'fr', 'de'],
    CH: ['de', 'fr'],
    CA: ['en', 'fr'],
    LU: ['fr', 'de']
  };

  var T = {
    en: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: "Children's books by Lia Monteiro to colour, learn and read together as a family.",
      mColorHead: 'Colouring books', mStoriesHead: 'Stories', mCalliHead: 'Calligraphy', mSupportHead: 'Support',
      mColor: 'Colouring · from age 1', mH26: 'Ages 2 to 6', mH612: 'Ages 6 to 12', mH1217: 'Ages 12 to 17',
      mC26: 'Ages 2 to 6', mC612: 'Ages 6 to 12', mC1217: 'Ages 12 to 17',
      mDonate: 'Support the project', mOpinion: 'Leave an opinion',
      sColor: 'Volume I · reading and activities from age 1. Available in 9 languages.',
      priceLine: 'Each edition: US$ 5.40 or the equivalent in your currency.',
      soon: 'Coming soon', bilingual: 'Bilingual · Arabic and English', readAge5: 'Reading from age 5',
      sMaryam1: "Maryam discovers her dad's work and learns, gently, what a day at sea is like.",
      sMaryam2: 'Maryam keeps her discoveries in a notebook and shares them with her dad.',
      emptyStories: 'New stories for this age are coming soon.',
      emptyCalli: 'Coming soon: tracing, letters and first words.', emptyGeneric: 'Coming soon.',
      sDonate: 'Any amount helps us improve Páginas de Descoberta. Donating is optional: use the Stripe button or send us a note below.',
      donateSideText: 'Optional donation, paid securely through Stripe. It helps us improve the books.',
      donateBtn: 'Donate with Stripe',
      sOpinion: 'Tell us what kind of book you would like to see and what ideas you have for new categories.',
      lName: 'Name (optional)', lEmail: 'Email for reply', lAmount: 'Donation amount (US$)', lMsg: 'Message (optional)',
      sendDonate: 'Send',
      lBookType: 'Book type', optChoose: 'Choose an option', optColor: 'Colouring book', optStory: 'Story',
      optCalli: 'Calligraphy', optOther: 'Other', lIdeas: 'Ideas or category',
      phIdeas: 'E.g. nature stories for ages 6 to 12', lOpinion: 'Opinion',
      lEmailOpt: 'Email (optional, only if you want a reply)', sendOpinion: 'Send opinion',
      noteSafe: 'Do not send bank details, card numbers or passwords in these forms.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'Language'
    },
    pt: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: 'Livros infantis de Lia Monteiro para colorir, aprender e ler em família.',
      mColorHead: 'Livros de colorir', mStoriesHead: 'Histórias', mCalliHead: 'Caligrafia', mSupportHead: 'Apoio',
      mColor: 'Colorir · a partir de 1 ano', mH26: 'De 2 a 6 anos', mH612: 'De 6 a 12 anos', mH1217: 'De 12 a 17 anos',
      mC26: 'De 2 a 6 anos', mC612: 'De 6 a 12 anos', mC1217: 'De 12 a 17 anos',
      mDonate: 'Apoiar o projeto', mOpinion: 'Deixar opinião',
      sColor: 'Volume I · leitura e atividades a partir de 1 ano. Disponível em 9 idiomas.',
      priceLine: 'Cada edição: US$ 5.40 ou o equivalente na sua moeda.',
      soon: 'Em breve', bilingual: 'Bilingue · árabe e inglês', readAge5: 'Leitura a partir de 5 anos',
      sMaryam1: 'Maryam descobre o trabalho do pai e aprende, com leveza, como é um dia no mar.',
      sMaryam2: 'Maryam guarda as suas descobertas num caderno e partilha-as com o pai.',
      emptyStories: 'Em breve novas histórias para esta idade.',
      emptyCalli: 'Em breve: traçados, letras e primeiras palavras.', emptyGeneric: 'Em breve.',
      sDonate: 'Qualquer valor ajuda a melhorar as Páginas de Descoberta. A doação é opcional: use o botão Stripe ou deixe-nos uma mensagem abaixo.',
      donateSideText: 'Doação opcional, paga com segurança via Stripe. Ajuda a melhorar os livros.',
      donateBtn: 'Doar com Stripe',
      sOpinion: 'Diga-nos que tipo de livro gostaria de ver e que ideias tem para novas categorias.',
      lName: 'Nome (opcional)', lEmail: 'E-mail para resposta', lAmount: 'Valor da doação (US$)', lMsg: 'Mensagem (opcional)',
      sendDonate: 'Enviar',
      lBookType: 'Tipo de livro', optChoose: 'Escolha uma opção', optColor: 'Livro de colorir', optStory: 'História',
      optCalli: 'Caligrafia', optOther: 'Outro', lIdeas: 'Ideias ou categoria',
      phIdeas: 'Ex.: histórias sobre a natureza para 6 a 12 anos', lOpinion: 'Opinião',
      lEmailOpt: 'E-mail (opcional, só se quiser resposta)', sendOpinion: 'Enviar opinião',
      noteSafe: 'Não envie dados bancários, cartões nem palavras-passe nestes formulários.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'Idioma'
    },
    es: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: 'Libros infantiles de Lia Monteiro para colorear, aprender y leer en familia.',
      mColorHead: 'Libros para colorear', mStoriesHead: 'Historias', mCalliHead: 'Caligrafía', mSupportHead: 'Apoyo',
      mColor: 'Colorear · desde 1 año', mH26: 'De 2 a 6 años', mH612: 'De 6 a 12 años', mH1217: 'De 12 a 17 años',
      mC26: 'De 2 a 6 años', mC612: 'De 6 a 12 años', mC1217: 'De 12 a 17 años',
      mDonate: 'Apoyar el proyecto', mOpinion: 'Dejar opinión',
      sColor: 'Volumen I · lectura y actividades desde 1 año. Disponible en 9 idiomas.',
      priceLine: 'Cada edición: US$ 5.40 o el equivalente en tu moneda.',
      soon: 'Próximamente', bilingual: 'Bilingüe · árabe e inglés', readAge5: 'Lectura desde los 5 años',
      sMaryam1: 'Maryam descubre el trabajo de su padre y aprende, con delicadeza, cómo es un día en el mar.',
      sMaryam2: 'Maryam guarda sus descubrimientos en un cuaderno y los comparte con su padre.',
      emptyStories: 'Pronto habrá nuevas historias para esta edad.',
      emptyCalli: 'Próximamente: trazos, letras y primeras palabras.', emptyGeneric: 'Próximamente.',
      sDonate: 'Cualquier cantidad nos ayuda a mejorar Páginas de Descoberta. La donación es opcional: usa el botón de Stripe o déjanos un mensaje abajo.',
      donateSideText: 'Donación opcional, pagada de forma segura con Stripe. Nos ayuda a mejorar los libros.',
      donateBtn: 'Donar con Stripe',
      sOpinion: 'Cuéntanos qué tipo de libro te gustaría ver y qué ideas tienes para nuevas categorías.',
      lName: 'Nombre (opcional)', lEmail: 'Correo para responder', lAmount: 'Importe de la donación (US$)', lMsg: 'Mensaje (opcional)',
      sendDonate: 'Enviar',
      lBookType: 'Tipo de libro', optChoose: 'Elige una opción', optColor: 'Libro para colorear', optStory: 'Historia',
      optCalli: 'Caligrafía', optOther: 'Otro', lIdeas: 'Ideas o categoría',
      phIdeas: 'Ej.: historias sobre la naturaleza para 6 a 12 años', lOpinion: 'Opinión',
      lEmailOpt: 'Correo (opcional, solo si quieres respuesta)', sendOpinion: 'Enviar opinión',
      noteSafe: 'No envíes datos bancarios, números de tarjeta ni contraseñas en estos formularios.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'Idioma'
    },
    fr: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: "Livres pour enfants de Lia Monteiro à colorier, découvrir et lire en famille.",
      mColorHead: 'Livres de coloriage', mStoriesHead: 'Histoires', mCalliHead: 'Calligraphie', mSupportHead: 'Soutien',
      mColor: 'Coloriage · dès 1 an', mH26: 'De 2 à 6 ans', mH612: 'De 6 à 12 ans', mH1217: 'De 12 à 17 ans',
      mC26: 'De 2 à 6 ans', mC612: 'De 6 à 12 ans', mC1217: 'De 12 à 17 ans',
      mDonate: 'Soutenir le projet', mOpinion: 'Donner un avis',
      sColor: 'Volume I · lecture et activités dès 1 an. Disponible en 9 langues.',
      priceLine: 'Chaque édition : 5,40 US$ ou l’équivalent dans votre monnaie.',
      soon: 'Bientôt', bilingual: 'Bilingue · arabe et anglais', readAge5: 'Lecture dès 5 ans',
      sMaryam1: 'Maryam découvre le travail de son père et apprend, avec douceur, ce qu’est une journée en mer.',
      sMaryam2: 'Maryam garde ses découvertes dans un carnet et les partage avec son père.',
      emptyStories: 'De nouvelles histoires pour cet âge arrivent bientôt.',
      emptyCalli: 'Bientôt : tracés, lettres et premiers mots.', emptyGeneric: 'Bientôt.',
      sDonate: 'Chaque don nous aide à améliorer Páginas de Descoberta. Le don est facultatif : utilisez le bouton Stripe ou écrivez-nous ci-dessous.',
      donateSideText: 'Don facultatif, payé en toute sécurité via Stripe. Il nous aide à améliorer les livres.',
      donateBtn: 'Faire un don avec Stripe',
      sOpinion: 'Dites-nous quel type de livre vous aimeriez voir et quelles idées vous avez pour de nouvelles catégories.',
      lName: 'Nom (facultatif)', lEmail: 'E-mail pour la réponse', lAmount: 'Montant du don (US$)', lMsg: 'Message (facultatif)',
      sendDonate: 'Envoyer',
      lBookType: 'Type de livre', optChoose: 'Choisissez une option', optColor: 'Livre de coloriage', optStory: 'Histoire',
      optCalli: 'Calligraphie', optOther: 'Autre', lIdeas: 'Idées ou catégorie',
      phIdeas: 'Ex. : histoires sur la nature pour 6 à 12 ans', lOpinion: 'Avis',
      lEmailOpt: 'E-mail (facultatif, seulement si vous souhaitez une réponse)', sendOpinion: 'Envoyer l’avis',
      noteSafe: 'N’envoyez ni coordonnées bancaires, ni numéros de carte, ni mots de passe dans ces formulaires.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'Langue'
    },
    de: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: 'Kinderbücher von Lia Monteiro zum Ausmalen, Entdecken und gemeinsamen Lesen als Familie.',
      mColorHead: 'Malbücher', mStoriesHead: 'Geschichten', mCalliHead: 'Kalligrafie', mSupportHead: 'Unterstützung',
      mColor: 'Malen · ab 1 Jahr', mH26: 'Alter 2 bis 6', mH612: 'Alter 6 bis 12', mH1217: 'Alter 12 bis 17',
      mC26: 'Alter 2 bis 6', mC612: 'Alter 6 bis 12', mC1217: 'Alter 12 bis 17',
      mDonate: 'Projekt unterstützen', mOpinion: 'Meinung hinterlassen',
      sColor: 'Band I · Lesen und Aktivitäten ab 1 Jahr. In 9 Sprachen erhältlich.',
      priceLine: 'Jede Ausgabe: 5,40 US$ oder der Gegenwert in Ihrer Währung.',
      soon: 'Demnächst', bilingual: 'Zweisprachig · Arabisch und Englisch', readAge5: 'Lesen ab 5 Jahren',
      sMaryam1: 'Maryam entdeckt die Arbeit ihres Vaters und erfährt behutsam, wie ein Tag auf dem Meer aussieht.',
      sMaryam2: 'Maryam bewahrt ihre Entdeckungen in einem Heft auf und teilt sie mit ihrem Vater.',
      emptyStories: 'Neue Geschichten für diese Altersstufe folgen bald.',
      emptyCalli: 'Demnächst: Übungslinien, Buchstaben und erste Wörter.', emptyGeneric: 'Demnächst.',
      sDonate: 'Jeder Betrag hilft uns, Páginas de Descoberta zu verbessern. Eine Spende ist freiwillig: Nutzen Sie den Stripe-Button oder schreiben Sie uns unten eine Nachricht.',
      donateSideText: 'Freiwillige Spende, sicher über Stripe bezahlt. Sie hilft uns, die Bücher zu verbessern.',
      donateBtn: 'Mit Stripe spenden',
      sOpinion: 'Sagen Sie uns, welche Art von Buch Sie sich wünschen und welche Ideen Sie für neue Kategorien haben.',
      lName: 'Name (optional)', lEmail: 'E-Mail für die Antwort', lAmount: 'Spendenbetrag (US$)', lMsg: 'Nachricht (optional)',
      sendDonate: 'Senden',
      lBookType: 'Buchtyp', optChoose: 'Bitte wählen', optColor: 'Malbuch', optStory: 'Geschichte',
      optCalli: 'Kalligrafie', optOther: 'Andere', lIdeas: 'Ideen oder Kategorie',
      phIdeas: 'Z. B. Naturgeschichten für 6 bis 12 Jahre', lOpinion: 'Meinung',
      lEmailOpt: 'E-Mail (optional, nur wenn Sie eine Antwort möchten)', sendOpinion: 'Meinung senden',
      noteSafe: 'Senden Sie in diesen Formularen keine Bankdaten, Kartennummern oder Passwörter.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'Sprache'
    },
    nl: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: 'Kinderboeken van Lia Monteiro om te kleuren, te ontdekken en samen als gezin te lezen.',
      mColorHead: 'Kleurboeken', mStoriesHead: 'Verhalen', mCalliHead: 'Kalligrafie', mSupportHead: 'Steun',
      mColor: 'Kleuren · vanaf 1 jaar', mH26: 'Van 2 tot 6 jaar', mH612: 'Van 6 tot 12 jaar', mH1217: 'Van 12 tot 17 jaar',
      mC26: 'Van 2 tot 6 jaar', mC612: 'Van 6 tot 12 jaar', mC1217: 'Van 12 tot 17 jaar',
      mDonate: 'Het project steunen', mOpinion: 'Een mening geven',
      sColor: 'Deel I · lezen en activiteiten vanaf 1 jaar. Beschikbaar in 9 talen.',
      priceLine: 'Elke editie: US$ 5,40 of het equivalent in uw valuta.',
      soon: 'Binnenkort', bilingual: 'Tweetalig · Arabisch en Engels', readAge5: 'Lezen vanaf 5 jaar',
      sMaryam1: 'Maryam ontdekt het werk van haar vader en leert op een zachte manier hoe een dag op zee eruitziet.',
      sMaryam2: 'Maryam bewaart haar ontdekkingen in een schrift en deelt ze met haar vader.',
      emptyStories: 'Binnenkort komen er nieuwe verhalen voor deze leeftijd.',
      emptyCalli: 'Binnenkort: oefenlijnen, letters en eerste woordjes.', emptyGeneric: 'Binnenkort.',
      sDonate: 'Elk bedrag helpt ons Páginas de Descoberta te verbeteren. Doneren is optioneel: gebruik de Stripe-knop of stuur ons hieronder een bericht.',
      donateSideText: 'Optionele donatie, veilig betaald via Stripe. Het helpt ons de boeken te verbeteren.',
      donateBtn: 'Doneren met Stripe',
      sOpinion: 'Vertel ons welk soort boek u graag zou zien en welke ideeën u heeft voor nieuwe categorieën.',
      lName: 'Naam (optioneel)', lEmail: 'E-mail voor antwoord', lAmount: 'Donatiebedrag (US$)', lMsg: 'Bericht (optioneel)',
      sendDonate: 'Versturen',
      lBookType: 'Boektype', optChoose: 'Kies een optie', optColor: 'Kleurboek', optStory: 'Verhaal',
      optCalli: 'Kalligrafie', optOther: 'Andere', lIdeas: 'Ideeën of categorie',
      phIdeas: 'Bijv. natuurverhalen voor 6 tot 12 jaar', lOpinion: 'Mening',
      lEmailOpt: 'E-mail (optioneel, alleen als u antwoord wilt)', sendOpinion: 'Mening versturen',
      noteSafe: 'Stuur in deze formulieren geen bankgegevens, kaartnummers of wachtwoorden.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'Taal'
    },
    ru: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: 'Детские книги Лии Монтейро для раскрашивания, обучения и совместного чтения всей семьёй.',
      mColorHead: 'Книги для раскрашивания', mStoriesHead: 'Истории', mCalliHead: 'Каллиграфия', mSupportHead: 'Поддержка',
      mColor: 'Раскраски · с 1 года', mH26: 'От 2 до 6 лет', mH612: 'От 6 до 12 лет', mH1217: 'От 12 до 17 лет',
      mC26: 'От 2 до 6 лет', mC612: 'От 6 до 12 лет', mC1217: 'От 12 до 17 лет',
      mDonate: 'Поддержать проект', mOpinion: 'Оставить отзыв',
      sColor: 'Том I · чтение и задания с 1 года. Доступно на 9 языках.',
      priceLine: 'Каждое издание: 5,40 US$ или эквивалент в вашей валюте.',
      soon: 'Скоро', bilingual: 'Двуязычная · арабский и английский', readAge5: 'Чтение с 5 лет',
      sMaryam1: 'Марьям узнаёт о работе папы и мягко понимает, каким бывает день в море.',
      sMaryam2: 'Марьям хранит свои открытия в тетради и делится ими с папой.',
      emptyStories: 'Новые истории для этого возраста скоро появятся.',
      emptyCalli: 'Скоро: прописи, буквы и первые слова.', emptyGeneric: 'Скоро.',
      sDonate: 'Любая сумма помогает улучшать Páginas de Descoberta. Пожертвование необязательно: используйте кнопку Stripe или напишите нам ниже.',
      donateSideText: 'Необязательное пожертвование, оплачивается безопасно через Stripe. Помогает улучшать книги.',
      donateBtn: 'Пожертвовать через Stripe',
      sOpinion: 'Расскажите, какую книгу вы хотели бы увидеть и какие идеи есть для новых категорий.',
      lName: 'Имя (необязательно)', lEmail: 'E-mail для ответа', lAmount: 'Сумма пожертвования (US$)', lMsg: 'Сообщение (необязательно)',
      sendDonate: 'Отправить',
      lBookType: 'Тип книги', optChoose: 'Выберите вариант', optColor: 'Раскраска', optStory: 'История',
      optCalli: 'Каллиграфия', optOther: 'Другое', lIdeas: 'Идеи или категория',
      phIdeas: 'Например: истории о природе для 6–12 лет', lOpinion: 'Отзыв',
      lEmailOpt: 'E-mail (необязательно, только если нужен ответ)', sendOpinion: 'Отправить отзыв',
      noteSafe: 'Не отправляйте в этих формах банковские данные, номера карт или пароли.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'Язык'
    },
    ar: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: 'كتب أطفال من ليا مونتيرو للتلوين والتعلم والقراءة معاً كعائلة.',
      mColorHead: 'كتب التلوين', mStoriesHead: 'القصص', mCalliHead: 'الخط', mSupportHead: 'الدعم',
      mColor: 'التلوين · من سنة', mH26: 'من 2 إلى 6 سنوات', mH612: 'من 6 إلى 12 سنة', mH1217: 'من 12 إلى 17 سنة',
      mC26: 'من 2 إلى 6 سنوات', mC612: 'من 6 إلى 12 سنة', mC1217: 'من 12 إلى 17 سنة',
      mDonate: 'ادعم المشروع', mOpinion: 'اترك رأيك',
      sColor: 'الجزء الأول · قراءة ونشاطات من سنة. متوفر بـ 9 لغات.',
      priceLine: 'كل نسخة: 5.40 دولار أمريكي أو ما يعادلها بعملتك.',
      soon: 'قريباً', bilingual: 'ثنائي اللغة · العربية والإنجليزية', readAge5: 'القراءة من سن 5 سنوات',
      sMaryam1: 'تكتشف مريم عمل والدها وتتعلم بلطف كيف يكون يوم في البحر.',
      sMaryam2: 'تحتفظ مريم باكتشافاتها في دفتر وتشاركها مع والدها.',
      emptyStories: 'قصص جديدة لهذه الفئة العمرية قريباً.',
      emptyCalli: 'قريباً: تدريبات الخط والحروف والكلمات الأولى.', emptyGeneric: 'قريباً.',
      sDonate: 'كل مبلغ يساعدنا على تطوير Páginas de Descoberta. التبرع اختياري: استخدم زر Stripe أو أرسل لنا رسالة أدناه.',
      donateSideText: 'تبرع اختياري، يُدفع بأمان عبر Stripe. يساعدنا على تطوير الكتب.',
      donateBtn: 'تبرع عبر Stripe',
      sOpinion: 'أخبرنا بنوع الكتاب الذي تود رؤيته وبأفكارك للفئات الجديدة.',
      lName: 'الاسم (اختياري)', lEmail: 'البريد الإلكتروني للرد', lAmount: 'مبلغ التبرع (دولار)', lMsg: 'رسالة (اختياري)',
      sendDonate: 'إرسال',
      lBookType: 'نوع الكتاب', optChoose: 'اختر خياراً', optColor: 'كتاب تلوين', optStory: 'قصة',
      optCalli: 'الخط', optOther: 'أخرى', lIdeas: 'أفكار أو فئة',
      phIdeas: 'مثال: قصص عن الطبيعة للفئة من 6 إلى 12 سنة', lOpinion: 'الرأي',
      lEmailOpt: 'البريد الإلكتروني (اختياري، فقط إذا أردت رداً)', sendOpinion: 'إرسال الرأي',
      noteSafe: 'لا ترسل بيانات بنكية أو أرقام بطاقات أو كلمات مرور في هذه النماذج.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'اللغة'
    },
    tr: {
      pageTitle: 'Páginas de Descoberta | Lia Monteiro',
      tagline: "Lia Monteiro'nun boyama, öğrenme ve ailece okuma için çocuk kitapları.",
      mColorHead: 'Boyama kitapları', mStoriesHead: 'Hikayeler', mCalliHead: 'Kaligrafi', mSupportHead: 'Destek',
      mColor: 'Boyama · 1 yaştan itibaren', mH26: '2 - 6 yaş', mH612: '6 - 12 yaş', mH1217: '12 - 17 yaş',
      mC26: '2 - 6 yaş', mC612: '6 - 12 yaş', mC1217: '12 - 17 yaş',
      mDonate: 'Projeyi destekle', mOpinion: 'Görüş bırak',
      sColor: 'Cilt I · 1 yaştan itibaren okuma ve etkinlikler. 9 dilde mevcut.',
      priceLine: 'Her baskı: 5,40 US$ veya para biriminizdeki karşılığı.',
      soon: 'Yakında', bilingual: 'İki dilli · Arapça ve İngilizce', readAge5: '5 yaştan itibaren okuma',
      sMaryam1: 'Meryem babasının işini keşfeder ve bir deniz gününün nasıl olduğunu nazikçe öğrenir.',
      sMaryam2: 'Meryem keşiflerini bir deftere yazar ve babasıyla paylaşır.',
      emptyStories: 'Bu yaş için yeni hikayeler yakında.',
      emptyCalli: 'Yakında: izleme çizgileri, harfler ve ilk kelimeler.', emptyGeneric: 'Yakında.',
      sDonate: 'Her miktar Páginas de Descoberta’yı geliştirmemize yardımcı olur. Bağış isteğe bağlıdır: Stripe düğmesini kullanın veya aşağıya not bırakın.',
      donateSideText: 'İsteğe bağlı bağış, Stripe üzerinden güvenle ödenir. Kitapları geliştirmemize yardımcı olur.',
      donateBtn: 'Stripe ile bağış yap',
      sOpinion: 'Hangi tür kitabı görmek istediğinizi ve yeni kategoriler için fikirlerinizi bize yazın.',
      lName: 'Ad (isteğe bağlı)', lEmail: 'Yanıt için e-posta', lAmount: 'Bağış tutarı (US$)', lMsg: 'Mesaj (isteğe bağlı)',
      sendDonate: 'Gönder',
      lBookType: 'Kitap türü', optChoose: 'Bir seçenek seçin', optColor: 'Boyama kitabı', optStory: 'Hikaye',
      optCalli: 'Kaligrafi', optOther: 'Diğer', lIdeas: 'Fikirler veya kategori',
      phIdeas: 'Örn. 6-12 yaş için doğa hikayeleri', lOpinion: 'Görüş',
      lEmailOpt: 'E-posta (isteğe bağlı, yalnızca yanıt istiyorsanız)', sendOpinion: 'Görüşü gönder',
      noteSafe: 'Bu formlarda banka bilgileri, kart numaraları veya şifre göndermeyin.',
      footer: '© Páginas de Descoberta · Lia Monteiro', langLabel: 'Dil'
    }
  };

  var STORAGE_KEY = 'pd_lang';

  function phoneLangs() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var p = String(list[i]).toLowerCase().split('-')[0];
      if (SUPPORTED.indexOf(p) !== -1 && out.indexOf(p) === -1) out.push(p);
    }
    return out;
  }

  function pickByCountry(country) {
    var phone = phoneLangs();
    if (country && COUNTRY_MULTI[country]) {
      var cands = COUNTRY_MULTI[country];
      for (var i = 0; i < phone.length; i++) {
        if (cands.indexOf(phone[i]) !== -1) return phone[i];
      }
      return cands[0];
    }
    if (country && COUNTRY_LANG[country]) return COUNTRY_LANG[country];
    // Country unknown or not mapped: phone setting, otherwise English.
    return phone.length ? phone[0] : 'en';
  }

  function getSaved() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(v) !== -1 ? v : null;
    } catch (e) { return null; }
  }

  function saveChoice(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked */ }
  }

  function getCachedCountry() {
    try { return sessionStorage.getItem('pd_country'); } catch (e) { return null; }
  }

  function cacheCountry(c) {
    try { sessionStorage.setItem('pd_country', c); } catch (e) { /* storage blocked */ }
  }

  function lookupCountry() {
    var cached = getCachedCountry();
    if (cached) return Promise.resolve(cached);
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 3000) : null;
    return fetch('https://ipapi.co/json/', {
      signal: ctrl ? ctrl.signal : undefined,
      credentials: 'omit',
      referrerPolicy: 'no-referrer'
    }).then(function (r) {
      if (!r.ok) return null;
      return r.json();
    }).then(function (j) {
      if (timer) clearTimeout(timer);
      var c = j && j.country_code ? String(j.country_code).toUpperCase() : null;
      if (c && /^[A-Z]{2}$/.test(c)) cacheCountry(c);
      return c;
    }).catch(function () {
      if (timer) clearTimeout(timer);
      return null;
    });
  }

  function apply(lang) {
    var dict = T[lang] || T.en;
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = dict.pageTitle;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) nodes[i].textContent = dict[key];
    }
    var ph = document.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < ph.length; j++) {
      var k = ph[j].getAttribute('data-i18n-ph');
      if (dict[k] !== undefined) ph[j].setAttribute('placeholder', dict[k]);
    }
    var sel = document.getElementById('lang-select');
    if (sel) sel.value = lang;
  }

  function buildSelect() {
    var sel = document.getElementById('lang-select');
    if (!sel) return;
    sel.innerHTML = '';
    SUPPORTED.forEach(function (code) {
      var o = document.createElement('option');
      o.value = code;
      o.textContent = NATIVE[code];
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      saveChoice(sel.value);
      apply(sel.value);
    });
  }

  function init() {
    buildSelect();
    var saved = getSaved();
    if (saved) { apply(saved); return; }

    // Show a language right away, then switch to the visitor's country language.
    apply(pickByCountry(getCachedCountry()));

    lookupCountry().then(function (country) {
      if (getSaved()) return;               // visitor chose a language manually
      apply(pickByCountry(country));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
