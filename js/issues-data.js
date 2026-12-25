/* Hisaab Kitaab: issues, hotfixes and roadmap. Edit this file to update the Issues page.
   Every text has en + hi. No dates are promised for upcoming items. */
window.HK_ISSUES = {
  version: '1.0.1',
  updated: '25 Dec 2026',

  /* Fixed and improved. tag: fixed | improved | hardened */
  releases: [
    {
      v: '1.0.9',
      next: true,
      status: { en: 'Release 2 · planned', hi: 'रिलीज़ 2 · तय' },
      date: { en: '15 Jan 2027 (target)', hi: '15 जन 2027 (लक्ष्य)' },
      note: {
        en: 'From now on we ship one update a month. Each update carries only features that are finished and tested on a real phone, and anything not ready moves to the next one. Release 2 is version 1.0.9, planned for 15 January 2027.',
        hi: 'अब से हम हर महीने एक अपडेट लाएँगे। हर अपडेट में सिर्फ़ वही फ़ीचर होंगे जो पूरे हो चुके हैं और असली फ़ोन पर परखे गए हैं। जो तैयार नहीं, वह अगले अपडेट में जाएगा। रिलीज़ 2 यानी वर्ज़न 1.0.9, 15 जनवरी 2027 के लिए तय।'
      },
      items: [
        { id: 'p1', tag: 'fixed', area: 'Bills',
          t: { en: 'Pending total counted bills you cannot pay yet', hi: 'पेंडिंग टोटल में वे बिल भी जुड़ते थे जो अभी चुका नहीं सकते' },
          before: { en: 'After you paid a monthly bill, next month\'s copy (locked until its reminder day) was added to Pending and to the pending count. A month with everything paid still showed a large amount.', hi: 'मासिक बिल चुकाने के बाद अगले महीने की कॉपी (रिमाइंडर के दिन तक लॉक) पेंडिंग और पेंडिंग गिनती में जुड़ जाती थी। सब कुछ चुकाने के बाद भी बड़ी रकम दिखती थी।' },
          now: { en: 'Pending and the count include only bills you can pay now. Locked next-cycle bills sit in their own Next cycle section, with a Coming next line on the summary. When nothing is due it says All paid.', hi: 'पेंडिंग और गिनती में सिर्फ़ वे बिल हैं जो आप अभी चुका सकते हैं। लॉक अगले चक्र के बिल अपने अलग हिस्से में रहते हैं और समरी पर आगे आने वाला की पंक्ति दिखती है। कुछ बाकी न हो तो "सब चुकता" दिखता है।' } },
        { id: 'p2', tag: 'improved', area: 'Backup',
          t: { en: 'Google Drive backup for Premium', hi: 'Premium के लिए Google Drive बैकअप' },
          before: { en: 'A backup meant a file you had to save and share yourself.', hi: 'बैकअप का मतलब था एक फ़ाइल, जिसे आपको खुद सेव और शेयर करना पड़ता था।' },
          now: { en: 'Premium can connect a Google account, back up automatically once a day, restore on a new phone, add an optional passphrase and delete the copies from Drive. Only this app can see them.', hi: 'Premium में Google अकाउंट जोड़ें, दिन में एक बार अपने-आप बैकअप लें, नए फ़ोन पर रिस्टोर करें, चाहें तो पासफ़्रेज़ लगाएँ और Drive से कॉपी हटा दें। उन्हें सिर्फ़ यही ऐप देख सकता है।' } }
      ]
    },
    {
      v: '1.0.8',
      next: true,
      status: { en: 'Release 1 · next update', hi: 'रिलीज़ 1 · अगला अपडेट' },
      date: { en: 'Coming soon', hi: 'जल्द आ रहा है' },
      note: {
        en: 'Release 1 is version 1.0.8, the build we are taking to everyone. It has the fixes our testers asked for, plus the four things a khata app must have: Undo, a backup reminder, a payment reminder for the person who owes you, and an app lock. Everything after Release 1 is listed under Upcoming.',
        hi: 'रिलीज़ 1 यानी वर्ज़न 1.0.8, वह बिल्ड जो हम सबके लिए ला रहे हैं। इसमें टेस्टरों के बताए फ़िक्स हैं और खाता ऐप की चार ज़रूरी चीज़ें: अनडू, बैकअप रिमाइंडर, उधार लौटाने वाले को याद दिलाना, और ऐप लॉक। रिलीज़ 1 के बाद का सब कुछ आने वाला में है।'
      },
      items: [
        { id: 'g1', tag: 'fixed', area: 'Khata',
          t: { en: 'Dr / Cr colours disagreed on one screen', hi: 'एक ही स्क्रीन पर Dr / Cr के रंग आपस में उलझे थे' },
          before: { en: 'With Dr / Cr words on, Cr was green on the totals tile but red on the balance line.', hi: 'Dr / Cr शब्द चालू होने पर Cr टोटल टाइल में हरा था पर बैलेंस लाइन में लाल।' },
          now: { en: 'The word now decides the colour everywhere: Dr is green, Cr is red.', hi: 'अब शब्द ही हर जगह रंग तय करता है: Dr हरा, Cr लाल।' } },
        { id: 'g2', tag: 'fixed', area: 'Khata',
          t: { en: 'Entries ran together in one block', hi: 'एंट्री एक ही ब्लॉक में चिपकी दिखती थीं' },
          before: { en: "A person's entries sat in a single card with a faint divider.", hi: 'किसी व्यक्ति की एंट्री एक ही कार्ड में हल्की लाइन के साथ थीं।' },
          now: { en: 'Every entry is its own card with a clear gap between them.', hi: 'हर एंट्री का अपना कार्ड है और दोनों के बीच साफ़ जगह है।' } },
        { id: 'g3', tag: 'improved', area: 'Entries',
          t: { en: 'Change an entry from Dr to Cr and back', hi: 'एंट्री का प्रकार Dr से Cr (और वापस) बदलें' },
          before: { en: 'To fix a wrong type you had to delete the entry and add it again.', hi: 'ग़लत प्रकार ठीक करने के लिए एंट्री डिलीट करके दोबारा जोड़नी पड़ती थी।' },
          now: { en: 'Open the entry and switch the type right there, then save.', hi: 'एंट्री खोलें, वहीं प्रकार बदलें और सेव करें।' } },
        { id: 'g4', tag: 'improved', area: 'Khata',
          t: { en: "Edit a person's name and phone", hi: 'व्यक्ति का नाम और फ़ोन बदलें' },
          before: { en: 'Details could not be changed after the khata was created.', hi: 'खाता बनने के बाद विवरण बदले नहीं जा सकते थे।' },
          now: { en: "Tap Edit on the person's page, or long-press a person in the list and tap Edit.", hi: 'व्यक्ति के पेज पर बदलें दबाएँ, या सूची में उसे दबाए रखकर बदलें दबाएँ।' } },
        { id: 'g5', tag: 'improved', area: 'Khata',
          t: { en: "Date filters on a person's page", hi: 'व्यक्ति के पेज पर तारीख़ फ़िल्टर' },
          before: { en: 'Every entry was always shown, with no way to narrow by date.', hi: 'हमेशा सारी एंट्री दिखती थीं, तारीख़ से छाँटने का तरीक़ा नहीं था।' },
          now: { en: 'Pick All time, This month, Last month, Last 7 days, Today or a custom range. Totals follow the filter; the balance stays the full amount.', hi: 'सारा समय, इस महीने, पिछला महीना, 7 दिन, आज या कस्टम अवधि चुनें। टोटल फ़िल्टर के साथ बदलते हैं, बैलेंस पूरा ही रहता है।' } }
        ,{ id: 'g6', tag: 'improved', area: 'Khata',
          t: { en: 'Opening balance when creating a khata', hi: 'खाता बनाते समय शुरुआती बैलेंस' },
          before: { en: 'A new khata always started at zero, so an old udhaar had to be added as a separate entry by hand.', hi: 'नया खाता हमेशा शून्य से शुरू होता था, पुराना उधार अलग से एंट्री बनाकर जोड़ना पड़ता था।' },
          now: { en: 'Add an optional opening amount with You gave or You got. It becomes the first entry, which you can edit later.', hi: 'वैकल्पिक शुरुआती रक़म जोड़ें, आपने दिए या आपने लिए के साथ। वह पहली एंट्री बन जाती है, जिसे बाद में बदला जा सकता है।' } }
        ,{ id: 'g7', tag: 'fixed', area: 'Khata',
          t: { en: 'Khata list was crowded', hi: 'खाता सूची भरी-भरी लगती थी' },
          before: { en: 'Tall total tiles, a subtitle that wrapped onto two lines and big quick buttons squeezed long names.', hi: 'ऊँची टोटल टाइलें, दो लाइन में टूटता सबटाइटल और बड़े क्विक बटन लंबे नामों को दबा देते थे।' },
          now: { en: 'Compact tiles, a one-line subtitle, smaller quick buttons, and the balance sheet button moved up beside the title.', hi: 'कॉम्पैक्ट टाइलें, एक लाइन का सबटाइटल, छोटे क्विक बटन, और बैलेंस शीट बटन ऊपर टाइटल के पास।' } }
        ,{ id: 'g8', tag: 'fixed', area: 'More',
          t: { en: 'No way to know about app updates', hi: 'ऐप अपडेट का पता चलने का कोई तरीका नहीं था' },
          before: { en: 'A new version could be live on Google Play and nothing in the app would tell you.', hi: 'Google Play पर नया वर्ज़न आ जाता था और ऐप में कुछ पता नहीं चलता था।' },
          now: { en: 'More has a "Check for update" card, and Home shows an Update banner by itself when a newer version is ready. It uses Google Play.', hi: 'More में "अपडेट देखें" कार्ड है, और नया वर्ज़न तैयार होने पर Home पर अपने-आप Update बैनर दिखता है। यह Google Play से चलता है।' } }
        ,{ id: 'g9', tag: 'fixed', area: 'Khata',
          t: { en: 'Balance sheet had no address', hi: 'बैलेंस शीट में पता नहीं था' },
          before: { en: 'A khata only kept a name and phone number, so the balance sheet could not show where the person lives or works.', hi: 'खाते में सिर्फ़ नाम और फ़ोन नंबर रहता था, इसलिए बैलेंस शीट पर व्यक्ति का पता नहीं दिखता था।' },
          now: { en: 'New khata and Edit now have an optional Address field. It shows on the person page and under the name on the balance sheet PDF.', hi: 'नया खाता और Edit में अब वैकल्पिक पता भरने की जगह है। यह व्यक्ति के पेज पर और बैलेंस शीट PDF में नाम के नीचे दिखता है।' } }
        ,{ id: 'g10', tag: 'fixed', area: 'Khata',
          t: { en: 'Balance sheet could only be exported', hi: 'बैलेंस शीट सिर्फ़ एक्सपोर्ट हो सकती थी' },
          before: { en: 'The only choice was to make a PDF and open it in another app, with no way to just look at the sheet in Hisaab Kitaab.', hi: 'सिर्फ़ PDF बनाकर दूसरे ऐप में खोलने का रास्ता था, हिसाब किताब के अंदर शीट देखने का कोई तरीका नहीं था।' },
          now: { en: 'View balance sheet opens it inside the app, with the address, Dr and Cr columns and the closing balance. Print, Share and Download PDF float at the bottom left when you need the file.', hi: 'बैलेंस शीट देखें दबाने पर वह ऐप के अंदर खुलती है, पते, Dr और Cr कॉलम और क्लोज़िंग बैलेंस के साथ। फ़ाइल चाहिए तो प्रिंट, Share और PDF डाउनलोड नीचे बाईं ओर तैरते बटन में हैं।' } }
        ,{ id: 'g11', tag: 'fixed', area: 'Khata',
          t: { en: 'Opening balance was not first on the balance sheet', hi: 'ओपनिंग बैलेंस बैलेंस शीट में सबसे पहले नहीं था' },
          before: { en: 'The opening balance was sorted by the day it was typed in, so older entries could appear above it.', hi: 'ओपनिंग बैलेंस उसी दिन के हिसाब से लगता था जब वह डाला गया, इसलिए पुरानी एंट्रियाँ उसके ऊपर आ सकती थीं।' },
          now: { en: 'The opening balance is marked and always listed first, dated like the earliest entry.', hi: 'ओपनिंग बैलेंस पर निशान लगता है और वह हमेशा सबसे पहले आता है, सबसे पुरानी एंट्री की तारीख़ के साथ।' } }
        ,{ id: 'g12', tag: 'fixed', area: 'Khata',
          t: { en: 'Entries showed "Today" instead of the date', hi: 'एंट्री में तारीख़ की जगह "आज" दिखता था' },
          before: { en: 'Entry cards on a person page said Today or a number of days ago, so the exact date was hidden.', hi: 'व्यक्ति के पेज पर एंट्री कार्ड में आज या कितने दिन पहले लिखा आता था, असली तारीख़ छिपी रहती थी।' },
          now: { en: 'Every entry shows its exact date and time.', hi: 'हर एंट्री पर उसकी असली तारीख़ और समय दिखता है।' } }
        ,{ id: 'g13', tag: 'improved', area: 'Khata',
          t: { en: 'Person page summary', hi: 'व्यक्ति के पेज का सारांश' },
          before: { en: 'Balance, Cr and Dr sat in three separate tiles that took a lot of space and were hard to read.', hi: 'बैलेंस, Cr और Dr तीन अलग टाइलों में थे, जगह बहुत लेते थे और पढ़ना मुश्किल था।' },
          now: { en: 'One compact card with Balance (Cr, Dr or settled), total Cr and total Dr, like the Khata list. The filter, download and delete buttons sit in one row.', hi: 'एक कॉम्पैक्ट कार्ड में बैलेंस (Cr, Dr या सेटल्ड), कुल Cr और कुल Dr, खाता सूची जैसा। फ़िल्टर, डाउनलोड और डिलीट बटन एक ही लाइन में हैं।' } }
        ,{ id: 'g14', tag: 'improved', area: 'Khata',
          t: { en: 'Dull empty states and unclear buttons', hi: 'फीके खाली पेज और अस्पष्ट बटन' },
          before: { en: 'An empty person page looked dead, the search box did not say what it could do, and the download button did not say what it downloaded.', hi: 'खाली पेज बेजान लगता था, सर्च बॉक्स बताता नहीं था कि क्या खोज सकते हैं, और डाउनलोड बटन बताता नहीं था कि क्या डाउनलोड होगा।' },
          now: { en: 'A gently animated empty page, a search box that cycles through hints, and a labelled Balance sheet button.', hi: 'हल्का एनिमेटेड खाली पेज, हिंट बदलता सर्च बॉक्स, और नाम वाला बैलेंस शीट बटन।' } }
        ,{ id: 'g15', tag: 'improved', area: 'Entries',
          t: { en: 'Undo after a delete', hi: 'डिलीट के बाद अनडू' },
          before: { en: 'Deleting an entry, a person or a bill by mistake could not be taken back.', hi: 'ग़लती से एंट्री, व्यक्ति या बिल डिलीट हो जाए तो वापस नहीं आता था।' },
          now: { en: 'A toast with Undo appears for five seconds after every delete. Tap it and exactly what you removed comes back.', hi: 'हर डिलीट के बाद पाँच सेकंड के लिए अनडू वाला संदेश दिखता है। उसे दबाते ही जो हटाया था, ठीक वही वापस आ जाता है।' } }
        ,{ id: 'g16', tag: 'improved', area: 'Backup',
          t: { en: 'A nudge to back up', hi: 'बैकअप लेने की याद' },
          before: { en: 'Your data lives only on your phone, but nothing reminded you to save a copy, and More did not say when you last did.', hi: 'डेटा सिर्फ़ फ़ोन में रहता है, पर कॉपी रखने की कोई याद नहीं थी और More में यह भी नहीं दिखता था कि आख़िरी बैकअप कब हुआ।' },
          now: { en: 'Home asks for a backup when there has been none for a week (or three days after you start). One tap shares the file, and More shows the date of your last backup.', hi: 'एक हफ़्ते तक बैकअप न हो (या शुरू करने के तीन दिन बाद तक) तो होम पर याद आती है। एक टैप से फ़ाइल शेयर होती है, और More में आख़िरी बैकअप की तारीख़ दिखती है।' } }
        ,{ id: 'g17', tag: 'improved', area: 'Khata',
          t: { en: 'Remind the person who owes you', hi: 'उधार लौटाने वाले को याद दिलाएँ' },
          before: { en: 'To ask for your money you had to leave the app and type a message yourself.', hi: 'पैसे माँगने के लिए ऐप छोड़कर ख़ुद संदेश लिखना पड़ता था।' },
          now: { en: 'On a person who owes you, tap Remind. A ready message goes through WhatsApp, SMS or any app you pick, or you can call.', hi: 'जिसे आपका पैसा देना है उसके पेज पर याद दिलाएँ दबाएँ। तैयार संदेश WhatsApp, SMS या आपके चुने किसी भी ऐप से जाता है, या सीधे कॉल करें।' } }
        ,{ id: 'g18', tag: 'improved', area: 'More',
          t: { en: 'App lock', hi: 'ऐप लॉक' },
          before: { en: 'Anyone who picked up your unlocked phone could open your khata.', hi: 'आपका अनलॉक फ़ोन जिसके हाथ लगे, वह आपका खाता खोल सकता था।' },
          now: { en: 'Turn on a 4-digit PIN in More, with fingerprint unlock if your phone has it. The app locks again after a minute away. The PIN is stored only as a scrambled hash and cannot be recovered, so keep a backup.', hi: 'More में 4 अंकों का PIN चालू करें, फ़ोन में हो तो फ़िंगरप्रिंट से भी खुलेगा। एक मिनट बाहर रहने पर ऐप फिर लॉक हो जाता है। PIN सिर्फ़ उलझे हुए हैश के रूप में रखा जाता है और वापस नहीं मिल सकता, इसलिए बैकअप रखें।' } }
        ,{ id: 'g19', tag: 'improved', area: 'More',
          t: { en: 'Call it Khata, Account or Ledger', hi: 'इसे खाता, अकाउंट या लेजर कहें' },
          before: { en: 'You could pick only Khata or Ledger for the name of a person\'s page.', hi: 'किसी व्यक्ति के पेज के नाम के लिए सिर्फ़ खाता या लेजर चुन सकते थे।' },
          now: { en: 'A third choice, Account, joins Khata and Ledger. Pick it in More and every screen, message and statement uses your word.', hi: 'खाता और लेजर के साथ अब तीसरा विकल्प अकाउंट भी है। More में चुनें और हर स्क्रीन, संदेश और स्टेटमेंट में आपका शब्द दिखेगा।' } }
        ,{ id: 'g20', tag: 'fixed', area: 'Khata',
          t: { en: 'App closed when opening a khata (pre-release build)', hi: 'खाता खोलते ही ऐप बंद हो जाता था (प्री-रिलीज़ बिल्ड)' },
          before: { en: 'In our pre-release test build, tapping any khata closed the app. It came from the new Remind button reading a person before the page had loaded. It never reached the version on Google Play.', hi: 'हमारे प्री-रिलीज़ टेस्ट बिल्ड में किसी भी खाते पर टैप करते ही ऐप बंद हो जाता था। वजह नया याद दिलाएँ बटन था, जो पेज लोड होने से पहले व्यक्ति की जानकारी पढ़ रहा था। यह Google Play वाले वर्ज़न तक कभी नहीं पहुँचा।' },
          now: { en: 'The Remind sheet now waits until the person has loaded, so every khata opens normally.', hi: 'अब याद दिलाएँ शीट व्यक्ति की जानकारी लोड होने तक रुकती है, इसलिए हर खाता सामान्य रूप से खुलता है।' } }
        ,{ id: 'g21', tag: 'fixed', area: 'Khata',
          t: { en: 'Opening balance sat in the middle of the entries', hi: 'ओपनिंग बैलेंस एंट्री के बीच में दिखता था' },
          before: { en: 'On a person\'s page the opening balance was sorted by the day it was typed in, so it showed up in the middle. The balance sheet already had it first.', hi: 'व्यक्ति के पेज पर ओपनिंग बैलेंस उस दिन के हिसाब से लगता था जब उसे लिखा गया, इसलिए बीच में दिखता था। बैलेंस शीट में वह पहले से सबसे पहले था।' },
          now: { en: 'It is now always the first entry of the khata: last in the newest-first list, dated like the earliest entry, the same as on the balance sheet.', hi: 'अब वह हमेशा खाते की पहली एंट्री है: नए-से-पुराने की सूची में सबसे नीचे, सबसे पुरानी एंट्री की तारीख़ के साथ, बैलेंस शीट जैसा।' } }
        ,{ id: 'n1', tag: 'improved', area: 'Languages',
          t: { en: '18 languages across the whole app', hi: 'पूरे ऐप में 18 भाषाएँ' },
          before: { en: 'Only Hindi and English were available.', hi: 'सिर्फ़ हिंदी और अंग्रेज़ी थीं।' },
          now: { en: 'Pick from Hindi, English, Bengali, Marathi, Gujarati, Tamil, Telugu, Kannada, Malayalam, Punjabi, Urdu, Nepali, Indonesian, Spanish, Arabic, Portuguese, French and Swahili. Every screen and the balance sheet follow it. Arabic and Urdu flip the layout right to left after a restart.', hi: 'हिंदी, अंग्रेज़ी, बांग्ला, मराठी, गुजराती, तमिल, तेलुगु, कन्नड़, मलयालम, पंजाबी, उर्दू, नेपाली, इंडोनेशियाई, स्पेनिश, अरबी, पुर्तगाली, फ़्रेंच और स्वाहिली में से चुनें। हर स्क्रीन और बैलेंस शीट उसी में दिखती है। अरबी और उर्दू में रीस्टार्ट के बाद लेआउट दाएँ से बाएँ हो जाता है।' } }
        ,{ id: 'n2', tag: 'fixed', area: 'Khata',
          t: { en: 'Dr / Cr stayed the same after changing language', hi: 'भाषा बदलने पर Dr / Cr वैसा ही रहता था' },
          before: { en: 'Dr / Cr was switched on for everyone, so it kept showing in languages where it means nothing.', hi: 'Dr / Cr सबके लिए चालू था, इसलिए उन भाषाओं में भी दिखता था जहाँ उसका मतलब नहीं।' },
          now: { en: 'It is on by default only in English. Changing language resets it unless you chose On or Off yourself in settings.', hi: 'यह सिर्फ़ अंग्रेज़ी में डिफ़ॉल्ट चालू है। भाषा बदलने पर यह बदल जाता है, जब तक आपने सेटिंग में ख़ुद चालू या बंद न चुना हो।' } }
        ,{ id: 'n3', tag: 'fixed', area: 'Layout',
          t: { en: 'Text spilled out of boxes in long languages', hi: 'लंबी भाषाओं में टेक्स्ट डिब्बों से बाहर निकलता था' },
          before: { en: 'Longer words in some languages ran past buttons, cards and dialogs.', hi: 'कुछ भाषाओं के लंबे शब्द बटन, कार्ड और डायलॉग से बाहर चले जाते थे।' },
          now: { en: 'Every screen was reworked so text wraps, shrinks or truncates inside its container, and dialogs scroll on small phones.', hi: 'हर स्क्रीन ऐसी बनाई गई कि टेक्स्ट अपने डिब्बे के अंदर ही लिपटे, छोटा हो या कटे, और छोटे फ़ोन पर डायलॉग स्क्रॉल हों।' } }
        ,{ id: 'n4', tag: 'improved', area: 'Balance sheet',
          t: { en: 'Balance sheet templates and your own layout', hi: 'बैलेंस शीट टेम्पलेट और अपना लेआउट' },
          before: { en: 'There was one fixed balance sheet design.', hi: 'बैलेंस शीट का एक ही तय डिज़ाइन था।' },
          now: { en: 'Choose Classic, Modern or Compact, or pick and order the columns yourself. The same layout is used on screen, in print and in the PDF.', hi: 'Classic, Modern या Compact चुनें, या कॉलम ख़ुद चुनें और क्रम बदलें। वही लेआउट स्क्रीन, प्रिंट और PDF में दिखता है।' } }
        ,{ id: 'n5', tag: 'improved', area: 'Premium',
          t: { en: 'Free with ads, Premium without', hi: 'विज्ञापनों के साथ फ़्री, Premium बिना विज्ञापन' },
          before: { en: 'The app had no way to support its development.', hi: 'ऐप के विकास को सहारा देने का कोई तरीक़ा नहीं था।' },
          now: { en: 'The free version shows ads (banner and a few full-screen ones, never while you type). Premium (monthly, yearly or lifetime, through Google Play) removes them. No feature is locked behind Premium.', hi: 'फ़्री वर्शन में विज्ञापन दिखते हैं (बैनर और कुछ फ़ुल-स्क्रीन, टाइप करते समय कभी नहीं)। Premium (मासिक, सालाना या लाइफ़टाइम, Google Play से) उन्हें हटा देता है। कोई फ़ीचर Premium के पीछे बंद नहीं है।' } }
        ,{ id: 'n6', tag: 'improved', area: 'Security',
          t: { en: 'App lock uses your phone lock', hi: 'ऐप लॉक आपके फ़ोन के लॉक से' },
          before: { en: 'App lock needed a separate PIN.', hi: 'ऐप लॉक के लिए अलग PIN चाहिए था।' },
          now: { en: 'Turn on App lock and the app asks for the same PIN, pattern, fingerprint or face you use to unlock your phone.', hi: 'ऐप लॉक चालू करें तो ऐप वही PIN, पैटर्न, फ़िंगरप्रिंट या फ़ेस माँगता है जिससे आप फ़ोन खोलते हैं।' } }
        ,{ id: 'n7', tag: 'improved', area: 'Permissions',
          t: { en: 'Clear permission pop-ups', hi: 'अनुमति के साफ़ पॉप-अप' },
          before: { en: 'Android\'s permission prompt appeared without saying why.', hi: 'Android का अनुमति पॉप-अप बिना वजह बताए आ जाता था।' },
          now: { en: 'Before notifications, contacts or sound permissions, the app explains in your language what it is for and lets you say no.', hi: 'नोटिफ़िकेशन, कॉन्टैक्ट या साउंड की अनुमति से पहले ऐप आपकी भाषा में वजह बताता है और मना करने देता है।' } }
        ,{ id: 'n8', tag: 'fixed', area: 'Bills',
          t: { en: 'Deleting a paid bill left its expense behind', hi: 'चुकाया बिल डिलीट करने पर उसका ख़र्च बचा रहता था' },
          before: { en: 'Mark a bill paid and the expense shows on Home. Delete the bill and the expense stayed, so totals were wrong.', hi: 'बिल चुकाने पर ख़र्च होम में दिखता था। बिल डिलीट करने पर भी ख़र्च रह जाता था, इसलिए टोटल ग़लत रहते थे।' },
          now: { en: 'Deleting a paid bill now warns you and removes its expense from Home and every total. Undo brings both back.', hi: 'चुकाया हुआ बिल डिलीट करने पर अब चेतावनी आती है और उसका ख़र्च होम व हर टोटल से हट जाता है। Undo दोनों को वापस लाता है।' } }
        ,{ id: 'n9', tag: 'improved', area: 'Balance sheet',
          t: { en: 'Edit an entry straight from the balance sheet', hi: 'बैलेंस शीट से ही एंट्री बदलें' },
          before: { en: 'To fix a wrong amount you had to leave the sheet and find the entry in the khata.', hi: 'ग़लत रक़म ठीक करने के लिए शीट छोड़कर खाते में एंट्री ढूँढनी पड़ती थी।' },
          now: { en: 'Tap a row. After a clear warning the real entry opens, and when you save, the sheet, the khata balance and every other sheet update.', hi: 'किसी पंक्ति को दबाएँ। साफ़ चेतावनी के बाद असली एंट्री खुलती है, और सेव करने पर शीट, खाते का बैलेंस और बाक़ी हर शीट बदल जाती है।' } }
        ,{ id: 'n10', tag: 'improved', area: 'Balance sheet',
          t: { en: 'Adjust a sheet without touching your records', hi: 'रिकॉर्ड छुए बिना शीट एडजस्ट करें' },
          before: { en: 'A sheet always showed every entry exactly as saved.', hi: 'शीट में हमेशा हर एंट्री वैसी ही दिखती थी जैसी सेव थी।' },
          now: { en: 'Hide entries, reword details and add a line such as a discount. Only that sheet and its PDF change, and it is marked Adjusted.', hi: 'एंट्री छिपाएँ, विवरण बदलें और छूट जैसी लाइन जोड़ें। सिर्फ़ वही शीट और उसका PDF बदलता है, और उस पर \'एडजस्ट की गई\' लिखा आता है।' } }
        ,{ id: 'n11', tag: 'improved', area: 'App',
          t: { en: 'One look for every warning', hi: 'हर चेतावनी का एक जैसा रूप' },
          before: { en: 'Delete and confirm boxes used Android\'s plain alert, which looked different from the app.', hi: 'डिलीट और कन्फ़र्म बॉक्स Android के सादे अलर्ट थे, जो ऐप से अलग दिखते थे।' },
          now: { en: 'Every confirmation now uses the app\'s own dialog, with a clear icon, plain words and a highlighted line for what else will change.', hi: 'हर पुष्टि अब ऐप के अपने डायलॉग में आती है, साफ़ आइकन, सरल शब्दों और इस बात की हाइलाइट लाइन के साथ कि और क्या बदलेगा।' } }
        ,{ id: 'n12', tag: 'improved', area: 'Home',
          t: { en: 'Month totals that carry forward', hi: 'आगे बढ़ने वाले महीने के टोटल' },
          before: { en: 'All entries showed only income and spending for the month.', hi: 'सभी एंट्री में सिर्फ़ महीने की आमदनी और ख़र्च दिखता था।' },
          now: { en: 'It now also shows what came from earlier months, the month\'s net, the closing balance that carries to the next month, and the khata outstanding at month end.', hi: 'अब उसमें पिछले महीनों से आया बैलेंस, महीने का नेट, अगले महीने में जाने वाला अंतिम बैलेंस और महीने के अंत का खाते का बकाया भी दिखता है।' } }
        ,{ id: 'n13', tag: 'improved', area: 'Everywhere',
          t: { en: 'Swipe left to edit or delete', hi: 'बाएँ स्वाइप करके बदलें या हटाएँ' },
          before: { en: 'Editing or deleting meant tapping into the entry, or long-pressing.', hi: 'बदलने या हटाने के लिए एंट्री खोलनी या दबाए रखना पड़ता था।' },
          now: { en: 'Swipe any khata entry, expense or bill to the left to see Edit and Delete.', hi: 'किसी भी खाता एंट्री, ख़र्च या बिल को बाएँ स्वाइप करें, बदलें और हटाएँ दिखेंगे।' } }
        ,{ id: 'n14', tag: 'improved', area: 'Home',
          t: { en: 'Home shows the closing balance, with the month\'s opening', hi: 'होम पर अंतिम बैलेंस, महीने की शुरुआत के साथ' },
          before: { en: 'Home showed only income minus spending for the period.', hi: 'होम में सिर्फ़ उस अवधि की आमदनी − ख़र्च दिखता था।' },
          now: { en: 'The card now shows the closing balance, what the period started with (carried forward), and income and spent. The ledger strip uses the same Dr / Cr look as the Ledger tab.', hi: 'कार्ड में अब अंतिम बैलेंस, अवधि की शुरुआत का बैलेंस (पिछले से आगे आया), आमदनी और ख़र्च दिखते हैं। ख़ाता पट्टी अब ख़ाता टैब जैसी Dr / Cr शैली में है।' } }
        ,{ id: 'n15', tag: 'improved', area: 'Entries',
          t: { en: 'Filter by credit and debit', hi: 'क्रेडिट और डेबिट से छाँटें' },
          before: { en: 'You could only filter by date.', hi: 'सिर्फ़ तारीख़ से छाँट सकते थे।' },
          now: { en: 'All entries has All / Income / Spent, and a person\'s page has All / Dr / Cr, alongside the date filter.', hi: 'सभी एंट्री में सभी / आमदनी / ख़र्च, और व्यक्ति के पेज पर सभी / Dr / Cr चिप्स हैं, तारीख़ फ़िल्टर के साथ।' } }
        ,{ id: 'n16', tag: 'improved', area: 'Khata',
          t: { en: 'Your own reminder message', hi: 'अपना रिमाइंडर संदेश' },
          before: { en: 'The reminder text was fixed.', hi: 'रिमाइंडर का संदेश तय था।' },
          now: { en: 'Reword the message with {name} and {amount}, use it once or save it as your default, and go back to the standard text any time.', hi: 'संदेश को {name} और {amount} के साथ बदलें, एक बार इस्तेमाल करें या अपना डिफ़ॉल्ट बना लें, और जब चाहें मानक संदेश पर लौटें।' } }
        ,{ id: 'n17', tag: 'improved', area: 'Balance sheet',
          t: { en: 'Business address under the heading', hi: 'हेडिंग के नीचे व्यापार का पता' },
          before: { en: 'A sheet showed your shop name but not where the shop is.', hi: 'शीट पर दुकान का नाम दिखता था, पर दुकान कहाँ है यह नहीं।' },
          now: { en: 'Add your shop\'s address in the layout. It prints under the heading, on screen and in the PDF, so people with the same name are easy to tell apart.', hi: 'लेआउट में दुकान का पता जोड़ें। वह हेडिंग के नीचे स्क्रीन और PDF दोनों में छपता है, ताकि एक जैसे नाम वालों में फ़र्क़ करना आसान हो।' } }
        ,{ id: 'n18', tag: 'improved', area: 'Home',
          t: { en: 'Opening and closing in the ledger card', hi: 'लेजर कार्ड में ओपनिंग और क्लोज़िंग' },
          before: { en: 'The ledger card on Home showed only Dr / Cr for the chosen period.', hi: 'होम के लेजर कार्ड में सिर्फ़ चुनी हुई अवधि का Dr / Cr दिखता था।' },
          now: { en: 'It also shows what was outstanding at the start and at the end of that period, so you can check last month too.', hi: 'अब उस अवधि की शुरुआत और अंत में बकाया कितना था, यह भी दिखता है, इसलिए पिछला महीना भी देख सकते हैं।' }
        }
        ,{ id: 'n19', tag: 'fixed', area: 'Entries',
          t: { en: 'Deleted entries came back after a tap', hi: 'डिलीट की हुई एंट्री वापस आ जाती थीं' },
          before: { en: 'After a delete, an invisible Undo button stayed on screen. A tap near the bottom restored the entries, so they looked doubled and impossible to delete.', hi: 'डिलीट के बाद अनडू का अदृश्य बटन स्क्रीन पर रह जाता था। नीचे के पास टैप करने पर एंट्री वापस आ जाती थीं, इसलिए वे दोगुनी दिखती थीं और डिलीट नहीं होती थीं।' },
          now: { en: 'The Undo button disappears together with its message, so a stray tap can no longer bring entries back.', hi: 'अनडू बटन अब संदेश के साथ ही गायब हो जाता है, इसलिए ग़लती से टैप करने पर एंट्री वापस नहीं आतीं।' } },
        { id: 'n20', tag: 'improved', area: 'Entries',
          t: { en: 'Time shown on every entry', hi: 'हर एंट्री पर समय' },
          before: { en: 'Entries showed only the day, so you could not tell when one was created.', hi: 'एंट्री पर सिर्फ़ दिन दिखता था, इसलिए पता नहीं चलता था कि वह कब बनी।' },
          now: { en: 'Every entry now shows the time as well, and paid bills show the time they were paid.', hi: 'अब हर एंट्री पर समय भी दिखता है, और चुकाए गए बिल पर चुकाने का समय।' } },
        { id: 'n21', tag: 'improved', area: 'Bills',
          t: { en: 'Recurring bills: continue or stop when you pay', hi: 'रिकरिंग बिल: चुकाते समय जारी रखें या बंद करें' },
          before: { en: 'Paying a monthly bill always created next month\'s bill, with no way to end it.', hi: 'मासिक बिल चुकाने पर अगले महीने का बिल अपने आप बन जाता था, और उसे रोकने का तरीका नहीं था।' },
          now: { en: 'Mark paid now asks whether the bill should continue next month. Stop, and it moves to paid for good. Continue, and next month\'s bill is created.', hi: 'चुकाया दबाने पर अब पूछा जाता है कि बिल अगले महीने जारी रखना है या नहीं। बंद करें तो वह हमेशा के लिए चुकाया में चला जाता है। जारी रखें तो अगले महीने का बिल बन जाता है।' } },
        { id: 'n22', tag: 'hardened', area: 'Bills',
          t: { en: 'Next month\'s bill is locked until its reminder day', hi: 'अगले महीने का बिल रिमाइंडर के दिन तक बंद' },
          before: { en: 'Next month\'s bill could be marked paid straight away, so the same month could be paid twice by mistake.', hi: 'अगले महीने का बिल तुरंत चुकाया जा सकता था, इसलिए ग़लती से एक ही महीने का भुगतान दो बार हो सकता था।' },
          now: { en: 'You can still edit it, but Mark paid stays disabled until the reminder day (or the due date), and shows when it opens.', hi: 'आप उसे बदल सकते हैं, पर चुकाया बटन रिमाइंडर के दिन (या देय तारीख़) तक बंद रहता है और बताता है कि कब खुलेगा।' } },
        { id: 'n23', tag: 'improved', area: 'Entries',
          t: { en: 'Recurring bills are marked in your entries', hi: 'एंट्री में रिकरिंग बिल की पहचान' },
          before: { en: 'A paid recurring bill looked like any other expense.', hi: 'चुकाया हुआ रिकरिंग बिल आम ख़र्च जैसा ही दिखता था।' },
          now: { en: 'It carries a Recurring bill tag, in the bills list and in your entries.', hi: 'उस पर रिकरिंग बिल का टैग दिखता है, बिल सूची में भी और एंट्री में भी।' } },
        { id: 'n24', tag: 'hardened', area: 'Premium',
          t: { en: 'Updated Google Play Billing', hi: 'Google Play Billing अपडेट' },
          before: { en: 'The app used an older Play Billing version that Google no longer accepts for new uploads.', hi: 'ऐप पुराना Play Billing वर्ज़न इस्तेमाल करता था, जिसे Google अब नए अपलोड के लिए नहीं मानता।' },
          now: { en: 'Premium now runs on Play Billing 8, with automatic reconnection, so plans load more reliably.', hi: 'Premium अब Play Billing 8 पर चलता है, ऑटोमैटिक री-कनेक्शन के साथ, इसलिए प्लान ज़्यादा भरोसे से लोड होते हैं।' } }
        ,{ id: 'n25', tag: 'fixed', area: 'Bills',
          t: { en: 'Deleting a bill payment now un-pays the bill', hi: 'बिल के भुगतान की एंट्री डिलीट करने पर बिल अनपेड हो जाता है' },
          before: { en: 'Deleting a paid bill\'s entry from Home left the bill marked paid, so Home showed zero while Bills still showed it as paid.', hi: 'चुकाए बिल की एंट्री होम से डिलीट करने पर बिल चुकाया ही रहता था, इसलिए होम पर ज़ीरो दिखता और बिल सूची में चुकाया।' },
          now: { en: 'The bill goes back to unpaid, and the next month\'s bill that payment had created is removed. Undo brings everything back. Deleting a paid bill from the Bills tab does the same.', hi: 'बिल वापस अनपेड हो जाता है और उस भुगतान से बना अगले महीने का बिल हट जाता है। अनडू करने पर सब वापस आ जाता है। बिल टैब से चुकाया बिल डिलीट करने पर भी यही होता है।' } },
        { id: 'n26', tag: 'improved', area: 'Bills',
          t: { en: 'Clearer locked-bill card', hi: 'लॉक बिल का साफ़ कार्ड' },
          before: { en: 'The opening date was squeezed into the button and the card looked cramped.', hi: 'खुलने की तारीख़ बटन में ठूँसी थी और कार्ड भरा-भरा दिखता था।' },
          now: { en: 'The button stays short and greyed. The recurring tag and the lock note sit on their own rows.', hi: 'बटन छोटा और फीका रहता है। रिकरिंग टैग और लॉक का नोट अपनी अलग पंक्ति में हैं।' } },
        { id: 'n27', tag: 'improved', area: 'Bills',
          t: { en: 'Leaner "Mark paid" dialog', hi: 'छोटा और साफ़ "चुकाया" डायलॉग' },
          before: { en: 'On a monthly bill the Paid button was too bulky and its long label swelled it up.', hi: 'मासिक बिल पर "चुकाया" बटन बहुत भारी था और लंबा लेबल उसे फुला देता था।' },
          now: { en: 'The choices sit one under another: Paid, Paid and stop repeating, then a small Cancel. The dialog is shorter and the buttons are slimmer.', hi: 'विकल्प एक के नीचे एक हैं: चुकाया, चुकाया और दोहराना बंद, फिर छोटा रद्द। डायलॉग छोटा है और बटन पतले हैं।' } }
      ]
    },
    {
      v: '1.0.1',
      status: { en: 'Closed testing', hi: 'क्लोज़्ड टेस्टिंग' },
      date: '23 Nov 2026',
      note: {
        en: 'Fixed before the first tester build, while testing on a real phone.',
        hi: 'पहले टेस्टर बिल्ड से पहले, असली फ़ोन पर टेस्टिंग के दौरान ठीक किया गया।'
      },
      items: [
        { id: 'f1', tag: 'fixed', area: 'Khata',
          t: { en: 'Khata bar hid behind the keyboard', hi: 'खाता बार कीबोर्ड के पीछे छिप जाता था' },
          before: { en: 'The floating bar on the Khata tab stayed behind the keyboard while you typed.', hi: 'टाइप करते समय खाता टैब का फ़्लोटिंग बार कीबोर्ड के पीछे रह जाता था।' },
          now: { en: 'It now rides up above the keyboard and stays reachable.', hi: 'अब वह कीबोर्ड के ऊपर आ जाता है और हमेशा पहुँच में रहता है।' } },
        { id: 'f2', tag: 'fixed', area: 'Currency',
          t: { en: 'Currency list ran under the navigation bar', hi: 'करेंसी सूची नेविगेशन बार के नीचे दब जाती थी' },
          before: { en: 'The bottom of the list was hidden by the Android navigation bar, and the dark backdrop slid up and down with the sheet.', hi: 'सूची का निचला हिस्सा Android नेविगेशन बार के नीचे छिप जाता था, और काला बैकग्राउंड भी शीट के साथ ऊपर-नीचे सरकता था।' },
          now: { en: 'The sheet respects the bottom safe area. Only the sheet slides; the backdrop just fades.', hi: 'शीट अब नीचे की सुरक्षित जगह का ध्यान रखती है। सिर्फ़ शीट सरकती है, बैकग्राउंड हल्के से फ़ेड होता है।' } },
        { id: 'f3', tag: 'fixed', area: 'Reminders',
          t: { en: 'Sound picker lost its buttons on long lists', hi: 'लंबी सूची में साउंड पिकर के बटन गुम हो जाते थे' },
          before: { en: 'With many sounds on the phone, Select and Cancel could scroll out of view.', hi: 'फ़ोन में ज़्यादा साउंड होने पर Select और Cancel बटन दिखना बंद हो जाते थे।' },
          now: { en: 'Both buttons stay pinned, with room above the navigation bar.', hi: 'दोनों बटन अब नीचे टिके रहते हैं और नेविगेशन बार से ऊपर दिखते हैं।' } },
        { id: 'f4', tag: 'fixed', area: 'Tips',
          t: { en: 'Tip card slid in with a glitch', hi: 'टिप कार्ड की स्लाइड ठीक से नहीं आती थी' },
          before: { en: 'The one-time hint card did not slide in smoothly.', hi: 'एक बार दिखने वाला हिंट कार्ड ठीक से स्लाइड होकर नहीं आता था।' },
          now: { en: 'It slides up from the bottom after a short pause and slides back down.', hi: 'अब वह थोड़ी देर बाद नीचे से ऊपर आता है और फिर वापस नीचे चला जाता है।' } },
        { id: 'f5', tag: 'fixed', area: 'PDF',
          t: { en: 'Dates were cramped in the balance-sheet PDF', hi: 'बैलेंस शीट PDF में तारीख़ें दब जाती थीं' },
          before: { en: 'The date column in the PDF was too narrow.', hi: 'PDF में तारीख़ वाला कॉलम बहुत तंग था।' },
          now: { en: 'The column is wider, so dates read cleanly.', hi: 'कॉलम चौड़ा किया गया, तारीख़ें साफ़ पढ़ी जाती हैं।' } },
        { id: 'f6', tag: 'improved', area: 'Backup',
          t: { en: 'Backup is now a real file', hi: 'बैकअप अब असली फ़ाइल है' },
          before: { en: 'Backups were shared as pasted text.', hi: 'बैकअप टेक्स्ट पेस्ट करके शेयर होता था।' },
          now: { en: 'Share a dated .json file to WhatsApp, Drive or email, save it to the phone, and restore by picking the file.', hi: 'तारीख़ वाली .json फ़ाइल WhatsApp, Drive या ईमेल पर भेजें, फ़ोन में सेव करें, और फ़ाइल चुनकर रिस्टोर करें।' } },
        { id: 'f7', tag: 'improved', area: 'Reminders',
          t: { en: 'Phone sounds listed inside the app', hi: 'फ़ोन की आवाज़ें ऐप के अंदर दिखती हैं' },
          before: { en: "Android's picker screen also listed file managers.", hi: 'Android के पिकर स्क्रीन में फ़ाइल मैनेजर भी दिखते थे।' },
          now: { en: "Your phone's notification sounds appear in an in-app list, with preview.", hi: 'फ़ोन की नोटिफ़िकेशन आवाज़ें ऐप की अपनी सूची में प्रीव्यू के साथ दिखती हैं।' } },
        { id: 'f8', tag: 'improved', area: 'Reminders',
          t: { en: 'Mix ring, vibrate and speak aloud', hi: 'रिंग, वाइब्रेट और बोलकर बताना, साथ-साथ' },
          before: { en: 'You had to pick a single alert style.', hi: 'अलर्ट का सिर्फ़ एक तरीक़ा चुन सकते थे।' },
          now: { en: 'Combine them freely. At least one stays on.', hi: 'जितने चाहें मिलाएँ। कम से कम एक चालू रहता है।' } },
        { id: 'f9', tag: 'improved', area: 'Khata',
          t: { en: 'Warning before adding a duplicate person', hi: 'एक ही व्यक्ति दोबारा जोड़ने से पहले चेतावनी' },
          before: { en: 'The same name could be added twice by mistake.', hi: 'एक ही नाम ग़लती से दो बार जुड़ सकता था।' },
          now: { en: 'You now get a warning first.', hi: 'अब पहले चेतावनी मिलती है।' } },
        { id: 'f10', tag: 'improved', area: 'PDF',
          t: { en: 'Balance sheet opens right after saving', hi: 'सेव होते ही बैलेंस शीट खुल जाती है' },
          before: { en: 'You had to find the saved PDF yourself.', hi: 'सेव की हुई PDF आपको ख़ुद ढूँढनी पड़ती थी।' },
          now: { en: 'It opens straight away, with Open and Share buttons.', hi: 'वह तुरंत खुलती है, साथ में Open और Share बटन भी हैं।' } },
        { id: 'f11', tag: 'improved', area: 'Khata',
          t: { en: 'Floating buttons can be dragged away', hi: 'फ़्लोटिंग बटन खिसकाए जा सकते हैं' },
          before: { en: 'Delete and download buttons on the person page stayed in one spot.', hi: 'व्यक्ति के पेज पर डिलीट और डाउनलोड बटन एक ही जगह टिके रहते थे।' },
          now: { en: 'Drag them out of the way. Long-press a button to see its name.', hi: 'उन्हें रास्ते से हटाने के लिए खिसकाएँ। नाम देखने के लिए बटन को दबाए रखें।' } },
        { id: 'f12', tag: 'hardened', area: 'Privacy',
          t: { en: 'Internet is used only for ads and purchases', hi: 'इंटरनेट सिर्फ़ विज्ञापन और ख़रीदारी के लिए' },
          before: { en: 'The release app asked for no network access at all.', hi: 'रिलीज़ ऐप कोई नेटवर्क इजाज़त नहीं माँगता था।' },
          now: { en: 'The free version now shows Google ads and Premium is bought through Google Play, so the app uses the internet for those two things. Your entries, khata and backups are never uploaded.', hi: 'फ़्री वर्शन में अब Google विज्ञापन हैं और Premium Google Play से ख़रीदा जाता है, इसलिए ऐप इन दो कामों के लिए इंटरनेट इस्तेमाल करता है। आपकी एंट्री, खाते और बैकअप कभी अपलोड नहीं होते।' } }
      ]
    }
  ],

  /* Hotfixes shipped. Empty so far. */
  hotfixes: [
    /* { v:'1.0.3', date:'', severity:'high', area:'', t:{en,hi}, d:{en,hi} } */
  ],

  /* Known issues. status: investigating | monitoring | planned | bydesign */
  known: [
    { id: 'k1', status: 'planned', area: 'Entries',
      t: { en: 'No undo after delete', hi: 'डिलीट के बाद अनडू नहीं' },
      d: { en: 'Deleting an entry or a person is final for now.', hi: 'फ़िलहाल किसी एंट्री या व्यक्ति को डिलीट करना अंतिम है।' },
      w: { en: 'Take a backup before a big clean-up (More tab, Backup).', hi: 'बड़ी सफ़ाई से पहले बैकअप ले लें (More टैब, Backup)।' } },
    { id: 'k2', status: 'planned', area: 'Reminders',
      t: { en: 'Reminder time is fixed at 9 AM', hi: 'रिमाइंडर का समय 9 बजे सुबह तय है' },
      d: { en: 'Bill reminders arrive at 9 AM. You can choose how many days before, but not the hour.', hi: 'बिल रिमाइंडर सुबह 9 बजे आते हैं। कितने दिन पहले चाहिए यह चुन सकते हैं, पर घंटा नहीं।' },
      w: { en: 'Pick the lead days that suit your day. A time picker is on the roadmap.', hi: 'अपनी दिनचर्या के हिसाब से दिन चुनें। समय चुनने की सुविधा रोडमैप में है।' } },
    { id: 'k3', status: 'monitoring', area: 'Reminders',
      t: { en: 'Reminders can be a little late on battery-saver phones', hi: 'बैटरी-सेवर वाले फ़ोन पर रिमाइंडर थोड़ा देर से आ सकता है' },
      d: { en: 'Reminders use battery-friendly alarms, so some phones may delay them. We are watching this during testing.', hi: 'रिमाइंडर बैटरी-फ़्रेंडली अलार्म इस्तेमाल करते हैं, इसलिए कुछ फ़ोन उन्हें देर कर सकते हैं। टेस्टिंग में हम इस पर नज़र रख रहे हैं।' },
      w: { en: 'Allow notifications and set battery use for Hisaab Kitaab to Unrestricted. Tell us your phone model if it happens.', hi: 'नोटिफ़िकेशन की अनुमति दें और हिसाब किताब की बैटरी सेटिंग Unrestricted करें। ऐसा हो तो अपने फ़ोन का मॉडल बताएँ।' } },
    { id: 'k4', status: 'bydesign', area: 'Backup',
      t: { en: 'No automatic backup', hi: 'ऑटोमैटिक बैकअप नहीं' },
      d: { en: 'Your data lives only on your phone and nothing goes to a cloud, so a lost phone without a backup file means lost data.', hi: 'आपका डेटा सिर्फ़ आपके फ़ोन में है और क्लाउड पर कुछ नहीं जाता, इसलिए बैकअप फ़ाइल के बिना फ़ोन खोने पर डेटा चला जाएगा।' },
      w: { en: 'Share a backup file to your own WhatsApp or Drive now and then.', hi: 'समय-समय पर बैकअप फ़ाइल अपने WhatsApp या Drive पर भेज दें।' } },
    { id: 'k5', status: 'planned', area: 'Look',
      t: { en: 'App has a light theme only', hi: 'ऐप में सिर्फ़ लाइट थीम है' },
      d: { en: 'There is no dark mode inside the app yet.', hi: 'ऐप के अंदर अभी डार्क मोड नहीं है।' },
      w: { en: 'Lower the screen brightness at night.', hi: 'रात में स्क्रीन की ब्राइटनेस कम रखें।' } }
  ],

  /* Roadmap: one release a month. lane: next (Jan to Apr) | planned (May to Aug) | exploring (Sep to Dec) | later (not planned).
     `when` is the target date and version. Months are targets, not promises. */
  upcoming: [
      {
          "id": "u1",
          "lane": "next",
          "icon": "rocket",
          "area": "Backup",
          "when": {
              "en": "15 Jan 2027 · v1.0.9",
              "hi": "15 जन 2027 · v1.0.9"
          },
          "t": {
              "en": "Google Drive backup and the Bills fix",
              "hi": "Google Drive बैकअप और बिल का फ़िक्स"
          },
          "d": {
              "en": "Premium can back up to Google Drive, and the Bills Pending total counts only what you can pay now. Details are under Fixed and improved.",
              "hi": "Premium में Google Drive बैकअप, और बिल का पेंडिंग टोटल सिर्फ़ वही गिनता है जो आप अभी चुका सकते हैं। ब्योरा \"ठीक किया और बेहतर\" में है।"
          }
      },
      {
          "id": "u2",
          "lane": "next",
          "icon": "clock",
          "area": "Backup",
          "when": {
              "en": "15 Feb 2027 · v1.1.0",
              "hi": "15 फ़र 2027 · v1.1.0"
          },
          "t": {
              "en": "30-day free trial of Drive backup",
              "hi": "Drive बैकअप का 30 दिन का मुफ़्त ट्रायल"
          },
          "d": {
              "en": "Try it free for 30 days, only if you choose to. Your Drive copies stay if you stop, and you can restore or delete them any time.",
              "hi": "चाहें तो 30 दिन मुफ़्त आज़माएँ। रोकने पर Drive की कॉपी बनी रहती हैं, और आप उन्हें कभी भी रिस्टोर या डिलीट कर सकते हैं।"
          }
      },
      {
          "id": "u3",
          "lane": "next",
          "icon": "clock",
          "area": "Reminders",
          "when": {
              "en": "15 Feb 2027 · v1.1.0",
              "hi": "15 फ़र 2027 · v1.1.0"
          },
          "t": {
              "en": "Choose the reminder time",
              "hi": "रिमाइंडर का समय चुनें"
          },
          "d": {
              "en": "Pick the hour your bill reminders arrive.",
              "hi": "तय करें कि बिल रिमाइंडर किस घंटे आए।"
          }
      },
      {
          "id": "u4",
          "lane": "next",
          "icon": "cal",
          "area": "Khata",
          "when": {
              "en": "15 Mar 2027 · v1.2.0",
              "hi": "15 मार्च 2027 · v1.2.0"
          },
          "t": {
              "en": "Due dates on entries",
              "hi": "एंट्री पर लौटाने की तारीख़"
          },
          "d": {
              "en": "Set a date for when an udhaar should come back, and see who is due this week.",
              "hi": "तय करें कि उधार कब लौटना है, और देखें इस हफ़्ते किसका बकाया है।"
          }
      },
      {
          "id": "u5",
          "lane": "next",
          "icon": "arrow",
          "area": "Export",
          "when": {
              "en": "15 Apr 2027 · v1.3.0",
              "hi": "15 अप्रैल 2027 · v1.3.0"
          },
          "t": {
              "en": "CSV export (opens in Excel)",
              "hi": "CSV एक्सपोर्ट (Excel में खुलती है)"
          },
          "d": {
              "en": "Take your data out in a sheet you can open anywhere.",
              "hi": "अपना डेटा ऐसी शीट में निकालें जो कहीं भी खुल सके।"
          }
      },
      {
          "id": "u6",
          "lane": "planned",
          "icon": "moon",
          "area": "Look",
          "when": {
              "en": "14 May 2027 · v1.4.0",
              "hi": "14 मई 2027 · v1.4.0"
          },
          "t": {
              "en": "Dark mode",
              "hi": "डार्क मोड"
          },
          "d": {
              "en": "A dark theme that is easy on the eyes at night.",
              "hi": "रात में आँखों को आराम देने वाली डार्क थीम।"
          }
      },
      {
          "id": "u7",
          "lane": "planned",
          "icon": "search",
          "area": "Entries",
          "when": {
              "en": "15 Jun 2027 · v1.5.0",
              "hi": "15 जून 2027 · v1.5.0"
          },
          "t": {
              "en": "Bill and receipt photos",
              "hi": "बिल और रसीद की फ़ोटो"
          },
          "d": {
              "en": "Attach a photo to an entry. It stays on your phone like everything else.",
              "hi": "एंट्री के साथ फ़ोटो जोड़ें। वह बाकी सब की तरह आपके फ़ोन में ही रहती है।"
          }
      },
      {
          "id": "u8",
          "lane": "planned",
          "icon": "rocket",
          "area": "Home",
          "when": {
              "en": "15 Jul 2027 · v1.6.0",
              "hi": "15 जुलाई 2027 · v1.6.0"
          },
          "t": {
              "en": "Khata summary on Home",
              "hi": "होम पर खाते का सार"
          },
          "d": {
              "en": "Total you will get, total you will give, and the biggest balances at a glance.",
              "hi": "कुल कितना मिलना है, कितना देना है, और सबसे बड़े बकाए एक नज़र में।"
          }
      },
      {
          "id": "u9",
          "lane": "planned",
          "icon": "cal",
          "area": "Home",
          "when": {
              "en": "15 Jul 2027 · v1.6.0",
              "hi": "15 जुलाई 2027 · v1.6.0"
          },
          "t": {
              "en": "See all for the chosen range",
              "hi": "चुनी हुई अवधि की पूरी सूची"
          },
          "d": {
              "en": "From Home, open every entry in the date range you picked.",
              "hi": "होम से, चुनी गई तारीख़ों की सारी एंट्री एक साथ खोलें।"
          }
      },
      {
          "id": "u10",
          "lane": "planned",
          "icon": "bulb",
          "area": "Khata",
          "when": {
              "en": "13 Aug 2027 · v1.7.0",
              "hi": "13 अगस्त 2027 · v1.7.0"
          },
          "t": {
              "en": "Interest (byaj) on personal lending",
              "hi": "निजी उधार पर ब्याज"
          },
          "d": {
              "en": "Optional interest on money you lend, worked out for you.",
              "hi": "जो पैसा आपने उधार दिया उस पर वैकल्पिक ब्याज, अपने-आप गिना हुआ।"
          }
      },
      {
          "id": "u11",
          "lane": "exploring",
          "icon": "check",
          "area": "Khata",
          "when": {
              "en": "15 Sep 2027 · v1.8.0",
              "hi": "15 सितंबर 2027 · v1.8.0"
          },
          "t": {
              "en": "More than one khata book",
              "hi": "एक से ज़्यादा खाता बही"
          },
          "d": {
              "en": "Keep home and shop separate, each with its own people and totals.",
              "hi": "घर और दुकान अलग रखें, हर एक के अपने लोग और टोटल।"
          }
      },
      {
          "id": "u12",
          "lane": "exploring",
          "icon": "mail",
          "area": "Khata",
          "when": {
              "en": "15 Oct 2027 · v1.9.0",
              "hi": "15 अक्टूबर 2027 · v1.9.0"
          },
          "t": {
              "en": "UPI payment request",
              "hi": "UPI से पैसे माँगना"
          },
          "d": {
              "en": "Send a pay link with the reminder, if it can be done without uploading your data.",
              "hi": "याद दिलाने के साथ पे लिंक भेजना, अगर आपका डेटा अपलोड किए बिना हो सके।"
          }
      },
      {
          "id": "u13",
          "lane": "exploring",
          "icon": "desk",
          "area": "Sync",
          "when": {
              "en": "15 Nov 2027 · v1.10.0",
              "hi": "15 नवंबर 2027 · v1.10.0"
          },
          "t": {
              "en": "Desktop preview with Wi-Fi sync",
              "hi": "डेस्कटॉप प्रीव्यू और Wi-Fi सिंक"
          },
          "d": {
              "en": "An opt-in preview: your phone and a desktop app sync over your own Wi-Fi, not through a cloud. Local-first stays the default.",
              "hi": "अपनी मर्ज़ी से चालू होने वाला प्रीव्यू: आपका फ़ोन और डेस्कटॉप ऐप आपके अपने Wi-Fi पर सिंक होंगे, किसी क्लाउड से नहीं। डेटा फ़ोन में रखना ही डिफ़ॉल्ट रहेगा।"
          }
      },
      {
          "id": "u14",
          "lane": "exploring",
          "icon": "check",
          "area": "Scope",
          "when": {
              "en": "15 Dec 2027 · v1.11.0",
              "hi": "15 दिसंबर 2027 · v1.11.0"
          },
          "t": {
              "en": "Polish and a look at 2028",
              "hi": "सुधार और 2028 की तैयारी"
          },
          "d": {
              "en": "A month for speed, small fixes, translation checks and planning the next year.",
              "hi": "रफ़्तार, छोटे फ़िक्स, अनुवाद की जाँच और अगले साल की योजना का महीना।"
          }
      },
      {
          "id": "u15",
          "lane": "later",
          "icon": "shield",
          "area": "Scope",
          "t": {
              "en": "Not planned: GST billing, inventory, staff",
              "hi": "योजना में नहीं: GST बिलिंग, स्टॉक, स्टाफ़"
          },
          "d": {
              "en": "Hisaab Kitaab stays a simple, private khata. Apps like Vyapar already do billing well.",
              "hi": "हिसाब किताब एक सरल, निजी खाता ही रहेगा। बिलिंग के लिए Vyapar जैसे ऐप पहले से अच्छे हैं।"
          }
      }
  ]
};
