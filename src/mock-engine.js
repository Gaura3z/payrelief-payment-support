/* Razor-Relief AI
   Team Hexforce | No-API multilingual mock engine
   Plain JavaScript only. No network calls. No API keys.
*/

"use strict";

const LANG_TEXT = {
  en: {
    botName: "Razor-Relief AI",
    greetingTitle: "Hi, I am Razor-Relief.",
    greetingBody: "Choose your language. I will route your payment issue and create a support-ready case file.",
    chooseIssue: "Choose your issue",
    changeLanguage: "Change language",
    placeholder: "Type your payment issue...",
    send: "Send",
    thinking: "Checking the best path...",
    redirected: "Redirecting you to the AI chatbot...",
    pathsReady: "Refund, UPI, card, fraud, merchant and subscription paths are ready.",
    emailTitle: "Level 3 Nodal Officer",
    copied: "Copied.",
    copyFallback: "Select the text and press Ctrl+C.",
    confidence: "confidence",
    noApi: "No API call made.",
    caseFileEyebrow: "AI Case File",
    caseFileTitle: "Support-ready summary",
    copyCase: "Copy Case",
    caseCopied: "Case file copied.",
    role: "Role",
    timeline: "Timeline",
    proof: "Proof checklist",
    nextAction: "Next action",
    supportSummary: "Support summary"
  },
  hi: {
    botName: "Razor-Relief AI",
    greetingTitle: "नमस्ते, मैं Razor-Relief हूँ।",
    greetingBody: "भाषा चुनिए। मैं आपकी पेमेंट समस्या को सही रास्ते पर ले जाऊँगा और सपोर्ट के लिए केस फाइल बनाऊँगा।",
    chooseIssue: "अपनी समस्या चुनिए",
    changeLanguage: "भाषा बदलें",
    placeholder: "अपनी पेमेंट समस्या लिखिए...",
    send: "भेजें",
    thinking: "सही समाधान खोज रहा हूँ...",
    redirected: "आपको AI चैटबॉट पर ले जा रहा हूँ...",
    pathsReady: "रिफंड, UPI, कार्ड, फ्रॉड, मर्चेंट और सब्सक्रिप्शन विकल्प तैयार हैं।",
    emailTitle: "लेवल 3 नोडल अधिकारी",
    copied: "कॉपी हो गया।",
    copyFallback: "टेक्स्ट चुनकर Ctrl+C दबाएँ।",
    confidence: "विश्वसनीयता",
    noApi: "कोई API कॉल नहीं किया गया।",
    caseFileEyebrow: "AI केस फाइल",
    caseFileTitle: "सपोर्ट के लिए तैयार सारांश",
    copyCase: "केस कॉपी करें",
    caseCopied: "केस फाइल कॉपी हो गई।",
    role: "भूमिका",
    timeline: "समय-सीमा",
    proof: "जरूरी प्रमाण",
    nextAction: "अगला कदम",
    supportSummary: "सपोर्ट सारांश"
  },
  mr: {
    botName: "Razor-Relief AI",
    greetingTitle: "नमस्कार, मी Razor-Relief आहे.",
    greetingBody: "भाषा निवडा. मी तुमची पेमेंट समस्या योग्य मार्गाने सोडवायला मदत करेन आणि सपोर्टसाठी केस फाइल तयार करेन.",
    chooseIssue: "तुमची समस्या निवडा",
    changeLanguage: "भाषा बदला",
    placeholder: "तुमची पेमेंट समस्या लिहा...",
    send: "पाठवा",
    thinking: "योग्य उपाय शोधत आहे...",
    redirected: "तुम्हाला AI चॅटबॉटकडे नेत आहे...",
    pathsReady: "रिफंड, UPI, कार्ड, फसवणूक, व्यापारी आणि सबस्क्रिप्शन पर्याय तयार आहेत.",
    emailTitle: "लेव्हल 3 नोडल अधिकारी",
    copied: "कॉपी झाले.",
    copyFallback: "मजकूर निवडून Ctrl+C दाबा.",
    confidence: "विश्वासार्हता",
    noApi: "कोणताही API कॉल केलेला नाही.",
    caseFileEyebrow: "AI केस फाइल",
    caseFileTitle: "सपोर्टसाठी तयार सारांश",
    copyCase: "केस कॉपी करा",
    caseCopied: "केस फाइल कॉपी झाली.",
    role: "भूमिका",
    timeline: "वेळापत्रक",
    proof: "आवश्यक पुरावे",
    nextAction: "पुढील कृती",
    supportSummary: "सपोर्ट सारांश"
  }
};

const COMMON_PROOF = {
  customer: {
    en: ["Payment ID", "UTR or bank reference", "Amount and date", "Order ID", "Bank debit screenshot"],
    hi: ["पेमेंट आईडी", "यूटीआर या बैंक रेफरेंस", "राशि और तारीख", "ऑर्डर आईडी", "बैंक डेबिट स्क्रीनशॉट"],
    mr: ["पेमेंट आयडी", "UTR किंवा बँक रेफरन्स", "रक्कम आणि तारीख", "ऑर्डर आयडी", "बँक डेबिट स्क्रीनशॉट"]
  },
  merchant: {
    en: ["Settlement ID", "UTR if generated", "Payment ID", "Dashboard screenshot", "KYC/on-hold reason"],
    hi: ["सेटलमेंट आईडी", "यूटीआर अगर बना हो", "पेमेंट आईडी", "डैशबोर्ड स्क्रीनशॉट", "KYC/on-hold कारण"],
    mr: ["सेटलमेंट आयडी", "UTR तयार झाला असल्यास", "पेमेंट आयडी", "डॅशबोर्ड स्क्रीनशॉट", "KYC/on-hold कारण"]
  }
};

const SCENARIOS = [
  {
    id: "refund",
    role: "customer",
    badge: "Refund",
    accent: "yellow",
    canEscalate: true,
    keywords: ["refund", "refunded", "money back", "return money", "cashback", "reversal", "paisa wapas", "paise wapas", "refund nahi", "refund aaya nahi", "रिफंड", "नहीं मिला", "पैसा वापस", "पैसे वापस", "परत", "मिळालेला नाही", "मिळाला नाही", "रिफंड मिळाला"],
    labels: {
      en: "Refund not received",
      hi: "रिफंड नहीं मिला",
      mr: "रिफंड मिळाला नाही"
    },
    prompt: {
      en: "My refund is stuck and I have not received my money back",
      hi: "मेरा रिफंड अभी तक नहीं मिला है",
      mr: "माझा रिफंड अजून मिळालेला नाही"
    },
    response: {
      en: {
        title: "Refund delay",
        summary: "Normal refund credit usually takes 5-7 business days. Some bank rails can take longer.",
        steps: ["Check refund initiated date and Payment ID.", "Search bank statement for Razorpay, refund, reversal, or merchant name.", "If 7 business days are crossed, generate the escalation email."],
        timeline: "Wait 5-7 business days, then escalate with the proof set.",
        nextAction: "Generate escalation email",
        supportSummary: "My refund has not been credited yet. Payment ID: [pay_xxx], amount: Rs [amount], payment date: [date], refund date: [date]. Please confirm bank reference/ARN/UTR and final credit status."
      },
      hi: {
        title: "रिफंड में देरी",
        summary: "सामान्य रिफंड बैंक खाते में आने में आमतौर पर 5-7 कार्य दिवस ले सकता है।",
        steps: ["रिफंड शुरू होने की तारीख और पेमेंट आईडी जाँचें।", "बैंक स्टेटमेंट में Razorpay, refund, reversal या मर्चेंट का नाम खोजें।", "अगर 7 कार्य दिवस पूरे हो चुके हैं, तो एस्केलेशन ईमेल तैयार करें।"],
        timeline: "5-7 कार्य दिवस प्रतीक्षा करें, फिर प्रमाणों के साथ एस्केलेट करें।",
        nextAction: "एस्केलेशन ईमेल बनाएँ",
        supportSummary: "मेरा रिफंड अभी तक क्रेडिट नहीं हुआ है। पेमेंट आईडी: [pay_xxx], राशि: Rs [amount], पेमेंट तारीख: [date], रिफंड तारीख: [date]। कृपया बैंक रेफरेंस/ARN/UTR और अंतिम क्रेडिट स्थिति बताएं।"
      },
      mr: {
        title: "रिफंडमध्ये विलंब",
        summary: "सामान्य रिफंड बँक खात्यात येण्यासाठी साधारणपणे 5-7 कामकाजाचे दिवस लागू शकतात.",
        steps: ["रिफंड सुरू झाल्याची तारीख आणि पेमेंट आयडी तपासा.", "बँक स्टेटमेंटमध्ये Razorpay, refund, reversal किंवा व्यापाऱ्याचे नाव शोधा.", "7 कामकाजाचे दिवस पूर्ण झाले असतील, तर एस्केलेशन ईमेल तयार करा."],
        timeline: "5-7 कामकाजाचे दिवस प्रतीक्षा करा, नंतर पुराव्यांसह एस्केलेट करा.",
        nextAction: "एस्केलेशन ईमेल तयार करा",
        supportSummary: "माझा रिफंड अजून क्रेडिट झालेला नाही. पेमेंट आयडी: [pay_xxx], रक्कम: Rs [amount], पेमेंट तारीख: [date], रिफंड तारीख: [date]. कृपया बँक रेफरन्स/ARN/UTR आणि अंतिम क्रेडिट स्थिती कळवा."
      }
    }
  },
  {
    id: "failed",
    role: "customer",
    badge: "Failed",
    accent: "cyan",
    canEscalate: false,
    keywords: ["failed", "stuck", "pending", "timeout", "debited", "deducted", "order not", "not confirmed", "paisa kat gaya", "paise kat gaye", "order nahi", "amount cut", "paise katle", "order milala nahi", "पैसा कट", "पैसा कट गया", "पैसे कट", "पैसे कटले", "ऑर्डर नहीं", "कन्फर्म नहीं", "कन्फर्म झाला नाही", "ऑर्डर मिळाला नाही", "अडकले"],
    labels: {
      en: "Money debited, order failed",
      hi: "पैसा कटा, ऑर्डर नहीं मिला",
      mr: "पैसे कटले, ऑर्डर मिळाला नाही"
    },
    prompt: {
      en: "Amount debited but order not confirmed",
      hi: "पैसा कट गया लेकिन ऑर्डर कन्फर्म नहीं हुआ",
      mr: "पैसे कटले पण ऑर्डर कन्फर्म झाला नाही"
    },
    response: {
      en: {
        title: "UPI handoff timeout",
        summary: "Bank debit happened, but merchant confirmation did not finish.",
        steps: ["Do not retry immediately from the same bank app.", "Save screenshot of debit, UTR, and failed order page.", "Wait 24-48 hours for auto-reversal, then contact merchant if needed."],
        timeline: "Wait 24-48 hours for auto-reversal before repeating payment.",
        nextAction: "Track reversal and share proof with merchant",
        supportSummary: "Amount was debited but order was not confirmed. UTR: [UTR], amount: Rs [amount], time: [time]. Please confirm whether the payment was captured or initiate reversal/refund."
      },
      hi: {
        title: "UPI हैंडऑफ टाइमआउट",
        summary: "बैंक से पैसा कट गया, लेकिन मर्चेंट की पुष्टि पूरी नहीं हुई।",
        steps: ["उसी बैंक ऐप से तुरंत दोबारा पेमेंट न करें।", "डेबिट स्क्रीनशॉट, UTR और फेल्ड ऑर्डर पेज सुरक्षित रखें।", "24-48 घंटे ऑटो-रिवर्सल के लिए प्रतीक्षा करें, फिर जरूरत हो तो मर्चेंट से संपर्क करें।"],
        timeline: "दोबारा पेमेंट करने से पहले 24-48 घंटे ऑटो-रिवर्सल की प्रतीक्षा करें।",
        nextAction: "रिवर्सल ट्रैक करें और मर्चेंट को प्रमाण भेजें",
        supportSummary: "राशि कट गई है, लेकिन ऑर्डर कन्फर्म नहीं हुआ। UTR: [UTR], राशि: Rs [amount], समय: [time]। कृपया बताएं कि पेमेंट कैप्चर हुआ है या रिवर्सल/रिफंड शुरू करें।"
      },
      mr: {
        title: "UPI हँडऑफ टाइमआउट",
        summary: "बँकेतून पैसे कटले, पण व्यापाऱ्याकडील पुष्टी पूर्ण झाली नाही.",
        steps: ["त्याच बँक अॅपमधून लगेच पुन्हा पेमेंट करू नका.", "डेबिट स्क्रीनशॉट, UTR आणि फेल्ड ऑर्डर पेज जतन करा.", "24-48 तास ऑटो-रिव्हर्सलची प्रतीक्षा करा, मग गरज असल्यास व्यापाऱ्याशी संपर्क करा."],
        timeline: "पुन्हा पेमेंट करण्यापूर्वी 24-48 तास ऑटो-रिव्हर्सलची प्रतीक्षा करा.",
        nextAction: "रिव्हर्सल ट्रॅक करा आणि व्यापाऱ्याला पुरावे पाठवा",
        supportSummary: "रक्कम डेबिट झाली आहे, पण ऑर्डर कन्फर्म झालेला नाही. UTR: [UTR], रक्कम: Rs [amount], वेळ: [time]. कृपया पेमेंट कॅप्चर झाले आहे का ते कळवा किंवा रिव्हर्सल/रिफंड सुरू करा."
      }
    }
  },
  {
    id: "upi",
    role: "customer",
    badge: "UPI",
    accent: "cyan",
    canEscalate: false,
    keywords: ["upi", "gpay", "google pay", "phonepe", "paytm", "bhim", "pin", "collect request", "upi app", "psp", "यूपीआई", "पिन", "फोनपे", "पेटीएम"],
    labels: {
      en: "UPI app issue",
      hi: "UPI ऐप समस्या",
      mr: "UPI अॅप समस्या"
    },
    prompt: {
      en: "My UPI payment is not going through",
      hi: "मेरी UPI पेमेंट नहीं हो रही है",
      mr: "माझे UPI पेमेंट होत नाही"
    },
    response: {
      en: {
        title: "UPI app route issue",
        summary: "Usually this is SIM, bank server, or PSP app routing.",
        steps: ["Confirm bank-linked SIM is active in this phone.", "Try another UPI app once, not repeated retries.", "If bank server is down, wait 30-60 minutes."],
        timeline: "Try one controlled retry after 30-60 minutes.",
        nextAction: "Verify SIM, app, and bank server status",
        supportSummary: "UPI payment is not going through. Bank-linked mobile: [yes/no], app: [app], error shown: [error]. Please check PSP/bank server routing."
      },
      hi: {
        title: "UPI ऐप रूट समस्या",
        summary: "अक्सर यह SIM, बैंक सर्वर या UPI ऐप रूटिंग की समस्या होती है।",
        steps: ["बैंक से जुड़ा SIM इसी फोन में सक्रिय है या नहीं, जाँचें।", "एक बार दूसरा UPI ऐप आज़माएँ, बार-बार retry न करें।", "अगर बैंक सर्वर डाउन है, तो 30-60 मिनट प्रतीक्षा करें।"],
        timeline: "30-60 मिनट बाद एक नियंत्रित retry करें।",
        nextAction: "SIM, ऐप और बैंक सर्वर स्थिति जाँचें",
        supportSummary: "UPI पेमेंट नहीं हो रही है। बैंक से जुड़ा मोबाइल: [हाँ/नहीं], ऐप: [app], दिखी हुई त्रुटि: [error]। कृपया PSP/बैंक सर्वर रूटिंग जाँचें।"
      },
      mr: {
        title: "UPI अॅप रूट समस्या",
        summary: "बहुतेक वेळा ही SIM, बँक सर्व्हर किंवा UPI अॅप रूटिंगची समस्या असते.",
        steps: ["बँकेशी जोडलेला SIM याच फोनमध्ये सक्रिय आहे का ते तपासा.", "एकदा दुसरे UPI अॅप वापरून पाहा; वारंवार retry करू नका.", "बँक सर्व्हर बंद असल्यास 30-60 मिनिटे प्रतीक्षा करा."],
        timeline: "30-60 मिनिटांनी एक नियंत्रित retry करा.",
        nextAction: "SIM, अॅप आणि बँक सर्व्हर स्थिती तपासा",
        supportSummary: "UPI पेमेंट होत नाही. बँकेशी जोडलेला मोबाइल: [होय/नाही], अॅप: [app], दिसलेली त्रुटी: [error]. कृपया PSP/बँक सर्व्हर रूटिंग तपासा."
      }
    }
  },
  {
    id: "duplicate",
    role: "customer",
    badge: "Duplicate",
    accent: "pink",
    canEscalate: false,
    keywords: ["duplicate", "twice", "twice for one order", "one order", "debited twice", "double", "2 times", "two times", "do baar", "do baar paisa", "ek order", "double debit", "dobaara", "don vela", "don vela paise", "दो बार", "दो बार पैसा", "एक ऑर्डर", "डबल", "दोन वेळा", "दोन वेळा पैसे", "एका ऑर्डरसाठी", "दुप्पट"],
    labels: {
      en: "Double debit",
      hi: "दो बार पैसा कटा",
      mr: "दोन वेळा पैसे कटले"
    },
    prompt: {
      en: "My account was debited twice for one order",
      hi: "एक ऑर्डर के लिए दो बार पैसा कट गया",
      mr: "एका ऑर्डरसाठी दोन वेळा पैसे कटले"
    },
    response: {
      en: {
        title: "Duplicate debit",
        summary: "One successful charge should map to one order. Extra debit should reverse or refund.",
        steps: ["Collect both UTRs and timestamps.", "Check if merchant created one order or two orders.", "Ask merchant to refund the extra successful payment."],
        timeline: "Ask merchant immediately; if extra debit is pending, wait 24-48 hours.",
        nextAction: "Share both UTRs with merchant support",
        supportSummary: "One order was charged twice. UTR 1: [UTR], UTR 2: [UTR], amount: Rs [amount]. Please map both payments and refund the duplicate charge."
      },
      hi: {
        title: "डुप्लीकेट डेबिट",
        summary: "एक ऑर्डर के लिए एक ही सफल पेमेंट मान्य होती है। अतिरिक्त डेबिट रिवर्स या रिफंड होना चाहिए।",
        steps: ["दोनों UTR और समय नोट करें।", "जाँचें कि मर्चेंट ने एक ऑर्डर बनाया या दो।", "अतिरिक्त सफल पेमेंट के रिफंड के लिए मर्चेंट से कहें।"],
        timeline: "मर्चेंट से तुरंत संपर्क करें; अगर अतिरिक्त डेबिट pending है तो 24-48 घंटे प्रतीक्षा करें।",
        nextAction: "दोनों UTR मर्चेंट सपोर्ट को भेजें",
        supportSummary: "एक ऑर्डर के लिए दो बार पैसा कटा है। UTR 1: [UTR], UTR 2: [UTR], राशि: Rs [amount]। कृपया दोनों पेमेंट मैप करके डुप्लीकेट चार्ज रिफंड करें।"
      },
      mr: {
        title: "डुप्लीकेट डेबिट",
        summary: "एका ऑर्डरसाठी एकच यशस्वी पेमेंट वैध असते. अतिरिक्त डेबिट रिव्हर्स किंवा रिफंड व्हायला हवे.",
        steps: ["दोन्ही UTR आणि वेळ नोंदवा.", "व्यापाऱ्याने एक ऑर्डर तयार केली की दोन, तपासा.", "अतिरिक्त यशस्वी पेमेंटचा रिफंड व्यापाऱ्याकडे मागा."],
        timeline: "व्यापाऱ्याशी लगेच संपर्क करा; अतिरिक्त डेबिट pending असल्यास 24-48 तास प्रतीक्षा करा.",
        nextAction: "दोन्ही UTR व्यापारी सपोर्टला पाठवा",
        supportSummary: "एका ऑर्डरसाठी दोन वेळा पैसे कटले आहेत. UTR 1: [UTR], UTR 2: [UTR], रक्कम: Rs [amount]. कृपया दोन्ही पेमेंट मॅप करून डुप्लीकेट चार्ज रिफंड करा."
      }
    }
  },
  {
    id: "settlement",
    role: "merchant",
    badge: "Settlement",
    accent: "green",
    canEscalate: false,
    keywords: ["settlement", "payout", "merchant", "t+2", "utr", "vendor", "business", "on hold", "settled", "settlement delay", "सेटलमेंट", "पेआउट", "व्यवसाय", "व्यापारी", "उशिरा"],
    labels: {
      en: "Merchant settlement",
      hi: "मर्चेंट सेटलमेंट",
      mr: "व्यापारी सेटलमेंट"
    },
    prompt: {
      en: "My Razorpay settlement is delayed for my business",
      hi: "मेरे व्यापार का सेटलमेंट देर से आ रहा है",
      mr: "माझ्या व्यवसायाचे सेटलमेंट उशिरा येत आहे"
    },
    response: {
      en: {
        title: "T+2 settlement cycle",
        summary: "T is transaction day. Many merchant payouts land around T+2 working days.",
        steps: ["Open Dashboard > Settlements and check status.", "Look for UTR, on-hold reason, or KYC alert.", "If UTR exists, check with bank using that UTR."],
        timeline: "Check T+2 working-day window, then investigate hold/UTR.",
        nextAction: "Check settlement timeline and UTR",
        supportSummary: "Settlement is delayed for merchant account. Settlement ID: [setl_xxx], amount: Rs [amount], expected date: [date]. Please confirm UTR or on-hold reason."
      },
      hi: {
        title: "T+2 सेटलमेंट चक्र",
        summary: "T का अर्थ ट्रांजैक्शन का दिन है। कई मर्चेंट पेआउट T+2 कार्य दिवसों के आसपास आते हैं।",
        steps: ["Dashboard > Settlements में status जाँचें।", "UTR, on-hold कारण या KYC alert देखें।", "अगर UTR मौजूद है, तो उसी UTR से बैंक में जाँच करें।"],
        timeline: "T+2 कार्य-दिवस की सीमा जाँचें, फिर hold/UTR की जाँच करें।",
        nextAction: "सेटलमेंट timeline और UTR देखें",
        supportSummary: "मर्चेंट अकाउंट का सेटलमेंट देर से आ रहा है। सेटलमेंट आईडी: [setl_xxx], राशि: Rs [amount], अपेक्षित तारीख: [date]। कृपया UTR या on-hold कारण बताएं।"
      },
      mr: {
        title: "T+2 सेटलमेंट चक्र",
        summary: "T म्हणजे व्यवहाराचा दिवस. अनेक व्यापारी पेआउट T+2 कामकाजाच्या दिवसांच्या आसपास येतात.",
        steps: ["Dashboard > Settlements मध्ये status तपासा.", "UTR, on-hold कारण किंवा KYC alert पहा.", "UTR असल्यास, त्याच UTR ने बँकेत चौकशी करा."],
        timeline: "T+2 कामकाजाच्या दिवसांची मर्यादा तपासा, नंतर hold/UTR तपासा.",
        nextAction: "सेटलमेंट timeline आणि UTR तपासा",
        supportSummary: "व्यापारी खात्याचे सेटलमेंट उशिरा येत आहे. सेटलमेंट आयडी: [setl_xxx], रक्कम: Rs [amount], अपेक्षित तारीख: [date]. कृपया UTR किंवा on-hold कारण कळवा."
      }
    }
  },
  {
    id: "fraud",
    role: "customer",
    badge: "Fraud",
    accent: "red",
    canEscalate: false,
    keywords: ["fraud", "unauthorized", "unauthorised", "not me", "unknown", "unknown transaction", "scam", "hacked", "otp", "pin share", "maine nahi", "mi nahi", "फ्रॉड", "धोखाधड़ी", "अनधिकृत", "अनजान", "मी केले नाही", "अनोळखी", "फसवणूक"],
    labels: {
      en: "Unknown transaction",
      hi: "अनजान ट्रांजैक्शन",
      mr: "अनोळखी व्यवहार"
    },
    prompt: {
      en: "I see an unknown transaction I did not make",
      hi: "मेरे खाते में अनजान ट्रांजैक्शन दिख रहा है",
      mr: "माझ्या खात्यात अनोळखी व्यवहार दिसत आहे"
    },
    response: {
      en: {
        title: "Unauthorized transaction",
        summary: "Treat this as urgent. First block access, then dispute.",
        steps: ["Block card/UPI/netbanking from bank app or helpline.", "Raise dispute with bank and payment app within 24 hours.", "File cyber complaint if credentials or OTP were shared."],
        timeline: "Act immediately. Report within 24 hours if possible.",
        nextAction: "Block access and raise bank dispute",
        supportSummary: "I did not authorize this transaction. Amount: Rs [amount], time: [time], reference: [UTR/reference]. Please block access and raise an unauthorized transaction dispute."
      },
      hi: {
        title: "अनधिकृत ट्रांजैक्शन",
        summary: "इसे तुरंत जरूरी मामला मानें। पहले access block करें, फिर dispute दर्ज करें।",
        steps: ["बैंक ऐप या हेल्पलाइन से कार्ड/UPI/netbanking block करें।", "24 घंटे के भीतर बैंक और पेमेंट ऐप में dispute दर्ज करें।", "अगर OTP या credentials साझा हुए हैं, तो cyber complaint दर्ज करें।"],
        timeline: "तुरंत कार्रवाई करें। संभव हो तो 24 घंटे के भीतर रिपोर्ट करें।",
        nextAction: "Access block करें और बैंक dispute दर्ज करें",
        supportSummary: "मैंने यह ट्रांजैक्शन अधिकृत नहीं किया है। राशि: Rs [amount], समय: [time], रेफरेंस: [UTR/reference]। कृपया access block करें और unauthorized transaction dispute दर्ज करें।"
      },
      mr: {
        title: "अनधिकृत व्यवहार",
        summary: "हे तातडीचे प्रकरण समजा. प्रथम access block करा, नंतर dispute नोंदवा.",
        steps: ["बँक अॅप किंवा हेल्पलाइनवरून कार्ड/UPI/netbanking block करा.", "24 तासांच्या आत बँक आणि पेमेंट अॅपमध्ये dispute नोंदवा.", "OTP किंवा credentials शेअर झाले असतील, तर cyber complaint नोंदवा."],
        timeline: "ताबडतोब कृती करा. शक्य असल्यास 24 तासांच्या आत रिपोर्ट करा.",
        nextAction: "Access block करा आणि बँक dispute नोंदवा",
        supportSummary: "मी हा व्यवहार अधिकृत केलेला नाही. रक्कम: Rs [amount], वेळ: [time], रेफरन्स: [UTR/reference]. कृपया access block करा आणि unauthorized transaction dispute नोंदवा."
      }
    }
  },
  {
    id: "card",
    role: "customer",
    badge: "Card",
    accent: "orange",
    canEscalate: false,
    keywords: ["card", "declined", "cvv", "visa", "mastercard", "rupay", "credit card", "debit card", "limit", "otp failed", "कार्ड", "डिक्लाइन", "सीवीवी"],
    labels: {
      en: "Card declined",
      hi: "कार्ड डिक्लाइन",
      mr: "कार्ड डिक्लाइन"
    },
    prompt: {
      en: "My card payment was declined",
      hi: "मेरी कार्ड पेमेंट डिक्लाइन हो गई",
      mr: "माझे कार्ड पेमेंट डिक्लाइन झाले"
    },
    response: {
      en: {
        title: "Card decline",
        summary: "Most card declines are limit, 3DS/OTP, or online transaction settings.",
        steps: ["Enable online transactions in bank app.", "Check daily limit and available balance.", "Retry once after 10 minutes or use UPI."],
        timeline: "Fix card settings, then retry once after 10 minutes.",
        nextAction: "Check card controls in bank app",
        supportSummary: "Card payment was declined. Card type: [credit/debit], amount: Rs [amount], error: [error]. Please check online transaction setting, limit, and 3DS/OTP status."
      },
      hi: {
        title: "कार्ड डिक्लाइन",
        summary: "अधिकतर कार्ड डिक्लाइन limit, 3DS/OTP या online transaction setting के कारण होते हैं।",
        steps: ["बैंक ऐप में online transactions enable करें।", "Daily limit और available balance जाँचें।", "10 मिनट बाद एक बार retry करें या UPI इस्तेमाल करें।"],
        timeline: "कार्ड settings ठीक करें, फिर 10 मिनट बाद एक बार retry करें।",
        nextAction: "बैंक ऐप में कार्ड controls जाँचें",
        supportSummary: "कार्ड पेमेंट डिक्लाइन हो गई। कार्ड प्रकार: [credit/debit], राशि: Rs [amount], error: [error]। कृपया online transaction setting, limit और 3DS/OTP status जाँचें।"
      },
      mr: {
        title: "कार्ड डिक्लाइन",
        summary: "बहुतेक कार्ड डिक्लाइन limit, 3DS/OTP किंवा online transaction setting मुळे होतात.",
        steps: ["बँक अॅपमध्ये online transactions enable करा.", "Daily limit आणि available balance तपासा.", "10 मिनिटांनंतर एकदा retry करा किंवा UPI वापरा."],
        timeline: "कार्ड settings ठीक करा, मग 10 मिनिटांनंतर एकदा retry करा.",
        nextAction: "बँक अॅपमध्ये कार्ड controls तपासा",
        supportSummary: "कार्ड पेमेंट डिक्लाइन झाले. कार्ड प्रकार: [credit/debit], रक्कम: Rs [amount], error: [error]. कृपया online transaction setting, limit आणि 3DS/OTP status तपासा."
      }
    }
  },
  {
    id: "autopay",
    role: "customer",
    badge: "AutoPay",
    accent: "violet",
    canEscalate: false,
    keywords: ["subscription", "autopay", "mandate", "nach", "emi", "recurring", "auto debit", "cancel subscription", "सब्सक्रिप्शन", "ऑटोपे", "मैंडेट", "सबस्क्रिप्शन"],
    labels: {
      en: "AutoPay or subscription",
      hi: "AutoPay या सब्सक्रिप्शन",
      mr: "AutoPay किंवा सबस्क्रिप्शन"
    },
    prompt: {
      en: "My subscription autopay is still charging me",
      hi: "मेरा सब्सक्रिप्शन AutoPay अभी भी पैसा काट रहा है",
      mr: "माझे सबस्क्रिप्शन AutoPay अजून पैसे कापत आहे"
    },
    response: {
      en: {
        title: "AutoPay mandate",
        summary: "Recurring payments continue until the mandate is paused or cancelled.",
        steps: ["Open bank/UPI app mandates section.", "Pause or cancel the active mandate.", "Ask merchant support to cancel the subscription from their side too."],
        timeline: "Cancel mandate immediately; ask merchant for cancellation confirmation.",
        nextAction: "Cancel active mandate",
        supportSummary: "Recurring AutoPay is still charging me. Mandate/merchant: [name], amount: Rs [amount], debit date: [date]. Please cancel the mandate and confirm future debits are stopped."
      },
      hi: {
        title: "AutoPay मैंडेट",
        summary: "जब तक mandate pause या cancel नहीं होता, recurring debit जारी रह सकता है।",
        steps: ["बैंक/UPI ऐप में mandates section खोलें।", "Active mandate pause या cancel करें।", "मर्चेंट सपोर्ट से भी subscription cancel करवाएँ।"],
        timeline: "Mandate तुरंत cancel करें; मर्चेंट से cancellation confirmation लें।",
        nextAction: "Active mandate cancel करें",
        supportSummary: "Recurring AutoPay अभी भी पैसा काट रहा है। Mandate/merchant: [name], राशि: Rs [amount], debit date: [date]। कृपया mandate cancel करें और future debits बंद होने की पुष्टि करें।"
      },
      mr: {
        title: "AutoPay मैंडेट",
        summary: "Mandate pause किंवा cancel होईपर्यंत recurring debit सुरू राहू शकतो.",
        steps: ["बँक/UPI अॅपमध्ये mandates section उघडा.", "Active mandate pause किंवा cancel करा.", "व्यापारी सपोर्टकडूनही subscription cancel करून घ्या."],
        timeline: "Mandate लगेच cancel करा; व्यापाऱ्याकडून cancellation confirmation घ्या.",
        nextAction: "Active mandate cancel करा",
        supportSummary: "Recurring AutoPay अजून पैसे कापत आहे. Mandate/merchant: [name], रक्कम: Rs [amount], debit date: [date]. कृपया mandate cancel करा आणि future debits बंद झाल्याची पुष्टी करा."
      }
    }
  },
  {
    id: "kyc",
    role: "merchant",
    badge: "KYC",
    accent: "green",
    canEscalate: false,
    keywords: ["kyc", "hold", "onhold", "on hold", "account hold", "documents", "verification", "payout hold", "केवाईसी", "होल्ड", "दस्तावेज", "कागदपत्र"],
    labels: {
      en: "KYC or payout hold",
      hi: "KYC या payout hold",
      mr: "KYC किंवा payout hold"
    },
    prompt: {
      en: "My payout is on hold due to KYC",
      hi: "मेरा payout KYC के कारण hold है",
      mr: "माझे payout KYC मुळे hold आहे"
    },
    response: {
      en: {
        title: "KYC hold",
        summary: "Payouts can pause when verification or risk review is pending.",
        steps: ["Check Dashboard alerts for exact missing document.", "Upload PAN, bank proof, address proof, or business proof as asked.", "After submission, wait for review or contact merchant support."],
        timeline: "Upload missing document, then wait for review status.",
        nextAction: "Resolve Dashboard KYC alert",
        supportSummary: "Payout is on hold due to KYC/verification. Merchant ID: [id], payout/settlement ID: [id]. Please confirm the missing document or review reason."
      },
      hi: {
        title: "KYC hold",
        summary: "Verification या risk review pending होने पर payout रुक सकता है।",
        steps: ["Dashboard alerts में exact missing document देखें।", "माँगे गए PAN, bank proof, address proof या business proof upload करें।", "Submission के बाद review status की प्रतीक्षा करें या merchant support से संपर्क करें।"],
        timeline: "Missing document upload करें, फिर review status की प्रतीक्षा करें।",
        nextAction: "Dashboard KYC alert हल करें",
        supportSummary: "Payout KYC/verification के कारण hold है। Merchant ID: [id], payout/settlement ID: [id]। कृपया missing document या review reason confirm करें।"
      },
      mr: {
        title: "KYC hold",
        summary: "Verification किंवा risk review pending असल्यास payout थांबू शकतो.",
        steps: ["Dashboard alerts मध्ये exact missing document पहा.", "मागितलेले PAN, bank proof, address proof किंवा business proof upload करा.", "Submission नंतर review status ची प्रतीक्षा करा किंवा merchant support शी संपर्क करा."],
        timeline: "Missing document upload करा, मग review status ची प्रतीक्षा करा.",
        nextAction: "Dashboard KYC alert सोडवा",
        supportSummary: "Payout KYC/verification मुळे hold आहे. Merchant ID: [id], payout/settlement ID: [id]. कृपया missing document किंवा review reason confirm करा."
      }
    }
  },
  {
    id: "wrong_qr",
    role: "customer",
    badge: "Wrong QR",
    accent: "red",
    canEscalate: false,
    keywords: ["wrong qr", "wrong upi", "wrong person", "wrong account", "galat", "chukicha", "qr", "paid wrong", "गलत", "क्यूआर", "चुकीचा", "चुकीच्या"],
    labels: {
      en: "Paid wrong QR",
      hi: "गलत QR पर पेमेंट",
      mr: "चुकीच्या QR वर पेमेंट"
    },
    prompt: {
      en: "I paid to the wrong QR or wrong UPI ID",
      hi: "मैंने गलत QR पर पेमेंट कर दी",
      mr: "मी चुकीच्या QR वर पेमेंट केले"
    },
    response: {
      en: {
        title: "Wrong receiver payment",
        summary: "A successful transfer to a wrong receiver is not auto-reversed.",
        steps: ["Save UTR, receiver UPI ID, time, and amount.", "Raise wrong transfer complaint with your bank immediately.", "Contact receiver or merchant only through official channels."],
        timeline: "Raise bank complaint immediately; do not wait for auto-reversal.",
        nextAction: "Report wrong transfer to bank",
        supportSummary: "I paid to the wrong QR/UPI ID. Receiver: [UPI], UTR: [UTR], amount: Rs [amount], time: [time]. Please register a wrong transfer complaint."
      },
      hi: {
        title: "गलत receiver को पेमेंट",
        summary: "गलत receiver को successful transfer अपने-आप reverse नहीं होता।",
        steps: ["UTR, receiver UPI ID, समय और राशि सुरक्षित रखें।", "अपने बैंक में तुरंत wrong transfer complaint दर्ज करें।", "Receiver या merchant से केवल official channels पर संपर्क करें।"],
        timeline: "बैंक complaint तुरंत दर्ज करें; auto-reversal का इंतजार न करें।",
        nextAction: "बैंक में wrong transfer report करें",
        supportSummary: "मैंने गलत QR/UPI ID पर पेमेंट कर दी। Receiver: [UPI], UTR: [UTR], राशि: Rs [amount], समय: [time]। कृपया wrong transfer complaint दर्ज करें।"
      },
      mr: {
        title: "चुकीच्या receiver ला पेमेंट",
        summary: "चुकीच्या receiver ला successful transfer आपोआप reverse होत नाही.",
        steps: ["UTR, receiver UPI ID, वेळ आणि रक्कम जतन करा.", "तुमच्या बँकेत लगेच wrong transfer complaint नोंदवा.", "Receiver किंवा व्यापाऱ्याशी फक्त official channels वर संपर्क करा."],
        timeline: "बँक complaint लगेच नोंदवा; auto-reversal ची वाट पाहू नका.",
        nextAction: "बँकेत wrong transfer report करा",
        supportSummary: "मी चुकीच्या QR/UPI ID वर पेमेंट केले. Receiver: [UPI], UTR: [UTR], रक्कम: Rs [amount], वेळ: [time]. कृपया wrong transfer complaint नोंदवा."
      }
    }
  },
  {
    id: "chargeback",
    role: "customer",
    badge: "Dispute",
    accent: "orange",
    canEscalate: false,
    keywords: ["chargeback", "dispute", "goods not received", "service not", "merchant not responding", "merchant is not responding", "not responding after payment", "complaint", "मर्चेंट जवाब", "शिकायत", "सेवा नहीं", "उत्तर देत नाही", "तक्रार"],
    labels: {
      en: "Merchant dispute",
      hi: "मर्चेंट विवाद",
      mr: "व्यापारी विवाद"
    },
    prompt: {
      en: "Merchant is not responding after payment",
      hi: "पेमेंट के बाद मर्चेंट जवाब नहीं दे रहा",
      mr: "पेमेंटनंतर व्यापारी उत्तर देत नाही"
    },
    response: {
      en: {
        title: "Merchant dispute path",
        summary: "If payment succeeded but service was not delivered, build proof first.",
        steps: ["Collect invoice, chat, order ID, Payment ID, and screenshots.", "Raise merchant support ticket with a clear refund request.", "If no reply, raise dispute with bank/payment app using proofs."],
        timeline: "Ask merchant first, then raise bank/payment dispute with proof.",
        nextAction: "Prepare dispute proof set",
        supportSummary: "Payment succeeded but service/order was not delivered. Order ID: [id], Payment ID: [pay_xxx], amount: Rs [amount]. Please deliver service or process refund."
      },
      hi: {
        title: "मर्चेंट विवाद मार्ग",
        summary: "पेमेंट सफल है लेकिन सेवा नहीं मिली, तो पहले प्रमाण तैयार करें।",
        steps: ["Invoice, chat, order ID, Payment ID और screenshots इकट्ठा करें।", "मर्चेंट support ticket में स्पष्ट refund request करें।", "जवाब न मिले तो proofs के साथ bank/payment app dispute दर्ज करें।"],
        timeline: "पहले मर्चेंट से कहें, फिर proof के साथ bank/payment dispute दर्ज करें।",
        nextAction: "Dispute proof set तैयार करें",
        supportSummary: "पेमेंट सफल है लेकिन सेवा/ऑर्डर नहीं मिला। Order ID: [id], Payment ID: [pay_xxx], राशि: Rs [amount]। कृपया सेवा दें या refund process करें।"
      },
      mr: {
        title: "व्यापारी विवाद मार्ग",
        summary: "पेमेंट यशस्वी झाले पण सेवा मिळाली नाही, तर आधी पुरावे तयार करा.",
        steps: ["Invoice, chat, order ID, Payment ID आणि screenshots जमा करा.", "व्यापारी support ticket मध्ये स्पष्ट refund request करा.", "उत्तर न मिळाल्यास proofs सह bank/payment app dispute नोंदवा."],
        timeline: "आधी व्यापाऱ्याशी संपर्क करा, मग proof सह bank/payment dispute नोंदवा.",
        nextAction: "Dispute proof set तयार करा",
        supportSummary: "पेमेंट यशस्वी झाले पण सेवा/ऑर्डर मिळाला नाही. Order ID: [id], Payment ID: [pay_xxx], रक्कम: Rs [amount]. कृपया सेवा द्या किंवा refund process करा."
      }
    }
  },
  {
    id: "international",
    role: "customer",
    badge: "Intl",
    accent: "cyan",
    canEscalate: false,
    keywords: ["international", "forex", "dollar", "usd", "outside india", "global card", "foreign", "अंतरराष्ट्रीय", "आंतरराष्ट्रीय", "विदेशी", "परदेशी"],
    labels: {
      en: "International payment",
      hi: "अंतरराष्ट्रीय पेमेंट",
      mr: "आंतरराष्ट्रीय पेमेंट"
    },
    prompt: {
      en: "My international card payment failed",
      hi: "मेरी अंतरराष्ट्रीय कार्ड पेमेंट फेल हो गई",
      mr: "माझे आंतरराष्ट्रीय कार्ड पेमेंट फेल झाले"
    },
    response: {
      en: {
        title: "International card block",
        summary: "Foreign payments need international usage, limit, and risk checks enabled.",
        steps: ["Enable international online usage in bank app.", "Check forex markup and international limit.", "Retry once or use a different card after bank approval."],
        timeline: "Enable international usage first, then retry once.",
        nextAction: "Check international card controls",
        supportSummary: "International card payment failed. Amount/currency: [amount], card type: [card], error: [error]. Please check international usage, limit, and bank risk block."
      },
      hi: {
        title: "अंतरराष्ट्रीय कार्ड block",
        summary: "विदेशी पेमेंट के लिए international usage, limit और risk checks enabled होने चाहिए।",
        steps: ["बैंक ऐप में international online usage enable करें।", "Forex markup और international limit जाँचें।", "बैंक approval के बाद एक बार retry करें या दूसरा कार्ड इस्तेमाल करें।"],
        timeline: "पहले international usage enable करें, फिर एक बार retry करें।",
        nextAction: "International card controls जाँचें",
        supportSummary: "अंतरराष्ट्रीय कार्ड पेमेंट फेल हुई। Amount/currency: [amount], card type: [card], error: [error]। कृपया international usage, limit और bank risk block जाँचें।"
      },
      mr: {
        title: "आंतरराष्ट्रीय कार्ड block",
        summary: "परदेशी पेमेंटसाठी international usage, limit आणि risk checks enabled असणे आवश्यक आहे.",
        steps: ["बँक अॅपमध्ये international online usage enable करा.", "Forex markup आणि international limit तपासा.", "बँक approval नंतर एकदा retry करा किंवा दुसरे कार्ड वापरा."],
        timeline: "आधी international usage enable करा, मग एकदा retry करा.",
        nextAction: "International card controls तपासा",
        supportSummary: "आंतरराष्ट्रीय कार्ड पेमेंट फेल झाले. Amount/currency: [amount], card type: [card], error: [error]. कृपया international usage, limit आणि bank risk block तपासा."
      }
    }
  }
];

const MULTI_ISSUE = {
  id: "multi_issue",
  role: "customer",
  badge: "Risk",
  accent: "red",
  canEscalate: false,
  response: {
    en: {
      title: "Multi-issue red flag",
      summary: "You mentioned more than one payment problem. First separate the cases so one payment does not get mixed with another.",
      steps: ["Check if all issues belong to the same Payment ID or different payments.", "If fraud or wrong QR is involved, pause sharing details and contact bank support first.", "Create one case file per Payment ID, then follow the matching path for refund, failed payment, settlement, or KYC."],
      timeline: "Do the safety check immediately. Then split each payment issue into its own case.",
      nextAction: "Separate payment IDs and collect proof",
      supportSummary: "This report contains multiple payment issue signals. Please treat it as a triage case. Payment IDs/UTRs: [list], amounts: [list], dates: [list]. First confirm whether the issues are linked or separate, then provide the next action for each payment."
    },
    hi: {
      title: "कई समस्याओं का रेड-फ्लैग",
      summary: "आपने एक से ज़्यादा पेमेंट समस्या बताई है। पहले हर केस अलग करें, ताकि एक पेमेंट दूसरे से mix न हो।",
      steps: ["जाँचें कि सभी समस्याएँ एक ही Payment ID से जुड़ी हैं या अलग-अलग पेमेंट से।", "अगर fraud या गलत QR शामिल है, तो details share करना रोकें और पहले bank support से संपर्क करें।", "हर Payment ID के लिए अलग case file बनाएं, फिर refund, failed payment, settlement या KYC वाला सही path follow करें।"],
      timeline: "Safety check तुरंत करें। फिर हर पेमेंट issue को अलग case में बाँटें।",
      nextAction: "Payment IDs अलग करें और proof collect करें",
      supportSummary: "इस report में multiple payment issue signals हैं। कृपया इसे triage case की तरह देखें। Payment IDs/UTRs: [list], राशि: [list], तारीख: [list]। पहले confirm करें कि issues linked हैं या अलग, फिर हर payment के लिए next action बताएं।"
    },
    mr: {
      title: "अनेक समस्यांचा रेड-फ्लॅग",
      summary: "तुम्ही एकापेक्षा जास्त पेमेंट समस्या सांगितल्या आहेत. आधी प्रत्येक केस वेगळा करा, म्हणजे एक पेमेंट दुसऱ्याशी mix होणार नाही.",
      steps: ["सर्व समस्या एकाच Payment ID शी संबंधित आहेत की वेगवेगळ्या payments शी, हे तपासा.", "Fraud किंवा चुकीचा QR असेल, तर details share करणे थांबवा आणि आधी bank support शी संपर्क करा.", "प्रत्येक Payment ID साठी वेगळी case file तयार करा, मग refund, failed payment, settlement किंवा KYC चा योग्य path follow करा."],
      timeline: "Safety check त्वरित करा. मग प्रत्येक payment issue वेगळ्या case मध्ये विभाजित करा.",
      nextAction: "Payment IDs वेगळे करा आणि proof collect करा",
      supportSummary: "या report मध्ये multiple payment issue signals आहेत. कृपया triage case म्हणून तपासा. Payment IDs/UTRs: [list], रक्कम: [list], तारीख: [list]. आधी issues linked आहेत की वेगळे ते confirm करा, मग प्रत्येक payment साठी next action कळवा."
    }
  }
};

const FALLBACK = {
  id: "general",
  role: "customer",
  badge: "Safety",
  accent: "violet",
  canEscalate: false,
  response: {
    en: {
      title: "Secure payment check",
      summary: "I could not detect one exact case, so use the safest route.",
      steps: ["Keep Payment ID, UTR, date, amount, and screenshots ready.", "Never share OTP, CVV, UPI PIN, or screen-share access.", "Choose a matching issue option below for a sharper answer."],
      timeline: "Collect proof first, then contact the correct support channel.",
      nextAction: "Prepare basic payment proof",
      supportSummary: "I need help with a payment issue. Payment ID/UTR: [id], amount: Rs [amount], date: [date]. Please check the payment status and next action."
    },
    hi: {
      title: "सुरक्षित पेमेंट जाँच",
      summary: "एक सटीक केस detect नहीं हुआ, इसलिए सबसे सुरक्षित route follow करें।",
      steps: ["Payment ID, UTR, तारीख, राशि और screenshots तैयार रखें।", "OTP, CVV, UPI PIN या screen-share access कभी साझा न करें।", "तेज़ उत्तर के लिए नीचे सही issue option चुनें।"],
      timeline: "पहले प्रमाण इकट्ठा करें, फिर सही support channel से संपर्क करें।",
      nextAction: "Basic payment proof तैयार करें",
      supportSummary: "मुझे पेमेंट समस्या में मदद चाहिए। Payment ID/UTR: [id], राशि: Rs [amount], तारीख: [date]। कृपया payment status और next action बताएं।"
    },
    mr: {
      title: "सुरक्षित पेमेंट तपासणी",
      summary: "एक अचूक केस detect झाला नाही, त्यामुळे सर्वात सुरक्षित route follow करा.",
      steps: ["Payment ID, UTR, तारीख, रक्कम आणि screenshots तयार ठेवा.", "OTP, CVV, UPI PIN किंवा screen-share access कधीही शेअर करू नका.", "अधिक अचूक उत्तरासाठी खाली योग्य issue option निवडा."],
      timeline: "आधी पुरावे जमा करा, मग योग्य support channel शी संपर्क करा.",
      nextAction: "Basic payment proof तयार करा",
      supportSummary: "मला पेमेंट समस्येत मदत हवी आहे. Payment ID/UTR: [id], रक्कम: Rs [amount], तारीख: [date]. कृपया payment status आणि next action कळवा."
    }
  }
};

class MockAIEngine {
  constructor(defaultLanguage = "en") {
    console.log("MockAIEngine.constructor: ready");
    this.language = defaultLanguage;
    this.lastScenario = FALLBACK;
  }

  setLanguage(language) {
    console.log("MockAIEngine.setLanguage: changing language", language);
    if (!LANG_TEXT[language]) return false;
    this.language = language;
    return true;
  }

  getText() {
    console.log("MockAIEngine.getText: reading language text");
    return LANG_TEXT[this.language];
  }

  getIssueOptions() {
    console.log("MockAIEngine.getIssueOptions: building issue list");
    return SCENARIOS.map((scenario) => ({
      id: scenario.id,
      label: scenario.labels[this.language],
      prompt: scenario.prompt[this.language],
      accent: scenario.accent
    }));
  }

  analyze(problemText) {
    console.log("MockAIEngine.analyze: received input", problemText);
    const scenario = this.matchScenario(problemText);
    this.lastScenario = scenario;

    return new Promise((resolve) => {
      console.log("MockAIEngine.analyze: starting simulated thinking");
      window.setTimeout(() => {
        const response = this.buildResponse(problemText, scenario);
        console.log("MockAIEngine.analyze: response ready", response.title);
        resolve(response);
      }, 2000);
    });
  }

  matchScenario(problemText) {
    console.log("MockAIEngine.matchScenario: matching keywords");
    const input = String(problemText).toLowerCase().trim();
    const ranked = SCENARIOS.map((scenario) => ({
      scenario,
      score: this.getKeywordScore(input, scenario.keywords)
    })).sort((a, b) => b.score - a.score);
    const positive = ranked.filter((item) => item.score > 0);

    if (this.shouldFlagMultiIssue(input, positive)) return MULTI_ISSUE;
    return positive.length ? positive[0].scenario : FALLBACK;
  }

  getKeywordScore(input, keywords) {
    console.log("MockAIEngine.getKeywordScore: scoring scenario");
    const hits = keywords.filter((keyword) => input.includes(keyword.toLowerCase()));
    const longestHit = hits.reduce((longest, keyword) => Math.max(longest, keyword.length), 0);
    return hits.length * 100 + longestHit;
  }

  shouldFlagMultiIssue(input, positive) {
    console.log("MockAIEngine.shouldFlagMultiIssue: checking combined issue risk");
    if (positive.length < 2) return false;
    if (!this.hasMultiIssueLanguage(input)) return false;

    const strongMatches = positive.filter((item) => item.score >= 100);
    const groups = new Set(
      strongMatches
        .map((item) => this.getMultiIssueGroup(item.scenario.id, input))
        .filter(Boolean)
    );

    if (groups.has("method") && groups.has("failed") && groups.size === 2) return false;
    return groups.size >= 2;
  }

  getMultiIssueGroup(scenarioId, input) {
    console.log("MockAIEngine.getMultiIssueGroup: grouping route", scenarioId);
    if (["upi", "card", "international"].includes(scenarioId)) return "method";
    if (scenarioId === "failed") return this.hasDirectFailedSignal(input) ? "failed" : "";
    return scenarioId;
  }

  hasDirectFailedSignal(input) {
    console.log("MockAIEngine.hasDirectFailedSignal: checking failed-payment evidence");
    const directFailedSignals = [
      "failed",
      "debited",
      "deducted",
      "order not",
      "not confirmed",
      "amount cut",
      "paisa kat",
      "paise kat",
      "paise katle",
      "पैसा कट",
      "पैसे कट",
      "ऑर्डर नहीं",
      "कन्फर्म नहीं",
      "पैसे कटले",
      "ऑर्डर मिळाला नाही",
      "कन्फर्म झाला नाही"
    ];

    return directFailedSignals.some((signal) => input.includes(signal));
  }

  hasMultiIssueLanguage(input) {
    console.log("MockAIEngine.hasMultiIssueLanguage: checking connector words");
    const multiIssueSignals = [
      " and ",
      "also",
      "plus",
      "multiple",
      "many problem",
      "many issues",
      "several",
      "aur",
      "bhi",
      "और",
      "साथ में",
      "भी",
      "कई",
      "अलग-अलग",
      "आणि",
      "तसेच",
      "देखील",
      "अनेक",
      "वेगवेगळ्या"
    ];

    return multiIssueSignals.some((signal) => input.includes(signal));
  }

  buildResponse(problemText, scenario) {
    console.log("MockAIEngine.buildResponse: formatting response");
    const text = scenario.response[this.language];
    const response = {
      id: scenario.id,
      role: scenario.role,
      badge: scenario.badge,
      accent: scenario.accent,
      canEscalate: scenario.canEscalate,
      confidence: this.getConfidence(problemText, scenario),
      title: text.title,
      summary: text.summary,
      steps: text.steps,
      action: text.nextAction || text.action || "",
      footer: this.getText().noApi,
      caseFile: this.buildCaseFile(scenario, text)
    };

    return response;
  }

  buildCaseFile(scenario, text) {
    console.log("MockAIEngine.buildCaseFile: creating case file");
    const proof = scenario.role === "merchant"
      ? COMMON_PROOF.merchant[this.language]
      : COMMON_PROOF.customer[this.language];

    return {
      issueType: text.title,
      role: scenario.role === "merchant" ? this.getRoleLabel("merchant") : this.getRoleLabel("customer"),
      proof,
      timeline: text.timeline,
      nextAction: text.nextAction || text.action,
      supportSummary: text.supportSummary
    };
  }

  getRoleLabel(role) {
    console.log("MockAIEngine.getRoleLabel: resolving role");
    const labels = {
      customer: { en: "Customer", hi: "ग्राहक", mr: "ग्राहक" },
      merchant: { en: "Merchant", hi: "मर्चेंट", mr: "व्यापारी" }
    };
    return labels[role][this.language];
  }

  getConfidence(problemText, scenario) {
    console.log("MockAIEngine.getConfidence: calculating confidence");
    if (!scenario.keywords) return scenario.id === "multi_issue" ? 88 : 74;
    const input = String(problemText).toLowerCase();
    const hits = scenario.keywords.filter((keyword) => input.includes(keyword.toLowerCase())).length;
    return Math.min(84 + hits * 4, 98);
  }

  generateEscalationEmail() {
    console.log("MockAIEngine.generateEscalationEmail: creating template");
    return `Subject: Level 3 Escalation - Refund Not Received | Payment ID: pay_XXXXXXXXXXXX

To,
The Level 3 Nodal Officer,
Razorpay Software Private Limited

Dear Sir/Madam,

I am raising this escalation because my refund has not been credited within the expected bank refund timeline.

Customer Details:
- Name: [Your Name]
- Registered Email: [Your Email]
- Phone: [Your Phone Number]

Payment Details:
- Payment ID: pay_XXXXXXXXXXXX
- Amount: Rs [Amount]
- Payment Date: DD/MM/YYYY
- Refund Initiated Date: DD/MM/YYYY
- Merchant Name: [Merchant Name]

Issue:
The refund is still not visible in my bank account even after the normal refund window. Please share the bank reference/ARN/UTR and confirm the final credit status.

Requested Resolution:
Kindly investigate and respond within 48 hours. If the issue remains unresolved, I will proceed through the appropriate bank/RBI complaint channel with all supporting proof.

Regards,
[Your Name]`;
  }

  formatCaseFileText(caseFile) {
    console.log("MockAIEngine.formatCaseFileText: formatting copy text");
    const text = this.getText();
    return `${text.caseFileEyebrow}: ${caseFile.issueType}
${text.role}: ${caseFile.role}
${text.timeline}: ${caseFile.timeline}
${text.nextAction}: ${caseFile.nextAction}

${text.proof}:
- ${caseFile.proof.join("\n- ")}

${text.supportSummary}:
${caseFile.supportSummary}`;
  }
}

const appState = {
  engine: new MockAIEngine("en"),
  isThinking: false,
  languageChosen: false,
  latestCaseFileText: ""
};

function initApp() {
  console.log("initApp: starting app");
  bindEvents();
  showStartupRedirect();
  showGreeting();
}

function bindEvents() {
  console.log("bindEvents: registering UI events");
  document.querySelector("#languagePanel").addEventListener("click", handleLanguageClick);
  document.querySelector("#changeLangBtn").addEventListener("click", resetLanguage);
  document.querySelector("#issueGrid").addEventListener("click", handleIssueClick);
  document.querySelector("#reliefForm").addEventListener("submit", handleSubmit);
  document.querySelector("#problemInput").addEventListener("input", autoResizeInput);
  document.querySelector("#copyEmailBtn").addEventListener("click", copyEmail);
  document.querySelector("#copyCaseBtn").addEventListener("click", copyCaseFile);
}

function showStartupRedirect() {
  console.log("showStartupRedirect: showing redirect animation");
  const startup = document.querySelector("#startup");
  window.setTimeout(() => {
    startup.classList.add("startup--done");
    window.setTimeout(() => {
      startup.hidden = true;
    }, 360);
  }, 1250);
}

function showGreeting() {
  console.log("showGreeting: greeting customer");
  const text = appState.engine.getText();
  addBotMessage({
    title: text.greetingTitle,
    summary: text.greetingBody,
    steps: []
  });
}

function handleLanguageClick(event) {
  console.log("handleLanguageClick: language selected");
  const button = event.target.closest("[data-lang]");
  if (!button) return;

  appState.engine.setLanguage(button.dataset.lang);
  appState.languageChosen = true;
  const text = appState.engine.getText();

  document.documentElement.lang = button.dataset.lang;
  document.querySelector("#problemInput").disabled = false;
  document.querySelector("#sendBtn").disabled = false;
  document.querySelector("#problemInput").placeholder = text.placeholder;
  document.querySelector("#sendBtn").textContent = text.send;
  document.querySelector("#issuePanelEyebrow").textContent = text.chooseIssue;
  document.querySelector("#changeLangBtn").textContent = text.changeLanguage;
  document.querySelector("#emailTitle").textContent = text.emailTitle;
  document.querySelector("#caseFileEyebrow").textContent = text.caseFileEyebrow;
  document.querySelector("#caseFileTitle").textContent = text.caseFileTitle;
  document.querySelector("#copyCaseBtn").textContent = text.copyCase;

  addUserMessage(button.textContent.trim());
  showRedirecting(text.redirected);
}

function showRedirecting(message) {
  console.log("showRedirecting: animating route reveal");
  const languagePanel = document.querySelector("#languagePanel");
  languagePanel.classList.add("is-leaving");
  showThinkingMessage(message);

  window.setTimeout(() => {
    languagePanel.hidden = true;
    removeThinkingMessage();
    renderIssueGrid();
    document.querySelector("#routePanel").hidden = false;
    document.querySelector("#routePanel").classList.add("is-ready");
    addBotMessage({
      title: appState.engine.getText().chooseIssue,
      summary: appState.engine.getText().pathsReady,
      steps: []
    });
  }, 650);
}

function resetLanguage() {
  console.log("resetLanguage: returning to language choice");
  appState.languageChosen = false;
  document.querySelector("#routePanel").hidden = true;
  document.querySelector("#emailDrawer").hidden = true;
  document.querySelector("#caseFile").hidden = true;
  document.querySelector("#problemInput").disabled = true;
  document.querySelector("#sendBtn").disabled = true;
  document.querySelector("#problemInput").value = "";
  document.querySelector("#problemInput").placeholder = "Select language first...";
  const panel = document.querySelector("#languagePanel");
  panel.hidden = false;
  panel.classList.remove("is-leaving");
  addBotMessage({
    title: LANG_TEXT.en.greetingTitle,
    summary: LANG_TEXT.en.greetingBody,
    steps: []
  });
}

function renderIssueGrid() {
  console.log("renderIssueGrid: rendering many issue options");
  const grid = document.querySelector("#issueGrid");
  grid.innerHTML = appState.engine
    .getIssueOptions()
    .map(
      (issue, index) => `
        <button class="issue-card issue-card--${issue.accent}" type="button" data-prompt="${escapeAttribute(issue.prompt)}" style="--delay:${index * 34}ms">
          <span>${escapeHTML(issue.label)}</span>
        </button>
      `
    )
    .join("");
}

function handleIssueClick(event) {
  console.log("handleIssueClick: issue option selected");
  const button = event.target.closest("[data-prompt]");
  if (!button || appState.isThinking) return;
  analyzeAndRender(button.dataset.prompt);
}

function handleSubmit(event) {
  console.log("handleSubmit: customer submitted text");
  event.preventDefault();
  const input = document.querySelector("#problemInput");
  const value = input.value.trim();
  if (!value || appState.isThinking || !appState.languageChosen) return;
  input.value = "";
  autoResizeInput();
  analyzeAndRender(value);
}

async function analyzeAndRender(problemText) {
  console.log("analyzeAndRender: running mock AI flow");
  appState.isThinking = true;
  setBusy(true);
  document.querySelector("#emailDrawer").hidden = true;
  document.querySelector("#caseFile").hidden = true;
  addUserMessage(problemText);
  showThinkingMessage(appState.engine.getText().thinking);

  const response = await appState.engine.analyze(problemText);

  removeThinkingMessage();
  addBotMessage(response);
  renderCaseFile(response.caseFile);
  if (response.canEscalate) showEscalationEmail(response.action);
  setBusy(false);
  appState.isThinking = false;
}

function addUserMessage(text) {
  console.log("addUserMessage: adding customer bubble");
  addMessage("user", "You", `<p>${escapeHTML(text)}</p>`);
}

function addBotMessage(response) {
  console.log("addBotMessage: adding support bubble");
  const text = appState.engine.getText();
  const confidence = response.confidence
    ? `<span>${response.confidence}% ${escapeHTML(text.confidence)}</span>`
    : "";
  const steps = response.steps.length
    ? `<ol>${response.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol>`
    : "";
  const action = response.canEscalate
    ? `<button class="inline-action" type="button" data-escalate="true">${escapeHTML(response.action)}</button>`
    : "";
  const footer = response.footer ? `<small>${escapeHTML(response.footer)}</small>` : "";

  const body = `
    <h3>${escapeHTML(response.title)}</h3>
    <p>${escapeHTML(response.summary)}</p>
    ${steps}
    ${action}
    ${footer}
  `;

  addMessage("bot", `${text.botName} ${confidence}`, body, response.accent || "yellow");

  const latest = document.querySelector("#chatMessages .message:last-child [data-escalate]");
  if (latest) latest.addEventListener("click", () => showEscalationEmail(response.action));
}

function addMessage(type, label, html, accent = "") {
  console.log("addMessage: rendering message", type);
  const messages = document.querySelector("#chatMessages");
  const item = document.createElement("article");
  item.className = `message message--${type} ${accent ? `message--${accent}` : ""}`;
  item.innerHTML = `
    <div class="message__label">${label}</div>
    <div class="message__bubble">${html}</div>
  `;
  messages.appendChild(item);
  scrollChatToBottom();
}

function showThinkingMessage(label) {
  console.log("showThinkingMessage: showing animated thinking");
  const messages = document.querySelector("#chatMessages");
  const item = document.createElement("article");
  item.className = "message message--bot message--thinking";
  item.id = "thinkingMessage";
  item.innerHTML = `
    <div class="message__label">${escapeHTML(appState.engine.getText().botName)}</div>
    <div class="message__bubble">
      <span class="loader-dot"></span>
      <span class="loader-dot"></span>
      <span class="loader-dot"></span>
      <span>${escapeHTML(label)}</span>
    </div>
  `;
  messages.appendChild(item);
  scrollChatToBottom();
}

function removeThinkingMessage() {
  console.log("removeThinkingMessage: removing animated thinking");
  const thinking = document.querySelector("#thinkingMessage");
  if (thinking) thinking.remove();
}

function renderCaseFile(caseFile) {
  console.log("renderCaseFile: rendering AI case file");
  const text = appState.engine.getText();
  const drawer = document.querySelector("#caseFile");
  const grid = document.querySelector("#caseFileGrid");
  const summary = document.querySelector("#caseFileSummary");

  grid.innerHTML = `
    <article><span>${escapeHTML(text.role)}</span><strong>${escapeHTML(caseFile.role)}</strong></article>
    <article><span>${escapeHTML(text.nextAction)}</span><strong>${escapeHTML(caseFile.nextAction)}</strong></article>
    <article><span>${escapeHTML(text.timeline)}</span><strong>${escapeHTML(caseFile.timeline)}</strong></article>
    <article><span>${escapeHTML(text.proof)}</span><strong>${caseFile.proof.map((item) => escapeHTML(item)).join(", ")}</strong></article>
  `;

  appState.latestCaseFileText = appState.engine.formatCaseFileText(caseFile);
  summary.textContent = appState.latestCaseFileText;
  drawer.hidden = false;
  scrollChatToBottom();
}

function showEscalationEmail() {
  console.log("showEscalationEmail: opening email drawer");
  const drawer = document.querySelector("#emailDrawer");
  const emailOutput = document.querySelector("#emailOutput");
  emailOutput.textContent = appState.engine.generateEscalationEmail();
  drawer.hidden = false;
  scrollChatToBottom();
}

async function copyEmail() {
  console.log("copyEmail: copying escalation email");
  const text = document.querySelector("#emailOutput").textContent;
  await copyText(text, appState.engine.getText().copied);
}

async function copyCaseFile() {
  console.log("copyCaseFile: copying AI case file");
  await copyText(appState.latestCaseFileText, appState.engine.getText().caseCopied);
}

async function copyText(value, successMessage) {
  console.log("copyText: copying text");
  const toast = document.querySelector("#toast");
  try {
    await navigator.clipboard.writeText(value);
    toast.textContent = successMessage;
  } catch (error) {
    console.log("copyText: clipboard failed", error);
    toast.textContent = appState.engine.getText().copyFallback;
  }
  toast.classList.add("toast--visible");
  window.setTimeout(() => toast.classList.remove("toast--visible"), 1800);
}

function setBusy(isBusy) {
  console.log("setBusy: changing busy state", isBusy);
  document.querySelector("#sendBtn").disabled = isBusy;
  document.querySelector("#problemInput").disabled = isBusy;
}

function autoResizeInput() {
  console.log("autoResizeInput: resizing composer");
  const input = document.querySelector("#problemInput");
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 110)}px`;
}

function scrollChatToBottom() {
  console.log("scrollChatToBottom: keeping latest message visible");
  const messages = document.querySelector("#chatMessages");
  window.requestAnimationFrame(() => {
    messages.scrollTop = messages.scrollHeight;
  });
}

function escapeHTML(value) {
  console.log("escapeHTML: escaping HTML");
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  console.log("escapeAttribute: escaping attribute");
  return escapeHTML(value);
}

document.addEventListener("DOMContentLoaded", initApp);
