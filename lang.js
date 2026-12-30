const Lang = (() => {
  const DICT = {
    'Подписаться на рассылку': ['Subscribe to our newsletter', 'Жаңалықтарға жазылу'],
    'Подписаться': ['Subscribe', 'Жазылу'],
    'Язык сайта': ['Site language', 'Сайт тілі'],
    'CIEI, на главную': ['CIEI, home page', 'CIEI, басты бет'],
    'Меню': ['Menu', 'Мәзір'],
    'Открыть меню': ['Open menu', 'Мәзірді ашу'],
    'Закрыть меню': ['Close menu', 'Мәзірді жабу'],
    'Главная': ['Home', 'Басты бет'],
    'Основное меню': ['Main menu', 'Негізгі мәзір'],
    'Меню в подвале': ['Footer menu', 'Төменгі мәзір'],
    'Соцсети': ['Social media', 'Әлеуметтік желілер'],
    'Стажировки': ['Internships', 'Тағылымдамалар'],
    'О нас': ['About us', 'Біз туралы'],
    'Новости': ['News', 'Жаңалықтар'],
    'Журнал': ['Journal', 'Журнал'],
    'Галерея': ['Gallery', 'Галерея'],
    'Сертификаты': ['Certificates', 'Сертификаттар'],
    'Контакты': ['Contacts', 'Байланыс'],
    'Оставить заявку': ['Apply now', 'Өтінім қалдыру'],
    'Расскажем о программах и поможем выбрать': ['We will tell you about our programs and help you choose', 'Бағдарламалар туралы айтып, таңдауға көмектесеміз'],
    'Алматы, Наурызбайский район, мкр. Шугыла, ул. Сакена Жунисова, 8, корпус 4': ['8 Saken Zhunisov Street, building 4, Shugyla microdistrict, Nauryzbay District, Almaty', 'Алматы қаласы, Наурызбай ауданы, Шұғыла ықшам ауданы, Сәкен Жүнісов көшесі, 8-үй, 4-корпус'],
    'Закрыть': ['Close', 'Жабу'],
    'Записаться на стажировку': ['Sign up for an internship', 'Тағылымдамаға жазылу'],
    'Пожалуйста, проверьте правильность заполнения формы.': ['Please make sure the form is filled in correctly.', 'Форманың дұрыс толтырылғанын тексеріңіз.'],
    'ФИО по паспорту': ['Full name as in passport', 'Паспорт бойынша аты-жөні'],
    '№ паспорта': ['Passport number', 'Паспорт нөмірі'],
    'Телефон': ['Phone', 'Телефон'],
    'Эл. почта': ['Email', 'Эл. пошта'],
    'Организация': ['Organization', 'Ұйым'],
    'Должность': ['Job title', 'Лауазымы'],
    'Имя': ['Name', 'Аты'],
    'Отправить': ['Send', 'Жіберу'],
    'Это макет: форма заполнена верно, но данные никуда не отправлены.': ['This is a mockup: the form is filled in correctly, but no data has been sent.', 'Бұл макет: форма дұрыс толтырылды, бірақ деректер ешқайда жіберілген жоқ.'],

    'Научно-педагогический журнал CIEI': ['CIEI Journal of Research and Education', 'CIEI ғылыми-педагогикалық журналы'],
    'Научно-педагогический журнал CIEI: статьи об образовании, международном образовании и исследованиях.': ['CIEI research and education journal: articles on education, international education and research.', 'CIEI ғылыми-педагогикалық журналы: білім беру, халықаралық білім беру және зерттеулер туралы мақалалар.'],
    'Научно-педагогический журнал': ['Journal of Research and Education', 'Ғылыми-педагогикалық журнал'],
    'Публикуем статьи об образовании, международном образовании и исследованиях. Автором может стать каждый.': ['We publish articles on education, international education and research. Anyone can become an author.', 'Білім беру, халықаралық білім беру және зерттеулер туралы мақалаларды жариялаймыз. Кез келген адам автор бола алады.'],
    'Отправить статью': ['Submit an article', 'Мақала жіберу'],
    'Образование': ['Education', 'Білім беру'],
    'Международное образование': ['International education', 'Халықаралық білім беру'],
    'Исследования': ['Research', 'Зерттеулер'],
    'Вопросы о публикации:': ['Questions about publishing:', 'Жариялау туралы сұрақтар:'],
    'Фамилия автора': ['Last name', 'Автордың тегі'],
    'Статьи': ['Articles', 'Мақалалар'],
    'Образец': ['Sample', 'Үлгі'],
    'Имя и фамилия автора': ['Author’s first and last name', 'Автордың аты мен тегі'],
    'Читать статью': ['Read the article', 'Мақаланы оқу'],
    'В этой теме статей пока нет.': ['There are no articles on this topic yet.', 'Бұл тақырыпта әзірге мақалалар жоқ.'],
    'Заполните форму и прикрепите файл со статьёй.': ['Fill in the form and attach your article.', 'Форманы толтырып, мақала файлын тіркеңіз.'],
    'Убрать файл': ['Remove file', 'Файлды алып тастау'],
    'Имя автора': ['First name', 'Автордың аты'],
    'Название статьи': ['Article title', 'Мақаланың атауы'],
    'Файл статьи': ['Article file', 'Мақала файлы'],
    'Выберите файл или перетащите его сюда': ['Choose a file or drag it here', 'Файлды таңдаңыз немесе осында сүйреп әкеліңіз'],
    'Word или PDF, до 20 МБ': ['Word or PDF, up to 20 MB', 'Word немесе PDF, 20 МБ дейін'],
    'Подойдёт только файл Word или PDF.': ['Only Word or PDF files are accepted.', 'Тек Word немесе PDF файлы жарайды.'],
    'Файл больше 20 МБ. Прикрепите файл меньшего размера.': ['The file is larger than 20 MB. Please attach a smaller one.', 'Файл 20 МБ-тан үлкен. Көлемі кішірек файлды тіркеңіз.'],
    'Это макет: форма заполнена верно, но статья никуда не отправлена.': ['This is a mockup: the form is filled in correctly, but the article was not sent anywhere.', 'Бұл макет: форма дұрыс толтырылған, бірақ мақала ешқайда жіберілген жоқ.'],

    'CIEI: международные стажировки': ['CIEI: international internships', 'CIEI: халықаралық тағылымдамалар'],
    'Центр международного образования и инноваций CIEI проводит зарубежные стажировки для специалистов Казахстана.': ['The CIEI Center for International Education and Innovation runs internships abroad for professionals from Kazakhstan.', 'CIEI халықаралық білім беру және инновация орталығы Қазақстан мамандарына шетелдік тағылымдамалар өткізеді.'],
    'карусель': ['carousel', 'карусель'],
    'Главное о стажировках': ['Internship highlights', 'Тағылымдамалар туралы басты ақпарат'],
    'Зарубежные стажировки для специалистов Казахстана': ['Internships abroad for professionals from Kazakhstan', 'Қазақстан мамандарына арналған шетелдік тағылымдамалар'],
    'Присоединяйтесь к нам сегодня': ['Join us today', 'Бізге бүгін қосылыңыз'],
    'Ваши международные стажировки ждут вас': ['Your international internship is waiting for you', 'Халықаралық тағылымдамалар сізді күтеді'],
    'Готовы начать свой мировой путь? Присоединяйтесь к нашему центру CIEI и откройте двери к бескрайним возможностям. Начните сегодня и создайте свой путь к успеху!': ['Ready to start your global journey? Join the CIEI center and open the door to endless possibilities. Start today and create your own path to success!', 'Әлемге жол ашуға дайынсыз ба? CIEI орталығына қосылып, шексіз мүмкіндіктерге есік ашыңыз. Бүгін бастап, табысқа апарар жолыңызды салыңыз!'],
    'Путешествия и приключения': ['Travel and adventure', 'Саяхат пен жаңа әсерлер'],
    'Исследуйте новые страны и культуры': ['Explore new countries and cultures', 'Жаңа елдер мен мәдениеттерді ашыңыз'],
    'Наши стажировки – это не только работа, но и уникальная возможность исследовать мир. Путешествуйте, познавайте разные культуры и создавайте незабываемые воспоминания на пути к успеху.': ['Our internships are not only about work. They are also a unique opportunity to explore the world. Travel, experience different cultures and make unforgettable memories on your way to success.', 'Біздің тағылымдамалар – тек жұмыс емес, әлемді танудың ерекше мүмкіндігі. Саяхаттаңыз, түрлі мәдениеттермен танысыңыз және табысқа барар жолда ұмытылмас естеліктер жинаңыз.'],
    'Исследуй мир с нами!': ['Explore the world with us!', 'Әлемді бізбен бірге таны!'],
    'Центр CIEI – ваш путь к глобальному успеху': ['CIEI is your path to global success', 'CIEI орталығы – жаһандық табысқа апарар жолыңыз'],
    'Наш центр CIEI – это ваш билет в мир бескрайних возможностей и глобального роста. Откройте двери к карьерным перспективам и культурным приключениям, которые изменят вашу жизнь.': ['The CIEI center is your ticket to endless opportunities and global growth. Open the door to career prospects and cultural adventures that will change your life.', 'CIEI орталығы – шексіз мүмкіндіктер мен жаһандық өсу әлеміне жолдамаңыз. Өміріңізді өзгертетін мансаптық мүмкіндіктер мен мәдени сапарларға есік ашыңыз.'],
    'Наши преимущества': ['Our advantages', 'Біздің артықшылықтарымыз'],
    'Почему выбирают нас?': ['Why choose us?', 'Неліктен бізді таңдайды?'],
    'Качественные стажировки в лучших международных организациях': ['High-quality internships at the best international organizations', 'Үздік халықаралық ұйымдардағы сапалы тағылымдамалар'],
    'Поддержка и обучение в течение всей стажировки': ['Support and training throughout the internship', 'Бүкіл тағылымдама бойы қолдау және оқыту'],
    'Возможности для культурного обогащения и языкового развития': ['Opportunities for cultural enrichment and language development', 'Мәдени баю және тілді дамыту мүмкіндіктері'],
    'Гарантированный рост вашей профессиональной карьеры': ['Guaranteed growth in your professional career', 'Кәсіби мансабыңыздың кепілді өсуі'],
    'Сделайте свой выбор': ['Make your choice', 'Таңдауыңызды жасаңыз'],
    'Ваша карьера, ваше будущее': ['Your career, your future', 'Сіздің мансабыңыз, сіздің болашағыңыз'],
    'Решите сегодня начать свой путь к мировым возможностям. Наш центр международных стажировок – ваш ключ к глобальному успеху. Сделайте свой выбор и начните свою увлекательную международную стажировку уже сейчас!': ['Decide today to start your path to global opportunities. Our international internship center is your key to global success. Make your choice and begin your exciting international internship now!', 'Әлемдік мүмкіндіктерге апарар жолды бүгін бастаңыз. Біздің халықаралық тағылымдамалар орталығы – жаһандық табыстың кілті. Таңдауыңызды жасап, қызықты халықаралық тағылымдаманы қазір бастаңыз!'],
    'Работаем с лучшими': ['We work with the best', 'Үздіктермен жұмыс істейміз'],
    'Наши партнёры – мировые лидеры в индустрии': ['Our partners are world leaders in their industries', 'Серіктестеріміз – өз саласының әлемдік көшбасшылары'],
    'Мы сотрудничаем с ведущими мировыми компаниями, что обеспечивает нашим стажёрам доступ к проектам на передовой индустрии. У нас есть партнёры, которые доверяют нам своих будущих лидеров.': ['We partner with leading global companies, which gives our interns access to projects at the forefront of their industries. Our partners entrust us with their future leaders.', 'Біз әлемнің жетекші компанияларымен ынтымақтасамыз. Бұл тағылымдамадан өтушілерге саланың озық жобаларына жол ашады. Серіктестеріміз болашақ көшбасшыларын бізге сеніп тапсырады.'],
    'Смотреть программы': ['View programs', 'Бағдарламаларды көру'],
    'Предыдущий слайд': ['Previous slide', 'Алдыңғы слайд'],
    'Следующий слайд': ['Next slide', 'Келесі слайд'],
    'Остановить показ': ['Pause slideshow', 'Көрсетуді тоқтату'],
    'Включить показ': ['Play slideshow', 'Көрсетуді қосу'],
    'Участники стажировки в учебном кабинете': ['Internship participants in a classroom', 'Тағылымдамаға қатысушылар оқу кабинетінде'],
    'Группа участников с флагом Казахстана в аэропорту': ['A group of participants with the flag of Kazakhstan at an airport', 'Әуежайда Қазақстан туын ұстаған қатысушылар тобы'],
    'Встреча с коллегами в Южной Корее': ['Meeting colleagues in South Korea', 'Оңтүстік Кореядағы әріптестермен кездесу'],
    'Большая группа участников стажировки в холле': ['A large group of internship participants in a lobby', 'Холлдағы тағылымдамаға қатысушылардың үлкен тобы'],
    'Участники на учебном занятии': ['Participants in a class', 'Қатысушылар оқу сабағында'],
    'Большая группа участников у входа в здание': ['A large group of participants at the entrance to a building', 'Ғимаратқа кіреберістегі қатысушылардың үлкен тобы'],
    'Участники казахстанско-китайской встречи в конференц-зале': ['Participants of a Kazakhstan-China meeting in a conference hall', 'Конференц-залдағы Қазақстан-Қытай кездесуінің қатысушылары'],
    'Двое участников встречи с подписанными документами, на столе флаги Узбекистана и Казахстана': ['Two meeting participants with signed documents, flags of Uzbekistan and Kazakhstan on the table', 'Қол қойылған құжаттарды ұстаған екі қатысушы, үстелде Өзбекстан мен Қазақстан жалаулары'],
    'Выступление у трибуны с флагами Казахстана и Китая': ['A speech at a lectern with the flags of Kazakhstan and China', 'Қазақстан мен Қытай жалаулары бар мінбердегі сөз'],
    'Беседа двух участников встречи в зале': ['Two meeting participants talking in a hall', 'Залдағы екі қатысушының әңгімесі'],
    'Двое участников церемонии с папками для подписания, на столе флаги Казахстана и Китая': ['Two ceremony participants with signing folders, flags of Kazakhstan and China on the table', 'Қол қою папкаларын ұстаған екі қатысушы, үстелде Қазақстан мен Қытай жалаулары'],
    'Подписание документов за столом, на столе флаги Узбекистана и Казахстана': ['Signing documents at a table with the flags of Uzbekistan and Kazakhstan', 'Өзбекстан мен Қазақстан жалаулары тұрған үстел басында құжаттарға қол қою'],
    'Двое участников казахстанско-китайской встречи у экрана': ['Two participants of a Kazakhstan-China meeting in front of a screen', 'Экран алдындағы Қазақстан-Қытай кездесуінің екі қатысушысы'],
    'Переговоры за столом с документами': ['Talks at a table with documents', 'Құжаттар жайылған үстел басындағы келіссөздер'],
    'Подписание документов с партнёрами из Узбекистана': ['Signing documents with partners from Uzbekistan', 'Өзбекстандық серіктестермен құжаттарға қол қою'],
    'Казахстанско-китайская встреча': ['Kazakhstan-China meeting', 'Қазақстан-Қытай кездесуі'],
    'Знакомство с оборудованием в мастерской': ['Getting to know the workshop equipment', 'Шеберханадағы жабдықпен танысу'],

    'Центр в цифрах': ['The center in numbers', 'Орталық цифрлармен'],
    'сертификатов в открытом реестре': ['certificates in the public register', 'ашық тізілімдегі сертификат'],
    'Представители центра CIEI с корейскими коллегами': ['CIEI representatives with Korean colleagues', 'CIEI орталығының өкілдері кореялық әріптестермен'],
    'Об организации': ['About the organization', 'Ұйым туралы'],
    'Цель Центра международного образования и инноваций CIEI – проведение международных программ стажировок, знакомство с деятельностью ведущих учреждений образования, здравоохранения, юридической сферы, искусства и других направлений, обмен опытом, знакомство с новейшими технологиями обучения и перспективами их развития.': ['The CIEI Center for International Education and Innovation runs international internship programs. Participants learn how leading institutions in education, healthcare, law, the arts and other fields work, share experience, and discover the latest teaching technologies and where they are heading.', 'CIEI халықаралық білім беру және инновация орталығының мақсаты – халықаралық тағылымдама бағдарламаларын өткізу, білім беру, денсаулық сақтау, заң, өнер және басқа салалардағы жетекші мекемелердің қызметімен таныстыру, тәжірибе алмасу, оқытудың жаңа технологияларымен және олардың даму болашағымен таныстыру.'],
    'Мы проводим зарубежные стажировки для всех сфер деятельности: США, Европа, Южная Корея, Япония, Сингапур и другие страны.': ['We run internships abroad for all professional fields: the USA, Europe, South Korea, Japan, Singapore and other countries.', 'Біз барлық қызмет салалары үшін шетелдік тағылымдамалар өткіземіз: АҚШ, Еуропа, Оңтүстік Корея, Жапония, Сингапур және басқа елдер.'],
    'Основные задачи стажировок за рубежом': ['Main goals of internships abroad', 'Шетелдік тағылымдамалардың негізгі міндеттері'],
    'Накопление необходимого опыта у иностранных компаний': ['Gaining the necessary experience at foreign companies', 'Шетелдік компаниялардан қажетті тәжірибе жинақтау'],
    'Расширение поля мышления': ['Broadening your thinking', 'Ой-өрісті кеңейту'],
    'Использование полученного опыта в своей компании, который вносит вклад в развитие Казахстана': ['Applying that experience in your own company and contributing to the development of Kazakhstan', 'Алған тәжірибені өз компаниясында қолданып, Қазақстанның дамуына үлес қосу'],
    'Узнать больше': ['Learn more', 'Толығырақ'],
    'Преимущества CIEI': ['Benefits of CIEI', 'CIEI артықшылықтары'],
    'Повышение профессионального уровня специалиста': ['Higher professional qualifications', 'Маманның кәсіби деңгейін арттыру'],
    'Приобретение полезных навыков для будущего сотрудничества': ['Useful skills for future cooperation', 'Болашақ ынтымақтастыққа пайдалы дағдылар алу'],
    'Получение сертификата международного образца': ['An internationally recognized certificate', 'Халықаралық үлгідегі сертификат алу'],
    'Отработка навыка разговорного английского языка': ['Spoken English practice', 'Ағылшын тілінде сөйлеу дағдысын жетілдіру'],
    'Знакомство с культурой другой страны «изнутри»': ['Experiencing another country’s culture from the inside', 'Басқа елдің мәдениетімен «іштен» танысу'],
    'Наши проекты': ['Our projects', 'Біздің жобалар'],
    'Любое': ['Any', 'Барлығы'],
    'Любой': ['Any', 'Барлығы'],
    'Найти программы': ['Find programs', 'Бағдарламаларды табу'],
    'Направление': ['Field', 'Бағыт'],
    'Все': ['All', 'Барлығы'],
    'Педагогам': ['For educators', 'Педагогтерге'],
    'ИИ и STEM': ['AI and STEM', 'ЖИ және STEM'],
    'Медикам': ['For medical staff', 'Медицина мамандарына'],
    'Управление и право': ['Management and law', 'Басқару және құқық'],
    'Куда поехать в 2027 году?': ['Where to go in 2027?', '2027 жылы қайда баруға болады?'],
    'Напишите, какая страна и направление вам интересны. Пришлём даты и программу ближайшей стажировки.': ['Tell us which country and field interest you. We will send you the dates and program of the next internship.', 'Сізді қай ел мен бағыт қызықтыратынын жазыңыз. Жақын арадағы тағылымдаманың күні мен бағдарламасын жібереміз.'],
    'Все программы': ['All programs', 'Барлық бағдарламалар'],
    'Фотографии со стажировок': ['Photos from internships', 'Тағылымдамалардан фотосуреттер'],
    'Как это было': ['How it was', 'Қалай өтті'],
    'Участники у учебного оборудования в мастерской': ['Participants next to training equipment in a workshop', 'Қатысушылар шеберханадағы оқу жабдығының жанында'],
    'Группа с флагом Казахстана у надписи Гданьск': ['A group with the flag of Kazakhstan by the Gdańsk sign', '«Гданьск» жазуының жанында Қазақстан туын ұстаған топ'],
    'Гданьск, Польша': ['Gdańsk, Poland', 'Гданьск, Польша'],
    'Группа у здания Международного уголовного суда': ['A group outside the International Criminal Court', 'Халықаралық қылмыстық сот ғимаратының жанындағы топ'],
    'Международный уголовный суд, Гаага': ['International Criminal Court, The Hague', 'Халықаралық қылмыстық сот, Гаага'],
    'Встреча с корейскими коллегами': ['Meeting with Korean colleagues', 'Кореялық әріптестермен кездесу'],
    'Учебное занятие': ['A class', 'Оқу сабағы'],
    'Наша команда': ['Our team', 'Біздің команда'],
    'Айман Абзал Съезбекқызы': ['Aiman Abzal Sezbekkyzy', 'Айман Абзал Съезбекқызы'],
    'Генеральный директор': ['General Director', 'Бас директор'],
    'Заместитель директора': ['Deputy Director', 'Директордың орынбасары'],
    'Жұлдыз Саламатова Талғатқызы': ['Zhuldyz Salamatova Talgatkyzy', 'Жұлдыз Саламатова Талғатқызы'],
    'Академический директор': ['Academic Director', 'Академиялық директор'],
    'Ли Юна Дмитриевна': ['Li Yuna Dmitrievna', 'Ли Юна Дмитриевна'],
    'Қасымхан Назым Мұсалықызы': ['Kassymkhan Nazym Musalykyzy', 'Қасымхан Назым Мұсалықызы'],
    'Құрманғали Жанай Еркінқызы': ['Kurmangali Zhanai Yerkinkyzy', 'Құрманғали Жанай Еркінқызы'],
    'Креативный менеджер': ['Creative Manager', 'Креативті менеджер'],
    'Руководитель отдела программ': ['Head of Programs', 'Бағдарламалар бөлімінің басшысы'],
    'Наши партнёры': ['Our partners', 'Біздің серіктестер'],
    'Совет Европы': ['Council of Europe', 'Еуропа Кеңесі'],
    'Европейский парламент': ['European Parliament', 'Еуропалық парламент'],
    'Палата нотариусов Парижа': ['Paris Chamber of Notaries', 'Париж нотариустар палатасы'],
    'Академия Парижа': ['Académie de Paris', 'Париж академиясы'],

    'Инновации в медицинском образовании': ['Innovations in medical education', 'Медициналық білім берудегі инновациялар'],
    'Финляндия и Скандинавия': ['Finland and Scandinavia', 'Финляндия және Скандинавия'],
    'США': ['USA', 'АҚШ'],
    'Великобритания': ['United Kingdom', 'Ұлыбритания'],
    'Малайзия и Сингапур': ['Malaysia and Singapore', 'Малайзия және Сингапур'],
    'Турция': ['Turkey', 'Түркия'],
    'Китай': ['China', 'Қытай'],
    'Англия': ['England', 'Англия'],
    'Япония': ['Japan', 'Жапония'],
    'Сингапур': ['Singapore', 'Сингапур'],
    'Британия и Шотландия': ['Britain and Scotland', 'Британия және Шотландия'],
    'Казань, Татарстан': ['Kazan, Tatarstan', 'Қазан, Татарстан'],
    'Южная Корея': ['South Korea', 'Оңтүстік Корея'],
    'ОАЭ': ['UAE', 'БАӘ'],
    'Северный Кипр, Турция': ['Northern Cyprus, Turkey', 'Солтүстік Кипр, Түркия'],
    'США, Нью-Йорк': ['USA, New York', 'АҚШ, Нью-Йорк'],
    'Защита прав человека': ['Human rights protection', 'Адам құқықтарын қорғау'],
    'Польша': ['Poland', 'Польша'],
    'Грузия': ['Georgia', 'Грузия'],
    'Франция, Париж': ['France, Paris', 'Франция, Париж'],
    'ОАЭ, Дубай': ['UAE, Dubai', 'БАӘ, Дубай'],
    'Онлайн-стажировка': ['Online internship', 'Онлайн тағылымдама'],
    'Онлайн-курс': ['Online course', 'Онлайн курс'],

    'Симуляционные и цифровые технологии': ['Simulation and digital technologies', 'Симуляциялық және цифрлық технологиялар'],
    'Педагогические инновации и феноменальное обучение': ['Pedagogical innovations and phenomenon-based learning', 'Педагогикалық инновациялар және феноменге негізделген оқыту'],
    'Искусственный интеллект и университетские исследования': ['Artificial intelligence and university research', 'Жасанды интеллект және университеттік зерттеулер'],
    'ИИ и EdTech-тренды, выставка Bett Show 2026': ['AI and EdTech trends, Bett Show 2026', 'ЖИ және EdTech трендтері, Bett Show 2026 көрмесі'],
    'ИИ и WorldSkills в профессиональном образовании': ['AI and WorldSkills in vocational education', 'Кәсіптік білім берудегі ЖИ және WorldSkills'],

    'Симуляционные, цифровые здоровьесберегающие и оптимизационные технологии': ['Simulation, digital health and optimization technologies', 'Симуляциялық, денсаулық сақтайтын цифрлық және оңтайландыру технологиялары'],
    'Педагогические инновации и феноменальное обучение: подготовка учителей XXI века': ['Pedagogical innovations and phenomenon-based learning: training teachers for the 21st century', 'Педагогикалық инновациялар және феноменге негізделген оқыту: XXI ғасыр мұғалімдерін даярлау'],
    'Трансформация искусственного интеллекта и образования: опыт университетских исследований': ['Artificial intelligence and the transformation of education: the experience of university research', 'Жасанды интеллект пен білім берудің трансформациясы: университеттік зерттеулер тәжірибесі'],
    'Будущее образования и искусственный интеллект: EdTech-тренды в рамках Bett Show 2026': ['The future of education and artificial intelligence: EdTech trends at Bett Show 2026', 'Білім берудің болашағы және жасанды интеллект: Bett Show 2026 аясындағы EdTech трендтері'],
    'Современные модели STEM-образования: робототехника, цифровые лаборатории, междисциплинарные проекты': ['Modern models of STEM education: robotics, digital laboratories and interdisciplinary projects', 'STEM білім берудің заманауи модельдері: робототехника, цифрлық зертханалар, пәнаралық жобалар'],
    'Инклюзивное образование: инновационные подходы и вызовы': ['Inclusive education: innovative approaches and challenges', 'Инклюзивті білім беру: инновациялық тәсілдер мен сын-қатерлер'],
    'ИИ и WorldSkills: синергия инноваций в профессиональном образовании': ['AI and WorldSkills: a synergy of innovations in vocational education', 'ЖИ және WorldSkills: кәсіптік білім берудегі инновациялар синергиясы'],
    'AI в образовании': ['AI in education', 'Білім берудегі ЖИ'],
    'Инновационные стратегии подготовки рабочих кадров: как готовить чемпионов WorldSkills': ['Innovative strategies for training skilled workers: how to prepare WorldSkills champions', 'Жұмысшы кадрларды даярлаудың инновациялық стратегиялары: WorldSkills чемпиондарын қалай дайындау керек'],
    'Образовательная практика и методология Lesson Study': ['Lesson Study: educational practice and methodology', 'Lesson Study білім беру практикасы мен әдіснамасы'],
    'Цифровая трансформация в образовании: тренинг по ИИ и EdTech': ['Digital transformation in education: AI and EdTech training', 'Білім берудегі цифрлық трансформация: ЖИ және EdTech бойынша тренинг'],
    'STEM-образование как инновационная технология для Индустрии 4.0': ['STEM education as an innovative technology for Industry 4.0', 'STEM білім беру – Индустрия 4.0 үшін инновациялық технология'],
    'Инклюзивное образование в XXI веке: особенности и перспективы': ['Inclusive education in the 21st century: features and prospects', 'XXI ғасырдағы инклюзивті білім беру: ерекшеліктері мен болашағы'],
    'Современные подходы в развитии системы профессионального образования': ['Modern approaches to developing the vocational education system', 'Кәсіптік білім беру жүйесін дамытудың заманауи тәсілдері'],
    'Стандарты WorldSkills по компетенции «Флористика»': ['WorldSkills standards in the Floristry skill', '«Флористика» құзыреті бойынша WorldSkills стандарттары'],
    'Стандарты WorldSkills по компетенции «Поварское дело»': ['WorldSkills standards in the Cooking skill', '«Аспаздық іс» құзыреті бойынша WorldSkills стандарттары'],
    'Стандарты WorldSkills по компетенции «Сварочные технологии»': ['WorldSkills standards in the Welding skill', '«Дәнекерлеу технологиялары» құзыреті бойынша WorldSkills стандарттары'],
    'Медицинский бизнес: beauty-индустрия': ['Medical business: the beauty industry', 'Медициналық бизнес: beauty-индустрия'],
    'Менеджмент в образовании': ['Management in education', 'Білім берудегі менеджмент'],
    'Современные подходы в архитектуре и строительстве': ['Modern approaches in architecture and construction', 'Сәулет пен құрылыстағы заманауи тәсілдер'],
    'Современные стандарты профессионального образования': ['Modern standards of vocational education', 'Кәсіптік білім берудің заманауи стандарттары'],
    'Международная и европейская система защиты прав человека и интересов государства': ['The international and European system for protecting human rights and the interests of the state', 'Адам құқықтары мен мемлекет мүдделерін қорғаудың халықаралық және еуропалық жүйесі'],
    'Развитие профессионального образования на основе стандартов WorldSkills': ['Developing vocational education based on WorldSkills standards', 'WorldSkills стандарттары негізінде кәсіптік білім беруді дамыту'],
    'Практики менеджмента': ['Management practices', 'Менеджмент тәжірибелері'],
    'Современные стандарты в профессиональном образовании': ['Modern standards in vocational education', 'Кәсіптік білім берудегі заманауи стандарттар'],
    'Современные стандарты профессионального медицинского образования': ['Modern standards of professional medical education', 'Кәсіби медициналық білім берудің заманауи стандарттары'],
    'Инклюзивное образование в ТиПО: современный взгляд и подходы': ['Inclusive education in TVET: a modern view and approaches', 'ТжКБ-дағы инклюзивті білім беру: заманауи көзқарас пен тәсілдер'],
    'Ультразвуковая диагностика. Базовый модуль': ['Ultrasound diagnostics. Basic module', 'Ультрадыбыстық диагностика. Базалық модуль'],
    'Профессиональное мастерство на основе стандартов WorldSkills': ['Professional skills based on WorldSkills standards', 'WorldSkills стандарттарына негізделген кәсіби шеберлік'],

    'Все программы стажировок CIEI': ['All CIEI internship programs', 'CIEI тағылымдамаларының барлық бағдарламалары'],
    'Все программы зарубежных стажировок и курсов центра CIEI с 2022 года.': ['All CIEI internships abroad and courses since 2022.', 'CIEI орталығының 2022 жылдан бергі барлық шетелдік тағылымдамалары мен курстары.'],
    'Стажировки и курсы CIEI с 2022 года: образование, медицина, рабочие профессии, управление и право.': ['CIEI internships and courses since 2022: education, medicine, skilled trades, management and law.', 'CIEI-дің 2022 жылдан бергі тағылымдамалары мен курстары: білім беру, медицина, жұмысшы мамандықтар, басқару және құқық.'],
    'Год': ['Year', 'Жыл'],
    'Все годы': ['All years', 'Барлық жылдар'],
    'Программа (PDF)': ['Program (PDF)', 'Бағдарлама (PDF)'],
    'Таких программ пока нет. Выберите другой год или направление.': ['No such programs yet. Choose another year or field.', 'Мұндай бағдарламалар әзірге жоқ. Басқа жылды немесе бағытты таңдаңыз.'],

    'О центре CIEI': ['About CIEI', 'CIEI орталығы туралы'],
    'Центр международного образования и инноваций CIEI: цели, история и результаты стажировок.': ['The CIEI Center for International Education and Innovation: goals, history and internship results.', 'CIEI халықаралық білім беру және инновация орталығы: мақсаттары, тарихы және тағылымдама нәтижелері.'],
    'Группа участников стажировки на деревянных трибунах': ['A group of internship participants on wooden stands', 'Ағаш трибунада отырған тағылымдамаға қатысушылар тобы'],
    'С 2022 года помогаем специалистам Казахстана изучать опыт лучших организаций мира.': ['Since 2022 we have been helping professionals from Kazakhstan learn from the best organizations in the world.', '2022 жылдан бері Қазақстан мамандарына әлемнің үздік ұйымдарының тәжірибесін зерделеуге көмектесеміз.'],
    'Участница стажировки за столом в конференц-зале': ['An internship participant at a table in a conference hall', 'Конференц-залдағы үстел басында отырған тағылымдамаға қатысушы'],
    'Зачем создан центр': ['Why the center was created', 'Орталық не үшін құрылды'],
    'В 2022 году был создан Центр международного образования и инноваций CIEI. Через зарубежные стажировки и повышение квалификации он даёт возможность изучать деятельность лучших организаций мира в системе образования, здравоохранения, юридической сферы, искусства и других направлений.': ['The CIEI Center for International Education and Innovation was created in 2022. Through internships abroad and professional development, it gives people the opportunity to study how the best organizations in the world work in education, healthcare, law, the arts and other fields.', '2022 жылы CIEI халықаралық білім беру және инновация орталығы құрылды. Ол шетелдік тағылымдамалар мен біліктілікті арттыру арқылы білім беру, денсаулық сақтау, заң, өнер және басқа салалардағы әлемнің үздік ұйымдарының қызметін зерделеуге мүмкіндік береді.'],
    'Цель центра – бенчмаркинг: изучение лучших практик и использование их в своей деятельности. Участники знакомятся с работой ведущих учреждений мира, обмениваются опытом, осваивают новейшие технологии обучения и узнают о перспективах их развития.': ['The center’s purpose is benchmarking: studying best practices and applying them in your own work. Participants see how the world’s leading institutions operate, share experience, master the latest teaching technologies and learn where they are heading.', 'Орталықтың мақсаты – бенчмаркинг, яғни үздік тәжірибелерді зерделеп, өз қызметінде қолдану. Қатысушылар әлемнің жетекші мекемелерінің жұмысымен танысады, тәжірибе алмасады, оқытудың жаңа технологияларын меңгереді және олардың даму болашағын біледі.'],
    'Первые стажировки': ['The first internships', 'Алғашқы тағылымдамалар'],
    '174 участника за 2022–2023 годы': ['174 participants in 2022–2023', '2022–2023 жылдары 174 қатысушы'],
    'участника': ['participants', 'қатысушы'],
    'участников': ['participants', 'қатысушы'],
    'Австрия, Венгрия, Словакия': ['Austria, Hungary, Slovakia', 'Австрия, Венгрия, Словакия'],
    'Первая программа, совместно с International Centre for Educational Technologies (Прага)': ['The first program, held together with the International Centre for Educational Technologies (Prague)', 'International Centre for Educational Technologies (Прага) ұйымымен бірлескен алғашқы бағдарлама'],
    'Южная Корея, Сеул': ['South Korea, Seoul', 'Оңтүстік Корея, Сеул'],
    'Директора колледжей Казахстана': ['College directors from Kazakhstan', 'Қазақстан колледждерінің директорлары'],
    'Объединённые Арабские Эмираты': ['United Arab Emirates', 'Біріккен Араб Әмірліктері'],
    'Работники медицинской сферы': ['Healthcare workers', 'Медицина саласының қызметкерлері'],
    'Руководители системы образования': ['Education leaders', 'Білім беру жүйесінің басшылары'],
    'Участники со всего Казахстана': ['Participants from all over Kazakhstan', 'Қазақстанның барлық өңірінен келген қатысушылар'],
    'Специалисты системы образования': ['Education professionals', 'Білім беру жүйесінің мамандары'],
    'Специалисты технического и профессионального образования': ['Technical and vocational education professionals', 'Техникалық және кәсіптік білім беру мамандары'],
    'Смотреть все программы': ['View all programs', 'Барлық бағдарламаларды көру'],
    'Что остаётся после стажировки': ['What you take away from the internship', 'Тағылымдамадан кейін не қалады'],
    'Контакт партнёра': ['A partner contact', 'Серіктес байланысы'],
    'Участник получает контакт зарубежного партнёра.': ['Each participant receives the contact details of a partner abroad.', 'Қатысушы шетелдік серіктестің байланыс деректерін алады.'],
    'Меморандум': ['A memorandum', 'Меморандум'],
    'Подписывается меморандум о международном сотрудничестве.': ['A memorandum of international cooperation is signed.', 'Халықаралық ынтымақтастық туралы меморандумға қол қойылады.'],
    'План работы': ['A work plan', 'Жұмыс жоспары'],
    'Разрабатывается план дальнейшей совместной работы.': ['A plan for further joint work is developed.', 'Одан әрі бірлескен жұмыс жоспары әзірленеді.'],
    'Внедрение': ['Implementation', 'Енгізу'],
    'Полученный опыт внедряется в организациях Казахстана.': ['The experience gained is put into practice in organizations in Kazakhstan.', 'Алынған тәжірибе Қазақстан ұйымдарына енгізіледі.'],
    'Участники с принимающей стороной': ['Participants with their hosts', 'Қатысушылар қабылдаушы тараппен бірге'],

    'Сертификаты CIEI: проверка подлинности': ['CIEI certificates: verification', 'CIEI сертификаттары: түпнұсқалығын тексеру'],
    'Открытый реестр сертификатов центра CIEI: поиск по ФИО или номеру.': ['The public register of CIEI certificates: search by name or number.', 'CIEI орталығы сертификаттарының ашық тізілімі: аты-жөні немесе нөмірі бойынша іздеу.'],
    'Проверьте подлинность сертификата по ФИО или номеру.': ['Verify a certificate by name or number.', 'Сертификаттың түпнұсқалығын аты-жөні немесе нөмірі бойынша тексеріңіз.'],
    'Поиск по ФИО или номеру сертификата': ['Search by name or certificate number', 'Аты-жөні немесе сертификат нөмірі бойынша іздеу'],
    'Например, Akhmetov или IS0003': ['For example, Akhmetov or IS0003', 'Мысалы, Akhmetov немесе IS0003'],
    'Имена в реестре записаны латиницей.': ['Names in the register are written in Latin letters.', 'Тізілімдегі есімдер латын әріптерімен жазылған.'],
    'Очистить': ['Clear', 'Тазарту'],
    'Ничего не найдено. Проверьте номер или напишите фамилию латиницей, как в сертификате.': ['Nothing found. Check the number or type the surname in Latin letters, as on the certificate.', 'Ештеңе табылмады. Нөмірді тексеріңіз немесе тегіңізді сертификаттағыдай латын әріптерімен жазыңыз.'],
    'Показать ещё': ['Show more', 'Тағы көрсету'],
    'Изображение не загружено': ['No image available', 'Сурет жүктелмеген'],
    'Проверка сертификата в открытом реестре центра CIEI.': ['Check a certificate in the public CIEI register.', 'Сертификатты CIEI орталығының ашық тізілімінен тексеру.'],
    'Все сертификаты': ['All certificates', 'Барлық сертификаттар'],
    'Сертификат найден в реестре CIEI': ['Certificate found in the CIEI register', 'Сертификат CIEI тізілімінен табылды'],
    'Сверьте имя, тему, дату и номер с документом на руках.': ['Compare the name, topic, date and number with the document you have.', 'Аты-жөнін, тақырыбын, күнін және нөмірін қолыңыздағы құжатпен салыстырыңыз.'],
    'Открыть PDF': ['Open PDF', 'PDF ашу'],
    'Изображение сертификата не загружено': ['No certificate image available', 'Сертификат суреті жүктелмеген'],
    'Сертификат с таким номером не найден': ['No certificate with this number was found', 'Мұндай нөмірлі сертификат табылмады'],
    'Введите номер сертификата': ['Enter a certificate number', 'Сертификат нөмірін енгізіңіз'],
    'Вы ввели:': ['You entered:', 'Сіз енгіздіңіз:'],
    'Проверьте номер: он напечатан на сертификате, например IS0003. Если номер верный, свяжитесь с центром.': ['Check the number printed on the certificate, for example IS0003. If the number is correct, contact the center.', 'Сертификатта басылған нөмірді тексеріңіз, мысалы, IS0003. Нөмір дұрыс болса, орталыққа хабарласыңыз.'],
    'Проверить другой сертификат': ['Check another certificate', 'Басқа сертификатты тексеру'],
    'Проверить': ['Check', 'Тексеру'],
    'Введите номер или имя латиницей, как в сертификате.': ['Enter the number or the name in Latin letters, as on the certificate.', 'Нөмірді немесе есімді сертификаттағыдай латын әріптерімен енгізіңіз.'],
    'Проверка подлинности': ['Certificate verification', 'Түпнұсқалығын тексеру'],
    'Тема': ['Topic', 'Тақырыбы'],
    'Кому выдан': ['Issued to', 'Кімге берілді'],
    'Дата': ['Date', 'Күні'],
    'Номер сертификата': ['Certificate number', 'Сертификат нөмірі'],
    'QR-код ведёт на страницу проверки этого сертификата.': ['The QR code leads to the verification page for this certificate.', 'QR-код осы сертификатты тексеру бетіне апарады.'],
    'Скачать QR-код': ['Download QR code', 'QR-кодты жүктеп алу'],
    'QR-код для проверки сертификата': ['QR code for verifying the certificate', 'Сертификатты тексеруге арналған QR-код'],
    'Современные стандарты в профессиональном образовании. Опыт США г. Нью-Йорк': ['Modern Standards of Career and Technical Education in the USA', 'Кәсіптік білім берудегі заманауи стандарттар. АҚШ тәжірибесі, Нью-Йорк қ.'],
    'Современные подходы в архитектуре и строительстве. Опыт Северного Кипра и Турции': ['Modern Approaches in Architecture and Construction. The Experience of Northern Cyprus and Turkey', 'Сәулет пен құрылыстағы заманауи тәсілдер. Солтүстік Кипр мен Түркия тәжірибесі'],
    'Менеджмент в техническом и профессиональном образовании на примере ОАЭ, г. Дубай': ['Management in Technical and Vocational Education: The Example of the UAE, Dubai', 'БАӘ, Дубай қ. мысалындағы техникалық және кәсіптік білім беру менеджменті'],
    'Korea Beauty Workshop: пластическая хирургия и косметология, Южная Корея, г. Сеул': ['Korea Beauty Workshop: Plastic Surgery and Cosmetology, South Korea, Seoul', 'Korea Beauty Workshop: пластикалық хирургия және косметология, Оңтүстік Корея, Сеул қ.'],

    'Руководитель центра Айман Абзал': ['Aiman Abzal, head of the center', 'Орталық басшысы Айман Абзал'],
    'Фото: Instagram @aiman_sezbekkyzy': ['Photo: Instagram @aiman_sezbekkyzy', 'Фото: Instagram @aiman_sezbekkyzy'],
    'Четыре участницы курса у красного экрана с приветствием': ['Four course participants in front of a red welcome screen', 'Қызыл экран алдындағы курстың төрт қатысушысы'],
    'Фото: Instagram @ciei.kz': ['Photo: Instagram @ciei.kz', 'Фото: Instagram @ciei.kz'],
    'Группа участников у здания School of Mechanical and Aerospace Engineering': ['Program participants outside the School of Mechanical and Aerospace Engineering', 'Бағдарлама қатысушылары School of Mechanical and Aerospace Engineering ғимаратының алдында'],
    '2026 год в поездках: 8 стран и 23 города': ['2026 in travel: 8 countries and 23 cities', '2026 жыл сапарда: 8 ел және 23 қала'],
    'Руководитель центра Айман Абзал подводит итоги года: Китай, Италия, Швейцария и другие страны.': ['The head of the center, Aiman Abzal, looks back on the year: China, Italy, Switzerland and other countries.', 'Орталық басшысы Айман Абзал жыл қорытындысын шығарды: Қытай, Италия, Швейцария және басқа елдер.'],
    'Китай, Ханчжоу': ['China, Hangzhou', 'Қытай, Ханчжоу'],
    'Преподаватели колледжа из Кокшетау проходят обучение в Ханчжоу': ['College teachers from Kokshetau are training in Hangzhou', 'Көкшетаулық колледж оқытушылары Ханчжоуда білім жетілдіруде'],
    'Курс посвящён дошкольному воспитанию и обучению. Участники побывали на занятиях детского сада и обсудили учебные программы.': ['The course covers preschool education. The participants visited kindergarten classes and discussed curricula.', 'Курс мектепке дейінгі тәрбие мен оқытуға арналған. Қатысушылар балабақша сабақтарына қатысып, оқу бағдарламаларын талқылады.'],
    'Сингапур и Малайзия: две страны и новый опыт': ['Singapore and Malaysia: two countries and new experience', 'Сингапур мен Малайзия: екі ел және жаңа тәжірибе'],
    'Участники декабрьской программы познакомились с лабораториями анализа данных и интернета вещей.': ['Participants in the December program saw data analytics and Internet of Things laboratories.', 'Желтоқсандағы бағдарламаға қатысушылар деректерді талдау және заттар интернеті зертханаларымен танысты.'],
    'стран': ['countries', 'ел'],
    'Узнать даты': ['Ask about dates', 'Күндерін білу'],
    'Дошкольное воспитание и обучение: курс повышения квалификации': ['Preschool education: a professional development course', 'Мектепке дейінгі тәрбие және оқыту: біліктілікті арттыру курсы'],
    'Две страны, новый опыт, тысячи идей': ['Two countries, new experience, thousands of ideas', 'Екі ел, жаңа тәжірибе, мыңдаған идея'],
    'Сегодня это более 20 стран и более 5000 участников.': ['Today that means more than 20 countries and over 5,000 participants.', 'Бүгінде бұл – 20-дан астам ел және 5000-нан астам қатысушы.'],
    'География 2026 года': ['Where we were in 2026', '2026 жылғы география'],
    'Поездки руководителя центра Айман Абзал за 2026 год: 8 стран и 23 города. Это Китай, Италия, Швейцария, Узбекистан, Малайзия, Сингапур, Турция и Казахстан.': ['In 2026 the head of the center, Aiman Abzal, traveled to 23 cities in 8 countries: China, Italy, Switzerland, Uzbekistan, Malaysia, Singapore, Turkey and Kazakhstan.', 'Орталық басшысы Айман Абзалдың 2026 жылғы сапарлары 8 ел мен 23 қаланы қамтыды: Қытай, Италия, Швейцария, Өзбекстан, Малайзия, Сингапур, Түркия және Қазақстан.'],
    'В декабре преподаватели педагогического колледжа из Кокшетау учились в Ханчжоу, а участники другой программы знакомились с опытом Малайзии и Сингапура.': ['In December, teachers from a pedagogical college in Kokshetau trained in Hangzhou, while participants in another program learned from the experience of Malaysia and Singapore.', 'Желтоқсанда Көкшетаудағы педагогикалық колледж оқытушылары Ханчжоуда оқыды, ал басқа бағдарламаға қатысушылар Малайзия мен Сингапур тәжірибесімен танысты.'],

    'Новости CIEI': ['CIEI news', 'CIEI жаңалықтары'],
    'Новости Центра международного образования и инноваций CIEI.': ['News from the CIEI Center for International Education and Innovation.', 'CIEI халықаралық білім беру және инновация орталығының жаңалықтары.'],
    'События центра и участников наших программ.': ['Events at the center and news from our program participants.', 'Орталықтағы және бағдарламаларымызға қатысушылардың өміріндегі оқиғалар.'],
    'Все новости': ['All news', 'Барлық жаңалықтар'],
    'Главный корпус КазНУ имени аль-Фараби': ['The main building of Al-Farabi Kazakh National University', 'Әл-Фараби атындағы ҚазҰУ-дың бас ғимараты'],
    'Беседа за столом в кабинете': ['A conversation at a table in an office', 'Кабинеттегі үстел басындағы әңгіме'],
    'Студенты КазНУ имени аль-Фараби успешно прошли производственную практику': ['Al-Farabi Kazakh National University students successfully complete their work placement', 'Әл-Фараби атындағы ҚазҰУ студенттері өндірістік тәжірибеден сәтті өтті'],
    'Студенты КазНУ имени аль-Фараби по специальности «Системы информационной безопасности» успешно прошли производственную практику': ['Information security students from Al-Farabi Kazakh National University successfully complete their work placement', 'Әл-Фараби атындағы Қазақ ұлттық университетінің ақпараттық қауіпсіздік жүйелері мамандығының студенттері өндірістік тәжірибеден сәтті өтті'],
    'Во время практики студенты соединили теоретические знания с опытом и умело применяли свои навыки в реальной рабочей среде.': ['During the placement, the students combined theory with practice and applied their skills effectively in a real working environment.', 'Тәжірибе барысында студенттер теориялық білімдерін тәжірибемен ұштастырып, нақты жұмыс ортасында өз дағдыларын тиімді қолдана білді.'],
    'Казахстанские педагоги в Казани учатся проведению чемпионатов профмастерства': ['Teachers from Kazakhstan learn to run professional skills championships in Kazan', 'Қазақстандық педагогтер Қазанда кәсіби шеберлік чемпионаттарын өткізуді үйренуде'],
    'Педагоги из Астаны и Караганды начали обучение на базе Казанского торгово-экономического техникума по компетенции «Флористика».': ['Teachers from Astana and Karaganda have begun training in the Floristry skill at the Kazan Trade and Economic College.', 'Астана мен Қарағанды педагогтері Қазан сауда-экономикалық техникумының базасында «Флористика» құзыреті бойынша оқуды бастады.']
  };

  const RU = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const RU1 = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
  const EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const KK = ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'];
  const date = (s, l) => {
    const names = l === 'en' ? EN : KK;
    let m = s.match(/^([А-Яа-я]+) (\d{4})$/), k = m ? RU1.indexOf(m[1].toLowerCase()) : -1;
    if (k >= 0) return l === 'en' ? `${EN[k]} ${m[2]}` : `${m[2]} жылғы ${KK[k]}`;
    m = s.match(/^(\d+(?:–\d+)?) ([а-я]+)(?: – (\d+) ([а-я]+))? (\d{4})$/);
    if (!m || !RU.includes(m[2]) || (m[4] && !RU.includes(m[4]))) return null;
    const d = `${m[1]} ${names[RU.indexOf(m[2])]}` + (m[4] ? ` – ${m[3]} ${names[RU.indexOf(m[4])]}` : '');
    return l === 'en' ? `${d} ${m[5]}` : `${m[5]} жылғы ${d}`;
  };

  const s = n => +n === 1 ? '' : 's';
  const RULES = [
    [/^([\d.]+) КБ$/, n => `${n} KB`, n => `${n} КБ`],
    [/^([\d.]+) МБ$/, n => `${n} MB`, n => `${n} МБ`],
    [/^(\d+) программ[аы]?$/, n => `${n} program${s(n)}`, n => `${n} бағдарлама`],
    [/^(\d+) сертификат(?:а|ов)?$/, n => `${n} certificate${s(n)}`, n => `${n} сертификат`],
    [/^Слайд (\d+)$/, n => `Slide ${n}`, n => `${n}-слайд`],
    [/^Слайд (\d+) из (\d+)$/, (n, m) => `Slide ${n} of ${m}`, (n, m) => `${n}-слайд, барлығы ${m}`],
    [/^Страница (\d+) из (\d+)$/, (n, m) => `Page ${n} of ${m}`, (n, m) => `${n}-бет, барлығы ${m}`],
    [/^Сертификат (\w+)$/, n => `Certificate ${n}`, n => `${n} сертификаты`]
  ];

  const LANGS = ['ru', 'en', 'kk'], missing = new Set();
  let lang = 'ru';
  const tr = ru => {
    if (lang === 'ru' || !/[А-Яа-яЁё]/.test(ru)) return ru;
    const key = ru.trim().replace(/\s+/g, ' '), i = lang === 'en' ? 0 : 1;
    if (Object.hasOwn(DICT, key)) return DICT[key][i];
    const d = date(key, lang);
    if (d) return d;
    for (const r of RULES) { const m = key.match(r[0]); if (m) return r[i + 1](...m.slice(1)); }
    missing.add(key);
    return ru;
  };

  const SKIP = '[translate="no"],[data-l],script,style', ATTRS = ['placeholder', 'alt', 'aria-label', 'aria-roledescription', 'content'];
  const texts = new WeakMap(), attrs = new WeakMap();
  const next = (old, value) => {
    const src = old && old.out === value ? old.src : value, t = src.trim();
    return { src, out: t ? src.replace(t, () => tr(t)) : src };
  };
  const text = n => {
    if (!n.parentElement || n.parentElement.closest(SKIP)) return;
    const v = next(texts.get(n), n.data);
    texts.set(n, v);
    if (n.data !== v.out) n.data = v.out;
  };
  const attr = (e, a) => {
    if (!e.hasAttribute(a) || (a === 'content' && e.name !== 'description') || e.parentElement?.closest(SKIP)) return;
    const all = attrs.get(e) || {}, v = all[a] = next(all[a], e.getAttribute(a));
    attrs.set(e, all);
    if (e.getAttribute(a) !== v.out) e.setAttribute(a, v.out);
  };
  const walk = root => {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1) return;
    for (const e of [root, ...root.querySelectorAll('*')]) for (const a of ATTRS) attr(e, a);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(text);
  };

  const save = l => { try { localStorage.setItem('lang', l); } catch {} };
  const mark = () => {
    document.documentElement.lang = lang;
    for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
  };
  const set = l => {
    if (!LANGS.includes(l)) return;
    lang = l;
    save(l);
    const u = new URL(location);
    if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(history.state, '', u); }
    mark();
    walk(document.documentElement);
  };

  const asked = new URLSearchParams(location.search).get('lang');
  let stored = null;
  try { stored = localStorage.getItem('lang'); } catch {}
  if (LANGS.includes(asked)) { lang = asked; save(asked); } else if (LANGS.includes(stored)) lang = stored;
  document.documentElement.lang = lang;
  if (lang !== 'ru') document.documentElement.classList.add('wait');

  document.addEventListener('DOMContentLoaded', () => {
    mark();
    walk(document.documentElement);
    document.documentElement.classList.remove('wait');
    new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'childList') m.addedNodes.forEach(walk);
        else if (m.type === 'characterData') text(m.target);
        else attr(m.target, m.attributeName);
      }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  });
  document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) set(b.dataset.lang); });

  return { tr, set, missing, DICT, get now() { return lang; } };
})();
const tr = Lang.tr;
