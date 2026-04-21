/* ============================================
   RAZOR-RELIEF AI — Mock Engine v3.0
   Byte Battle Hackathon 2026 | Team Hexforce
   ============================================
   EN / HI / MR trilingual state machine.
   No external APIs. Zero dependencies.
============================================ */

// ─── SCENARIO DATABASE ──────────────────────────

const SCENARIOS_DB = {

  // ══════════════════════════════════════
  //  ENGLISH
  // ══════════════════════════════════════
  en: {
    issues: [
      { icon: '🔄', label: 'Refund Not Received',    hint: 'Money not returned after cancellation',   prompt: 'My refund has not been received yet' },
      { icon: '❌', label: 'Payment Failed / Stuck',  hint: 'Amount debited but order not confirmed',  prompt: 'My payment is stuck and showing pending' },
      { icon: '📵', label: 'UPI / Net Banking Issue', hint: 'App error, timeout, wrong account',       prompt: 'My UPI payment is not going through' },
      { icon: '💳', label: 'Card Declined',           hint: 'Card rejected during checkout',           prompt: 'My card was declined during payment' },
      { icon: '🛡️', label: 'Unauthorized Transaction',hint: 'Transaction I did not make',             prompt: 'I see a transaction I did not authorise' },
      { icon: '🏦', label: 'Settlement Delay',        hint: 'Merchant payout not received',            prompt: 'When will I receive my settlement?' },
    ],
    scenarios: [
      {
        id: 'refund',
        keywords: ['refund','refunded','money back','return money','cashback','reverse','credited back','not returned'],
        title: '🔄 Refund Status',
        summary: 'Razorpay has already processed your refund. The delay is on your bank's side.',
        steps: [
          'Razorpay releases the refund <strong>instantly</strong> — it is out of their hands.',
          'Your bank's standard TAT is <strong>5–7 business days</strong>. For NEFT it can be up to 10 days.',
          'Check your bank statement — look for a credit entry from "Razorpay Refund".',
          'If 7 days have passed with no credit, use the escalation email below.'
        ],
        note: '⚡ Weekends and bank holidays are not counted in the TAT.',
        escalation: `Subject: Urgent — Refund Not Received | Payment ID: pay_XXXXXXXXXXXX

To: The Nodal Officer
Razorpay Software Private Ltd.

Dear Sir/Madam,

I am writing to escalate a pending refund under the RBI Ombudsman Scheme 2021.

Details:
- Payment ID: pay_XXXXXXXXXXXX
- Amount: ₹X,XXX
- Payment date: DD/MM/YYYY
- Refund initiated: DD/MM/YYYY

The standard TAT of 5–7 business days has elapsed with no credit to my account.
Kindly process this within 48 hours, failing which I will file with the Banking Ombudsman.

Regards,
[Your Name] | [Registered Email] | [Phone]`,
        nextPrompts: [
          { label: '📵 UPI problem', prompt: 'My UPI payment is not going through' },
          { label: '🛡️ Report fraud', prompt: 'I see a transaction I did not authorise' }
        ],
        category: 'refund'
      },
      {
        id: 'stuck',
        keywords: ['stuck','failed','pending','not going','timeout','error','declined','unsuccessful','deducted but','amount debited','order not','showing pending'],
        title: '❌ Payment Stuck / Failed',
        summary: 'Your payment hit a UPI handoff timeout. Your money is safe and will return automatically.',
        steps: [
          'Check your bank account. If debited, an <strong>auto-reversal happens within 24–48 hours</strong> (RBI mandate).',
          'Screenshot the "Transaction Pending" screen — it is your proof.',
          'Do NOT retry the payment immediately. Wait for the reversal first.',
          'If the order is not confirmed but money is gone, the merchant must refund within <strong>T+5 days</strong> (NPCI rule).'
        ],
        note: '🛡️ Never share your UPI PIN or OTP with anyone claiming to help.',
        escalation: null,
        nextPrompts: [
          { label: '🔄 Check refund',    prompt: 'My refund has not been received yet' },
          { label: '🛡️ Report fraud',   prompt: 'I see a transaction I did not authorise' }
        ],
        category: 'technical'
      },
      {
        id: 'upi',
        keywords: ['upi','net banking','phonepe','gpay','paytm','neft','imps','rtgs','not going through','app error','bank app'],
        title: '📵 UPI / Net Banking Issue',
        summary: 'Most UPI failures are SIM or PSP handle issues — not your bank.',
        steps: [
          'Ensure the <strong>SIM linked to your bank</strong> is in the phone running the UPI app.',
          'Clear cache: Settings → Apps → [Your UPI App] → Clear Cache, then retry.',
          'Try a <strong>different UPI app</strong> (PhonePe vs GPay vs Paytm) — each uses a different PSP.',
          'Check if your bank is under scheduled maintenance (usually 12 AM–2 AM or weekend mornings).'
        ],
        note: '⏰ If none of this works, wait 2 hours — NPCI auto-resolves most timeouts.',
        escalation: null,
        nextPrompts: [
          { label: '❌ Payment stuck', prompt: 'My payment is stuck and showing pending' },
          { label: '🔄 Get refund',   prompt: 'My refund has not been received yet' }
        ],
        category: 'technical'
      },
      {
        id: 'card',
        keywords: ['card','declined','credit card','debit card','visa','mastercard','rupay','card rejected','card not working'],
        title: '💳 Card Declined',
        summary: 'Card declines happen due to limits, security blocks, or merchant settings — all fixable.',
        steps: [
          'Check if <strong>international / online transactions</strong> are enabled in your bank app or net banking.',
          'Ensure you have not exceeded your <strong>daily online spending limit</strong>.',
          'Try entering the card details manually instead of auto-fill.',
          'Call your bank\'s number on the back of the card to temporarily raise the limit.'
        ],
        note: '💡 Most card blocks are lifted within minutes after a call to your bank.',
        escalation: null,
        nextPrompts: [
          { label: '📵 Try UPI instead', prompt: 'My UPI payment is not going through' },
          { label: '❌ Payment stuck',   prompt: 'My payment is stuck and showing pending' }
        ],
        category: 'technical'
      },
      {
        id: 'chargeback',
        keywords: ['chargeback','dispute','unauthorized','fraud','not me','someone else','hacked','unknown transaction','i did not','didn\'t make'],
        title: '🛡️ Unauthorized Transaction',
        summary: 'Act within 3 days — RBI gives you ZERO liability if you report fast.',
        steps: [
          '🔒 <strong>Block your card/UPI immediately</strong> — call your bank\'s 24/7 helpline now.',
          '📝 File a dispute on the payment app within <strong>24 hours</strong>.',
          '📧 Email your bank: Subject — "Unauthorized Transaction Chargeback — [Payment ID]"',
          '📋 File a cybercrime complaint at <strong>cybercrime.gov.in</strong> or nearest cyber police station.'
        ],
        note: '⚖️ RBI 2017: Report within 3 days → zero liability. 4–7 days → max ₹25,000. After 7 days → bank policy.',
        escalation: null,
        nextPrompts: [
          { label: '🔄 Track refund', prompt: 'My refund has not been received yet' }
        ],
        category: 'security'
      },
      {
        id: 'settlement',
        keywords: ['settlement','merchant','payout','when will i get','business payment','t+2','vendor','not received payment','my shop'],
        title: '🏦 Settlement Delay',
        summary: 'Razorpay follows a T+2 cycle — weekends and holidays don\'t count.',
        steps: [
          '<strong>T+0</strong>: Customer pays → Razorpay captures.',
          '<strong>T+1</strong>: Razorpay processes and batches.',
          '<strong>T+2</strong>: Amount credited to your bank between <strong>2 PM – 6 PM IST</strong>.',
          'Go to Dashboard → Settlements → check for <strong>UTR number</strong> and "On Hold" flags.'
        ],
        note: '⚡ Need money faster? Enable Instant Settlement in your Razorpay dashboard (~0.3% fee, 30 min).',
        escalation: null,
        nextPrompts: [
          { label: '🔄 Refund issue', prompt: 'My refund has not been received yet' }
        ],
        category: 'merchant'
      }
    ],
    fallback: {
      title: '🤖 Tell me your issue',
      summary: 'I couldn\'t pinpoint the exact problem. Here are quick safety tips:',
      steps: [
        '💳 Card declined? Enable online/international transactions in your bank app.',
        '📱 UPI not working? Check if the bank-linked SIM is in the same phone.',
        '🔐 NEVER share OTP, CVV, or UPI PIN — not even with "bank officials".',
        '⏰ Most auto-reversals happen within 24–48 hours without any action needed.'
      ],
      note: 'Use the quick buttons below or type your exact issue.',
      nextPrompts: [
        { label: '🔄 Refund',  prompt: 'My refund has not been received yet' },
        { label: '❌ Failed',  prompt: 'My payment is stuck and showing pending' },
        { label: '🛡️ Fraud',  prompt: 'I see a transaction I did not authorise' }
      ],
      category: 'general'
    },
    quickActions: [
      { label: '🔄 Refund Status',      prompt: 'My refund has not been received yet' },
      { label: '❌ Payment Failed',      prompt: 'My payment is stuck and showing pending' },
      { label: '📵 UPI Issue',          prompt: 'My UPI payment is not going through' },
      { label: '🛡️ Unauthorized Txn',  prompt: 'I see a transaction I did not authorise' }
    ],
    ui: {
      welcome_badge:   'Secure · Instant · Multilingual',
      welcome_title:   'Hi, I\'m Razor-Relief.',
      welcome_sub:     'Pick your language, tap your issue, and get a direct fix in seconds.',
      flow_language:   'Language',
      flow_issue:      'Issue',
      flow_fix:        'Fix',
      placeholder:     'Describe your payment issue...',
      thinking:        'Analysing your issue...',
      engine_active:   'Support Ready',
      escalation_title:'📧 Auto-Generated Escalation Email',
      copy:            '📋 Copy',
      copied:          '✅ Copied',
      confidence:      'Confidence',
      toast_copied:    '📋 Email copied to clipboard!',
      toast_selected:  '📋 Text selected — press Ctrl+C'
    }
  },

  // ══════════════════════════════════════
  //  HINDI (हिंदी)
  // ══════════════════════════════════════
  hi: {
    issues: [
      { icon: '🔄', label: 'रिफंड नहीं आया',         hint: 'कैंसल के बाद पैसे वापस नहीं आए',          prompt: 'मेरा रिफंड अभी तक नहीं आया' },
      { icon: '❌', label: 'पेमेंट फेल / अटकी',      hint: 'पैसे कटे पर ऑर्डर कन्फर्म नहीं हुआ',      prompt: 'मेरी पेमेंट अटकी है और पेंडिंग दिख रही है' },
      { icon: '📵', label: 'UPI / नेट बैंकिंग',      hint: 'ऐप एरर, टाइमआउट, गलत अकाउंट',            prompt: 'मेरी UPI पेमेंट नहीं हो रही' },
      { icon: '💳', label: 'कार्ड डिक्लाइन',          hint: 'चेकआउट पर कार्ड रिजेक्ट हुआ',             prompt: 'मेरा कार्ड पेमेंट के दौरान डिक्लाइन हुआ' },
      { icon: '🛡️', label: 'अनजान ट्रांजेक्शन',      hint: 'ऐसा लेनदेन जो मैंने नहीं किया',           prompt: 'मेरे खाते में कोई अनजान ट्रांजेक्शन है' },
      { icon: '🏦', label: 'सेटलमेंट में देरी',        hint: 'मर्चेंट के पैसे नहीं मिले',                prompt: 'मेरा सेटलमेंट कब मिलेगा?' },
    ],
    scenarios: [
      {
        id: 'refund',
        keywords: ['refund','रिफंड','पैसे वापस','पैसा वापस','वापसी','कैशबैक','रिवर्स','नहीं आया','नहीं मिला'],
        title: '🔄 रिफंड स्टेटस',
        summary: 'Razorpay ने रिफंड प्रोसेस कर दिया है — अब देरी आपके बैंक की तरफ से है।',
        steps: [
          'Razorpay रिफंड <strong>तुरंत</strong> रिलीज कर देता है — यह उनके पास नहीं रहता।',
          'आपके बैंक का TAT <strong>5–7 कार्य दिवस</strong> है। NEFT में 10 दिन तक लग सकते हैं।',
          'बैंक स्टेटमेंट चेक करें — "Razorpay Refund" नाम से क्रेडिट एंट्री देखें।',
          '7 दिन बाद भी क्रेडिट नहीं? नीचे दिया एस्केलेशन ईमेल भेजें।'
        ],
        note: '⚡ वीकेंड और बैंक हॉलिडे TAT में नहीं गिने जाते।',
        escalation: `विषय: तत्काल — रिफंड प्राप्त नहीं | Payment ID: pay_XXXXXXXXXXXX

सेवा में: नोडल ऑफिसर
Razorpay Software Private Ltd.

महोदय/महोदया,

मैं RBI Ombudsman Scheme 2021 के तहत एक लंबित रिफंड एस्केलेट कर रहा/रही हूँ।

विवरण:
- Payment ID: pay_XXXXXXXXXXXX
- राशि: ₹X,XXX
- भुगतान तिथि: DD/MM/YYYY
- रिफंड शुरू: DD/MM/YYYY

मानक TAT पूरा होने के बाद भी क्रेडिट नहीं हुआ।
कृपया 48 घंटों में प्रोसेस करें, अन्यथा Banking Ombudsman में शिकायत करूँगा/गी।

सादर,
[नाम] | [ईमेल] | [फोन]`,
        nextPrompts: [
          { label: '📵 UPI समस्या', prompt: 'मेरी UPI पेमेंट नहीं हो रही' },
          { label: '🛡️ फ्रॉड रिपोर्ट', prompt: 'मेरे खाते में कोई अनजान ट्रांजेक्शन है' }
        ],
        category: 'refund'
      },
      {
        id: 'stuck',
        keywords: ['stuck','अटक','फेल','पेंडिंग','नहीं हो रहा','टाइमआउट','एरर','कट गया','पैसा कट गया','ऑर्डर नहीं','पेमेंट नहीं'],
        title: '❌ पेमेंट फेल / अटकी',
        summary: 'UPI टाइमआउट की वजह से पेमेंट अटकी। पैसे सेफ हैं, अपने आप वापस आएंगे।',
        steps: [
          'बैंक अकाउंट चेक करें। पैसे कटे हैं तो <strong>24–48 घंटों में ऑटो-रिवर्स</strong> होंगे (RBI नियम)।',
          '"Transaction Pending" स्क्रीन का स्क्रीनशॉट लें — यह आपका सबूत है।',
          'तुरंत दोबारा पेमेंट न करें — पहले रिवर्सल का इंतजार करें।',
          'ऑर्डर कन्फर्म नहीं, पैसे कट गए? मर्चेंट को <strong>T+5 दिनों में रिफंड देना जरूरी है</strong> (NPCI)।'
        ],
        note: '🛡️ कभी भी UPI PIN या OTP किसी को न बताएं — चाहे वो खुद को बैंक अधिकारी बताए।',
        escalation: null,
        nextPrompts: [
          { label: '🔄 रिफंड देखें',   prompt: 'मेरा रिफंड अभी तक नहीं आया' },
          { label: '🛡️ फ्रॉड रिपोर्ट', prompt: 'मेरे खाते में कोई अनजान ट्रांजेक्शन है' }
        ],
        category: 'technical'
      },
      {
        id: 'upi',
        keywords: ['upi','नेट बैंकिंग','phonepe','gpay','paytm','नहीं हो रही','ऐप एरर','नहीं चल रहा'],
        title: '📵 UPI / नेट बैंकिंग समस्या',
        summary: 'ज्यादातर UPI फेलियर SIM या PSP हैंडल की समस्या होती है — बैंक की नहीं।',
        steps: [
          'आपके <strong>बैंक से लिंक SIM</strong> उसी फोन में होनी चाहिए जिसमें UPI ऐप है।',
          'Cache साफ करें: Settings → Apps → [UPI App] → Clear Cache, फिर ट्राई करें।',
          'दूसरी UPI ऐप ट्राई करें (PhonePe vs GPay vs Paytm) — हर एक का PSP अलग है।',
          'बैंक का मेंटेनेंस चेक करें (अक्सर रात 12–2 बजे या वीकेंड सुबह)।'
        ],
        note: '⏰ अगर कुछ काम नहीं आया — 2 घंटे रुकें। NPCI ज्यादातर टाइमआउट अपने आप ठीक करता है।',
        escalation: null,
        nextPrompts: [
          { label: '❌ पेमेंट अटकी', prompt: 'मेरी पेमेंट अटकी है और पेंडिंग दिख रही है' },
          { label: '🔄 रिफंड चाहिए', prompt: 'मेरा रिफंड अभी तक नहीं आया' }
        ],
        category: 'technical'
      },
      {
        id: 'card',
        keywords: ['card','कार्ड','डिक्लाइन','क्रेडिट कार्ड','डेबिट कार्ड','रिजेक्ट','काम नहीं'],
        title: '💳 कार्ड डिक्लाइन',
        summary: 'कार्ड डिक्लाइन — लिमिट, सिक्योरिटी ब्लॉक, या मर्चेंट सेटिंग की वजह से।',
        steps: [
          'बैंक ऐप में <strong>ऑनलाइन / इंटरनेशनल ट्रांजेक्शन</strong> चेक करें — ऐक्टिव होना चाहिए।',
          'अपनी <strong>डेली ऑनलाइन स्पेंडिंग लिमिट</strong> चेक करें।',
          'ऑटोफिल की जगह कार्ड डिटेल मैन्युअली टाइप करके ट्राई करें।',
          'कार्ड के पीछे के नंबर पर कॉल करके बैंक से लिमिट बढ़वाएं।'
        ],
        note: '💡 ज्यादातर ब्लॉक बैंक को कॉल करने के कुछ मिनटों में हट जाते हैं।',
        escalation: null,
        nextPrompts: [
          { label: '📵 UPI ट्राई करें', prompt: 'मेरी UPI पेमेंट नहीं हो रही' },
          { label: '❌ पेमेंट अटकी',   prompt: 'मेरी पेमेंट अटकी है और पेंडिंग दिख रही है' }
        ],
        category: 'technical'
      },
      {
        id: 'chargeback',
        keywords: ['chargeback','चार्जबैक','धोखाधड़ी','फ्रॉड','अनधिकृत','मैंने नहीं किया','हैक','अजनबी','अनजान'],
        title: '🛡️ अनजान ट्रांजेक्शन',
        summary: '3 दिन में रिपोर्ट करें — RBI देता है ज़ीरो देनदारी।',
        steps: [
          '🔒 <strong>तुरंत कार्ड/UPI ब्लॉक करें</strong> — बैंक की 24/7 हेल्पलाइन अभी कॉल करें।',
          '📝 पेमेंट ऐप में <strong>24 घंटों के अंदर</strong> विवाद दर्ज करें।',
          '📧 बैंक को ईमेल करें: "Unauthorized Transaction Chargeback — [Payment ID]"',
          '📋 <strong>cybercrime.gov.in</strong> पर या नजदीकी साइबर पुलिस स्टेशन में शिकायत दर्ज करें।'
        ],
        note: '⚖️ RBI 2017: 3 दिन में रिपोर्ट → ज़ीरो देनदारी। 4–7 दिन → अधिकतम ₹25,000। 7 दिन बाद → बैंक पॉलिसी।',
        escalation: null,
        nextPrompts: [
          { label: '🔄 रिफंड ट्रैक करें', prompt: 'मेरा रिफंड अभी तक नहीं आया' }
        ],
        category: 'security'
      },
      {
        id: 'settlement',
        keywords: ['settlement','सेटलमेंट','मर्चेंट','पेआउट','कब मिलेगा','दुकान','वेंडर'],
        title: '🏦 सेटलमेंट में देरी',
        summary: 'Razorpay T+2 चक्र फॉलो करता है — वीकेंड और छुट्टियाँ नहीं गिनती।',
        steps: [
          '<strong>T+0</strong>: कस्टमर पे करता है → Razorpay कैप्चर करता है।',
          '<strong>T+1</strong>: Razorpay बैच प्रोसेस करता है।',
          '<strong>T+2</strong>: राशि आपके बैंक में <strong>दोपहर 2–6 बजे</strong> क्रेडिट होती है।',
          'Dashboard → Settlements → <strong>UTR नंबर</strong> और "On Hold" फ्लैग चेक करें।'
        ],
        note: '⚡ जल्दी चाहिए? Razorpay Dashboard में Instant Settlement ऐक्टिव करें (~0.3% फीस, 30 मिनट)।',
        escalation: null,
        nextPrompts: [
          { label: '🔄 रिफंड समस्या', prompt: 'मेरा रिफंड अभी तक नहीं आया' }
        ],
        category: 'merchant'
      }
    ],
    fallback: {
      title: '🤖 अपनी समस्या बताएं',
      summary: 'मैं सटीक समस्या नहीं पकड़ पाया। कुछ जरूरी सुझाव:',
      steps: [
        '💳 कार्ड डिक्लाइन? बैंक ऐप में ऑनलाइन ट्रांजेक्शन ऐक्टिव करें।',
        '📱 UPI नहीं चल रहा? बैंक से लिंक SIM उसी फोन में होनी चाहिए।',
        '🔐 OTP, CVV, UPI PIN कभी किसी को न बताएं।',
        '⏰ ज्यादातर ऑटो-रिवर्सल 24–48 घंटों में हो जाता है।'
      ],
      note: 'नीचे के बटन दबाएं या अपनी समस्या टाइप करें।',
      nextPrompts: [
        { label: '🔄 रिफंड',  prompt: 'मेरा रिफंड अभी तक नहीं आया' },
        { label: '❌ फेल',    prompt: 'मेरी पेमेंट अटकी है और पेंडिंग दिख रही है' },
        { label: '🛡️ फ्रॉड', prompt: 'मेरे खाते में कोई अनजान ट्रांजेक्शन है' }
      ],
      category: 'general'
    },
    quickActions: [
      { label: '🔄 रिफंड स्टेटस',     prompt: 'मेरा रिफंड अभी तक नहीं आया' },
      { label: '❌ पेमेंट फेल',        prompt: 'मेरी पेमेंट अटकी है और पेंडिंग दिख रही है' },
      { label: '📵 UPI समस्या',        prompt: 'मेरी UPI पेमेंट नहीं हो रही' },
      { label: '🛡️ अनजान ट्रांजेक्शन', prompt: 'मेरे खाते में कोई अनजान ट्रांजेक्शन है' }
    ],
    ui: {
      welcome_badge:   'सुरक्षित · तुरंत · बहुभाषी',
      welcome_title:   'नमस्ते, मैं Razor-Relief हूँ।',
      welcome_sub:     'भाषा चुनें, समस्या टैप करें, सेकंडों में सीधा समाधान पाएं।',
      flow_language:   'भाषा',
      flow_issue:      'समस्या',
      flow_fix:        'समाधान',
      placeholder:     'अपनी भुगतान समस्या लिखें...',
      thinking:        'विश्लेषण कर रहे हैं...',
      engine_active:   'सपोर्ट तैयार',
      escalation_title:'📧 ऑटो-जनरेटेड एस्केलेशन ईमेल',
      copy:            '📋 कॉपी',
      copied:          '✅ कॉपी हुआ',
      confidence:      'कॉन्फिडेंस',
      toast_copied:    '📋 ईमेल क्लिपबोर्ड पर कॉपी!',
      toast_selected:  '📋 टेक्स्ट सेलेक्ट — Ctrl+C दबाएं'
    }
  },

  // ══════════════════════════════════════
  //  MARATHI (मराठी)
  // ══════════════════════════════════════
  mr: {
    issues: [
      { icon: '🔄', label: 'रिफंड मिळाला नाही',      hint: 'कॅन्सल केल्यावर पैसे परत नाहीत',         prompt: 'माझा रिफंड अजून आला नाही' },
      { icon: '❌', label: 'पेमेंट फेल / अडकलेले',   hint: 'पैसे कट झाले पण ऑर्डर नाही',             prompt: 'माझे पेमेंट अडकले आहे' },
      { icon: '📵', label: 'UPI / नेट बँकिंग',       hint: 'ऐप एरर, टाइमआउट, चुकीचे खाते',          prompt: 'माझे UPI पेमेंट होत नाही' },
      { icon: '💳', label: 'कार्ड डिक्लाइन',          hint: 'चेकआउटवर कार्ड नाकारले',                prompt: 'माझे कार्ड पेमेंटच्या वेळी डिक्लाइन झाले' },
      { icon: '🛡️', label: 'अनधिकृत व्यवहार',        hint: 'मी न केलेला व्यवहार',                   prompt: 'माझ्या खात्यात एक अनोळखी व्यवहार आहे' },
      { icon: '🏦', label: 'सेटलमेंट उशीर',           hint: 'व्यापाऱ्याचे पैसे मिळाले नाहीत',        prompt: 'माझे सेटलमेंट कधी मिळेल?' },
    ],
    scenarios: [
      {
        id: 'refund',
        keywords: ['refund','रिफंड','पैसे परत','परतावा','परत','मिळाला नाही','नाही आला','पैसे कट'],
        title: '🔄 रिफंड स्टेटस',
        summary: 'Razorpay ने रिफंड प्रोसेस केला आहे — आता उशीर तुमच्या बँकेच्या बाजूने आहे।',
        steps: [
          'Razorpay रिफंड <strong>लगेच</strong> सोडतो — तो त्यांच्याकडे नसतो।',
          'तुमच्या बँकेचा TAT <strong>5–7 कार्यदिवस</strong> आहे। NEFT साठी 10 दिवस लागू शकतात।',
          'बँक स्टेटमेंट तपासा — "Razorpay Refund" नावाने क्रेडिट एंट्री पाहा।',
          '7 दिवसांनंतरही क्रेडिट नाही? खाली दिलेला एस्केलेशन ईमेल पाठवा।'
        ],
        note: '⚡ वीकेंड आणि बँक सुट्ट्या TAT मध्ये मोजल्या जात नाहीत।',
        escalation: `विषय: तातडीचे — रिफंड मिळाले नाही | Payment ID: pay_XXXXXXXXXXXX

प्रति: नोडल ऑफिसर
Razorpay Software Private Ltd.

महोदय/महोदया,

RBI Ombudsman Scheme 2021 अंतर्गत मी एक प्रलंबित रिफंड एस्केलेट करत आहे।

तपशील:
- Payment ID: pay_XXXXXXXXXXXX
- रक्कम: ₹X,XXX
- पेमेंट तारीख: DD/MM/YYYY
- रिफंड सुरू: DD/MM/YYYY

मानक TAT संपूनही खात्यात रक्कम जमा झाली नाही।
कृपया 48 तासांत प्रोसेस करावे, अन्यथा Banking Ombudsman कडे तक्रार करेन।

आभार,
[नाव] | [ईमेल] | [फोन]`,
        nextPrompts: [
          { label: '📵 UPI समस्या',  prompt: 'माझे UPI पेमेंट होत नाही' },
          { label: '🛡️ फ्रॉड नोंद', prompt: 'माझ्या खात्यात एक अनोळखी व्यवहार आहे' }
        ],
        category: 'refund'
      },
      {
        id: 'stuck',
        keywords: ['stuck','अडकले','फेल','पेंडिंग','होत नाही','टाइमआउट','एरर','पैसे कट झाले','ऑर्डर नाही','पेमेंट अडकले'],
        title: '❌ पेमेंट फेल / अडकलेले',
        summary: 'UPI टाइमआउटमुळे पेमेंट अडकले. पैसे सुरक्षित आहेत, आपोआप परत येतील.',
        steps: [
          'बँक खाते तपासा। पैसे कापले असतील तर <strong>24–48 तासांत ऑटो-रिव्हर्स</strong> होतील (RBI नियम)।',
          '"Transaction Pending" स्क्रीनचा स्क्रीनशॉट घ्या — हा तुमचा पुरावा आहे।',
          'लगेच पुन्हा पेमेंट करू नका — आधी रिव्हर्सलची वाट पाहा।',
          'ऑर्डर कन्फर्म नाही, पैसे गेले? व्यापाऱ्याने <strong>T+5 दिवसांत रिफंड देणे बंधनकारक</strong> आहे (NPCI)।'
        ],
        note: '🛡️ OTP, CVV किंवा UPI PIN कधीही कोणाला देऊ नका — "बँक अधिकारी" म्हणणाऱ्यालाही नाही।',
        escalation: null,
        nextPrompts: [
          { label: '🔄 रिफंड तपासा',  prompt: 'माझा रिफंड अजून आला नाही' },
          { label: '🛡️ फ्रॉड नोंद',   prompt: 'माझ्या खात्यात एक अनोळखी व्यवहार आहे' }
        ],
        category: 'technical'
      },
      {
        id: 'upi',
        keywords: ['upi','नेट बँकिंग','phonepe','gpay','paytm','होत नाही','ऐप एरर','काम नाही'],
        title: '📵 UPI / नेट बँकिंग समस्या',
        summary: 'बहुतेक UPI अयशस्वी SIM किंवा PSP हँडल समस्या असते — बँकेची नाही।',
        steps: [
          'तुमच्या <strong>बँकेशी लिंक SIM</strong> ती फोनमध्येच असणे आवश्यक आहे जिथे UPI ऐप आहे।',
          'Cache साफ करा: Settings → Apps → [UPI App] → Clear Cache, नंतर पुन्हा प्रयत्न करा।',
          'दुसरी UPI ऐप वापरा (PhonePe vs GPay vs Paytm) — प्रत्येकाचा PSP वेगळा असतो।',
          'बँकेचे देखभाल वेळापत्रक तपासा (सहसा रात्री 12–2 वा. किंवा वीकेंड सकाळी)।'
        ],
        note: '⏰ कुठलेही काम आले नाही — 2 तास थांबा। NPCI बहुतेक टाइमआउट आपोआप दुरुस्त करतो।',
        escalation: null,
        nextPrompts: [
          { label: '❌ पेमेंट अडकले', prompt: 'माझे पेमेंट अडकले आहे' },
          { label: '🔄 रिफंड हवे',    prompt: 'माझा रिफंड अजून आला नाही' }
        ],
        category: 'technical'
      },
      {
        id: 'card',
        keywords: ['card','कार्ड','डिक्लाइन','क्रेडिट कार्ड','डेबिट कार्ड','नाकारले','काम नाही'],
        title: '💳 कार्ड डिक्लाइन',
        summary: 'कार्ड डिक्लाइन — मर्यादा, सुरक्षा ब्लॉक किंवा व्यापारी सेटिंगमुळे।',
        steps: [
          'बँक ऐपमध्ये <strong>ऑनलाइन / आंतरराष्ट्रीय व्यवहार</strong> तपासा — चालू असणे आवश्यक आहे।',
          'तुमची <strong>दैनिक ऑनलाइन खर्च मर्यादा</strong> तपासा।',
          'ऑटोफिलऐवजी कार्ड तपशील मॅन्युअली टाइप करून प्रयत्न करा।',
          'कार्डच्या मागील नंबरवर कॉल करून बँकेकडून मर्यादा वाढवून घ्या।'
        ],
        note: '💡 बहुतेक ब्लॉक बँकेला कॉल केल्यानंतर काही मिनिटांत उठतात।',
        escalation: null,
        nextPrompts: [
          { label: '📵 UPI वापरा',    prompt: 'माझे UPI पेमेंट होत नाही' },
          { label: '❌ पेमेंट अडकले', prompt: 'माझे पेमेंट अडकले आहे' }
        ],
        category: 'technical'
      },
      {
        id: 'chargeback',
        keywords: ['chargeback','चार्जबॅक','फसवणूक','फ्रॉड','अनधिकृत','मी नाही','हॅक','अनोळखी','माहीत नाही'],
        title: '🛡️ अनधिकृत व्यवहार',
        summary: '3 दिवसांत तक्रार करा — RBI देतो शून्य देयता।',
        steps: [
          '🔒 <strong>लगेच कार्ड/UPI ब्लॉक करा</strong> — बँकेची 24/7 हेल्पलाइन आत्ताच कॉल करा।',
          '📝 पेमेंट ऐपमध्ये <strong>24 तासांत</strong> विवाद नोंदवा।',
          '📧 बँकेला ईमेल करा: "Unauthorized Transaction Chargeback — [Payment ID]"',
          '📋 <strong>cybercrime.gov.in</strong> वर किंवा जवळच्या सायबर पोलीस स्टेशनमध्ये तक्रार नोंदवा।'
        ],
        note: '⚖️ RBI 2017: 3 दिवसांत नोंद → शून्य देयता। 4–7 दिवस → कमाल ₹25,000। 7 नंतर → बँक धोरण।',
        escalation: null,
        nextPrompts: [
          { label: '🔄 रिफंड ट्रॅक करा', prompt: 'माझा रिफंड अजून आला नाही' }
        ],
        category: 'security'
      },
      {
        id: 'settlement',
        keywords: ['settlement','सेटलमेंट','मर्चंट','पेआउट','कधी मिळेल','दुकान','vendor'],
        title: '🏦 सेटलमेंट उशीर',
        summary: 'Razorpay T+2 चक्र पाळतो — वीकेंड आणि सुट्ट्या मोजत नाहीत।',
        steps: [
          '<strong>T+0</strong>: ग्राहक पे करतो → Razorpay कॅप्चर करतो।',
          '<strong>T+1</strong>: Razorpay बॅच प्रोसेस करतो।',
          '<strong>T+2</strong>: रक्कम तुमच्या बँकेत <strong>दु. 2–6 वाजता</strong> जमा होते।',
          'Dashboard → Settlements → <strong>UTR नंबर</strong> आणि "On Hold" फ्लॅग तपासा।'
        ],
        note: '⚡ लवकर हवे? Razorpay Dashboard मध्ये Instant Settlement चालू करा (~0.3% शुल्क, 30 मिनिटे)।',
        escalation: null,
        nextPrompts: [
          { label: '🔄 रिफंड समस्या', prompt: 'माझा रिफंड अजून आला नाही' }
        ],
        category: 'merchant'
      }
    ],
    fallback: {
      title: '🤖 तुमची समस्या सांगा',
      summary: 'नक्की समस्या ओळखता आली नाही. काही महत्त्वाच्या सूचना:',
      steps: [
        '💳 कार्ड डिक्लाइन? बँक ऐपमध्ये ऑनलाइन व्यवहार चालू करा।',
        '📱 UPI चालत नाही? बँकेशी लिंक SIM त्याच फोनमध्ये असणे आवश्यक।',
        '🔐 OTP, CVV, UPI PIN कधीच कोणाला देऊ नका।',
        '⏰ बहुतेक ऑटो-रिव्हर्सल 24–48 तासांत होते।'
      ],
      note: 'खाली बटणे दाबा किंवा तुमची समस्या टाइप करा।',
      nextPrompts: [
        { label: '🔄 रिफंड',  prompt: 'माझा रिफंड अजून आला नाही' },
        { label: '❌ फेल',    prompt: 'माझे पेमेंट अडकले आहे' },
        { label: '🛡️ फ्रॉड', prompt: 'माझ्या खात्यात एक अनोळखी व्यवहार आहे' }
      ],
      category: 'general'
    },
    quickActions: [
      { label: '🔄 रिफंड स्टेटस',    prompt: 'माझा रिफंड अजून आला नाही' },
      { label: '❌ पेमेंट फेल',       prompt: 'माझे पेमेंट अडकले आहे' },
      { label: '📵 UPI समस्या',       prompt: 'माझे UPI पेमेंट होत नाही' },
      { label: '🛡️ अनधिकृत व्यवहार', prompt: 'माझ्या खात्यात एक अनोळखी व्यवहार आहे' }
    ],
    ui: {
      welcome_badge:   'सुरक्षित · त्वरित · बहुभाषिक',
      welcome_title:   'नमस्कार, मी Razor-Relief आहे.',
      welcome_sub:     'भाषा निवडा, समस्या टॅप करा, सेकंदांत थेट उपाय मिळवा.',
      flow_language:   'भाषा',
      flow_issue:      'समस्या',
      flow_fix:        'उपाय',
      placeholder:     'तुमची पेमेंट समस्या लिहा...',
      thinking:        'विश्लेषण करत आहे...',
      engine_active:   'सपोर्ट तयार',
      escalation_title:'📧 ऑटो-जनरेटेड एस्केलेशन ईमेल',
      copy:            '📋 कॉपी',
      copied:          '✅ कॉपी झाले',
      confidence:      'कॉन्फिडन्स',
      toast_copied:    '📋 ईमेल क्लिपबोर्डवर कॉपी!',
      toast_selected:  '📋 मजकूर निवडला — Ctrl+C दाबा'
    }
  }
};

// ─── ENGINE CLASS ────────────────────────────────

class MockAIEngine {
  constructor(lang = 'en') {
    this.currentLang = lang;
    this.conversationCount = 0;
  }

  setLanguage(lang) {
    if (!SCENARIOS_DB[lang]) return false;
    this.currentLang = lang;
    return true;
  }

  getDB() { return SCENARIOS_DB[this.currentLang]; }
  getUI() { return this.getDB().ui; }
  getQuickActions() { return this.getDB().quickActions; }
  getIssueOptions() { return this.getDB().issues; }

  async analyzeQuery(userInput) {
    this.conversationCount++;
    const input = userInput.toLowerCase().trim();
    const db = this.getDB();
    await this._think();

    for (const s of db.scenarios) {
      const hit = s.keywords.find(kw => input.includes(kw.toLowerCase()));
      if (hit) {
        return {
          title:       s.title,
          summary:     s.summary,
          steps:       s.steps,
          note:        s.note,
          escalation:  s.escalation || null,
          nextPrompts: s.nextPrompts || [],
          category:    s.category,
          confidence:  this._confidence(input, s.keywords)
        };
      }
    }

    const fb = db.fallback;
    return {
      title:       fb.title,
      summary:     fb.summary,
      steps:       fb.steps,
      note:        fb.note,
      escalation:  null,
      nextPrompts: fb.nextPrompts || [],
      category:    fb.category,
      confidence:  0.60
    };
  }

  _think() {
    return new Promise(r => setTimeout(r, 1400 + Math.random() * 900));
  }

  _confidence(input, keywords) {
    const hits = keywords.filter(kw => input.includes(kw.toLowerCase())).length;
    return Math.min(0.78 + hits * 0.07, 0.98);
  }
}

window.MockAIEngine = MockAIEngine;
