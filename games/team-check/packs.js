// team-check scenario packs (MIT). All senders, companies, numbers and addresses are invented for training.
// Each item: [isAttack, kind, {ru:{short, from, text, why[]}, en:{...}}]. [[...]] is highlighted after the answer.
// Packs: office, insurance, it. Each pack has `staff` (10) and `boss` (10 = 6 own + 4 shared from staff).
window.PACKS = (function () {
  const office = {
    name: {ru: "Офис (любая компания)", en: "Office (any company)"},
    staff: [
      [true, "mail", {
        ru: {short: "Смена реквизитов поставщика", from: "ООО «СеверТорг» <buh@severtorg-buh.example>", text: "Добрый день! С 1 декабря у нас [[новый расчётный счёт]], старый закрывается. Счёт за ноябрь оплатите уже по новым реквизитам во вложении. [[Директор просит сегодня]], иначе отгрузка встанет.", why: ["Смена реквизитов письмом — главная схема против компаний.", "Домен чуть отличается от обычного адреса поставщика.", "Правило: новые реквизиты подтверждать звонком по номеру из договора."]},
        en: {short: "Supplier changes bank details", from: "NorthTrade Ltd <billing@northtrade-billing.example>", text: "Hello! From December 1 we have a [[new bank account]], the old one is closing. Please pay the November invoice to the new details attached. [[Our director asks for today]], or shipping stops.", why: ["Changed bank details by e-mail is the top fraud against companies.", "The domain is slightly off.", "Rule: confirm new details by calling the number in the contract."]}
      }],
      [false, "mail", {
        ru: {short: "Плановые работы IT", from: "IT-отдел <it@vasha-kompaniya.example>", text: "Коллеги, в субботу с 10:00 до 12:00 почта будет недоступна: обновляем сервер. Ничего делать не нужно. Вопросы — в обычный канал поддержки.", why: ["Адрес на домене компании.", "Ничего не просят: ни паролей, ни ссылок, ни срочности."]},
        en: {short: "Planned IT maintenance", from: "IT team <it@your-company.example>", text: "Hi all, on Saturday from 10 to 12 am e-mail will be down for a server update. No action needed. Questions go to the usual support channel.", why: ["Company domain.", "It asks for nothing: no passwords, links or urgency."]}
      }],
      [true, "push", {
        ru: {short: "Поток запросов на вход", from: "Приложение-аутентификатор, 23:41", text: "[[Подтвердите вход в рабочую почту?]]\n«Да, это я» / «Нет»\n\n(это уже [[пятый запрос за две минуты]], а вы ничего не открывали)", why: ["Пароль уже у злоумышленника, он ждёт, пока вы нажмёте «Да».", "Нажать «Нет», сменить пароль, сообщить в IT."]},
        en: {short: "Flood of sign-in prompts", from: "Authenticator app, 11:41 pm", text: "[[Approve sign-in to work e-mail?]]\n\"Yes, it's me\" / \"No\"\n\n(this is the [[fifth prompt in two minutes]], and you didn't open anything)", why: ["Someone has the password and waits for you to tap Yes.", "Tap No, change the password, tell IT."]}
      }],
      [true, "chat", {
        ru: {short: "«Поддержка» просит код", from: "IT Support 🛠 (новый контакт, логотип компании)", text: "Здравствуйте! Переносим учётные записи на новый сервер. Вам пришёл код по SMS, [[продиктуйте его]], иначе [[доступ отключится в 18:00]].", why: ["Логотип на аватарке ничего не доказывает.", "Кто просит код из SMS, тот входит в ваш аккаунт."]},
        en: {short: "\"Support\" asks for a code", from: "IT Support 🛠 (new contact, company logo)", text: "Hi! We're moving accounts to a new server. You just got an SMS code, [[please read it to me]], or [[access will be cut off at 6 pm]].", why: ["A logo on the avatar proves nothing.", "Whoever asks for your SMS code is logging in as you."]}
      }],
      [false, "mail", {
        ru: {short: "Напоминание от кадров", from: "Отдел кадров <hr@vasha-kompaniya.example>", text: "Напоминаем: заявления на отпуск в январе — до 20 декабря. Откройте кадровый портал как обычно, раздел «Отпуска». Ссылок в письме нет специально.", why: ["Обычная просьба со сроком, без угроз.", "Портал предлагают открыть самостоятельно."]},
        en: {short: "HR reminder", from: "HR <hr@your-company.example>", text: "Reminder: January leave requests are due by December 20. Open the HR portal as usual, section \"Leave\". No links here on purpose.", why: ["An ordinary request with a deadline, no threats.", "You open the portal yourself."]}
      }],
      [true, "mail", {
        ru: {short: "Документ «Премии»", from: "Документы <share@docs-share-online.example>", text: "Вам открыт доступ к файлу [[«Премии_сотрудников_2027.xlsx»]].\nЧтобы просмотреть, [[войдите с рабочим паролем]]:\n[[docs-share-online.example/login]]", why: ["Приманка: всем интересно, кому сколько дали.", "Чужой сайт просит рабочий пароль — это кража пароля."]},
        en: {short: "\"Bonuses\" document", from: "Documents <share@docs-share-online.example>", text: "You've been given access to [[\"Staff_bonuses_2027.xlsx\"]].\nTo view it, [[sign in with your work password]]:\n[[docs-share-online.example/login]]", why: ["The bait: everyone wants to see the bonuses.", "A third-party site asking for your work password is a trap."]}
      }],
      [true, "phys", {
        ru: {short: "Флешка на парковке", from: "Парковка у офиса", text: "У машины лежит флешка с наклейкой [[«Зарплаты 4 квартал»]]. Хочется вставить в рабочий ноутбук и посмотреть, чья она.", why: ["Одного подключения хватает, чтобы заразить компьютер.", "Отдать в IT, не вставлять."]},
        en: {short: "USB stick in the car park", from: "Office car park", text: "There's a USB stick by your car labelled [[\"Salaries Q4\"]]. You're tempted to plug it into your work laptop.", why: ["One plug-in is enough to infect a computer.", "Hand it to IT."]}
      }],
      [false, "chat", {
        ru: {short: "Коллега после встречи", from: "Марина, проектный отдел (рабочий чат)", text: "Как договорились на встрече, положила черновик договора в нашу общую папку на корпоративном диске. Глянь до четверга 🙏", why: ["Вы ждали этот документ.", "Он лежит в привычном месте, без странных ссылок."]},
        en: {short: "Colleague after a meeting", from: "Mary, projects team (work chat)", text: "As agreed in the meeting, I put the draft contract in our shared folder on the company drive. Please take a look by Thursday 🙏", why: ["You were expecting it.", "It's in the usual place, no odd links."]}
      }],
      [true, "phys", {
        ru: {short: "QR-код на парковке", from: "Столбик у въезда на парковку", text: "Новая табличка: [[«Оплата парковки теперь только по QR-коду»]]. QR — [[наклейка поверх старой таблички]].", why: ["Наклейка поверх настоящей таблички ведёт на поддельную оплату.", "Платить через официальное приложение."]},
        en: {short: "QR code at the car park", from: "Car park entrance", text: "New sign: [[\"Parking is now paid by QR code only\"]]. The QR is a [[sticker on top of the old sign]].", why: ["A sticker over a real sign leads to a fake payment page.", "Pay via the official app."]}
      }],
      [true, "call", {
        ru: {short: "Звонок «из банка компании»", from: "Входящий звонок, номер похож на банковский", text: "«Служба безопасности банка. По счёту компании идёт подозрительный платёж. [[Чтобы отменить, назовите код]], который сейчас придёт. [[Никому не говорите]], идёт проверка сотрудников.»", why: ["Номер легко подделать.", "Код из SMS подтверждает платёж, а не отменяет.", "Перезвонить в банк самим."]},
        en: {short: "Call \"from the company's bank\"", from: "Incoming call, looks like the bank's number", text: "\"Bank security. There's a suspicious payment on the company account. [[To cancel it, read me the code]] you're about to get. [[Don't tell anyone]], we're investigating staff.\"", why: ["Caller ID is easy to fake.", "An SMS code approves a payment, it never cancels one.", "Call the bank back yourself."]}
      }]
    ],
    boss: [
      [true, "chat", {
        ru: {short: "Срочный перевод «от партнёра»", from: "Алексей, партнёр (новый номер), пятница 18:55", text: "Привет, я с другого телефона, старый сел. [[Горит сделка]], нужно [[до 19:30 перевести аванс]] по реквизитам ниже. В понедельник всё оформим, юристы в курсе.", why: ["Новый номер, пятница вечером, «горит» — классика.", "Правило: крупный перевод подтверждать голосом по известному номеру."]},
        en: {short: "Urgent wire \"from a partner\"", from: "Alex, partner (new number), Friday 6:55 pm", text: "Hi, it's me on another phone, mine died. [[The deal is about to fall through]], we need to [[wire the deposit by 7:30]] to the details below. We'll paper it on Monday.", why: ["New number, Friday evening, urgency: the classic.", "Rule: confirm large transfers by voice on a known number."]}
      }],
      [true, "mail", {
        ru: {short: "«Повестка» в суд", from: "Арбитражный суд <uvedomlenie@sud-izveshenie.example>", text: "В отношении вашей организации [[подан иск]]. Ознакомьтесь с материалами дела [[до 18:00 сегодня]]: [[Materialy_dela.zip]]", why: ["Суд не присылает архивы на почту со сторонних доменов.", "Проверить дело можно на официальном сайте суда по названию компании."]},
        en: {short: "\"Court summons\"", from: "District Court <notice@court-notify.example>", text: "A [[lawsuit has been filed]] against your company. Review the case files [[by 6 pm today]]: [[Case_files.zip]]", why: ["Courts don't send zip files from random domains.", "Look the case up on the official court site."]}
      }],
      [true, "call", {
        ru: {short: "Видеозвонок без камеры", from: "Видеозвонок «финансового директора»", text: "Голос похож, но [[камера «не работает»]]. «Нужно [[прямо сейчас подтвердить платёж]] поставщику, я в аэропорту, потом объясню.»", why: ["Голос сейчас легко подделать с помощью ИИ.", "Положить трубку и перезвонить по известному номеру."]},
        en: {short: "Video call with no camera", from: "Video call from \"the CFO\"", text: "The voice sounds right, but [[the camera \"isn't working\"]]. \"I need you to [[approve a supplier payment right now]], I'm at the airport.\"", why: ["Voices are easy to fake with AI now.", "Hang up and call back on a known number."]}
      }],
      [false, "mail", {
        ru: {short: "Главбух напоминает о платеже", from: "Главный бухгалтер <buh@vasha-kompaniya.example>", text: "Напоминаю: в учётной системе ждёт ваше согласование по счёту аренды за декабрь, как каждый месяц. Сумма и реквизиты прежние.", why: ["Обычный ежемесячный процесс в привычной системе.", "Реквизиты не меняются, ссылок нет."]},
        en: {short: "Chief accountant's reminder", from: "Chief accountant <accounting@your-company.example>", text: "Reminder: the December rent invoice is waiting for your approval in the accounting system, as every month. Same amount and details.", why: ["A routine monthly process in the usual system.", "No changed details, no links."]}
      }],
      [true, "mail", {
        ru: {short: "«Член совета» просит документы", from: "Сергей Викторович <s.viktorovich.board@lichnaya-pochta.example>", text: "Добрый вечер. Перед завтрашним советом [[пришлите мне на эту почту]] проект сделки и финансовую модель. [[Конфиденциально]], в рабочую почту не пишите.", why: ["Личная почта и просьба обойти рабочую — главный признак.", "Уточнить у человека лично или через секретаря."]},
        en: {short: "\"Board member\" asks for documents", from: "Steve Collins <s.collins.board@personal-mail.example>", text: "Good evening. Before tomorrow's board meeting [[send the deal draft and financial model to this address]]. [[Confidential]], don't use work e-mail.", why: ["A personal address and \"skip work e-mail\" are the red flags.", "Check with the person directly."]}
      }],
      [true, "mail", {
        ru: {short: "Хедхантер с вакансией", from: "Executive Search <hunter@exec-search-partners.example>", text: "Вы в шорт-листе на позицию CEO с пакетом в 2 раза выше рынка. Описание во вложении: [[Vacancy_CEO.docm]] — [[включите содержимое]], чтобы увидеть детали.", why: ["Лесть и большие деньги отключают осторожность.", "Файл .docm с просьбой «включить содержимое» — это макрос, то есть программа."]},
        en: {short: "Headhunter with an offer", from: "Executive Search <hunter@exec-search-partners.example>", text: "You're shortlisted for a CEO role at twice the market package. Details attached: [[Vacancy_CEO.docm]] — [[enable content]] to view.", why: ["Flattery and big money switch caution off.", "A .docm asking to \"enable content\" runs a macro, i.e. a program."]}
      }]
    ]
  };

  const insurance = {
    name: {ru: "Страхование и выплаты", en: "Insurance & claims"},
    staff: [
      [true, "mail", {
        ru: {short: "«Обновлённая смета» от страховой", from: "Claims Dept <claims@carrier-claims-portal.example>", text: "По делу #48213 загружена [[обновлённая смета]]. Чтобы открыть, [[войдите в портал своей рабочей почтой]]: [[carrier-claims-portal.example/estimate]]", why: ["Портал не страховой, а сторонний домен.", "Просьба войти рабочей почтой — кража пароля.", "Сметы открывать в привычном портале страховой, зайдя туда самим."]},
        en: {short: "\"Revised estimate\" from a carrier", from: "Claims Dept <claims@carrier-claims-portal.example>", text: "A [[revised estimate]] was uploaded for claim #48213. To open it, [[sign in with your work e-mail]]: [[carrier-claims-portal.example/estimate]]", why: ["Not the carrier's domain.", "\"Sign in with your work e-mail\" is credential theft.", "Open estimates in the carrier portal you already use."]}
      }],
      [true, "mail", {
        ru: {short: "Домовладелец меняет счёт для выплаты", from: "Джон Миллер <john.miller.home@mail.example>", text: "Здравствуйте! Я переехал и [[сменил банк]]. Пожалуйста, [[переведите выплату по делу на новый счёт]], реквизиты ниже. Старый счёт уже закрыт.", why: ["Подмена счёта для выплаты — частая схема: почту клиента взломали или подделали.", "Правило: новые реквизиты клиента подтверждать звонком по номеру из дела."]},
        en: {short: "Homeowner changes payout account", from: "John Miller <john.miller.home@mail.example>", text: "Hi! I've moved and [[switched banks]]. Please [[send the settlement to my new account]] below. The old one is closed.", why: ["Swapping the payout account is common: the client's mailbox is hacked or spoofed.", "Rule: confirm new client bank details by calling the number on file."]}
      }],
      [false, "mail", {
        ru: {short: "Adjuster страховой назначает осмотр", from: "Sarah Lee, Field Adjuster <s.lee@carrier.example>", text: "Подтверждаю повторный осмотр крыши по делу #48213 во вторник в 10:00. Ничего готовить не нужно, домовладелец предупреждён. Если время не подходит, ответьте на это письмо.", why: ["Домен страховой, человек и дело знакомы.", "Ничего не просят: ни входа, ни денег, ни вложений."]},
        en: {short: "Carrier adjuster schedules a reinspection", from: "Sarah Lee, Field Adjuster <s.lee@carrier.example>", text: "Confirming the roof reinspection on claim #48213 for Tuesday at 10 am. Nothing to prepare; the homeowner knows. Reply if the time doesn't work.", why: ["Carrier domain, known person and claim.", "No sign-in, money or attachments."]}
      }],
      [true, "mail", {
        ru: {short: "«DocuSign»: соглашение об оценке", from: "DocuSign <docs@docusign-review.example>", text: "Вам на подпись: [[«Appraisal Agreement — URGENT»]]. Документ [[истекает через 2 часа]]. [[Review document]]", why: ["Домен похож на DocuSign, но не он.", "Срочность «2 часа» давит.", "Ждали ли вы этот документ? Проверьте у отправителя по известному каналу."]},
        en: {short: "\"DocuSign\": appraisal agreement", from: "DocuSign <docs@docusign-review.example>", text: "Please sign: [[\"Appraisal Agreement — URGENT\"]]. The document [[expires in 2 hours]]. [[Review document]]", why: ["Looks like DocuSign, isn't.", "The 2-hour deadline is pressure.", "Were you expecting it? Check with the sender."]}
      }],
      [true, "sms", {
        ru: {short: "«Доступ к доске дел истёк»", from: "SMS, короткий номер", text: "Ваш доступ к рабочей доске дел [[истёк]]. [[Войдите, чтобы не потерять задачи]]: [[board-login-secure.example]]", why: ["Сервисы не продлевают доступ по SMS со ссылкой.", "Открывайте рабочие сервисы через закладку или приложение."]},
        en: {short: "\"Your board access expired\"", from: "SMS, short code", text: "Your access to the claims board has [[expired]]. [[Sign in to keep your tasks]]: [[board-login-secure.example]]", why: ["Work tools don't renew access via SMS links.", "Open them from your bookmark or app."]}
      }],
      [true, "call", {
        ru: {short: "Голос клиента просит копию полиса", from: "Звонок с незнакомого номера, голос как у клиента", text: "«Это Джон Миллер. Я в отпуске, [[пришлите полис и смету на мою личную почту]], адрес продиктую. [[Срочно]], банк ждёт.»", why: ["Голос подделывается ИИ по паре записей.", "Документы отправлять только на адрес из дела, после звонка клиенту по номеру из дела."]},
        en: {short: "Client's voice asks for the policy", from: "Call from an unknown number, sounds like the client", text: "\"It's John Miller. I'm on vacation, [[send my policy and estimate to my personal e-mail]], I'll spell it. [[It's urgent]], the bank is waiting.\"", why: ["AI can clone a voice from a few clips.", "Send documents only to the address on file, after calling the number on file."]}
      }],
      [true, "mail", {
        ru: {short: "Подрядчик меняет реквизиты", from: "Roof Pro LLC <billing@roofpro-billing.example>", text: "Счёт за работы по делу #48213 во вложении. Обратите внимание: [[у нас новый банк]], [[старые реквизиты не используйте]].", why: ["Подрядчик знакомый, но домен «billing» новый.", "Новые реквизиты подтверждать звонком по номеру из договора."]},
        en: {short: "Contractor changes bank details", from: "Roof Pro LLC <billing@roofpro-billing.example>", text: "Invoice for claim #48213 attached. Please note: [[we have a new bank]], [[don't use the old details]].", why: ["A known contractor, but a new \"billing\" domain.", "Confirm new details by calling the number in the contract."]}
      }],
      [false, "chat", {
        ru: {short: "Коллега выложил смету на доску", from: "Майк, оценщик (рабочий чат)", text: "Загрузил финальную смету по Миллеру в карточку дела на нашей доске, как обсуждали утром. Посмотри цифры по кровле, пожалуйста.", why: ["Вы ждали эту смету.", "Файл в привычной системе, без внешних ссылок."]},
        en: {short: "Colleague posts the estimate", from: "Mike, estimator (work chat)", text: "Uploaded the final Miller estimate to the claim card on our board, as we discussed this morning. Please check the roofing numbers.", why: ["You were expecting it.", "It's in the usual system, no outside links."]}
      }],
      [true, "sms", {
        ru: {short: "«Сфотографируйте чек с двух сторон»", from: "SMS с незнакомого номера", text: "Здравствуйте, это банк по выплате по делу #48213. Для зачисления [[пришлите фото чека с обеих сторон]] в ответ на это сообщение.", why: ["Фото чека с двух сторон позволяет обналичить его через мобильный банк.", "Банк так не просит. Чеки — только через утверждённый процесс."]},
        en: {short: "\"Photo the check, both sides\"", from: "SMS from an unknown number", text: "Hello, this is the bank handling the settlement for claim #48213. To deposit, [[reply with photos of both sides of the check]].", why: ["Both-sides photos let someone mobile-deposit the check.", "Banks don't ask this. Checks follow the approved process only."]}
      }],
      [true, "mail", {
        ru: {short: "«Лицензия на программу смет истекает»", from: "License Center <renew@estimating-license.example>", text: "Ваша лицензия на программу смет [[истекает сегодня]]. Установите обновление: [[License_Renewal.zip]]", why: ["Обновления не приходят архивом на почту.", "Внутри архива скрипт или программа.", "Лицензию проверять в самой программе или у IT."]},
        en: {short: "\"Estimating software license expires\"", from: "License Center <renew@estimating-license.example>", text: "Your estimating software license [[expires today]]. Install the update: [[License_Renewal.zip]]", why: ["Updates don't arrive as zip files by e-mail.", "The zip holds a script or program.", "Check the license in the software itself or with IT."]}
      }]
    ],
    boss: [
      [true, "chat", {
        ru: {short: "Партнёр просит wire в пятницу", from: "Партнёр по бизнесу (новый номер), пятница 18:55", text: "Мой телефон сел, пишу с нового. [[Горит сделка с подрядчиком]], [[до 19:30 нужен wire]] на реквизиты ниже. В понедельник оформим.", why: ["Новый номер + пятница + срочность.", "Крупный перевод подтверждать голосом по известному номеру."]},
        en: {short: "Partner asks for a Friday wire", from: "Business partner (new number), Friday 6:55 pm", text: "My phone died, texting from a new one. [[The contractor deal is about to fall through]], [[need a wire by 7:30]] to the details below.", why: ["New number + Friday + urgency.", "Confirm large wires by voice on a known number."]}
      }],
      [true, "mail", {
        ru: {short: "Жалоба «от регулятора штата»", from: "State Insurance Department <complaints@state-ins-dept.example>", text: "На вашу лицензию public adjuster [[поступила жалоба]]. Ответьте [[в течение 24 часов]], иначе лицензия будет приостановлена. Материалы: [[Complaint_details.pdf.html]]", why: ["Домен не государственный (.gov).", "Файл .pdf.html — веб-страница, обычно с поддельным входом.", "Проверить жалобу на официальном сайте регулятора."]},
        en: {short: "Complaint \"from the state regulator\"", from: "State Insurance Department <complaints@state-ins-dept.example>", text: "A [[complaint was filed]] against your public adjuster license. Respond [[within 24 hours]] or the license will be suspended. Details: [[Complaint_details.pdf.html]]", why: ["Not a .gov domain.", "A .pdf.html file is a web page, usually a fake sign-in.", "Check on the regulator's official site."]}
      }],
      [true, "call", {
        ru: {short: "Видеозвонок «партнёра» без камеры", from: "Видеозвонок, камера выключена", text: "Голос похож. «[[Камера не работает]], я в аэропорту. [[Одобри платёж подрядчику прямо сейчас]], документы потом.»", why: ["Голос легко подделать ИИ.", "Перезвонить по известному номеру."]},
        en: {short: "Partner video call, camera off", from: "Video call, camera off", text: "The voice sounds right. \"[[My camera is broken]], I'm at the airport. [[Approve the contractor payment right now]], paperwork later.\"", why: ["Voices are easy to fake with AI.", "Call back on a known number."]}
      }],
      [true, "mail", {
        ru: {short: "«Юрист» просит выгрузить всех клиентов", from: "Law Office <counsel@legal-claims-office.example>", text: "По иску против вашей компании нужен [[полный экспорт базы клиентов]] с адресами и полисами. [[Срок — завтра]], отправьте архивом на этот адрес.", why: ["Это персональные данные всех клиентов.", "Юридические запросы — только через вашего юриста, не напрямую."]},
        en: {short: "\"Attorney\" wants all clients", from: "Law Office <counsel@legal-claims-office.example>", text: "For the lawsuit against your company we need a [[full export of your client database]] with addresses and policies. [[Due tomorrow]], send a zip to this address.", why: ["That's every client's personal data.", "Legal requests go through your own counsel only."]}
      }],
      [false, "mail", {
        ru: {short: "Бухгалтер напоминает о налоге", from: "Ваш CPA <office@your-cpa.example>", text: "Напоминаю: квартальный налоговый платёж до 15 января. Сумма в нашем обычном клиентском портале, войдите как всегда. Ссылок специально не прикладываю.", why: ["Знакомый бухгалтер, обычный срок.", "Портал предлагают открыть самостоятельно."]},
        en: {short: "CPA reminds about estimated tax", from: "Your CPA <office@your-cpa.example>", text: "Reminder: the quarterly estimated tax payment is due January 15. The amount is in our usual client portal; sign in as always. No links on purpose.", why: ["Known CPA, normal deadline.", "You open the portal yourself."]}
      }],
      [true, "push", {
        ru: {short: "Банк: «подтвердите нового получателя»", from: "Push из банковского приложения", text: "[[Подтвердите добавление получателя]] «RP Holdings LLC» для платежа $48 500. (Вы [[никого не добавляли]].)", why: ["Кто-то уже вошёл в банк и ждёт вашего подтверждения.", "Отклонить и сразу позвонить в банк по номеру с карты."]},
        en: {short: "Bank: \"approve new payee\"", from: "Banking app push", text: "[[Approve new payee]] \"RP Holdings LLC\" for a $48,500 payment. (You [[didn't add anyone]].)", why: ["Someone is already signed in and waits for your approval.", "Decline and call the bank right away."]}
      }]
    ]
  };

  const it = {
    name: {ru: "IT и разработка", en: "IT & software"},
    staff: [
      [true, "mail", {
        ru: {short: "Клиент просит дамп базы", from: "Иван, ООО «Альфа» <ivan.alfa.crm@mail.example>", text: "У нас всё сломалось, срочно! [[Выгрузите полный дамп нашей базы]] и [[залейте на файлообменник]] по ссылке, наш новый подрядчик посмотрит.", why: ["Адрес не с домена клиента.", "Дамп базы — это все данные клиента. Только по заявке через официальный канал и с подтверждением."]},
        en: {short: "Client wants a DB dump", from: "Ivan, Alpha Ltd <ivan.alpha.crm@mail.example>", text: "Everything is broken, urgent! [[Export a full dump of our database]] and [[upload it to this file-sharing link]], our new contractor will look.", why: ["Not the client's domain.", "A DB dump is all their data. Only via an official ticket with confirmation."]}
      }],
      [true, "mail", {
        ru: {short: "«Хостинг»: домен заблокируют", from: "Hosting Billing <billing@hosting-renew-center.example>", text: "Ваш домен [[будет заблокирован через 12 часов]] из-за неоплаты. [[Оплатите продление картой]]: [[hosting-renew-center.example/pay]]", why: ["Счета смотреть в личном кабинете регистратора.", "Срочность и чужой домен."]},
        en: {short: "\"Hosting\": domain suspension", from: "Hosting Billing <billing@hosting-renew-center.example>", text: "Your domain [[will be suspended in 12 hours]] for non-payment. [[Pay the renewal by card]]: [[hosting-renew-center.example/pay]]", why: ["Check invoices in your registrar's dashboard.", "Urgency plus an unknown domain."]}
      }],
      [true, "mail", {
        ru: {short: "Резюме кандидата", from: "Кандидат на вакансию backend <dev.candidate@mail.example>", text: "Добрый день! Откликаюсь на вакансию, резюме во вложении: [[Resume_Backend.pdf.scr]]", why: ["Расширение .scr — программа, а не PDF.", "Включите в системе показ расширений файлов."]},
        en: {short: "Candidate's résumé", from: "Backend job applicant <dev.candidate@mail.example>", text: "Hello! Applying for the backend role, résumé attached: [[Resume_Backend.pdf.scr]]", why: ["A .scr file is a program, not a PDF.", "Turn on file extensions in your system."]}
      }],
      [true, "chat", {
        ru: {short: "«Коллега» с нового номера просит доступ", from: "Дима DevOps (новый номер в Telegram)", text: "Привет, это Дима, старый телефон утопил 😅 [[Скинь пароль от сервера стенда]], мне [[срочно выкатить фикс]], а доступы в менеджере паролей не открываются.", why: ["Новый номер нужно проверить голосом или в рабочем чате.", "Пароли в мессенджере не передают."]},
        en: {short: "\"Colleague\" on a new number wants access", from: "Dima DevOps (new Telegram number)", text: "Hi, it's Dima, dropped my old phone in the sea 😅 [[Send me the staging server password]], I [[need to ship a fix now]] and my password manager won't open.", why: ["Verify a new number by voice or in the work chat.", "Passwords never go over a messenger."]}
      }],
      [true, "mail", {
        ru: {short: "Пулл-реквест с «опечаткой» в пакете", from: "Pull request от незнакомого контрибьютора", text: "«Fix: обновил зависимости». В списке: [[reqeusts==2.32.0]] вместо requests.", why: ["Тайпосквоттинг: пакет с похожим именем — вредоносный.", "Проверять каждую новую зависимость и её точное имя."]},
        en: {short: "Pull request with a \"typo\" package", from: "Pull request from an unknown contributor", text: "\"Fix: bump dependencies\". In the list: [[reqeusts==2.32.0]] instead of requests.", why: ["Typosquatting: a lookalike package is malicious.", "Review every new dependency and its exact name."]}
      }],
      [false, "mail", {
        ru: {short: "Заявка клиента через поддержку", from: "Портал поддержки: заявка №1042", text: "Клиент: Иван, ООО «Альфа» (контакт из договора). «После обновления не формируется отчёт по задачам, скрин приложил.» Заявка создана в портале поддержки.", why: ["Пришло через официальный канал, контакт из договора.", "Просят обычную помощь, без доступа и данных."]},
        en: {short: "Client ticket via the support portal", from: "Support portal: ticket #1042", text: "Client: Ivan, Alpha Ltd (contract contact). \"After the update the task report won't generate, screenshot attached.\" Created in the support portal.", why: ["Came through the official channel from a known contact.", "A normal help request, no access or data asked."]}
      }],
      [true, "mail", {
        ru: {short: "«GitHub»: отзовите токен", from: "GitHub Security <noreply@github-security-alerts.example>", text: "Ваш токен [[найден в открытом доступе]]. [[Войдите, чтобы отозвать его]]: [[github-security-alerts.example/revoke]]", why: ["Настоящие уведомления приходят с github.com и видны в самом GitHub.", "Открывайте GitHub сами, не по ссылке из письма."]},
        en: {short: "\"GitHub\": revoke your token", from: "GitHub Security <noreply@github-security-alerts.example>", text: "Your token was [[found publicly]]. [[Sign in to revoke it]]: [[github-security-alerts.example/revoke]]", why: ["Real alerts come from github.com and show inside GitHub.", "Open GitHub yourself, not from the link."]}
      }],
      [false, "push", {
        ru: {short: "Уведомление внутри GitHub", from: "Вкладка Security в вашем репозитории на github.com", text: "Secret scanning: найден ключ API в коммите a1b2c3. Ключ автоматически отозван провайдером. Рекомендуем выпустить новый и убрать его из истории.", why: ["Вы видите это внутри самого GitHub, а не по ссылке.", "Ничего не просят ввести, только советуют."]},
        en: {short: "Alert inside GitHub", from: "Security tab of your repository on github.com", text: "Secret scanning: an API key was found in commit a1b2c3. The provider revoked it automatically. Issue a new one and remove it from history.", why: ["You see it inside GitHub itself.", "It asks you to enter nothing."]}
      }],
      [true, "chat", {
        ru: {short: "Расширение «ИИ-помощник»", from: "Рекомендация в чате разработчиков", text: "Ставьте расширение «Super AI Coder», пишет код за вас! При установке просит: [[«Читать и изменять все данные на всех сайтах»]].", why: ["Доступ ко всем сайтам — это и почта, и админки, и репозитории.", "Ставить только одобренные IT расширения."]},
        en: {short: "\"AI helper\" extension", from: "Recommendation in the dev chat", text: "Install \"Super AI Coder\", it writes code for you! On install it asks: [[\"Read and change all your data on all websites\"]].", why: ["All websites means mail, admin panels and repos too.", "Install only IT-approved extensions."]}
      }],
      [true, "mail", {
        ru: {short: "Таблица с макросами от «клиента»", from: "ООО «Бета» <manager@beta-company-docs.example>", text: "Направляем список пользователей для импорта: [[Users_import.xlsm]]. [[Включите макросы]], иначе данные не отобразятся.", why: ["Файл .xlsm с просьбой включить макросы — запуск программы.", "Списки для импорта — в CSV через официальный канал."]},
        en: {short: "Spreadsheet with macros from a \"client\"", from: "Beta Ltd <manager@beta-company-docs.example>", text: "Here's the user list to import: [[Users_import.xlsm]]. [[Enable macros]] or the data won't show.", why: ["An .xlsm asking to enable macros runs a program.", "Import lists come as CSV through the official channel."]}
      }]
    ],
    boss: [
      [true, "call", {
        ru: {short: "Голосовое «директора заказчика»", from: "Голосовое в Telegram, голос как у директора клиента", text: "«Добрый день, это Андрей Петрович. [[Пришлите мне лично лицензионный ключ]] и доступ администратора, наш IT в отпуске. [[Сегодня]], пожалуйста.»", why: ["Голос подделывается ИИ.", "Ключи и доступы — только по официальной заявке и после звонка по номеру из договора."]},
        en: {short: "Voice note from \"the client's CEO\"", from: "Telegram voice note, sounds like the client's CEO", text: "\"Hello, it's Andrew. [[Send me the license key personally]] and admin access, our IT is on vacation. [[Today]], please.\"", why: ["AI can clone voices.", "Keys and access only via an official request and a call to the contract number."]}
      }],
      [true, "mail", {
        ru: {short: "«Требование налоговой»", from: "Налоговая служба <trebovanie@nalog-gov.ru.example>", text: "В отношении организации [[выставлено требование]]. Ответ [[в течение 24 часов]]. Документы: [[Trebovanie.zip]]", why: ["Домен не государственный.", "Требования смотрите в личном кабинете или в системе сдачи отчётности."]},
        en: {short: "\"Tax authority notice\"", from: "Tax Service <notice@tax-gov.example>", text: "A [[formal demand has been issued]] to your company. Reply [[within 24 hours]]. Documents: [[Demand.zip]]", why: ["Not a government domain.", "Check notices in your official tax account."]}
      }],
      [true, "mail", {
        ru: {short: "«Инвестор» просит финансы заранее", from: "Venture Partners <partner@venture-partners-fund.example>", text: "Готовы обсудить инвестиции в ваш продукт. До встречи [[пришлите финансовую модель и список клиентов]] — [[фонду нужно сегодня]].", why: ["Список клиентов до встречи и NDA не нужен ни одному фонду.", "Проверьте фонд и человека по открытым источникам и подпишите NDA."]},
        en: {short: "\"Investor\" wants financials early", from: "Venture Partners <partner@venture-partners-fund.example>", text: "We're ready to discuss investing in your product. Before we meet, [[send your financial model and client list]] — [[the fund needs it today]].", why: ["No real fund needs your client list before a meeting and an NDA.", "Vet the fund and sign an NDA first."]}
      }],
      [true, "mail", {
        ru: {short: "Допсоглашение через сторонний сервис", from: "Партнёр <contracts@partner-esign.example>", text: "Подпишите, пожалуйста, допсоглашение по проекту [[до конца дня]]. Вход через [[вашу рабочую почту и пароль]] на сервисе подписи.", why: ["Сервис подписи не просит пароль от вашей рабочей почты.", "Уточнить у партнёра по телефону."]},
        en: {short: "Addendum via a third-party e-sign", from: "Partner <contracts@partner-esign.example>", text: "Please sign the project addendum [[by end of day]]. Sign in with [[your work e-mail and password]] on the signing service.", why: ["E-sign services don't need your work mailbox password.", "Check with the partner by phone."]}
      }],
      [false, "mail", {
        ru: {short: "Юрист прислал договор", from: "Юрист компании <lawyer@vasha-kompaniya.example>", text: "Отправляю финальную редакцию договора с ООО «Альфа» для согласования. Правки выделены. Посмотрите, пожалуйста, до пятницы.", why: ["Свой юрист, рабочий домен, ожидаемый документ.", "Нет срочности и просьб о паролях."]},
        en: {short: "Company lawyer sends a contract", from: "Company lawyer <legal@your-company.example>", text: "Sending the final Alpha Ltd contract for approval. Changes highlighted. Please review by Friday.", why: ["Your own lawyer, company domain, expected document.", "No urgency, no password requests."]}
      }],
      [true, "mail", {
        ru: {short: "«Штраф за персональные данные»", from: "Надзор за ПДн <shtraf@pdn-nadzor.example>", text: "Выявлено [[нарушение обработки персональных данных]]. [[Оплатите штраф 300 000 ₽ в течение 3 дней]] со скидкой 50%: [[pdn-nadzor.example/pay]]", why: ["Госорганы не выставляют штрафы письмом со ссылкой на оплату.", "Проверяйте через официальный сайт ведомства и юриста."]},
        en: {short: "\"Data protection fine\"", from: "Data Protection Office <fines@dpo-enforcement.example>", text: "A [[personal data violation]] was found. [[Pay the $5,000 fine within 3 days]] for a 50% discount: [[dpo-enforcement.example/pay]]", why: ["Regulators don't fine you by e-mail with a payment link.", "Check via the official site and your lawyer."]}
      }]
    ]
  };

  // ---------- hard level: 5 per pack, played by everyone after the first 10 ----------
  // No typo domains, no shouting: attacks come from real addresses and real services, and some scary-looking ones are fine.
  office.hard = [
    [true, "mail", {
      ru: {short: "Ответ в старой переписке с поставщиком", from: "ООО «СеверТорг» <buh@severtorg.example> (тот же адрес, что всегда)", text: "RE: Счёт №418 за ноябрь\n\nКак обсуждали выше, во вложении исправленный счёт. [[Поменялся только банк]], сумма та же. Напишите, когда оплатите 🙏", why: ["Адрес настоящий, и письмо пришло в вашу старую переписку. Так бывает, когда почту поставщика взломали.", "Смена банка — всегда повод позвонить по номеру из договора, даже если адрес «правильный»."]},
      en: {short: "Reply in an old supplier thread", from: "NorthTrade Ltd <billing@northtrade.example> (the usual address)", text: "RE: Invoice #418 for November\n\nAs discussed below, the corrected invoice is attached. [[Only the bank has changed]], the amount is the same. Let me know once paid 🙏", why: ["The address is real and it's your old thread: that's what a hacked supplier mailbox looks like.", "A bank change always means a call to the number in the contract, even from the \"right\" address."]}
    }],
    [false, "push", {
      ru: {short: "Запрос на вход с числом", from: "Приложение-аутентификатор, 09:12", text: "Вы входите в почту на новом ноутбуке, который только что выдали в IT. Приложение просит: «Введите число, показанное на экране входа». На экране входа как раз 47, и вы вводите 47.", why: ["Вход начали вы сами, прямо сейчас.", "Число совпадает с вашим экраном. Злоумышленник его бы не увидел."]},
      en: {short: "Sign-in prompt with a number", from: "Authenticator app, 9:12 am", text: "You're signing in to e-mail on the new laptop IT just gave you. The app asks: \"Enter the number shown on the sign-in screen\". Your screen shows 47, so you type 47.", why: ["You started this sign-in yourself, right now.", "The number matches your own screen. An attacker couldn't see it."]}
    }],
    [true, "phys", {
      ru: {short: "Курьер просит придержать дверь", from: "Вход в офис, турникет", text: "Человек в жилетке курьера с двумя коробками: «Подержите дверь, пожалуйста, [[пропуск в кармане]], руки заняты». Выглядит очень правдоподобно, и отказать неловко.", why: ["Так проходят в офис без пропуска: на вежливости и неловкости.", "Вежливо предложить подождать ресепшен или позвать того, кому посылка."]},
      en: {short: "Courier asks you to hold the door", from: "Office entrance, turnstile", text: "A man in a courier vest with two boxes: \"Could you hold the door? [[My badge is in my pocket]], my hands are full.\" Very believable, and saying no feels rude.", why: ["This is how people get in without a badge: politeness and awkwardness.", "Kindly offer to call reception or the person the parcel is for."]}
    }],
    [true, "call", {
      ru: {short: "Звонок «в поддержку» по номеру из письма", from: "Вы звоните сами, номер из письма", text: "Пришло письмо: «Подписка продлена, списано 24 990 ₽. Не вы? Позвоните». Вы звоните, вежливый оператор говорит: «Чтобы отменить, [[установите программу удалённого доступа]], я всё сделаю за вас».", why: ["Звонили вы, но номер дал мошенник, поэтому вы попали к нему.", "Удалённый доступ к рабочему компьютеру — только своему IT."]},
      en: {short: "Calling \"support\" from an e-mail", from: "You call the number from the e-mail", text: "An e-mail says: \"Your subscription renewed, $349 charged. Not you? Call us.\" You call, and a polite agent says: \"To cancel, [[install this remote access app]] and I'll do it for you.\"", why: ["You made the call, but the scammer gave you the number.", "Remote access to a work computer is for your own IT only."]}
    }],
    [false, "mail", {
      ru: {short: "Пароль скоро истечёт", from: "IT-отдел <it@vasha-kompaniya.example>", text: "Ваш рабочий пароль истекает через 5 дней. Смените его как обычно: Ctrl+Alt+Del → «Изменить пароль». Ссылок в письме нет специально.", why: ["Выглядит как классический фишинг, но тут нет ни ссылки, ни формы, ни угроз.", "Пароль меняют привычным способом на своём компьютере."]},
      en: {short: "Password expires soon", from: "IT team <it@your-company.example>", text: "Your work password expires in 5 days. Change it as usual: Ctrl+Alt+Del → \"Change a password\". There are no links in this e-mail on purpose.", why: ["Looks like a classic phish, but there is no link, no form and no threat.", "You change it the usual way on your own computer."]}
    }]
  ];
  insurance.hard = [
    [true, "mail", {
      ru: {short: "Одна буква в адресе страховой", from: "Adjuster <j.ward@northIine-ins.example>", text: "RE: Claim NL-58213, 14 Oak St\n\nКак договорились, во вложении обновлённый Statement of Loss. [[Подпишите сегодня]], чтобы выплата ушла в пятницу.", why: ["Настоящий домен — northline-ins, а здесь northIine: заглавная I вместо l.", "Письмо продолжает настоящую переписку по делу, поэтому опечатку почти не видно.", "Сверять адрес с первым письмом по делу и звонить adjuster'у по известному номеру."]},
      en: {short: "One letter off in the carrier's address", from: "Adjuster <j.ward@northIine-ins.example>", text: "RE: Claim NL-58213, 14 Oak St\n\nAs agreed, the updated Statement of Loss is attached. [[Please sign today]] so the payment goes out Friday.", why: ["The real domain is northline-ins, this one is northIine: a capital I instead of l.", "It continues a real claim thread, so the typo is easy to miss.", "Compare with the first e-mail on the claim and call the adjuster on a known number."]}
    }],
    [false, "sms", {
      ru: {short: "Домовладелец с нового номера шлёт фото", from: "SMS с незнакомого номера", text: "Здравствуйте, это Джон Миллер, Oak St. Сменил телефон. После ночного ветра сорвало ещё часть черепицы, отправляю 6 фото сюда. Ничего не нужно, просто чтобы было в деле.", why: ["Он ничего не просит: ни денег, ни данных, ни перехода по ссылке.", "Фото можно принять. Новый номер записать в дело после звонка по старому."]},
      en: {short: "Homeowner sends photos from a new number", from: "SMS from an unknown number", text: "Hi, it's John Miller, Oak St. New phone. Last night's wind tore off more shingles, sending 6 photos here. Nothing needed, just for the file.", why: ["He asks for nothing: no money, no data, no link to click.", "Fine to take the photos. Add the new number to the file after a call to the old one."]}
    }],
    [true, "call", {
      ru: {short: "«Adjuster» знает номер дела", from: "Входящий звонок, «страховая»", text: "«Добрый день, по делу NL-58213, Джон Миллер, Oak St. Для закрытия дела [[продиктуйте дату рождения и SSN]] домовладельца, в файле не хватает».", why: ["Номер дела и имя легко узнать из утёкшей переписки.", "У страховой эти данные уже есть. Персональные данные не диктуют на входящий звонок.", "Перезвонить через главный номер страховой."]},
      en: {short: "\"Adjuster\" knows the claim number", from: "Incoming call, \"the carrier\"", text: "\"Hi, about claim NL-58213, John Miller, Oak St. To close the file, [[read me the homeowner's date of birth and SSN]], it's missing.\"", why: ["A claim number and name are easy to get from a leaked thread.", "The carrier already has these. Never read personal data on an inbound call.", "Call back via the carrier's main line."]}
    }],
    [true, "chat", {
      ru: {short: "Коллега прислал «акт осмотра»", from: "Майк, коллега (рабочий чат, настоящий аккаунт)", text: "hey pls check inspection report asap 👇\n[[files-viewer.example/report]]\n(откроется после [[входа рабочей почтой]])", why: ["Аккаунт настоящий, но стиль не его. Так пишут со взломанного аккаунта всем контактам.", "Ссылка просит рабочий пароль.", "Спросить Майка голосом или в другом канале."]},
      en: {short: "Colleague shares an \"inspection report\"", from: "Mike, colleague (work chat, real account)", text: "hey pls check inspection report asap 👇\n[[files-viewer.example/report]]\n(opens after you [[sign in with work e-mail]])", why: ["Real account, but not his style: a hacked account messages all contacts.", "The link wants your work password.", "Ask Mike by voice or another channel."]}
    }],
    [false, "phys", {
      ru: {short: "Мастер чинит принтер", from: "Офис, утро", text: "Пришёл техник из обслуживающей компании. Офис-менеджер вчера предупредила в общем чате, в helpdesk есть заявка с номером. Он просит показать, где принтер, к компьютерам не подходит.", why: ["Визит ожидаемый, его подтвердили заранее по своему каналу.", "Просит только то, что нужно для работы. Проводить и не оставлять одного у рабочих мест — обычная вежливость."]},
      en: {short: "Technician fixes the printer", from: "Office, morning", text: "A technician from the service company arrives. The office manager warned everyone in the team chat yesterday, and there's a helpdesk ticket. He asks where the printer is and doesn't go near the computers.", why: ["The visit was expected and confirmed in advance through your own channel.", "He only asks for what the job needs. Walking him there is ordinary courtesy."]}
    }]
  ];
  it.hard = [
    [true, "chat", {
      ru: {short: "Тимлид просит добавить SSH-ключ", from: "Денис, тимлид (рабочий чат, настоящий аккаунт), 02:14", text: "Срочно: подрядчику нужен доступ к проду. [[Добавь этот ключ в authorized_keys на prod-01]], тикет заведу утром. ssh-ed25519 AAAAC3Nz…", why: ["Настоящий аккаунт, но ночью и в обход процесса. Так выглядит взломанный аккаунт.", "Доступ к проду только по тикету и после звонка тимлиду."]},
      en: {short: "Team lead asks to add an SSH key", from: "Dan, team lead (work chat, real account), 2:14 am", text: "Urgent: a contractor needs prod access. [[Add this key to authorized_keys on prod-01]], I'll file the ticket in the morning. ssh-ed25519 AAAAC3Nz…", why: ["Real account, but at night and outside the process: that's a hijacked account.", "Prod access only with a ticket and after a call to the lead."]}
    }],
    [false, "mail", {
      ru: {short: "Бот обновил зависимость", from: "Уведомление платформы: пулл-реквест от бота зависимостей", text: "В вашем репозитории бот предлагает обновить библиотеку 4.17.20 → 4.17.21 (исправление уязвимости). CI зелёный, изменён только lock-файл, ссылка ведёт в ваш же репозиторий.", why: ["Это штатный бот, который включили у вас в настройках.", "Меняется только версия, тесты прошли. Обычное ревью и мерж."]},
      en: {short: "Bot bumps a dependency", from: "Platform notification: pull request from the dependency bot", text: "In your repo the bot proposes a library bump 4.17.20 → 4.17.21 (security fix). CI is green, only the lock file changed, the link goes to your own repo.", why: ["It's the standard bot enabled in your settings.", "Only the version changes and tests pass. Normal review and merge."]}
    }],
    [true, "mail", {
      ru: {short: "«Войти через GitHub» для нового сервиса", from: "CodeLint Pro <hello@codelint-pro.example>", text: "Бесплатный ИИ-ревью кода на 3 месяца! Нажмите «Войти через GitHub». Страница входа настоящая, пароль не нужен, но сервис просит: [[полный доступ ко всем репозиториям и администрирование организации]].", why: ["Пароль не крадут, но выданный токен даёт полный доступ к коду.", "Чужим приложениям давать только минимальные права и после согласования с безопасностью."]},
      en: {short: "\"Sign in with GitHub\" for a new tool", from: "CodeLint Pro <hello@codelint-pro.example>", text: "Free AI code review for 3 months! Click \"Sign in with GitHub\". The sign-in page is real, no password needed, but the app asks for [[full access to all repositories and organization admin]].", why: ["No password is stolen, but the token gives full access to your code.", "Grant third-party apps minimal scopes, and only after a security review."]}
    }],
    [true, "sms", {
      ru: {short: "Облако: «майнинг, ресурсы остановят»", from: "SMS «CloudNorth»", text: "CloudNorth: в вашем аккаунте обнаружен майнинг. [[Ресурсы будут остановлены через 1 час]]. Проверьте: [[cloudnorth-console.example]]", why: ["Настоящая консоль — console.cloudnorth.example, а тут cloudnorth-console: совсем другой сайт.", "Открывать консоль из закладки и смотреть алерты там."]},
      en: {short: "Cloud: \"crypto mining, shutting down\"", from: "SMS \"CloudNorth\"", text: "CloudNorth: crypto mining detected in your account. [[Resources will be stopped in 1 hour]]. Check: [[cloudnorth-console.example]]", why: ["The real console is console.cloudnorth.example; cloudnorth-console is a different site.", "Open the console from a bookmark and check alerts there."]}
    }],
    [false, "chat", {
      ru: {short: "Безопасники предупреждают о тесте", from: "Служба безопасности (рабочий чат, канал #security)", text: "Коллеги, на этой неделе внутренняя фишинг-тренировка. Подозрительное письмо — кнопка «Сообщить о фишинге» в почте. Ничего не нужно присылать нам сюда, особенно пароли 🙂", why: ["Официальный канал, ничего не просят.", "Наоборот, напоминают, что пароли никому не отправляют."]},
      en: {short: "Security team announces a drill", from: "Security team (work chat, #security channel)", text: "Hi all, there's an internal phishing drill this week. Suspicious e-mail? Use the \"Report phishing\" button. Don't send us anything here, especially passwords 🙂", why: ["Official channel, nothing is requested.", "It even reminds you never to send passwords."]}
    }]
  ];

  // boss sets: 6 own + 4 shared staff situations (indexes into staff); everyone then gets the 5 hard ones (ids 16..20)
  const SHARED = [0, 3, 6, 9];
  for (const p of [office, insurance, it]) {
    const hard = p.hard.map((_, k) => 16 + k);
    p.ids = {staff: [...p.staff.map((_, k) => k), ...hard], boss: [...p.boss.map((_, k) => 10 + k), ...SHARED, ...hard], hard};
    p.all = [...p.staff, ...p.boss, ...p.hard]; // id 0..9 = staff, 10..15 = boss, 16..20 = hard
  }
  return {office, insurance, it};
})();
