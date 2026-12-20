(function (root, factory) {
  const data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.PayReliefData = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const intents = [
    {
      id: "refund", name: "Refund delay", color: "#5368e8", owner: "Refund operations",
      train: [
        "My refund has not reached my bank account", "The merchant issued a refund but I never received it",
        "Refund pending for several days", "Where is the money returned for my cancelled order",
        "My refund status says processed but balance is unchanged", "Waiting for refund credit after cancellation",
        "The store promised a refund and it is missing", "Refund amount not credited yet",
        "Paisa wapas nahi aaya refund pending hai", "मेरा रिफंड अभी तक नहीं आया",
        "माझा परतावा अजून मिळाला नाही", "Refund credited date passed but no money received"
      ],
      test: ["The return was refunded yesterday but the credit is missing", "Mera refund abhi tak nahi mila", "Cancelled purchase refund still pending in account"],
      articles: [
        ["Check refund progress", "Compare the merchant's refund confirmation with your account statement. Ask the merchant for the refund reference if the credit is missing."],
        ["Prepare a refund case", "Collect the order reference, refund confirmation and relevant dates. Share these through the merchant's official support channel."]
      ]
    },
    {
      id: "failed", name: "Payment failed", color: "#e78049", owner: "Payment operations",
      train: ["Money debited but order not confirmed", "Payment failed after my account was charged", "Checkout failed and the order was not created",
        "Amount deducted but no order appeared", "Payment timed out at checkout after debit", "Transaction failed and merchant did not get payment",
        "Paisa kat gaya par order nahi mila", "Paise kat gaye order confirm nahi hua", "पैसा कट गया लेकिन ऑर्डर नहीं मिला",
        "पैसे कटले पण ऑर्डर मिळाला नाही", "Bank debit happened but purchase failed", "Order confirmation missing after a failed payment"],
      test: ["I was charged at checkout but the order failed", "Paise katle pan order milala nahi", "Payment unsuccessful and money deducted from account"],
      articles: [
        ["Reconcile an unconfirmed order", "Check the order history and payment receipt before trying again. Record the transaction reference and ask the merchant to confirm the order state."],
        ["Collect checkout evidence", "Keep the payment timestamp, amount and order reference together. Contact the merchant if the payment and order records disagree."]
      ]
    },
    {
      id: "duplicate", name: "Duplicate charge", color: "#ad72cf", owner: "Reconciliation",
      train: ["I was charged twice for the same order", "Two debits for one purchase", "Duplicate payment on my statement",
        "The same transaction appears twice", "My account was debited two times", "I paid once but got two charges",
        "Double charge for a single order", "Two identical payments for one invoice", "Do baar paise kat gaye",
        "मुझसे दो बार पैसे कटे", "एकाच ऑर्डरसाठी दोनदा पैसे कटले", "Extra charge after paying once"],
      test: ["One purchase shows two separate debits", "Ek order ke liye double payment ho gaya", "Charged two times for a single checkout"],
      articles: [
        ["Compare duplicate debits", "Compare the two transaction references and timestamps with the order record. A pending entry and a completed charge may represent different states."],
        ["Request reconciliation", "Provide both payment references and the single order reference to the merchant so the duplicate can be investigated."]
      ]
    },
    {
      id: "unknown", name: "Unrecognized payment", color: "#d15f78", owner: "Customer support",
      train: ["I do not recognize this transaction", "Unknown payment appeared on my statement", "Someone made a purchase I did not authorize",
        "There is a charge I never made", "Unrecognized debit from my account", "I did not make this payment",
        "This transaction is not mine", "Unexpected payment to a merchant I do not know", "Maine ye payment nahi kiya",
        "यह पेमेंट मैंने नहीं किया", "हे पेमेंट मी केले नाही", "I do not know this merchant charge"],
      test: ["A transaction on my statement is unfamiliar", "Ye payment maine nahi kiya", "I never authorized the charge shown today"],
      articles: [
        ["Report an unfamiliar payment", "Use the bank or payment provider's official support channel to report the unrecognized transaction. Keep the transaction reference and date."],
        ["Document the transaction", "Record the merchant name and amount as shown on the statement. Share only the details requested through the official reporting process."]
      ]
    },
    {
      id: "settlement", name: "Merchant settlement", color: "#2b9f94", owner: "Merchant operations",
      train: ["Our merchant settlement has not arrived", "Payout to the business bank account is pending", "Settlement batch missing from merchant dashboard",
        "Merchant payout is on hold", "Where is the settlement UTR", "Business settlement amount is delayed",
        "Our store payout has not been deposited", "Settlement report shows pending payout", "Merchant bank settlement is overdue",
        "मेरा मर्चेंट सेटलमेंट नहीं आया", "व्यापाऱ्याचे सेटलमेंट बाकी आहे", "Payout batch not credited to business account"],
      test: ["Our business payout is still pending settlement", "Merchant dashboard shows settlement processing", "Settlement batch has not reached our bank"],
      articles: [
        ["Reconcile a settlement batch", "Compare the settlement batch ID and payout status with the business account statement. Record any hold reason shown in the merchant dashboard."],
        ["Escalate a missing payout", "Send the settlement ID, batch date and relevant bank reference to the provider's merchant support channel."]
      ]
    },
    {
      id: "subscription", name: "Subscription billing", color: "#7277a8", owner: "Billing operations",
      train: ["My subscription was charged again", "Autopay keeps billing after cancellation", "Recurring payment for my membership",
        "I want to understand this monthly subscription charge", "Subscription renewal debit was unexpected", "Automatic mandate charged for a subscription",
        "Recurring billing continued after I cancelled", "Membership renewal payment is pending", "AutoPay subscription payment issue",
        "Subscription ka paisa phir kat gaya", "सब्सक्रिप्शन का पैसा फिर कटा", "मासिक वर्गणीचे पैसे पुन्हा कटले"],
      test: ["My membership renewed and billed automatically", "Autopay charged my monthly subscription again", "Recurring subscription charge after cancellation"],
      articles: [
        ["Review recurring billing", "Compare the subscription renewal date and cancellation confirmation with the charge. Contact the subscription provider about any discrepancy."],
        ["Prepare a billing request", "Include the subscription reference, billing date and cancellation confirmation when contacting the provider."]
      ]
    },
    {
      id: "card", name: "Card declined", color: "#b48237", owner: "Card support",
      train: ["My card was declined at checkout", "Credit card payment rejected", "Debit card declined by issuer",
        "The merchant says card declined", "Card transaction rejected without a debit", "My bank card payment is being declined",
        "Credit card checkout keeps failing", "Card authorization was declined", "Debit card not accepted for this payment",
        "Card se payment decline ho gaya", "मेरा कार्ड पेमेंट रिजेक्ट हुआ", "कार्ड पेमेंट नाकारले गेले"],
      test: ["The issuer declined my credit card payment", "Card authorization rejected at checkout", "My debit card was not accepted"],
      articles: [
        ["Review a declined card payment", "Note the message shown at checkout and whether a debit appears. Contact the card issuer through its official channel for the reason."],
        ["Record the decline", "Keep the merchant name, date and displayed error message. Avoid including card numbers in support notes."]
      ]
    },
    {
      id: "upi", name: "UPI app issue", color: "#4087ba", owner: "UPI support",
      train: ["My UPI app cannot send a payment", "PhonePe payment request is not working", "Google Pay UPI transfer not going through",
        "UPI collect request is missing", "Paytm UPI app shows an error", "UPI payment app is stuck before authorization",
        "My UPI ID payment is failing before debit", "The UPI app cannot complete a transfer", "BHIM app payment not working",
        "UPI payment nahi ho rahi", "यूपीआई ऐप से पेमेंट नहीं हो रही", "यूपीआय अॅपमधून पेमेंट होत नाही"],
      test: ["PhonePe cannot complete my UPI payment", "Google Pay collect request never appeared", "UPI app shows an error before payment"],
      articles: [
        ["Check a UPI app issue", "Note the app name and displayed error. Check whether a debit occurred before retrying, then use the app's official help channel."],
        ["Prepare UPI support details", "Record the time, app name and transaction reference if one was issued. Include the merchant or recipient context."]
      ]
    }
  ];
  intents.push(
    {
      id: "kyc", name: "KYC hold", color: "#8f78c7", owner: "Merchant onboarding",
      train: ["My merchant KYC is on hold", "Business verification is pending", "Merchant onboarding documents were rejected",
        "Payout held for KYC verification", "The business profile needs identity verification", "KYC documents are awaiting review",
        "Merchant verification status is incomplete", "My business account needs KYC documents", "KYC abhi tak complete nahi hua",
        "मेरा केवाईसी अभी बाकी है", "माझे केवायसी पडताळणी बाकी आहे", "Merchant account is paused for document verification"],
      test: ["Business KYC review is pending", "My merchant documents need verification", "Payout stopped while KYC is reviewed"],
      articles: [
        ["Review verification status", "Check the verification status and document requirements in the official merchant dashboard."],
        ["Resolve a verification hold", "Contact merchant support with the case reference and ask which verification items remain outstanding."]
      ]
    },
    {
      id: "wrong_qr", name: "Wrong recipient", color: "#c06c51", owner: "Payment operations",
      train: ["I paid the wrong QR code", "Sent money to the wrong UPI ID", "Payment went to an incorrect recipient",
        "I scanned the wrong merchant QR", "Transfer sent to the wrong person", "I entered the wrong recipient address",
        "Money sent to another UPI account by mistake", "Wrong QR payment made accidentally", "Galat QR par payment kar diya",
        "गलत यूपीआई आईडी पर पैसे भेजे", "चुकीच्या क्यूआरवर पैसे पाठवले", "I chose the wrong payee when transferring"],
      test: ["I accidentally paid an incorrect UPI recipient", "Wrong QR scanned and payment sent", "Galat UPI ID pe paise bhej diye"],
      articles: [
        ["Document a mistaken transfer", "Record the transaction reference, recipient display name and time. Contact the payment provider through its official help channel."],
        ["Request a transfer review", "Ask the provider about the applicable mistaken-transfer process. Keep the support case reference for follow-up."]
      ]
    },
    {
      id: "dispute", name: "Merchant dispute", color: "#aa789a", owner: "Dispute operations",
      train: ["A customer opened a chargeback against our store", "Merchant dispute needs a response", "Buyer disputed an order payment",
        "We received a chargeback notice", "Our business has a payment dispute", "Customer is disputing a delivered order",
        "Merchant needs to submit dispute evidence", "Chargeback case is open in the dashboard", "Customer ne payment dispute kiya",
        "ग्राहक ने चार्जबैक किया है", "ग्राहकाने व्यवहारावर वाद नोंदवला", "Disputed merchant transaction requires order proof"],
      test: ["Our store received a disputed payment notice", "A buyer filed a chargeback for delivery", "Merchant chargeback evidence is due"],
      articles: [
        ["Review a dispute notice", "Check the dispute reference, response deadline and evidence requirements in the merchant dashboard."],
        ["Prepare dispute evidence", "Collect relevant order and delivery records. Submit the requested evidence through the provider's official dispute process."]
      ]
    },
    {
      id: "international", name: "International payment", color: "#538d91", owner: "Cross-border support",
      train: ["My international card payment failed", "Foreign currency checkout was declined", "Cross border payment is not going through",
        "Overseas merchant rejected my payment", "International transaction was declined by my bank", "I cannot pay a foreign merchant",
        "Payment in USD failed at checkout", "My overseas card purchase was rejected", "International payment nahi ho rahi",
        "विदेशी पेमेंट फेल हुआ", "परदेशी पेमेंट अयशस्वी झाले", "Foreign online payment was rejected"],
      test: ["My payment to an overseas store was declined", "Cross-border checkout did not complete", "Foreign currency payment rejected by issuer"],
      articles: [
        ["Review cross-border payment status", "Record the currency, merchant and displayed payment status. Ask the issuer or provider for the reason through its official channel."],
        ["Prepare cross-border support details", "Keep the date, amount and transaction reference if available. Confirm the merchant's payment status before another attempt."]
      ]
    }
  );
  const outOfScope = [
    "How do I change the display language of this app",
    "What is the weather tomorrow in Pune",
    "Please recommend a recipe for dinner",
    "My delivery address is incorrect",
    "How can I download the monthly invoice",
    "The merchant dashboard page will not load",
    "I need to change the language of the website",
    "Can you tell me about the company office hours"
  ];
  return { version: "1.0.0", intents, outOfScope };
});
