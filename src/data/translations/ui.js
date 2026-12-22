export const uiTranslations = {
  en: {
    siteTitle: 'NSS Health Awareness Portal',
    siteSubtitle: 'NSS Unit SD-68 • Community Health Education',
    nssUnitLabel: 'NSS Unit SD-68',
    skipToContent: 'Skip to main content',
    offlineBanner: 'You are offline. Previously opened pages remain available to read.',
    loading: 'Loading health information...',
    heroBadge: 'Free • No Login • Rural-Friendly',
    chooseLanguageTitle: 'Choose Your Language',
    chooseLanguageSubtitle:
      'Welcome to the NSS Health Awareness Portal. Tap your preferred language below to read simple, trusted health information about five important diseases.',
    heroInfoPoints: [
      'One QR code for all 5 diseases',
      'Simple language for patients & families',
      'Based on WHO & Government of India guidance'
    ],
    diseasesCoveredLabel: 'Diseases covered in this portal',
    homeQrNote: 'Are you an NSS volunteer printing pamphlets?',
    openQrPage: 'Open QR Code & Print Sheet',

    // Navigation & actions
    backToLanguage: 'Change Language',
    backToDiseases: 'All Diseases',
    viewDetails: 'View Details',
    switchLanguage: 'Language',
    jumpToSection: 'Jump to section',
    otherDiseases: 'Read about another disease',
    backToTop: 'Back to top',
    home: 'Home',

    // Disease Selection Page
    diseaseSelectionTitle: 'Health Information & Disease Guide',
    diseaseSelectionSubtitle:
      'Tap any disease below to read simple information on causes, symptoms, tests, prevention, vaccination, and treatment. Use the language buttons to read in English, हिंदी, or मराठी.',
    freeAccessNote: 'NSS Unit SD-68 • Free • No Sign-Up Required',

    // Exact 6 section headings
    sections: {
      causes: '1. Causes & Risk Factors',
      symptoms: '2. Symptoms',
      diagnosis: '3. Diagnosis Tests',
      prevention: '4. Prevention',
      vaccination: '5. Vaccination',
      treatment: '6. Treatment'
    },
    sectionShort: {
      causes: 'Causes',
      symptoms: 'Symptoms',
      diagnosis: 'Tests',
      prevention: 'Prevention',
      vaccination: 'Vaccine',
      treatment: 'Treatment'
    },

    // Labels inside disease pages
    definitionHeading: 'About This Disease',
    emergencyHeading: 'When to Seek Urgent Medical Care',
    guidelineUpdateHeading: 'Medical Accuracy & Updated Guidance Note',
    verifiedAdditionLabel: 'Verified with current WHO / Indian health guidance',
    referenceBasisLabel: 'Educational references',
    disclaimerHeading: 'Important Medical Disclaimer',
    disclaimerText:
      'This website provides educational health information as part of a social awareness initiative by NCRD’s Sterling Institute of Pharmacy, (NSS Unit SD-68) Nerul Navi Mumbai. It is not a substitute for professional medical advice, diagnosis or treatment. Always consult a qualified healthcare professional.',
    noSelfMedication:
      'Never self-medicate or change prescribed doses without consulting a qualified doctor or health worker.',
    quickTipHeading: 'Remember',
    keyTableNote: 'Reference values shown for education only. Always review your test results with a doctor.',
    emergencyHelpline: 'India Medical Emergency Helpline: 108 / 112 • National Health Helpline: 104',

    // Footer
    footerInitiative: 'An NSS Unit SD-68 (National Service Scheme) Social Awareness Initiative',
    footerPurpose: 'Designed for easy mobile reading on low-internet connections.',
    footerQrLink: 'Single QR Code & Printable PDF (For Volunteers)',
    footerSources:
      'Content prepared from supplied NSS educational documents and verified against WHO, MoHFW (India), NTEP, ICMR, and NCVBDC public-health guidelines.',

    // QR Page
    qrPageTitle: 'Single Permanent QR Code',
    qrPageSubtitle:
      'Use this ONE QR code on all NSS awareness pamphlets, posters, and notice boards. Scanning it opens the portal where patients choose English, Hindi, or Marathi and access all five diseases.',
    qrStatusReady: 'Production URL configured — QR code is ready for download and printing.',
    qrStatusLocked: 'Production URL not configured yet — downloads are locked to prevent printing localhost or placeholder codes.',
    qrLockedHelp:
      'First deploy the website to Netlify (or Vercel), copy your live HTTPS URL (for example, https://your-portal.netlify.app), and either set VITE_PRODUCTION_URL before building or enter it below to generate the final printable QR code.',
    qrInputLabel: 'Enter Live Deployed HTTPS URL',
    qrInputPlaceholder: 'https://your-portal.netlify.app',
    qrApplyUrl: 'Validate & Preview QR',
    qrResetUrl: 'Clear Custom URL',
    qrDestinationLabel: 'QR Destination URL',
    qrDownloadPng: 'Download QR Code (PNG)',
    qrDownloadPdf: 'Download Printable A4 Sheet (PDF)',
    qrGenerating: 'Preparing file...',
    qrErrorInvalid: 'Please enter a valid web URL starting with https://',
    qrErrorHttps: 'Use an https:// URL so Android cameras open the website safely and reliably.',
    qrErrorLocalhost: 'Localhost and private LAN addresses cannot be used in a printed QR code.',
    qrErrorPlaceholder: 'Placeholder URLs cannot be used. Enter your real deployed website address.',
    qrPrintGuideTitle: 'Simple Printing Instructions (A4 Paper)',
    qrPrintSteps: [
      'Download the Printable A4 PDF or high-resolution PNG file.',
      'Print on plain white A4 paper at 100% scale (do not shrink below 5 cm × 5 cm).',
      'Keep the white border (quiet zone) around the QR code untouched.',
      'Avoid laminating with glossy plastic that reflects harsh sunlight, or use matte lamination.',
      'Test the printed sheet with at least two real Android phones before distributing copies.'
    ],
    qrReliabilityNote:
      'Note: This QR code stays valid as long as the deployed website address remains active and unchanged. You can update disease content anytime without reprinting the QR code.',
    qrDownloadSuccessPng: 'PNG QR code downloaded successfully.',
    qrDownloadSuccessPdf: 'Printable A4 PDF downloaded successfully.',

    // Error / 404
    notFoundTitle: 'Page Not Found',
    notFoundBody: 'The page you tried to open could not be found. Please choose a disease from the list below.',
    goHome: 'Go to Home Page',
    goDiseases: 'View All 5 Diseases',

    // Error Boundary
    errorBoundaryTitle: 'Something went wrong',
    errorBoundaryBody: 'Please refresh the page or return to the start screen.',
    reloadPage: 'Reload Page'
  },

  hi: {
    siteTitle: 'एनएसएस स्वास्थ्य जागरूकता पोर्टल',
    siteSubtitle: 'एनएसएस यूनिट SD-68 • सामुदायिक स्वास्थ्य शिक्षा',
    nssUnitLabel: 'एनएसएस यूनिट SD-68',
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    offlineBanner: 'आप ऑफ़लाइन हैं। पहले खोले गए पेज अभी भी पढ़े जा सकते हैं।',
    loading: 'स्वास्थ्य जानकारी लोड हो रही है...',
    heroBadge: 'निःशुल्क • बिना लॉगिन • सरल हिंदी में',
    chooseLanguageTitle: 'अपनी भाषा चुनें',
    chooseLanguageSubtitle:
      'एनएसएस स्वास्थ्य जागरूकता पोर्टल में आपका स्वागत है। पाँच प्रमुख बीमारियों के बारे में सरल और भरोसेमंद जानकारी पढ़ने के लिए नीचे अपनी भाषा पर क्लिक करें।',
    heroInfoPoints: [
      'सभी 5 बीमारियों के लिए एक ही QR कोड',
      'मरीजों और परिवारों के लिए आसान भाषा',
      'WHO और भारत सरकार के दिशा-निर्देशों पर आधारित'
    ],
    diseasesCoveredLabel: 'इस पोर्टल में शामिल बीमारियाँ',
    homeQrNote: 'क्या आप पर्चे छापने वाले एनएसएस स्वयंसेवक हैं?',
    openQrPage: 'QR कोड और प्रिंट शीट खोलें',

    // Navigation & actions
    backToLanguage: 'भाषा बदलें',
    backToDiseases: 'सभी बीमारियाँ',
    viewDetails: 'पूरी जानकारी देखें',
    switchLanguage: 'भाषा',
    jumpToSection: 'भाग पर जाएँ',
    otherDiseases: 'दूसरी बीमारी के बारे में पढ़ें',
    backToTop: 'ऊपर जाएँ',
    home: 'होम',

    // Disease Selection Page
    diseaseSelectionTitle: 'स्वास्थ्य जानकारी और रोग मार्गदर्शिका',
    diseaseSelectionSubtitle:
      'कारण, लक्षण, जाँच, बचाव, टीकाकरण और इलाज की सरल जानकारी पढ़ने के लिए नीचे किसी भी बीमारी पर टैप करें। भाषा बदलने के लिए English, हिंदी या मराठी बटन दबाएँ।',
    freeAccessNote: 'एनएसएस यूनिट SD-68 • निःशुल्क • कोई रजिस्ट्रेशन नहीं',

    // Exact 6 section headings
    sections: {
      causes: '1. कारण और जोखिम कारक',
      symptoms: '2. लक्षण',
      diagnosis: '3. जाँच (टेस्ट)',
      prevention: '4. बचाव',
      vaccination: '5. टीकाकरण (वैक्सीन)',
      treatment: '6. इलाज'
    },
    sectionShort: {
      causes: 'कारण',
      symptoms: 'लक्षण',
      diagnosis: 'जाँच',
      prevention: 'बचाव',
      vaccination: 'टीका',
      treatment: 'इलाज'
    },

    // Labels inside disease pages
    definitionHeading: 'इस बीमारी के बारे में',
    emergencyHeading: 'तुरंत डॉक्टर या अस्पताल कब जाएँ',
    guidelineUpdateHeading: 'चिकित्सीय सटीकता और अद्यतन जानकारी नोट',
    verifiedAdditionLabel: 'WHO / भारतीय स्वास्थ्य दिशा-निर्देशों से सत्यापित',
    referenceBasisLabel: 'शैक्षणिक संदर्भ',
    disclaimerHeading: 'महत्वपूर्ण स्वास्थ्य सूचना',
    disclaimerText:
      'यह वेबसाइट NCRD’s Sterling Institute of Pharmacy, (NSS Unit SD-68) Nerul Navi Mumbai की सामाजिक जागरूकता पहल के तहत केवल शैक्षणिक स्वास्थ्य जानकारी देती है। यह डॉक्टर की सलाह, जाँच या इलाज का विकल्प नहीं है। सही इलाज के लिए हमेशा योग्य डॉक्टर या स्वास्थ्य केंद्र से संपर्क करें।',
    noSelfMedication:
      'बिना डॉक्टर या स्वास्थ्य कार्यकर्ता से पूछे कभी भी अपने मन से दवा न लें और न ही खुराक बदलें।',
    quickTipHeading: 'याद रखें',
    keyTableNote: 'ये मान केवल जानकारी के लिए हैं। अपनी रिपोर्ट हमेशा डॉक्टर को दिखाएँ।',
    emergencyHelpline: 'आपातकालीन एम्बुलेंस: 108 / 112 • राष्ट्रीय स्वास्थ्य हेल्पलाइन: 104',

    // Footer
    footerInitiative: 'एनएसएस यूनिट SD-68 (राष्ट्रीय सेवा योजना) की एक सामाजिक जागरूकता पहल',
    footerPurpose: 'धीमे इंटरनेट वाले मोबाइल फोन पर भी आसानी से पढ़ने के लिए बनाया गया।',
    footerQrLink: 'एकल QR कोड और प्रिंट करने योग्य PDF (स्वयंसेवकों के लिए)',
    footerSources:
      'यह सामग्री दिए गए एनएसएस शैक्षणिक दस्तावेज़ों से तैयार की गई है और WHO, स्वास्थ्य एवं परिवार कल्याण मंत्रालय (भारत), NTEP, ICMR तथा NCVBDC के दिशा-निर्देशों से सत्यापित की गई है।',

    // QR Page
    qrPageTitle: 'एक ही स्थायी QR कोड',
    qrPageSubtitle:
      'सभी एनएसएस जागरूकता पर्चों, पोस्टरों और सूचना पट्टों पर केवल इसी एक QR कोड का उपयोग करें। इसे स्कैन करने पर मरीज हिंदी, मराठी या अंग्रेजी चुनकर पाँचों बीमारियों की जानकारी पढ़ सकते हैं।',
    qrStatusReady: 'लाइव वेबसाइट URL सेट है — QR कोड डाउनलोड और प्रिंट के लिए तैयार है।',
    qrStatusLocked: 'लाइव वेबसाइट URL अभी सेट नहीं है — localhost या गलत लिंक छपने से बचाने के लिए डाउनलोड बंद है।',
    qrLockedHelp:
      'पहले वेबसाइट को Netlify (या Vercel) पर डिप्लॉय करें, फिर उसका लाइव HTTPS लिंक (जैसे https://your-portal.netlify.app) प्राप्त करें और उसे नीचे दर्ज करें या बिल्ड से पहले VITE_PRODUCTION_URL में सेट करें।',
    qrInputLabel: 'लाइव डिप्लॉय किया गया HTTPS URL दर्ज करें',
    qrInputPlaceholder: 'https://your-portal.netlify.app',
    qrApplyUrl: 'जाँचें और QR दिखाएँ',
    qrResetUrl: 'URL हटाएँ',
    qrDestinationLabel: 'QR कोड का पता (URL)',
    qrDownloadPng: 'QR कोड डाउनलोड करें (PNG)',
    qrDownloadPdf: 'प्रिंट करने योग्य A4 शीट (PDF)',
    qrGenerating: 'फ़ाइल तैयार हो रही है...',
    qrErrorInvalid: 'कृपया https:// से शुरू होने वाला सही वेबसाइट पता दर्ज करें।',
    qrErrorHttps: 'मोबाइल कैमरे से सुरक्षित रूप से खोलने के लिए https:// वाला पता ही उपयोग करें।',
    qrErrorLocalhost: 'प्रिंट होने वाले QR कोड में localhost या लोकल नेटवर्क पता नहीं डाल सकते।',
    qrErrorPlaceholder: 'उदाहरण (placeholder) लिंक स्वीकार नहीं किया जा सकता। असली लाइव पता दर्ज करें।',
    qrPrintGuideTitle: 'A4 कागज़ पर प्रिंट करने के आसान नियम',
    qrPrintSteps: [
      'प्रिंट करने योग्य A4 PDF या उच्च गुणवत्ता वाली PNG फ़ाइल डाउनलोड करें।',
      'सादे सफेद A4 कागज़ पर 100% साइज में प्रिंट करें (5 सेमी × 5 सेमी से छोटा न करें)।',
      'QR कोड के चारों ओर सफेद किनारा (Quiet Zone) बिल्कुल न काटें।',
      'तेज़ धूप में चमकने वाले प्लास्टिक लेमिनेशन से बचें, या मैट लेमिनेशन इस्तेमाल करें।',
      'पर्चे बाँटने से पहले कम से कम दो अलग-अलग Android फोन से प्रिंट किया हुआ QR कोड स्कैन करके जाँचें।'
    ],
    qrReliabilityNote:
      'नोट: यह QR कोड तब तक काम करता रहेगा जब तक वेबसाइट का यह लाइव पता सक्रिय और अपरिवर्तित रहता है। बीमारियों की जानकारी अपडेट करने पर QR कोड दोबारा प्रिंट करने की जरूरत नहीं होगी।',
    qrDownloadSuccessPng: 'PNG QR कोड सफलतापूर्वक डाउनलोड हो गया।',
    qrDownloadSuccessPdf: 'प्रिंट करने योग्य A4 PDF सफलतापूर्वक डाउनलोड हो गई।',

    // Error / 404
    notFoundTitle: 'पेज नहीं मिला',
    notFoundBody: 'आप जो पेज खोलना चाहते थे वह उपलब्ध नहीं है। कृपया नीचे दी गई सूची से बीमारी चुनें।',
    goHome: 'मुख्य पेज पर जाएँ',
    goDiseases: 'सभी 5 बीमारियाँ देखें',

    // Error Boundary
    errorBoundaryTitle: 'कुछ त्रुटि हो गई है',
    errorBoundaryBody: 'कृपया पेज को दोबारा लोड करें या शुरुआत के पेज पर जाएँ।',
    reloadPage: 'पेज रीलोड करें'
  },

  mr: {
    siteTitle: 'एनएसएस आरोग्य जागरूकता पोर्टल',
    siteSubtitle: 'एनएसएस युनिट SD-68 • सामुदायिक आरोग्य शिक्षण',
    nssUnitLabel: 'एनएसएस युनिट SD-68',
    skipToContent: 'मुख्य माहितीवर जा',
    offlineBanner: 'तुम्ही ऑफलाइन आहात. आधी उघडलेली पाने तुम्ही अजूनही वाचू शकता.',
    loading: 'आरोग्य माहिती लोड होत आहे...',
    heroBadge: 'मोफत • लॉगिन नाही • सोप्या मराठीत',
    chooseLanguageTitle: 'तुमची भाषा निवडा',
    chooseLanguageSubtitle:
      'एनएसएस आरोग्य जागरूकता पोर्टलवर तुमचे स्वागत आहे. पाच महत्त्वाच्या आजारांबद्दल सोपी व विश्वासार्ह माहिती वाचण्यासाठी खालील तुमची आवडती भाषा निवडा.',
    heroInfoPoints: [
      'सर्व 5 आजारांसाठी एकच QR कोड',
      'रुग्ण व कुटुंबासाठी समजण्यास सोपी भाषा',
      'WHO आणि भारत सरकारच्या मार्गदर्शनावर आधारित'
    ],
    diseasesCoveredLabel: 'या पोर्टलमधील आजार',
    homeQrNote: 'तुम्ही पत्रके छापणारे एनएसएस स्वयंसेवक आहात का?',
    openQrPage: 'QR कोड व प्रिंट शीट उघडा',

    // Navigation & actions
    backToLanguage: 'भाषा बदला',
    backToDiseases: 'सर्व आजार',
    viewDetails: 'संपूर्ण माहिती पहा',
    switchLanguage: 'भाषा',
    jumpToSection: 'विभागावर जा',
    otherDiseases: 'इतर आजाराबद्दल वाचा',
    backToTop: 'वर जा',
    home: 'मुख्यपृष्ठ',

    // Disease Selection Page
    diseaseSelectionTitle: 'आरोग्य माहिती आणि आजार मार्गदर्शिका',
    diseaseSelectionSubtitle:
      'कारणे, लक्षणे, तपासण्या, प्रतिबंध, लसीकरण आणि उपचारांची सोपी माहिती वाचण्यासाठी खालील कोणत्याही आजारावर टॅप करा. भाषा बदलण्यासाठी English, हिंदी किंवा मराठी बटण निवडा.',
    freeAccessNote: 'एनएसएस युनिट SD-68 • मोफत • नोंदणी आवश्यक नाही',

    // Exact 6 section headings
    sections: {
      causes: '1. कारणे आणि जोखमीचे घटक',
      symptoms: '2. लक्षणे',
      diagnosis: '3. निदान तपासण्या',
      prevention: '4. प्रतिबंध (काळजी)',
      vaccination: '5. लसीकरण',
      treatment: '6. उपचार'
    },
    sectionShort: {
      causes: 'कारणे',
      symptoms: 'लक्षणे',
      diagnosis: 'तपासणी',
      prevention: 'प्रतिबंध',
      vaccination: 'लस',
      treatment: 'उपचार'
    },

    // Labels inside disease pages
    definitionHeading: 'या आजाराबद्दल माहिती',
    emergencyHeading: 'तातडीने डॉक्टर किंवा रुग्णालयात कधी जावे',
    guidelineUpdateHeading: 'वैद्यकीय अचूकता व अद्ययावत माहिती नोंद',
    verifiedAdditionLabel: 'WHO / भारतीय आरोग्य मार्गदर्शनानुसार पडताळलेले',
    referenceBasisLabel: 'शैक्षणिक संदर्भ',
    disclaimerHeading: 'महत्त्वाची वैद्यकीय सूचना',
    disclaimerText:
      'ही वेबसाइट NCRD’s Sterling Institute of Pharmacy, (NSS Unit SD-68) Nerul Navi Mumbai च्या सामाजिक जागरूकता उपक्रमाचा भाग म्हणून केवळ शैक्षणिक आरोग्य माहिती देते. ती डॉक्टरचा सल्ला, निदान किंवा उपचारांना पर्याय नाही. नेहमी पात्र डॉक्टर किंवा आरोग्य केंद्राचा सल्ला घ्या.',
    noSelfMedication:
      'डॉक्टर किंवा आरोग्य कर्मचाऱ्यांना विचारल्याशिवाय स्वतःहून कोणतीही औषधे घेऊ नका किंवा मात्रा बदलू नका.',
    quickTipHeading: 'लक्षात ठेवा',
    keyTableNote: 'ही मूल्ये फक्त माहितीसाठी आहेत. तुमचे रिपोर्ट नेहमी डॉक्टरांना दाखवा.',
    emergencyHelpline: 'तातडीची रुग्णवाहिका: 108 / 112 • राष्ट्रीय आरोग्य हेल्पलाइन: 104',

    // Footer
    footerInitiative: 'एनएसएस युनिट SD-68 (राष्ट्रीय सेवा योजना) यांचा सामाजिक जागरूकता उपक्रम',
    footerPurpose: 'कमी इंटरनेट वेगाच्या मोबाइल फोनवरही सहज वाचण्यासाठी तयार केले आहे.',
    footerQrLink: 'एकच QR कोड व प्रिंट करण्यायोग्य PDF (स्वयंसेवकांसाठी)',
    footerSources:
      'ही माहिती दिलेल्या एनएसएस शैक्षणिक दस्तऐवजांमधून तयार केली आहे आणि WHO, आरोग्य व कुटुंब कल्याण मंत्रालय (भारत), NTEP, ICMR व NCVBDC यांच्या मार्गदर्शनानुसार पडताळली आहे.',

    // QR Page
    qrPageTitle: 'एकच कायमस्वरूपी QR कोड',
    qrPageSubtitle:
      'सर्व एनएसएस जागरूकता पत्रके, पोस्टर्स आणि सूचना फलकांवर फक्त हा एकच QR कोड वापरा. तो स्कॅन केल्यावर रुग्ण मराठी, हिंदी किंवा इंग्रजी भाषा निवडून पाचही आजारांची माहिती पाहू शकतात.',
    qrStatusReady: 'लाइव्ह वेबसाइट URL तयार आहे — QR कोड डाउनलोड आणि प्रिंटसाठी सज्ज आहे.',
    qrStatusLocked: 'लाइव्ह वेबसाइट URL अजून सेट केलेला नाही — localhost किंवा चुकीची लिंक छापली जाऊ नये म्हणून डाउनलोड बंद आहे.',
    qrLockedHelp:
      'प्रथम वेबसाइट Netlify (किंवा Vercel) वर डिप्लॉय करा, त्यानंतर मिळालेली लाइव्ह HTTPS लिंक (उदा. https://your-portal.netlify.app) खाली प्रविष्ट करा किंवा बिल्डपूर्वी VITE_PRODUCTION_URL मध्ये सेट करा.',
    qrInputLabel: 'लाइव्ह डिप्लॉय केलेला HTTPS URL प्रविष्ट करा',
    qrInputPlaceholder: 'https://your-portal.netlify.app',
    qrApplyUrl: 'पडताळा व QR पहा',
    qrResetUrl: 'URL काढा',
    qrDestinationLabel: 'QR कोडचा पत्ता (URL)',
    qrDownloadPng: 'QR कोड डाउनलोड करा (PNG)',
    qrDownloadPdf: 'प्रिंट करण्यायोग्य A4 शीट (PDF)',
    qrGenerating: 'फाइल तयार होत आहे...',
    qrErrorInvalid: 'कृपया https:// ने सुरू होणारा योग्य वेबसाइट पत्ता टाका.',
    qrErrorHttps: 'मोबाइल कॅमेऱ्याने सुरक्षितपणे उघडण्यासाठी https:// असलेला पत्ताच वापरा.',
    qrErrorLocalhost: 'प्रिंट करायच्या QR कोडमध्ये localhost किंवा लोकल नेटवर्क पत्ता वापरता येत नाही.',
    qrErrorPlaceholder: 'उदाहरण (placeholder) लिंक चालणार नाही. तुमचा खरा लाइव्ह वेबसाइट पत्ता टाका.',
    qrPrintGuideTitle: 'A4 कागदावर प्रिंट करण्याच्या सोप्या सूचना',
    qrPrintSteps: [
      'प्रिंट करण्यायोग्य A4 PDF किंवा उच्च गुणवत्तेची PNG फाइल डाउनलोड करा.',
      'साध्या पांढऱ्या A4 कागदावर 100% आकारावर प्रिंट करा (5 सेमी × 5 सेमी पेक्षा लहान करू नका).',
      'QR कोडच्या सभोवतालची पांढरी कड (Quiet Zone) कापू नका.',
      'उन्हात चमकणारे प्लास्टिक लॅमिनेशन टाळा, किंवा मॅट लॅमिनेशन वापरा.',
      'पत्रके वाटण्यापूर्वी किमान दोन Android मोबाइल फोनने प्रिंट केलेला QR कोड स्कॅन करून तपासा.'
    ],
    qrReliabilityNote:
      'टीप: वेबसाइटचा हा लाइव्ह पत्ता सुरू व कायम असेपर्यंत हा QR कोड काम करेल. आजारांची माहिती अद्ययावत केल्यावर QR कोड पुन्हा प्रिंट करण्याची गरज नाही.',
    qrDownloadSuccessPng: 'PNG QR कोड यशस्वीरित्या डाउनलोड झाला.',
    qrDownloadSuccessPdf: 'प्रिंट करण्यायोग्य A4 PDF यशस्वीरित्या डाउनलोड झाली.',

    // Error / 404
    notFoundTitle: 'पान सापडले नाही',
    notFoundBody: 'तुम्ही शोधत असलेले पान सापडले नाही. कृपया खालील यादीतून आजार निवडा.',
    goHome: 'मुख्य पृष्ठावर जा',
    goDiseases: 'सर्व 5 आजार पहा',

    // Error Boundary
    errorBoundaryTitle: 'काहीतरी तांत्रिक अडचण आली',
    errorBoundaryBody: 'कृपया पान पुन्हा लोड करा किंवा सुरुवातीच्या पानावर जा.',
    reloadPage: 'पान पुन्हा लोड करा'
  }
};
