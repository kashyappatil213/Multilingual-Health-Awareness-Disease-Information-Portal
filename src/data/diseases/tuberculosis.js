export const tuberculosisData = {
  slug: 'tuberculosis',
  iconKey: 'wind',
  theme: 'indigo',
  en: {
    name: 'Tuberculosis (TB)',
    shortIntro: 'A curable airborne bacterial infection that usually affects the lungs; free testing and daily treatment are available across India.',
    definition:
      'Tuberculosis (TB) is a contagious bacterial infection caused by Mycobacterium tuberculosis. It mainly attacks the lungs (pulmonary TB), though it can also affect other parts of the body such as the spine, brain, kidneys, or lymph nodes (extrapulmonary TB). With proper diagnosis and complete treatment, TB is curable.',
    keyFact:
      'Free TB testing and free daily Fixed-Dose Combination (FDC) medicines are provided at Government health centres under India’s National Tuberculosis Elimination Programme (NTEP). Never stop TB medicines early, even if you feel better.',
    emergencyWarning:
      'Seek prompt medical evaluation if you have a cough lasting 2–3 weeks or longer, fever, or weight loss. Seek URGENT hospital care if coughing up large amounts of blood, having severe shortness of breath, severe chest pain, confusion, stiff neck, or extreme weakness.',
    guidelineNote:
      'IMPORTANT OUTDATED-REFERENCE FLAG: Your supplied Tuberculosis.pdf and textbook photo (Table 11.16) show “RNTCP”, “Category I / Category II” regimens, thrice-weekly intermittent dosing (H3R3Z3E3), and an 8-month streptomycin-based retreatment regimen (2HRZES + 1HRZE / 5HRE). These are OUTDATED. In 2020, India renamed RNTCP to NTEP (National Tuberculosis Elimination Programme). Both WHO and NTEP have DISCONTINUED intermittent thrice-weekly regimens and Category II streptomycin retreatment. Current standard drug-sensitive TB therapy in India is DAILY Fixed-Dose Combination (FDC) therapy: 2HRZE (2 months intensive) + 4HRE (4 months continuation = 16 weeks, not 18 weeks). Previously treated patients receive upfront rapid drug-susceptibility testing (CBNAAT/Truenat) instead of blind Category II treatment. Also, older second-line drugs like thioacetazone are no longer routinely recommended due to toxicity risk.',
    sections: {
      causes: {
        intro: 'TB spreads through the air from person to person — it does NOT spread by shaking hands or sharing food:',
        points: [
          {
            title: 'Bacterial Infection',
            text: 'Caused by Mycobacterium tuberculosis germs, which mainly infect the lungs.'
          },
          {
            title: 'Airborne Droplets',
            text: 'When someone with active TB in the lungs or throat coughs, sneezes, speaks, or sings, tiny germs enter the air. Healthy people get infected by breathing in those germs.'
          },
          {
            title: 'Close, Prolonged Contact',
            text: 'TB usually spreads after spending long periods indoors with someone who has untreated active TB, not from brief casual contact.'
          },
          {
            title: 'Weakened Immune System & Latent TB',
            text: 'Many people carry inactive (latent) TB germs without feeling sick. Active TB can develop if immunity drops due to conditions like HIV, diabetes, malnutrition, smoking, or alcohol.'
          },
          {
            title: 'Crowded, Poorly Ventilated Spaces',
            text: 'Stagnant indoor air without sunlight or airflow makes it easier for TB germs to linger and spread.'
          }
        ]
      },
      symptoms: {
        intro: 'If you or a family member has a persistent cough or these warning signs, visit a nearby health centre for free TB testing:',
        points: [
          { title: 'Persistent Cough', text: 'A cough lasting 2–3 weeks or longer (Reference note: PDF states 3+ weeks; NTEP screens any cough ≥ 2 weeks).' },
          { title: 'Coughing Up Sputum or Blood (Haemoptysis)', text: 'Mucus/phlegm, sometimes streaked with blood.' },
          { title: 'Chest Pain', text: 'Pain or discomfort when breathing deeply or coughing.' },
          { title: 'Unexplained Weight Loss & Poor Appetite', text: 'Noticeable weight drop without trying, and little desire to eat.' },
          { title: 'Fever & Chills', text: 'Low-grade recurring fever, often rising in the afternoon or evening.' },
          { title: 'Night Sweats', text: 'Heavy sweating during sleep that may soak clothes.' },
          { title: 'Fatigue & Shortness of Breath', text: 'Ongoing weakness, extreme tiredness, or trouble catching breath as lung damage worsens.' }
        ]
      },
      diagnosis: {
        intro: 'Doctors use screening tests to detect TB infection and confirmatory tests to diagnose active TB disease and check for drug resistance:',
        points: [
          {
            title: 'Sputum Tests (Confirmatory — Active TB)',
            text: 'Phlegm samples are checked by AFB smear microscopy, culture, or rapid molecular NAAT tests (such as CBNAAT / GeneXpert or Truenat). Rapid molecular tests confirm TB AND quickly check for rifampicin drug resistance.'
          },
          {
            title: 'Chest X-Ray (Confirmatory Support)',
            text: 'An imaging scan checks the lungs for shadows, patches, or damage.'
          },
          {
            title: 'TB Skin Test (Mantoux / TST — Screening)',
            text: 'A tiny fluid injection (PPD) is placed under forearm skin; a nurse checks the reaction size after 48 to 72 hours.'
          },
          {
            title: 'TB Blood Test (IGRA — Screening)',
            text: 'A single blood test measuring the immune response to TB bacteria. It is NOT affected by prior BCG vaccination.'
          }
        ]
      },
      prevention: {
        intro: 'Simple daily steps protect both households and communities from airborne TB:',
        points: [
          {
            title: 'Cough Hygiene',
            text: 'Cover mouth and nose with a tissue, handkerchief, or elbow when coughing or sneezing. Dispose tissues in a closed bin and wash hands.'
          },
          {
            title: 'Improve Ventilation',
            text: 'Open windows and doors to let fresh air and sunlight enter indoor rooms, because TB germs linger in stagnant air.'
          },
          {
            title: 'Avoid Crowded, Stuffy Places',
            text: 'Limit time in poorly ventilated, crowded indoor rooms.'
          },
          {
            title: 'Keep Immunity Strong',
            text: 'Eat nutritious food, exercise, avoid tobacco/alcohol, and keep chronic illnesses like diabetes or HIV well controlled.'
          },
          {
            title: 'If Someone Has Active TB',
            text: 'Complete every single dose of prescribed medicine. Wear a face mask around others, avoid crowded public spaces until a doctor confirms you are no longer contagious (usually after a few weeks of effective treatment), and limit close visits from babies, young children, or people with weak immunity.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'BCG vaccine protects young children against severe TB',
        intro: 'Current status of TB vaccination globally and in India:',
        points: [
          {
            title: 'BCG Vaccine (Bacille Calmette–Guérin)',
            text: 'BCG is currently the only licensed TB vaccine available globally. Under India’s Universal Immunization Programme (UIP), it is given to newborns/infants to protect against severe childhood TB (such as TB meningitis and miliary TB).'
          },
          {
            title: 'Important Limitation',
            text: 'BCG does NOT reliably prevent all forms of lung TB in adults, so early testing, ventilation, cough hygiene, and completing treatment remain essential.'
          }
        ]
      },
      treatment: {
        intro: 'Drug-sensitive TB is cured with a full 6-month course of DAILY Fixed-Dose Combination (FDC) tablets taken under NTEP/DOTS supervision (never skip doses):',
        points: [
          {
            title: 'First-Line TB Medicines',
            text: 'Isoniazid (H), Rifampicin (R), Pyrazinamide (Z), and Ethambutol (E). (Streptomycin is no longer part of routine standard first-line treatment in India.)'
          },
          {
            title: 'DOTS & NTEP Support',
            text: 'DOTS (Directly Observed Treatment, Short-course) ensures patients take medicines correctly under health-worker support (or digital adherence monitoring). Regular sputum checks monitor recovery and prevent drug resistance.'
          },
          {
            title: 'Nutrition During TB Treatment',
            text: 'Eat protein-rich foods (eggs, dal/lentils, chickpeas, paneer, soy, curd/milk, fish/chicken if eaten), energy-rich whole grains (millets, brown rice, potatoes, nuts), and vitamin-rich fruits and greens (amla, oranges, guava, spinach, methi, carrots, papaya). Small frequent meals (5–6/day) help when appetite is low.'
          },
          {
            title: 'What to Avoid',
            text: 'Strictly avoid alcohol and tobacco — they interfere heavily with TB medicines and stress the liver. Limit junk food, sugary drinks, deep-fried snacks, and excess strong tea/coffee.'
          },
          {
            title: 'Drug-Resistant TB (MDR/XDR-TB)',
            text: 'If rapid testing finds resistance, patients receive specialized shorter all-oral regimens using newer/second-line medicines (such as bedaquiline, levofloxacin, linezolid, cycloserine, ethionamide, etc.) ONLY at certified TB centres.'
          }
        ],
        table: {
          headers: ['Current NTEP Standard (Updated)', 'Phase & Duration', 'Medicines', 'Outdated PDF / Textbook Comparison'],
          rows: [
            ['Intensive Phase (Drug-Sensitive TB)', '2 months (daily, 8 weeks)', 'H + R + Z + E (daily FDC)', 'Replaces old 3×/week H3R3Z3E3'],
            ['Continuation Phase (Drug-Sensitive TB)', '4 months (daily, 16 weeks)', 'H + R + E (daily FDC)', 'PDF listed 4HR / 18 weeks (updated to 4HRE / 16 wks)'],
            ['Previously Treated TB Patients', 'Test first (CBNAAT/Truenat)', 'Tailored by DST result', 'Old 8-mo Category II (with streptomycin) DISCONTINUED']
          ]
        },
        safetyNote:
          'Never stop taking TB medicines midway once symptoms improve — stopping early causes dangerous Drug-Resistant TB (MDR-TB). TB treatment is FREE under NTEP across India. Always consult your TB doctor (especially during pregnancy or HIV treatment).'
      }
    },
    references: [
      'Supplied NSS Reference: Tuberculosis.pdf & Pharmacology Textbook Table 11.16 (flagged outdated items)',
      'National Tuberculosis Elimination Programme (NTEP), MoHFW India — Standard Daily FDC Guidelines',
      'World Health Organization (WHO) — Consolidated Guidelines on Tuberculosis'
    ]
  },

  hi: {
    name: 'क्षय रोग / टीबी (Tuberculosis)',
    shortIntro: 'हवा से फैलने वाला जीवाणु संक्रमण जो मुख्य रूप से फेफड़ों को प्रभावित करता है; सही और पूरा इलाज होने पर टीबी पूरी तरह ठीक हो जाती है।',
    definition:
      'टीबी (क्षय रोग) “माइकोबैक्टीरियम ट्यूबरकुलोसिस” नामक बैक्टीरिया से होने वाला संक्रामक रोग है। यह मुख्य रूप से फेफड़ों पर हमला करता है, लेकिन रीढ़ की हड्डी, मस्तिष्क, किडनी या शरीर के अन्य हिस्सों में भी हो सकता है। समय पर जाँच और पूरा इलाज लेने से टीबी पूरी तरह ठीक हो जाती है।',
    keyFact:
      'भारत सरकार के राष्ट्रीय टीबी उन्मूलन कार्यक्रम (NTEP) के तहत सरकारी स्वास्थ्य केंद्रों में टीबी की जाँच और रोज़ाना की दवाइयाँ पूरी तरह निःशुल्क मिलती हैं। तबीयत ठीक लगने पर भी दवा बीच में कभी न छोड़ें।',
    emergencyWarning:
      '2–3 हफ्ते या उससे अधिक समय से खांसी, बुखार या वज़न कम होने पर तुरंत टीबी की जाँच कराएँ। यदि खांसी में अधिक खून आए, साँस लेने में गंभीर तकलीफ हो, सीने में तेज़ दर्द हो, भ्रम हो या गर्दन अकड़ जाए तो तुरंत अस्पताल जाएँ।',
    guidelineNote:
      'महत्वपूर्ण अद्यतन सूचना: आपकी दी गई PDF और किताब की तालिका (Table 11.16) में “RNTCP”, “कैटेगरी I / कैटेगरी II”, सप्ताह में 3 दिन वाली दवा (H3R3Z3E3) और स्ट्रेप्टोमाइसिन वाला 8 महीने का कैटेगरी II इलाज दिखाया गया है। यह पुरानी जानकारी है। 2020 में RNTCP का नाम बदलकर NTEP (राष्ट्रीय टीबी उन्मूलन कार्यक्रम) हो गया। WHO और NTEP दोनों ने सप्ताह में 3 दिन वाली दवा और कैटेगरी II का इलाज बंद कर दिया है। वर्तमान मानक दवा-संवेदनशील टीबी इलाज रोज़ाना ली जाने वाली FDC गोलियाँ हैं: 2HRZE (2 महीने) + 4HRE (4 महीने = 16 हफ्ते, 18 हफ्ते नहीं)। पहले इलाज करवा चुके मरीजों की पहले CBNAAT/Truenat जाँच की जाती है। साथ ही, थायोएसिटाज़ोन जैसी पुरानी दवाइयों का नियमित उपयोग अब नहीं किया जाता।',
    sections: {
      causes: {
        intro: 'टीबी हवा के माध्यम से फैलती है — यह हाथ मिलाने या साथ खाना खाने से नहीं फैलती:',
        points: [
          {
            title: 'बैक्टीरिया का संक्रमण',
            text: 'यह माइकोबैक्टीरियम ट्यूबरकुलोसिस बैक्टीरिया से होती है जो मुख्यतः फेफड़ों को प्रभावित करता है।'
          },
          {
            title: 'हवा में फैली बूँदें',
            text: 'जब सक्रिय टीबी से पीड़ित व्यक्ति खाँसता, छींकता, बोलता या गाता है तो कीटाणु हवा में फैलते हैं और साँस लेने पर दूसरों को संक्रमित कर सकते हैं।'
          },
          {
            title: 'लंबे समय का करीबी संपर्क',
            text: 'थोड़ी देर की मुलाकात से नहीं, बल्कि बंद जगह में टीबी मरीज के साथ लंबे समय तक रहने से संक्रमण का खतरा बढ़ता है।'
          },
          {
            title: 'कमज़ोर रोग-प्रतिरोधक क्षमता (इम्युनिटी)',
            text: 'कई लोगों में निष्क्रिय (लेटेंट) टीबी के कीटाणु रहते हैं, पर वे बीमार नहीं पड़ते। HIV, डायबिटीज, कुपोषण, धूम्रपान या शराब से इम्युनिटी कम होने पर टीबी सक्रिय हो सकती है।'
          },
          {
            title: 'भीड़भाड़ और बंद कमरे',
            text: 'धूप और ताज़ी हवा की कमी वाले भीड़भाड़ भरे स्थानों में कीटाणु आसानी से फैलते हैं।'
          }
        ]
      },
      symptoms: {
        intro: 'लगातार खांसी या ये लक्षण दिखें तो तुरंत नजदीकी स्वास्थ्य केंद्र में मुफ़्त जाँच कराएँ:',
        points: [
          { title: 'लगातार खांसी', text: '2–3 हफ्ते या उससे अधिक समय तक रहने वाली खांसी (NTEP में 2 हफ्ते से अधिक की खांसी पर जाँच की सलाह दी जाती है)।' },
          { title: 'बलगम या खांसी में खून', text: 'खांसी के साथ गाढ़ा बलगम या कभी-कभी खून आना।' },
          { title: 'सीने में दर्द', text: 'गहरी साँस लेते या खाँसते समय सीने में दर्द।' },
          { title: 'वज़न घटना और भूख न लगना', text: 'बिना कोशिश किए वज़न कम होना और खाने की इच्छा न होना।' },
          { title: 'बुखार और ठंड लगना', text: 'हल्का लगातार बुखार, जो अक्सर दोपहर या शाम को बढ़ता है।' },
          { title: 'रात में पसीना आना', text: 'सोते समय कपड़े भीग जाने जितना अधिक पसीना आना।' },
          { title: 'थकान और साँस फूलना', text: 'लगातार कमज़ोरी, थकावट या फेफड़ों पर असर बढ़ने पर साँस लेने में तकलीफ।' }
        ]
      },
      diagnosis: {
        intro: 'टीबी संक्रमण और सक्रिय बीमारी की पहचान तथा दवा-प्रतिरोध जाँचने के लिए ये टेस्ट किए जाते हैं:',
        points: [
          {
            title: 'बलगम (स्पुटम) जाँच — पुष्टिकरण',
            text: 'बलगम की AFB माइक्रोस्कोपी, कल्चर या आधुनिक आणविक जाँच (CBNAAT / GeneXpert / Truenat) से टीबी की पुष्टि और रिफैम्पिसिन प्रतिरोध का पता जल्दी चलता है।'
          },
          {
            title: 'चेस्ट एक्स-रे',
            text: 'फेफड़ों में संक्रमण के दाग या नुकसान देखने के लिए।'
          },
          {
            title: 'टीबी स्किन टेस्ट (मंटू / TST — स्क्रीनिंग)',
            text: 'बाँह की त्वचा के नीचे थोड़ा PPD तरल लगाया जाता है और 48–72 घंटे बाद सूजन/प्रतिक्रिया जाँची जाती है।'
          },
          {
            title: 'टीबी ब्लड टेस्ट (IGRA — स्क्रीनिंग)',
            text: 'एक खून की जाँच। इस पर पहले लगे BCG टीके का असर नहीं पड़ता।'
          }
        ]
      },
      prevention: {
        intro: 'इन आसान उपायों से घर और समाज को टीबी से बचाया जा सकता है:',
        points: [
          {
            title: 'खाँसने की स्वच्छ आदत',
            text: 'खाँसते या छींकते समय मुँह व नाक को रूमाल, टिश्यू या कोहनी से ढकें। टिश्यू ढके कूड़ेदान में फेंकें और हाथ धोएँ।'
          },
          {
            title: 'कमरे में ताज़ी हवा और धूप',
            text: 'खिड़कियाँ व दरवाज़े खुले रखें ताकि हवा आती-जाती रहे।'
          },
          {
            title: 'भीड़भाड़ वाली बंद जगहों से बचें',
            text: 'जहाँ हवा की निकासी ठीक न हो ऐसी जगहों पर ज़्यादा समय न बिताएँ।'
          },
          {
            title: 'इम्युनिटी मजबूत रखें',
            text: 'पौष्टिक भोजन लें, व्यायाम करें, तंबाकू-शराब से दूर रहें और डायबिटीज या HIV का सही इलाज रखें।'
          },
          {
            title: 'अगर किसी को सक्रिय टीबी हो तो',
            text: 'डॉक्टर द्वारा बताई हर खुराक पूरी लें। दूसरों के पास जाते समय मास्क पहनें, डॉक्टर की अनुमति तक भीड़ वाली जगहों से बचें और शिशुओं व कमज़ोर इम्युनिटी वालों के पास ज़्यादा संपर्क न रखें।'
          }
        ]
      },
      vaccination: {
        statusBadge: 'BCG टीका छोटे बच्चों को गंभीर टीबी से बचाता है',
        intro: 'टीबी टीकाकरण की वर्तमान स्थिति:',
        points: [
          {
            title: 'BCG वैक्सीन',
            text: 'BCG अभी दुनिया भर में टीबी के लिए उपलब्ध एकमात्र लाइसेंस प्राप्त टीका है। भारत के टीकाकरण कार्यक्रम (UIP) के तहत नवजात बच्चों को गंभीर बचपन की टीबी (जैसे दिमागी टीबी/मेनिन्जाइटिस) से बचाने के लिए यह दिया जाता है।'
          },
          {
            title: 'ज़रूरी सीमा',
            text: 'BCG वयस्कों में फेफड़ों की टीबी को पूरी तरह नहीं रोक सकता, इसलिए समय पर जाँच, मास्क/हवादार कमरे और पूरा इलाज ज़रूरी है।'
          }
        ]
      },
      treatment: {
        intro: 'दवा-संवेदनशील टीबी का इलाज NTEP/DOTS की देखरेख में 6 महीने तक रोज़ाना ली जाने वाली FDC गोलियों से किया जाता है:',
        points: [
          {
            title: 'प्रथम-पंक्ति (First-Line) दवाइयाँ',
            text: 'आइसोनियाज़िड (H), रिफैम्पिसिन (R), पाइराज़िनामाइड (Z) और एथमब्यूटोल (E)। (स्ट्रेप्टोमाइसिन अब नियमित प्रथम-पंक्ति इलाज का हिस्सा नहीं है।)'
          },
          {
            title: 'DOTS और NTEP सहायता',
            text: 'स्वास्थ्य कार्यकर्ता की निगरानी में रोज़ाना समय पर दवा लेना (DOTS) ताकि इलाज अधूरा न रहे। सुधार देखने के लिए नियमित बलगम जाँच की जाती है।'
          },
          {
            title: 'टीबी में पौष्टिक आहार',
            text: 'प्रोटीन युक्त आहार (अंडे, दालें, चना, पनीर, सोयाबीन, दही/दूध, मछली/चिकन), ऊर्जा के लिए साबुत अनाज (ज्वार-बाजरा, ब्राउन राइस, आलू, मेवे) और विटामिन के लिए आँवला, संतरा, अमरूद, पालक, मेथी, गाजर, पपीता खाएँ। भूख कम हो तो दिन में 5–6 बार थोड़ा-थोड़ा खाएँ।'
          },
          {
            title: 'क्या न खाएँ / किन चीज़ों से बचें',
            text: 'शराब और तंबाकू बिल्कुल बंद करें — ये टीबी की दवाओं का असर खराब करते हैं और लिवर पर दबाव डालते हैं। जंक फूड, बहुत मीठे व तले भोजन और अत्यधिक चाय-कॉफी से बचें।'
          },
          {
            title: 'दवा-प्रतिरोधी टीबी (MDR/XDR-TB)',
            text: 'यदि जाँच में दवा प्रतिरोध मिले तो विशेष टीबी केंद्र पर नई व दूसरी पंक्ति की दवाइयों (जैसे बेडाक्विलिन, लिवोफ्लोक्सासिन, साइक्लोसेरीन आदि) का अलग इलाज किया जाता है।'
          }
        ],
        table: {
          headers: ['वर्तमान NTEP मानक (अद्यतन)', 'अवधि', 'दवाइयाँ', 'पुरानी PDF / किताब से अंतर'],
          rows: [
            ['सघन चरण (Intensive Phase)', '2 महीने (रोज़, 8 हफ्ते)', 'H + R + Z + E (रोज़ FDC)', 'पुराना सप्ताह में 3 दिन वाला तरीका बंद'],
            ['निरंतर चरण (Continuation Phase)', '4 महीने (रोज़, 16 हफ्ते)', 'H + R + E (रोज़ FDC)', 'PDF में 4HR / 18 हफ्ते लिखा था (अब 4HRE / 16 हफ्ते)'],
            ['पहले इलाज ले चुके मरीज', 'पहले जाँच (CBNAAT/Truenat)', 'जाँच रिपोर्ट के अनुसार इलाज', 'पुराना 8 माह कैटेगरी II (स्ट्रेप्टोमाइसिन सहित) बंद']
          ]
        },
        safetyNote:
          'लक्षण कम होने पर भी टीबी की दवा बीच में कभी न छोड़ें — इससे खतरनाक दवा-प्रतिरोधी (MDR) टीबी हो सकती है। भारत के सरकारी केंद्रों में टीबी का इलाज निःशुल्क है।'
      }
    },
    references: [
      'दिया गया एनएसएस संदर्भ: Tuberculosis.pdf व Table 11.16 (पुराने अंश चिह्नित)',
      'राष्ट्रीय टीबी उन्मूलन कार्यक्रम (NTEP), भारत सरकार — दैनिक FDC दिशानिर्देश',
      'विश्व स्वास्थ्य संगठन (WHO) — टीबी उपचार दिशानिर्देश'
    ]
  },

  mr: {
    name: 'क्षयरोग / टीबी (Tuberculosis)',
    shortIntro: 'हवेतून पसरणारा जिवाणू संसर्ग जो प्रामुख्याने फुफ्फुसांवर परिणाम करतो; वेळेवर व पूर्ण उपचाराने टीबी पूर्णपणे बरा होतो.',
    definition:
      'क्षयरोग (टीबी) हा “मायकोबॅक्टेरियम ट्युबरक्युलोसिस” या जिवाणूमुळे होणारा संसर्गजन्य आजार आहे. हा प्रामुख्याने फुफ्फुसांवर हल्ला करतो, परंतु मणका, मेंदू, किडनी किंवा शरीराच्या इतर भागांनाही होऊ शकतो. योग्य तपासणी आणि संपूर्ण औषधोपचाराने टीबी पूर्ण बरा होतो.',
    keyFact:
      'भारत सरकारच्या राष्ट्रीय क्षयरोग निर्मूलन कार्यक्रमांतर्गत (NTEP) सरकारी आरोग्य केंद्रांमध्ये टीबीच्या तपासण्या आणि दैनंदिन औषधे पूर्णपणे मोफत दिली जातात. बरे वाटले तरी औषध अर्धवट कधीही सोडू नका.',
    emergencyWarning:
      '2–3 आठवड्यांपेक्षा जास्त काळ खोकला, ताप किंवा वजन कमी होत असल्यास त्वरित टीबीची तपासणी करा. खोकल्यातून जास्त रक्त पडणे, श्वास घेण्यास तीव्र त्रास, छातीत खूप दुखणे, गोंधळ किंवा मान आखडणे यांसारखी लक्षणे असल्यास तातडीने रुग्णालयात जा.',
    guidelineNote:
      'महत्त्वाची अद्ययावत नोंद: दिलेल्या PDF व पाठ्यपुस्तक तक्त्यात (Table 11.16) “RNTCP”, “कॅटेगरी I / कॅटेगरी II”, आठवड्यातून 3 वेळा घेतले जाणारे औषध (H3R3Z3E3) आणि स्ट्रेप्टोमाइसिनसह 8 महिन्यांचा कॅटेगरी II उपचार दिला आहे. ही माहिती जुनी आहे. 2020 मध्ये RNTCP चे नाव बदलून NTEP केले गेले. WHO आणि NTEP ने आठवड्यातून 3 दिवसांची पद्धत आणि कॅटेगरी II उपचार बंद केले आहेत. सध्याचे मानक औषध-संवेदनशील टीबी उपचार म्हणजे दररोजच्या FDC गोळ्या: 2HRZE (2 महिने) + 4HRE (4 महिने = 16 आठवडे, 18 आठवडे नव्हे). पूर्वी उपचार झालेल्या रुग्णांची प्रथम CBNAAT/Truenat चाचणी केली जाते. तसेच थायोअ‍ॅसिटाझोनसारखी जुनी औषधे आता नियमित वापरली जात नाहीत.',
    sections: {
      causes: {
        intro: 'टीबी हवेवाटे पसरतो — तो हस्तांदोलन किंवा एकत्र जेवल्याने पसरत नाही:',
        points: [
          {
            title: 'जिवाणू संसर्ग',
            text: 'मायकोबॅक्टेरियम ट्युबरक्युलोसिस जिवाणू प्रामुख्याने फुफ्फुसांना संसर्गित करतो.'
          },
          {
            title: 'हवेतील सूक्ष्म थेंब',
            text: 'सक्रिय टीबी असलेला रुग्ण खोकतो, शिंकतो, बोलतो किंवा गातो तेव्हा जंतू हवेत पसरतात आणि श्वासावाटे निरोगी व्यक्तीच्या शरीरात जाऊ शकतात.'
          },
          {
            title: 'दीर्घकाळ जवळचा संपर्क',
            text: 'कमी वेळेच्या भेटीपेक्षा बंद खोलीत टीबी रुग्णासोबत जास्त काळ राहिल्याने संसर्ग होण्याची शक्यता असते.'
          },
          {
            title: 'कमकुवत प्रतिकारशक्ती व सुप्त टीबी',
            text: 'अनेकांमध्ये सुप्त (लॅटेंट) टीबीचे जंतू असतात पण आजार दिसत नाही. HIV, मधुमेह, कुपोषण, धूम्रपान किंवा मद्यपान यामुळे प्रतिकारशक्ती घटल्यास टीबी सक्रिय होऊ शकतो.'
          },
          {
            title: 'गर्दीच्या व हवाबंद जागा',
            text: 'हवा खेळती नसलेल्या व गर्दीच्या ठिकाणी टीबीचे जंतू सहज पसरतात.'
          }
        ]
      },
      symptoms: {
        intro: 'सततचा खोकला किंवा ही लक्षणे दिसल्यास नजीकच्या आरोग्य केंद्रात मोफत तपासणी करून घ्या:',
        points: [
          { title: 'सततचा खोकला', text: '2–3 आठवडे किंवा त्याहून अधिक काळ राहणारा खोकला (NTEP मध्ये 2 आठवड्यांवरील खोकल्याची तपासणी सुचवली जाते).' },
          { title: 'कफ किंवा रक्ताची थुंकी', text: 'खोकल्यातून कफ किंवा काही वेळा रक्त येणे.' },
          { title: 'छातीत दुखणे', text: 'खोल श्वास घेताना किंवा खोकताना छातीत त्रास होणे.' },
          { title: 'वजन कमी होणे व भूक मंदावणे', text: 'कोणत्याही कारणाशिवाय वजन घटणे आणि जेवणाची इच्छा न होणे.' },
          { title: 'ताप आणि थंडी', text: 'सौम्य पण वारंवार येणारा ताप, विशेषतः दुपारी किंवा संध्याकाळी.' },
          { title: 'रात्री घाम येणे', text: 'झोपेत कपडे भिजतील इतका घाम येणे.' },
          { title: 'थकवा व धाप लागणे', text: 'सतत अशक्तपणा आणि फुफ्फुसांना इजा वाढल्यास श्वास लागणे.' }
        ]
      },
      diagnosis: {
        intro: 'टीबी संसर्ग व सक्रिय आजार तसेच औषध प्रतिकार तपासण्यासाठी खालील चाचण्या केल्या जातात:',
        points: [
          {
            title: 'थुंकी (स्पुटम) तपासणी — निदान निश्चिती',
            text: 'थुंकीची AFB मायक्रोस्कोपी, कल्चर किंवा आधुनिक आण्विक चाचणी (CBNAAT / GeneXpert / Truenat) करून सक्रिय टीबी व औषध प्रतिकार तपासला जातो.'
          },
          {
            title: 'छातीचा एक्स-रे',
            text: 'फुफ्फुसांमधील डाग किंवा इजा पाहण्यासाठी.'
          },
          {
            title: 'टीबी त्वचा चाचणी (मँटू / TST — स्क्रीनिंग)',
            text: 'हाताच्या त्वचेखाली थोडे PPD द्रावण देऊन 48–72 तासांनी प्रतिक्रिया तपासली जाते.'
          },
          {
            title: 'टीबी रक्त चाचणी (IGRA — स्क्रीनिंग)',
            text: 'एका रक्त नमुन्यावरून चाचणी होते. यावर आधी घेतलेल्या BCG लसीचा परिणाम होत नाही.'
          }
        ]
      },
      prevention: {
        intro: 'सोप्या दैनंदिन सवयींमुळे कुटुंब आणि समाजाचा टीबीपासून बचाव करता येतो:',
        points: [
          {
            title: 'खोकण्याची स्वच्छ पद्धत',
            text: 'खोकताना किंवा शिंकताना तोंड व नाक रुमाल, टिश्यू किंवा कोपराने झाका. वापरलेले टिश्यू बंद कचराकुंडीत टाका व हात धुवा.'
          },
          {
            title: 'हवा खेळती ठेवा',
            text: 'खिडक्या आणि दारे उघडी ठेवून खोलीत ताजी हवा आणि सूर्यप्रकाश येऊ द्या.'
          },
          {
            title: 'गर्दीच्या व बंद जागा टाळा',
            text: 'हवा खेळती नसलेल्या गर्दीच्या ठिकाणी जास्त वेळ थांबू नका.'
          },
          {
            title: 'प्रतिकारशक्ती मजबूत ठेवा',
            text: 'पौष्टिक आहार घ्या, व्यायाम करा, तंबाखू व मद्यपान टाळा आणि मधुमेह किंवा HIV वर नियंत्रण ठेवा.'
          },
          {
            title: 'सक्रिय टीबी असल्यास घ्यायची काळजी',
            text: 'दिलेला प्रत्येक डोस वेळेवर पूर्ण करा. इतरांजवळ मास्क वापरा, डॉक्टर परवानगी देईपर्यंत गर्दीत जाऊ नका आणि लहान मुले व कमकुवत प्रतिकारशक्ती असलेल्यांपासून अंतर ठेवा.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'BCG लस लहान मुलांना गंभीर टीबीपासून वाचवते',
        intro: 'टीबी लसीकरणाची सध्याची स्थिती:',
        points: [
          {
            title: 'BCG लस',
            text: 'सध्या जगभरात उपलब्ध असलेली ही एकमेव अधिकृत टीबी लस आहे. भारताच्या लसीकरण कार्यक्रमांतर्गत (UIP) नवजात बाळांना मेंदूतील टीबीसारख्या गंभीर प्रकारांपासून रक्षणासाठी BCG लस दिली जाते.'
          },
          {
            title: 'महत्त्वाची मर्यादा',
            text: 'BCG लस प्रौढांमधील फुफ्फुसांच्या टीबीपासून पूर्ण संरक्षण देत नाही; त्यामुळे लवकर तपासणी, स्वच्छ हवा आणि पूर्ण उपचार गरजेचे आहेत.'
          }
        ]
      },
      treatment: {
        intro: 'औषध-संवेदनशील टीबी NTEP/DOTS अंतर्गत 6 महिन्यांच्या दररोजच्या FDC गोळ्यांनी पूर्ण बरा होतो:',
        points: [
          {
            title: 'प्रथम-ओळीची औषधे',
            text: 'आयसोनियाझिड (H), रिफॅम्पिसिन (R), पायराझिनामाइड (Z) आणि इथॅमब्युटोल (E). (स्ट्रेप्टोमाइसिन आता नियमित प्रथम-ओळीच्या उपचाराचा भाग नाही.)'
          },
          {
            title: 'DOTS आणि NTEP मदत',
            text: 'आरोग्य कर्मचाऱ्यांच्या देखरेखीखाली दररोज औषधे घेणे (DOTS). उपचाराचा परिणाम पाहण्यासाठी वेळोवेळी थुंकी तपासणी केली जाते.'
          },
          {
            title: 'टीबी दरम्यान पौष्टिक आहार',
            text: 'प्रथिनयुक्त पदार्थ (अंडी, डाळी, हरभरे, पनीर, सोयाबीन, दूध/दही, मासे/चिकन), संपूर्ण धान्ये (ज्वारी, बाजरी, ब्राऊन राइस, बटाटे, सुकामेवा) आणि जीवनसत्त्वयुक्त फळे व पालेभाज्या (आवळा, संत्री, पेरू, पालक, मेथी, गाजर, पपई). भूक कमी असल्यास दिवसातून 5–6 वेळा थोडे थोडे खा.'
          },
          {
            title: 'काय टाळावे',
            text: 'दारू आणि तंबाखू पूर्णपणे टाळा — त्यामुळे औषधांच्या परिणामात अडथळा येतो व यकृतावर ताण पडतो. जंक फूड, जास्त गोड व तळलेले पदार्थ आणि अति चहा/कॉफी कमी करा.'
          },
          {
            title: 'औषध-प्रतिरोधक टीबी (MDR/XDR-TB)',
            text: 'तपासणीत औषध प्रतिकार आढळल्यास प्रमाणित टीबी केंद्रात विशेष तोंडावाटे औषधे (उदा. बेडाक्विलिन, लिव्होफ्लोक्सासिन, सायक्लोसेरीन इ.) दिली जातात.'
          }
        ],
        table: {
          headers: ['सध्याचे NTEP मानक (अद्ययावत)', 'कालावधी', 'औषधे', 'जुन्या PDF / पुस्तकाशी फरक'],
          rows: [
            ['तीव्र टप्पा (Intensive Phase)', '2 महिने (दररोज, 8 आठवडे)', 'H + R + Z + E (दररोज FDC)', 'आठवड्यातून 3 दिवसांची जुनी पद्धत बंद'],
            ['पुढील टप्पा (Continuation Phase)', '4 महिने (दररोज, 16 आठवडे)', 'H + R + E (दररोज FDC)', 'PDF मध्ये 4HR / 18 आठवडे होते (आता 4HRE / 16 आठवडे)'],
            ['पूर्वी उपचार घेतलेले रुग्ण', 'प्रथम तपासणी (CBNAAT/Truenat)', 'अहवालानुसार उपचार', 'जुना 8 महिन्यांचा कॅटेगरी II (स्ट्रेप्टोमाइसिनसह) बंद']
          ]
        },
        safetyNote:
          'लक्षणे कमी झाल्यावरही औषध अर्धवट कधीही सोडू नका — यामुळे धोकादायक MDR-टीबी होऊ शकतो. सरकारी केंद्रांवर टीबीचे उपचार मोफत मिळतात.'
      }
    },
    references: [
      'दिलेला एनएसएस संदर्भ: Tuberculosis.pdf व Table 11.16 (जुने भाग चिन्हांकित)',
      'राष्ट्रीय क्षयरोग निर्मूलन कार्यक्रम (NTEP), भारत सरकार — दैनंदिन FDC मार्गदर्शिका',
      'जागतिक आरोग्य संघटना (WHO) — टीबी उपचार मार्गदर्शिका'
    ]
  }
};
