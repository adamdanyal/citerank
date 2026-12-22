/*
 * The words of our own e-mails in every language of the app. The same words
 * are kept for the app (email-words.ts) and for the server (email-words.js):
 * change both together. A blank is written {like_this} and filled by `fill`.
 */

export interface EmailWords {
  hello: string;
  helloNoName: string;
  reply: string;
  sign: string;
  welcome: {
    subject: string;
    subjectNoSite: string;
    lead: string;
    leadNoSite: string;
    what: string;
    button: string;
    free: string;
  };
  ready: {
    subject: string;
    lead: string;
    share: string;
    rival: string;
    leftOutValue: string;
    leftOut: string;
    button: string;
    footer: string;
  };
  offer: {
    subject: string;
    headline: string;
    how: string;
    found: string;
    rival: string;
    pick: string;
    planLine: string;
    does: Record<string, string>;
    button: string;
  };
}

export type EmailLocale = string;

export const EMAIL_WORDS: Record<EmailLocale, EmailWords> = {
  "en": {
    "hello": "Hi {name},",
    "helloNoName": "Hi,",
    "reply": "Questions? Reply to this email.",
    "sign": "The CiteRank.com team",
    "welcome": {
      "subject": "Your free AI report for {site}",
      "subjectNoSite": "Your free AI report",
      "lead": "Your free AI report for {site} takes about three minutes.",
      "leadNoSite": "Your free AI report takes about three minutes.",
      "what": "We ask ChatGPT, Gemini and Google's AI the questions your buyers ask, and show how often they name you.",
      "button": "Get my free AI report",
      "free": "Free. No card needed."
    },
    "ready": {
      "subject": "Your AI report for {brand}: named in {named} of {answers} answers",
      "lead": "Your AI report for {brand} is ready. We asked {tools} the questions your buyers ask.",
      "share": "of AI answers named {brand}: {named} of {answers}",
      "rival": "The competitor AI named most, in {count} of {answers} answers",
      "leftOutValue": "{leftOut} of {questions}",
      "leftOut": "Questions where AI did not name {brand}",
      "button": "See my report",
      "footer": "We send this once, when your first report is ready."
    },
    "offer": {
      "subject": "Get {brand} named in more AI answers",
      "headline": "Get {brand} named in more AI answers.",
      "how": "CiteRank.com asks AI your buyers' questions every day, and our AI agents write and update pages for your site.",
      "found": "Your free report found {brand} in {named} of {answers} AI answers.",
      "rival": "{rival} was named most.",
      "pick": "Pick a plan:",
      "planLine": "{plan}, ${price} a month: {does}",
      "does": {
        "lite": "ChatGPT is asked your questions again every week.",
        "starter": "ChatGPT and Google AI Overviews are asked every day, and our AI agents write and update pages for your site.",
        "growth": "the same as Starter, for more brands and five AI tools."
      },
      "button": "Choose a plan"
    }
  },
  "ar": {
    "hello": "مرحبًا {name}،",
    "helloNoName": "مرحبًا،",
    "reply": "لديك أسئلة؟ ردّ على هذه الرسالة.",
    "sign": "فريق CiteRank.com",
    "welcome": {
      "subject": "تقرير الذكاء الاصطناعي المجاني لـ {site}",
      "subjectNoSite": "تقرير الذكاء الاصطناعي المجاني الخاص بك",
      "lead": "يستغرق تقرير الذكاء الاصطناعي المجاني لـ {site} نحو ثلاث دقائق.",
      "leadNoSite": "يستغرق تقرير الذكاء الاصطناعي المجاني الخاص بك نحو ثلاث دقائق.",
      "what": "نطرح على ChatGPT وGemini والذكاء الاصطناعي من Google الأسئلة التي يطرحها عملاؤك، ونعرض لك كم مرة تذكرك.",
      "button": "احصل على تقريري المجاني للذكاء الاصطناعي",
      "free": "مجاني. لا حاجة إلى بطاقة."
    },
    "ready": {
      "subject": "تقرير الذكاء الاصطناعي لـ {brand}: ذُكرت في {named} من أصل {answers} من الإجابات",
      "lead": "تقرير الذكاء الاصطناعي لـ {brand} جاهز. طرحنا على {tools} الأسئلة التي يطرحها عملاؤك.",
      "share": "من إجابات الذكاء الاصطناعي ذكرت {brand}: {named} من أصل {answers}",
      "rival": "المنافس الذي ذكره الذكاء الاصطناعي أكثر من غيره، في {count} من أصل {answers} من الإجابات",
      "leftOutValue": "{leftOut} من {questions}",
      "leftOut": "أسئلة لم يذكر فيها الذكاء الاصطناعي {brand}",
      "button": "عرض تقريري",
      "footer": "نرسل هذه الرسالة مرة واحدة، عندما يصبح تقريرك الأول جاهزًا."
    },
    "offer": {
      "subject": "اجعل الذكاء الاصطناعي يذكر {brand} في إجابات أكثر",
      "headline": "اجعل الذكاء الاصطناعي يذكر {brand} في إجابات أكثر.",
      "how": "يطرح CiteRank.com أسئلة عملائك على الذكاء الاصطناعي كل يوم، ووكلاؤنا للذكاء الاصطناعي يكتبون صفحات موقعك ويحدّثونها.",
      "found": "وجد تقريرك المجاني {brand} في {named} من أصل {answers} من إجابات الذكاء الاصطناعي.",
      "rival": "الأكثر ذكرًا: {rival}.",
      "pick": "اختر خطة:",
      "planLine": "{plan}، ${price} شهريًا: {does}",
      "does": {
        "lite": "تُطرح أسئلتك على ChatGPT من جديد كل أسبوع.",
        "starter": "تُطرح أسئلتك على ChatGPT وGoogle AI Overviews كل يوم، ووكلاؤنا للذكاء الاصطناعي يكتبون صفحات موقعك ويحدّثونها.",
        "growth": "مزايا Starter نفسها، لعلامات تجارية أكثر وعلى خمس أدوات للذكاء الاصطناعي."
      },
      "button": "اختر خطة"
    }
  },
  "de": {
    "hello": "Hallo {name},",
    "helloNoName": "Hallo,",
    "reply": "Fragen? Antworten Sie auf diese E-Mail.",
    "sign": "Das Team von CiteRank.com",
    "welcome": {
      "subject": "Ihr kostenloser KI-Bericht für {site}",
      "subjectNoSite": "Ihr kostenloser KI-Bericht",
      "lead": "Ihr kostenloser KI-Bericht für {site} dauert etwa drei Minuten.",
      "leadNoSite": "Ihr kostenloser KI-Bericht dauert etwa drei Minuten.",
      "what": "Wir stellen ChatGPT, Gemini und der KI von Google die Fragen Ihrer Käufer und zeigen, wie oft Sie genannt werden.",
      "button": "Meinen kostenlosen KI-Bericht holen",
      "free": "Kostenlos. Keine Karte nötig."
    },
    "ready": {
      "subject": "Ihr KI-Bericht für {brand}: in {named} von {answers} Antworten genannt",
      "lead": "Ihr KI-Bericht für {brand} ist fertig. Wir haben {tools} die Fragen Ihrer Käufer gestellt.",
      "share": "der KI-Antworten nannten {brand}: {named} von {answers}",
      "rival": "Der Mitbewerber, den die KI am häufigsten nannte, in {count} von {answers} Antworten",
      "leftOutValue": "{leftOut} von {questions}",
      "leftOut": "Fragen, bei denen die KI {brand} nicht nannte",
      "button": "Meinen Bericht ansehen",
      "footer": "Wir senden diese E-Mail einmal, wenn Ihr erster Bericht fertig ist."
    },
    "offer": {
      "subject": "Sorgen Sie dafür, dass {brand} in mehr KI-Antworten genannt wird",
      "headline": "Sorgen Sie dafür, dass {brand} in mehr KI-Antworten genannt wird.",
      "how": "CiteRank.com stellt der KI jeden Tag die Fragen Ihrer Käufer, und unsere KI-Agenten schreiben und aktualisieren Seiten für Ihre Website.",
      "found": "Ihr kostenloser Bericht fand {brand} in {named} von {answers} KI-Antworten.",
      "rival": "{rival} wurde am häufigsten genannt.",
      "pick": "Wählen Sie einen Tarif:",
      "planLine": "{plan}, ${price} pro Monat: {does}",
      "does": {
        "lite": "ChatGPT bekommt Ihre Fragen jede Woche erneut gestellt.",
        "starter": "ChatGPT und Google AI Overviews bekommen Ihre Fragen jeden Tag gestellt, und unsere KI-Agenten schreiben und aktualisieren Seiten für Ihre Website.",
        "growth": "dasselbe wie Starter, für mehr Marken und fünf KI-Tools."
      },
      "button": "Tarif wählen"
    }
  },
  "es": {
    "hello": "Hola, {name}:",
    "helloNoName": "Hola:",
    "reply": "¿Alguna duda? Responda a este correo.",
    "sign": "El equipo de CiteRank.com",
    "welcome": {
      "subject": "Su informe de IA gratis para {site}",
      "subjectNoSite": "Su informe de IA gratis",
      "lead": "Su informe de IA gratis para {site} tarda unos tres minutos.",
      "leadNoSite": "Su informe de IA gratis tarda unos tres minutos.",
      "what": "Hacemos a ChatGPT, a Gemini y a la IA de Google las preguntas que hacen sus compradores, y le mostramos cuántas veces le nombran.",
      "button": "Obtener mi informe de IA gratis",
      "free": "Gratis. No hace falta tarjeta."
    },
    "ready": {
      "subject": "Su informe de IA para {brand}: nombrado en {named} de {answers} respuestas",
      "lead": "Su informe de IA para {brand} está listo. Hicimos a {tools} las preguntas que hacen sus compradores.",
      "share": "de las respuestas de IA nombraron a {brand}: {named} de {answers}",
      "rival": "El competidor más nombrado por la IA, en {count} de {answers} respuestas",
      "leftOutValue": "{leftOut} de {questions}",
      "leftOut": "Preguntas en las que la IA no nombró a {brand}",
      "button": "Ver mi informe",
      "footer": "Enviamos este correo una sola vez, cuando su primer informe está listo."
    },
    "offer": {
      "subject": "Consiga que la IA nombre a {brand} en más respuestas",
      "headline": "Consiga que la IA nombre a {brand} en más respuestas.",
      "how": "CiteRank.com hace todos los días a la IA las preguntas de sus compradores, y nuestros agentes de IA escriben y actualizan páginas para su sitio.",
      "found": "Su informe gratis encontró a {brand} en {named} de {answers} respuestas de IA.",
      "rival": "{rival} fue el más nombrado.",
      "pick": "Elija un plan:",
      "planLine": "{plan}, ${price} al mes: {does}",
      "does": {
        "lite": "ChatGPT vuelve a recibir sus preguntas cada semana.",
        "starter": "ChatGPT y Google AI Overviews reciben sus preguntas todos los días, y nuestros agentes de IA escriben y actualizan páginas para su sitio.",
        "growth": "lo mismo que Starter, para más marcas y cinco herramientas de IA."
      },
      "button": "Elegir un plan"
    }
  },
  "fr": {
    "hello": "Bonjour {name},",
    "helloNoName": "Bonjour,",
    "reply": "Des questions ? Répondez à cet e-mail.",
    "sign": "L’équipe CiteRank.com",
    "welcome": {
      "subject": "Votre rapport IA gratuit pour {site}",
      "subjectNoSite": "Votre rapport IA gratuit",
      "lead": "Votre rapport IA gratuit pour {site} prend environ trois minutes.",
      "leadNoSite": "Votre rapport IA gratuit prend environ trois minutes.",
      "what": "Nous posons à ChatGPT, à Gemini et à l’IA de Google les questions que posent vos acheteurs, et nous vous montrons combien de fois ils vous nomment.",
      "button": "Obtenir mon rapport IA gratuit",
      "free": "Gratuit. Sans carte bancaire."
    },
    "ready": {
      "subject": "Votre rapport IA pour {brand} : nommé dans {named} des {answers} réponses",
      "lead": "Votre rapport IA pour {brand} est prêt. Nous avons posé à {tools} les questions que posent vos acheteurs.",
      "share": "des réponses de l’IA ont nommé {brand} : {named} sur {answers}",
      "rival": "Le concurrent le plus nommé par l’IA, dans {count} des {answers} réponses",
      "leftOutValue": "{leftOut} sur {questions}",
      "leftOut": "Questions où l’IA n’a pas nommé {brand}",
      "button": "Voir mon rapport",
      "footer": "Nous envoyons cet e-mail une seule fois, quand votre premier rapport est prêt."
    },
    "offer": {
      "subject": "Obtenez plus de réponses de l’IA qui nomment {brand}",
      "headline": "Obtenez plus de réponses de l’IA qui nomment {brand}.",
      "how": "CiteRank.com pose chaque jour à l’IA les questions de vos acheteurs, et nos agents IA rédigent et mettent à jour des pages pour votre site.",
      "found": "Votre rapport gratuit a trouvé {brand} dans {named} des {answers} réponses de l’IA.",
      "rival": "{rival} a été le plus nommé.",
      "pick": "Choisissez un forfait :",
      "planLine": "{plan}, ${price} par mois : {does}",
      "does": {
        "lite": "ChatGPT reçoit de nouveau vos questions chaque semaine.",
        "starter": "ChatGPT et Google AI Overviews reçoivent vos questions chaque jour, et nos agents IA rédigent et mettent à jour des pages pour votre site.",
        "growth": "la même chose que Starter, pour plus de marques et cinq outils d’IA."
      },
      "button": "Choisir un forfait"
    }
  },
  "it": {
    "hello": "Ciao {name},",
    "helloNoName": "Ciao,",
    "reply": "Hai domande? Rispondi a questa email.",
    "sign": "Il team di CiteRank.com",
    "welcome": {
      "subject": "Il tuo report IA gratuito per {site}",
      "subjectNoSite": "Il tuo report IA gratuito",
      "lead": "Il tuo report IA gratuito per {site} richiede circa tre minuti.",
      "leadNoSite": "Il tuo report IA gratuito richiede circa tre minuti.",
      "what": "Facciamo a ChatGPT, a Gemini e all’IA di Google le domande che fanno i tuoi clienti, e ti mostriamo quante volte ti nominano.",
      "button": "Ottieni il mio report IA gratuito",
      "free": "Gratis. Non serve la carta."
    },
    "ready": {
      "subject": "Il tuo report IA per {brand}: nominato in {named} delle {answers} risposte",
      "lead": "Il tuo report IA per {brand} è pronto. Abbiamo fatto a {tools} le domande che fanno i tuoi clienti.",
      "share": "delle risposte dell’IA ha nominato {brand}: {named} su {answers}",
      "rival": "Il concorrente più nominato dall’IA, in {count} delle {answers} risposte",
      "leftOutValue": "{leftOut} su {questions}",
      "leftOut": "Domande in cui l’IA non ha nominato {brand}",
      "button": "Vedi il mio report",
      "footer": "Inviamo questa email una sola volta, quando il tuo primo report è pronto."
    },
    "offer": {
      "subject": "Fai nominare {brand} in più risposte dell’IA",
      "headline": "Fai nominare {brand} in più risposte dell’IA.",
      "how": "CiteRank.com fa ogni giorno all’IA le domande dei tuoi clienti, e i nostri agenti IA scrivono e aggiornano pagine per il tuo sito.",
      "found": "Il tuo report gratuito ha trovato {brand} in {named} delle {answers} risposte dell’IA.",
      "rival": "{rival} è stato il più nominato.",
      "pick": "Scegli un piano:",
      "planLine": "{plan}, ${price} al mese: {does}",
      "does": {
        "lite": "ChatGPT riceve di nuovo le tue domande ogni settimana.",
        "starter": "ChatGPT e Google AI Overviews ricevono le tue domande ogni giorno, e i nostri agenti IA scrivono e aggiornano pagine per il tuo sito.",
        "growth": "lo stesso di Starter, per più brand e cinque strumenti di IA."
      },
      "button": "Scegli un piano"
    }
  },
  "ja": {
    "hello": "{name}さん、こんにちは。",
    "helloNoName": "こんにちは。",
    "reply": "ご質問があれば、このメールに返信してください。",
    "sign": "CiteRank.comチーム",
    "welcome": {
      "subject": "{site}の無料AIレポート",
      "subjectNoSite": "あなたの無料AIレポート",
      "lead": "{site}の無料AIレポートは、約3分でできあがります。",
      "leadNoSite": "あなたの無料AIレポートは、約3分でできあがります。",
      "what": "購入者がする質問をChatGPT、Gemini、GoogleのAIに尋ね、あなたの名前が挙がる回数をお見せします。",
      "button": "無料AIレポートを受け取る",
      "free": "無料です。カードは不要です。"
    },
    "ready": {
      "subject": "{brand}のAIレポート：回答{answers}件中{named}件で名前が挙がりました",
      "lead": "{brand}のAIレポートができました。購入者がする質問を{tools}に尋ねました。",
      "share": "AIの回答のうち、{brand}の名前が挙がった割合：{answers}件中{named}件",
      "rival": "AIが最も多く名前を挙げた競合（回答{answers}件中{count}件）",
      "leftOutValue": "{questions}件中{leftOut}件",
      "leftOut": "AIが{brand}の名前を挙げなかった質問",
      "button": "レポートを見る",
      "footer": "このメールは、最初のレポートができたときに1回だけお送りします。"
    },
    "offer": {
      "subject": "もっと多くのAIの回答で{brand}の名前が挙がるようにしましょう",
      "headline": "もっと多くのAIの回答で{brand}の名前が挙がるようにしましょう。",
      "how": "CiteRank.comは購入者の質問を毎日AIに尋ね、AIエージェントがサイトのページを作成・更新します。",
      "found": "無料レポートでは、AIの回答{answers}件中{named}件で{brand}の名前が挙がりました。",
      "rival": "最も多く名前が挙がったのは{rival}です。",
      "pick": "プランをお選びください：",
      "planLine": "{plan}（月額${price}）：{does}",
      "does": {
        "lite": "毎週、ChatGPTにあなたの質問をあらためて尋ねます。",
        "starter": "ChatGPTとGoogle AI Overviewsに毎日質問し、AIエージェントがサイトのページを作成・更新します。",
        "growth": "Starterと同じ内容を、より多くのブランドと5つのAIツールで。"
      },
      "button": "プランを選択"
    }
  },
  "ko": {
    "hello": "안녕하세요, {name}님.",
    "helloNoName": "안녕하세요.",
    "reply": "궁금한 점이 있으신가요? 이 이메일에 답장해 주세요.",
    "sign": "CiteRank.com 팀",
    "welcome": {
      "subject": "{site}의 무료 AI 보고서",
      "subjectNoSite": "귀사의 무료 AI 보고서",
      "lead": "{site}의 무료 AI 보고서는 약 3분이 걸립니다.",
      "leadNoSite": "귀사의 무료 AI 보고서는 약 3분이 걸립니다.",
      "what": "구매자가 묻는 질문을 ChatGPT, Gemini, Google의 AI에 묻고, 귀사를 얼마나 자주 언급하는지 보여 드립니다.",
      "button": "내 무료 AI 보고서 받기",
      "free": "무료입니다. 카드는 필요 없습니다."
    },
    "ready": {
      "subject": "{brand}의 AI 보고서: 답변 {answers}개 중 {named}개에서 언급됨",
      "lead": "{brand}의 AI 보고서가 준비되었습니다. 구매자가 묻는 질문을 {tools}에 물었습니다.",
      "share": "AI 답변 중 {brand} 언급 비율: {answers}개 중 {named}개",
      "rival": "AI가 가장 많이 언급한 경쟁사 (답변 {answers}개 중 {count}개)",
      "leftOutValue": "{questions}개 중 {leftOut}개",
      "leftOut": "AI가 {brand} 이름을 언급하지 않은 질문",
      "button": "내 보고서 보기",
      "footer": "이 이메일은 첫 보고서가 준비되었을 때 한 번만 보내 드립니다."
    },
    "offer": {
      "subject": "더 많은 AI 답변에 {brand} 이름을 올리세요",
      "headline": "더 많은 AI 답변에 {brand} 이름을 올리세요.",
      "how": "CiteRank.com은 구매자의 질문을 매일 AI에 묻고, AI 에이전트가 사이트 페이지를 작성하고 업데이트합니다.",
      "found": "무료 보고서에서는 AI 답변 {answers}개 중 {named}개에서 {brand} 이름이 언급되었습니다.",
      "rival": "가장 많이 언급된 브랜드는 {rival}입니다.",
      "pick": "플랜을 선택하세요:",
      "planLine": "{plan}, 월 ${price}: {does}",
      "does": {
        "lite": "매주 ChatGPT에 귀사의 질문을 다시 묻습니다.",
        "starter": "매일 ChatGPT와 Google AI Overviews에 묻고, AI 에이전트가 사이트 페이지를 작성하고 업데이트합니다.",
        "growth": "Starter와 동일한 기능을 더 많은 브랜드와 AI 도구 5개에서 제공합니다."
      },
      "button": "플랜 선택하기"
    }
  },
  "nl": {
    "hello": "Hallo {name},",
    "helloNoName": "Hallo,",
    "reply": "Vragen? Beantwoord deze e-mail.",
    "sign": "Het team van CiteRank.com",
    "welcome": {
      "subject": "Uw gratis AI-rapport voor {site}",
      "subjectNoSite": "Uw gratis AI-rapport",
      "lead": "Uw gratis AI-rapport voor {site} duurt ongeveer drie minuten.",
      "leadNoSite": "Uw gratis AI-rapport duurt ongeveer drie minuten.",
      "what": "We stellen de vragen van uw kopers aan ChatGPT, Gemini en de AI van Google en laten zien hoe vaak ze u noemen.",
      "button": "Mijn gratis AI-rapport ophalen",
      "free": "Gratis. Geen kaart nodig."
    },
    "ready": {
      "subject": "Uw AI-rapport voor {brand}: genoemd in {named} van {answers} antwoorden",
      "lead": "Uw AI-rapport voor {brand} is klaar. We hebben de vragen van uw kopers gesteld aan {tools}.",
      "share": "van de AI-antwoorden noemde {brand}: {named} van {answers}",
      "rival": "De concurrent die AI het vaakst noemde, in {count} van {answers} antwoorden",
      "leftOutValue": "{leftOut} van {questions}",
      "leftOut": "Vragen waarbij AI {brand} niet noemde",
      "button": "Mijn rapport bekijken",
      "footer": "We sturen dit één keer, wanneer uw eerste rapport klaar is."
    },
    "offer": {
      "subject": "Zorg dat {brand} in meer AI-antwoorden wordt genoemd",
      "headline": "Zorg dat {brand} in meer AI-antwoorden wordt genoemd.",
      "how": "CiteRank.com stelt elke dag de vragen van uw kopers aan AI, en onze AI-agents schrijven en actualiseren pagina’s voor uw site.",
      "found": "Uw gratis rapport vond {brand} in {named} van {answers} AI-antwoorden.",
      "rival": "{rival} werd het vaakst genoemd.",
      "pick": "Kies een abonnement:",
      "planLine": "{plan}, ${price} per maand: {does}",
      "does": {
        "lite": "ChatGPT krijgt uw vragen elke week opnieuw.",
        "starter": "ChatGPT en Google AI Overviews krijgen uw vragen elke dag, en onze AI-agents schrijven en actualiseren pagina’s voor uw site.",
        "growth": "hetzelfde als Starter, voor meer merken en vijf AI-tools."
      },
      "button": "Kies een abonnement"
    }
  },
  "pl": {
    "hello": "Cześć {name},",
    "helloNoName": "Cześć,",
    "reply": "Masz pytania? Odpowiedz na ten e-mail.",
    "sign": "Zespół CiteRank.com",
    "welcome": {
      "subject": "Twój bezpłatny raport AI dla {site}",
      "subjectNoSite": "Twój bezpłatny raport AI",
      "lead": "Twój bezpłatny raport AI dla {site} zajmuje około trzech minut.",
      "leadNoSite": "Twój bezpłatny raport AI zajmuje około trzech minut.",
      "what": "Pytamy ChatGPT, Gemini i AI od Google o to, o co pytają Twoi klienci, i pokazujemy, jak często Cię wymieniają.",
      "button": "Odbierz mój bezpłatny raport AI",
      "free": "Bezpłatnie. Bez karty."
    },
    "ready": {
      "subject": "Twój raport AI dla marki {brand}: wymieniona w {named} z {answers} odpowiedzi",
      "lead": "Twój raport AI dla marki {brand} jest gotowy. Pytania Twoich klientów zadaliśmy w {tools}.",
      "share": "odpowiedzi AI wymieniło markę {brand}: {named} z {answers}",
      "rival": "Konkurent najczęściej wymieniany przez AI, w {count} z {answers} odpowiedzi",
      "leftOutValue": "{leftOut} z {questions}",
      "leftOut": "Pytania, w których AI nie wymieniło marki {brand}",
      "button": "Zobacz mój raport",
      "footer": "Tę wiadomość wysyłamy raz, gdy Twój pierwszy raport jest gotowy."
    },
    "offer": {
      "subject": "Spraw, aby więcej odpowiedzi AI wymieniało markę {brand}",
      "headline": "Spraw, aby więcej odpowiedzi AI wymieniało markę {brand}.",
      "how": "CiteRank.com codziennie zadaje AI pytania Twoich klientów, a nasi agenci AI piszą i aktualizują strony Twojej witryny.",
      "found": "Twój bezpłatny raport znalazł markę {brand} w {named} z {answers} odpowiedzi AI.",
      "rival": "Najczęściej wymieniano markę {rival}.",
      "pick": "Wybierz plan:",
      "planLine": "{plan}, ${price} miesięcznie: {does}",
      "does": {
        "lite": "ChatGPT dostaje Twoje pytania ponownie co tydzień.",
        "starter": "ChatGPT i Google AI Overviews dostają Twoje pytania codziennie, a nasi agenci AI piszą i aktualizują strony Twojej witryny.",
        "growth": "to samo co w planie Starter, dla większej liczby marek i pięciu narzędzi AI."
      },
      "button": "Wybierz plan"
    }
  },
  "pt-BR": {
    "hello": "Olá, {name},",
    "helloNoName": "Olá,",
    "reply": "Dúvidas? Responda a este e-mail.",
    "sign": "A equipe do CiteRank.com",
    "welcome": {
      "subject": "Seu relatório de IA grátis para {site}",
      "subjectNoSite": "Seu relatório de IA grátis",
      "lead": "Seu relatório de IA grátis para {site} leva cerca de três minutos.",
      "leadNoSite": "Seu relatório de IA grátis leva cerca de três minutos.",
      "what": "Fazemos ao ChatGPT, ao Gemini e à IA do Google as perguntas que seus compradores fazem, e mostramos quantas vezes eles mencionam você.",
      "button": "Obter meu relatório de IA grátis",
      "free": "Grátis. Não precisa de cartão."
    },
    "ready": {
      "subject": "Seu relatório de IA para {brand}: mencionado em {named} de {answers} respostas",
      "lead": "Seu relatório de IA para {brand} está pronto. Fizemos ao {tools} as perguntas que seus compradores fazem.",
      "share": "das respostas de IA mencionaram {brand}: {named} de {answers}",
      "rival": "O concorrente mais mencionado pela IA, em {count} de {answers} respostas",
      "leftOutValue": "{leftOut} de {questions}",
      "leftOut": "Perguntas em que a IA não mencionou {brand}",
      "button": "Ver meu relatório",
      "footer": "Enviamos este e-mail uma única vez, quando seu primeiro relatório fica pronto."
    },
    "offer": {
      "subject": "Faça a IA mencionar {brand} em mais respostas",
      "headline": "Faça a IA mencionar {brand} em mais respostas.",
      "how": "O CiteRank.com faz à IA, todos os dias, as perguntas dos seus compradores, e nossos agentes de IA escrevem e atualizam páginas para o seu site.",
      "found": "Seu relatório grátis encontrou {brand} em {named} de {answers} respostas de IA.",
      "rival": "{rival} foi o mais mencionado.",
      "pick": "Escolha um plano:",
      "planLine": "{plan}, ${price} por mês: {does}",
      "does": {
        "lite": "ChatGPT recebe suas perguntas de novo toda semana.",
        "starter": "ChatGPT e Google AI Overviews recebem suas perguntas todos os dias, e nossos agentes de IA escrevem e atualizam páginas para o seu site.",
        "growth": "o mesmo que o Starter, para mais marcas e cinco ferramentas de IA."
      },
      "button": "Escolher um plano"
    }
  },
  "tr": {
    "hello": "Merhaba {name},",
    "helloNoName": "Merhaba,",
    "reply": "Sorunuz mu var? Bu e-postayı yanıtlayın.",
    "sign": "CiteRank.com ekibi",
    "welcome": {
      "subject": "{site} için ücretsiz yapay zekâ raporunuz",
      "subjectNoSite": "Ücretsiz yapay zekâ raporunuz",
      "lead": "{site} için ücretsiz yapay zekâ raporunuz yaklaşık üç dakika sürer.",
      "leadNoSite": "Ücretsiz yapay zekâ raporunuz yaklaşık üç dakika sürer.",
      "what": "ChatGPT, Gemini ve Google’ın yapay zekâsına alıcılarınızın sorduğu soruları sorar, adınızı ne kadar sık andıklarını gösteririz.",
      "button": "Ücretsiz yapay zekâ raporumu al",
      "free": "Ücretsiz. Kart gerekmez."
    },
    "ready": {
      "subject": "{brand} için yapay zekâ raporunuz: {answers} yanıtın {named} tanesinde adı geçti",
      "lead": "{brand} için yapay zekâ raporunuz hazır. Alıcılarınızın sorduğu soruları yapay zekâya sorduk: {tools}.",
      "share": "{brand} adının geçtiği yapay zekâ yanıtları: {answers} yanıttan {named} tanesi",
      "rival": "Yapay zekânın adını en çok andığı rakip, {answers} yanıtın {count} tanesinde",
      "leftOutValue": "{leftOut} / {questions}",
      "leftOut": "Yapay zekânın {brand} adını anmadığı sorular",
      "button": "Raporumu gör",
      "footer": "Bu e-postayı bir kez, ilk raporunuz hazır olduğunda göndeririz."
    },
    "offer": {
      "subject": "{brand} adının daha fazla yapay zekâ yanıtında geçmesini sağlayın",
      "headline": "{brand} adının daha fazla yapay zekâ yanıtında geçmesini sağlayın.",
      "how": "CiteRank.com, alıcılarınızın sorularını her gün yapay zekâya sorar; yapay zekâ ajanlarımız da siteniz için sayfalar yazar ve günceller.",
      "found": "Ücretsiz raporunuz, {brand} adını {answers} yapay zekâ yanıtının {named} tanesinde buldu.",
      "rival": "En çok {rival} adı geçti.",
      "pick": "Bir plan seçin:",
      "planLine": "{plan}, ayda ${price}: {does}",
      "does": {
        "lite": "ChatGPT’ye sorularınız her hafta yeniden sorulur.",
        "starter": "ChatGPT ve Google AI Overviews’a sorularınız her gün sorulur; yapay zekâ ajanlarımız da siteniz için sayfalar yazar ve günceller.",
        "growth": "Starter ile aynısı, daha fazla marka ve beş yapay zekâ aracı için."
      },
      "button": "Bir plan seçin"
    }
  },
  "zh-CN": {
    "hello": "{name}，您好！",
    "helloNoName": "您好！",
    "reply": "有疑问？请回复这封邮件。",
    "sign": "CiteRank.com 团队",
    "welcome": {
      "subject": "{site} 的免费 AI 报告",
      "subjectNoSite": "您的免费 AI 报告",
      "lead": "{site} 的免费 AI 报告大约需要三分钟。",
      "leadNoSite": "您的免费 AI 报告大约需要三分钟。",
      "what": "我们会向 ChatGPT、Gemini 和 Google 的 AI 询问您的买家会问的问题，并显示它们提到您的次数。",
      "button": "获取我的免费 AI 报告",
      "free": "免费。无需银行卡。"
    },
    "ready": {
      "subject": "{brand} 的 AI 报告：{answers} 个回答中有 {named} 个提到了您",
      "lead": "{brand} 的 AI 报告已准备好。我们向 {tools} 询问了您的买家会问的问题。",
      "share": "AI 回答中提到 {brand} 的比例：{answers} 个回答中有 {named} 个",
      "rival": "AI 提到最多的竞争对手（{answers} 个回答中有 {count} 个提到）",
      "leftOutValue": "{leftOut}/{questions}",
      "leftOut": "AI 没有提到 {brand} 的问题",
      "button": "查看我的报告",
      "footer": "我们只在您的首份报告准备好时发送一次此邮件。"
    },
    "offer": {
      "subject": "让 {brand} 在更多 AI 回答中被提到",
      "headline": "让 {brand} 在更多 AI 回答中被提到。",
      "how": "CiteRank.com 每天向 AI 询问您的买家会问的问题，我们的 AI 智能体会为您的网站撰写并更新页面。",
      "found": "您的免费报告发现，在 {answers} 个 AI 回答中有 {named} 个提到了 {brand}。",
      "rival": "被提到最多的是 {rival}。",
      "pick": "选择方案：",
      "planLine": "{plan}，每月 ${price}：{does}",
      "does": {
        "lite": "每周再次向 ChatGPT 询问您的问题。",
        "starter": "每天向 ChatGPT 和 Google AI Overviews 提问，我们的 AI 智能体会为您的网站撰写并更新页面。",
        "growth": "功能与 Starter 相同，支持更多品牌和 5 个 AI 工具。"
      },
      "button": "选择方案"
    }
  }
};

/** The app's language for a code such as `nl`, `pt` or `zh-cn`; null when the app does not have it. */
export function emailLocaleOf(code: string | null | undefined): EmailLocale | null {
  const wanted = (code ?? '').trim().toLowerCase();
  if (!wanted) return null;
  const locales = Object.keys(EMAIL_WORDS);
  return (
    locales.find((locale) => locale.toLowerCase() === wanted) ??
    locales.find((locale) => locale.toLowerCase().split('-')[0] === wanted.split('-')[0]) ??
    null
  );
}

/** The first of the languages given that the app has, English when none is. */
export function pickEmailLocale(...codes: (string | null | undefined)[]): EmailLocale {
  for (const code of codes) {
    const locale = emailLocaleOf(code);
    if (locale) return locale;
  }
  return 'en';
}

export function emailWords(locale: string | null | undefined): EmailWords {
  return EMAIL_WORDS[emailLocaleOf(locale) ?? 'en'];
}

/** A text with its blanks filled; a blank with no value stays empty. */
export function fill(text: string, values: Record<string, string | number> = {}): string {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? ''));
}

/** Right-to-left languages, whose e-mails are set from the right. */
export const isRtl = (locale: string | null | undefined) => emailLocaleOf(locale) === 'ar';
