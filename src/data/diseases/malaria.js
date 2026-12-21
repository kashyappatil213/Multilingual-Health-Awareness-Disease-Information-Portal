export const malariaData = {
  slug: 'malaria',
  iconKey: 'bug',
  theme: 'green',
  en: {
    name: 'Malaria',
    shortIntro: 'A preventable and curable parasite infection spread by female Anopheles mosquitoes; blood testing is essential for every fever.',
    definition:
      'Malaria is a life-threatening, yet preventable and curable, infectious disease caused by Plasmodium parasites. It spreads mainly through the bite of an infected female Anopheles mosquito. It does NOT normally spread by casual person-to-person contact. Five species infect humans: P. falciparum (causes most severe/fatal malaria), P. vivax (common in India and can relapse), P. malariae, P. ovale, and P. knowlesi.',
    keyFact:
      'Symptoms alone cannot reliably tell malaria apart from other fevers (like viral fever or dengue). Always get a quick blood test for fever — early diagnosis and complete treatment cure malaria and save lives.',
    emergencyWarning:
      'Severe malaria is a medical emergency requiring URGENT hospital care. Go to a hospital immediately if fever comes with confusion or drowsiness, fits/seizures, trouble breathing, extreme weakness, yellow eyes/skin (jaundice), dark or bloody urine, unusual bleeding, or severe anaemia.',
    guidelineNote:
      'India NCVBDC Context (Verified Addition): Your Malaria PDF accurately covers WHO-recommended vaccines (RTS,S/AS01 and R21/Matrix-M) and global treatments. For India specifically, please note: (1) Under NCVBDC, malaria vaccines are NOT currently part of India’s routine Universal Immunization Programme — India focuses on early testing, complete treatment, insecticide-treated nets (LLINs), and indoor residual spraying (IRS), though India’s Serum Institute manufactures R21/Matrix-M globally. (2) For uncomplicated P. falciparum in India, NCVBDC uses Artesunate + SP (AS-SP) in most states, and Artemether–lumefantrine (ACT-AL) in North-Eastern states due to SP resistance.',
    sections: {
      causes: {
        intro: 'After an infected mosquito bites, Plasmodium parasites travel to the liver, multiply, and then burst red blood cells — causing fever and chills. Some species (like P. vivax) can hide in the liver and cause later relapses:',
        points: [
          {
            title: 'Infected Female Anopheles Mosquito Bite',
            text: 'The main route of spread. Mosquitoes pick up parasites when they bite someone who already has malaria in their blood.'
          },
          {
            title: 'Infected Blood Exposure',
            text: 'Rarely through unsafe blood transfusion or contaminated shared needles.'
          },
          {
            title: 'Mother to Baby',
            text: 'An infected pregnant person can pass malaria to the baby before or during birth.'
          }
        ]
      },
      symptoms: {
        intro: 'Symptoms usually begin days to weeks after an infectious bite depending on the parasite species:',
        points: [
          { title: 'Fever with Chills & Sweating', text: 'Classic malaria pattern, often rising and falling in cycles.' },
          { title: 'Headache & Body Aches', text: 'Pain in the head, muscles, and joints with general tiredness.' },
          { title: 'Nausea, Vomiting or Diarrhoea', text: 'Upset stomach symptoms can occur alongside fever.' },
          { title: 'Loss of Appetite & Abdominal Discomfort', text: 'Feeling unwell and unable to eat normally.' }
        ]
      },
      diagnosis: {
        intro: 'Every suspected malaria fever MUST be confirmed with a blood test before starting treatment:',
        points: [
          {
            title: 'Blood Film Microscopy',
            text: 'A thick blood smear detects parasites, while a thin smear identifies the exact species (P. falciparum, P. vivax, etc.) and parasite load. Repeat testing may be needed if suspicion stays high.'
          },
          {
            title: 'Rapid Diagnostic Tests (RDTs)',
            text: 'Detects malaria antigens in a small finger-prick blood drop within minutes. Ideal in rural clinics and field camps; results need clinical interpretation.'
          },
          {
            title: 'Molecular Tests (PCR)',
            text: 'Detects parasite genetic material to confirm species or low-level infection when needed (not required for routine uncomplicated cases).'
          },
          {
            title: 'Other Tests in Severe Illness',
            text: 'Doctors may check complete blood count (CBC), blood sugar, kidney/liver function, and electrolytes to watch for complications.'
          }
        ]
      },
      prevention: {
        intro: 'Stopping mosquito bites and breeding is the strongest everyday protection against malaria:',
        points: [
          {
            title: 'Sleep Under Insecticide-Treated Nets (LLINs)',
            text: 'Especially important every night in malaria-risk areas, for children and pregnant women.'
          },
          {
            title: 'Prevent Mosquito Bites',
            text: 'Use suitable mosquito repellents, wear long-sleeved light clothing in the evening/night, and keep window/door screens intact.'
          },
          {
            title: 'Support Indoor Residual Spraying (IRS)',
            text: 'Cooperate when public-health teams spray indoor walls in malaria-endemic areas.'
          },
          {
            title: 'Remove Standing Water',
            text: 'Empty water collected in coolers, tyres, pots, drums, and puddles around homes where mosquitoes breed.'
          },
          {
            title: 'Prompt Fever Testing & Early Complete Treatment',
            text: 'Get tested immediately for fever during or after visiting a malaria-risk area. Completing full treatment stops transmission to others.'
          },
          {
            title: 'Travel Prevention Only on Medical Advice',
            text: 'Use preventive anti-malarial medicines for travel ONLY if advised by a qualified doctor.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'Two WHO-recommended vaccines exist for children in high-transmission areas',
        intro: 'WHO recommends two vaccines against P. falciparum malaria for children in areas with moderate to high transmission (primarily sub-Saharan Africa):',
        points: [
          {
            title: 'RTS,S/AS01 (Mosquirix)',
            text: 'First WHO-recommended malaria vaccine (2021). Given in a 4-dose schedule starting around 5 months of age (a 5th dose may be considered in very high-risk settings).'
          },
          {
            title: 'R21/Matrix-M',
            text: 'Recommended by WHO in October 2023. Given as a 4-dose schedule for children in malaria-endemic regions (with a possible 5th dose where risk remains high).'
          },
          {
            title: 'Status in India (NCVBDC)',
            text: 'These vaccines are NOT currently included in India’s routine Universal Immunization Programme because India has both P. falciparum and P. vivax with focal transmission. Vaccines do NOT replace mosquito nets, vector control, testing, or treatment — and they are NOT used to treat an active infection.'
          }
        ]
      },
      treatment: {
        intro: 'Treatment depends on the parasite species, severity, local drug resistance, pregnancy, and G6PD status. Always complete the full prescribed course:',
        points: [
          {
            title: 'Uncomplicated P. falciparum',
            text: 'Treated with WHO-recommended Artemisinin-based Combination Therapy (ACT): e.g., Artemether–lumefantrine (first-line in India’s North-Eastern states), Artesunate + sulfadoxine–pyrimethamine (AS-SP, first-line in most other Indian states), Artesunate–amodiaquine, Artesunate–mefloquine, Dihydroartemisinin–piperaquine, or Artesunate–pyronaridine. Oral artemisinin monotherapy must NEVER be used.'
          },
          {
            title: 'Uncomplicated Non-falciparum (P. vivax, P. ovale)',
            text: 'Chloroquine where the parasite remains sensitive (standard in India), or ACT where resistance exists. To stop liver relapses, primaquine (or tafenoquine where eligible) may be given after checking G6PD status.'
          },
          {
            title: 'Severe Malaria (All Species — Emergency)',
            text: 'Needs urgent hospital treatment with IV or IM artesunate (alternatives: IM artemether or parenteral quinine), followed by a full oral ACT course once able to swallow.'
          },
          {
            title: 'Pre-Referral Care in Remote Areas',
            text: 'For eligible young children with suspected severe malaria far from a hospital, rectal artesunate may be used as a temporary pre-referral measure followed by immediate transfer.'
          },
          {
            title: 'Pregnancy & Breastfeeding',
            text: 'WHO recommends artemether–lumefantrine for uncomplicated P. falciparum in the first trimester (and recommended ACTs later). Primaquine and tafenoquine are NOT used in pregnancy. Specialist advice is essential.'
          }
        ],
        table: {
          headers: ['Clinical Situation', 'WHO / NCVBDC Approach', 'Key Safety Note'],
          rows: [
            ['Uncomplicated P. falciparum', 'ACT (AS-SP in most of India; AL in NE states)', 'Never use oral artemisinin alone'],
            ['Uncomplicated P. vivax / P. ovale', 'Chloroquine (or ACT if resistant) + relapse prevention', 'Check G6PD; avoid primaquine/tafenoquine in pregnancy'],
            ['Severe malaria (any species)', 'IV/IM artesunate in hospital', 'Medical emergency; follow with full oral ACT'],
            ['Remote pre-referral (eligible children)', 'Rectal artesunate', 'Temporary only — rush to hospital immediately']
          ]
        },
        safetyNote:
          'These are educational examples, NOT a personal prescription. Never self-medicate for malaria — wrong or incomplete medicine causes severe illness and dangerous drug resistance.'
      }
    },
    references: [
      'Supplied NSS Reference: Malaria_Disease_Information_Final.pdf',
      'WHO Guidelines for Malaria & R21/Matrix-M Recommendation (Oct 2023)',
      'Government of India — National Centre for Vector Borne Diseases Control (NCVBDC)'
    ]
  },

  hi: {
    name: 'मलेरिया',
    shortIntro: 'मादा एनोफिलीज़ मच्छर के काटने से फैलने वाली परजीवी बीमारी; हर बुखार में खून की जाँच ज़रूरी है, समय पर इलाज से यह पूरी तरह ठीक होती है।',
    definition:
      'मलेरिया एक गंभीर लेकिन बचाव योग्य और पूरी तरह ठीक होने वाली बीमारी है जो “प्लाज्मोडियम (Plasmodium)” परजीवी से होती है। यह मुख्य रूप से संक्रमित मादा एनोफिलीज़ मच्छर के काटने से फैलती है — यह सामान्य बातचीत या छूने से नहीं फैलती। इंसानों में 5 प्रकार मलेरिया करते हैं: P. falciparum (सबसे गंभीर/जानलेवा), P. vivax (भारत में आम, दोबारा हो सकता है), P. malariae, P. ovale और P. knowlesi।',
    keyFact:
      'केवल लक्षणों से मलेरिया और वायरल/डेंगू बुखार में अंतर नहीं किया जा सकता। बुखार होने पर तुरंत खून की जाँच कराएँ — जल्दी पहचान और पूरा इलाज जान बचाता है।',
    emergencyWarning:
      'गंभीर मलेरिया एक आपातकालीन स्थिति है। यदि बुखार के साथ भ्रम या बहुत अधिक सुस्ती, दौरे आना, साँस लेने में तकलीफ, भारी कमज़ोरी, पीलिया (आँखें/त्वचा पीली होना), गहरा या खून जैसा पेशाब, असामान्य रक्तस्राव या गंभीर खून की कमी (एनीमिया) हो तो तुरंत अस्पताल जाएँ।',
    guidelineNote:
      'भारत (NCVBDC) संदर्भ (सत्यापित जानकारी): आपकी मलेरिया PDF में WHO-अनुशंसित टीकों (RTS,S/AS01 व R21/Matrix-M) और वैश्विक उपचार की सही जानकारी है। भारत के लिए दो ज़रूरी बातें: (1) भारत के राष्ट्रीय टीकाकरण कार्यक्रम (UIP) में अभी मलेरिया टीका शामिल नहीं है — यहाँ मुख्य ज़ोर जल्दी जाँच, पूरा इलाज, कीटनाशक मच्छरदानी (LLIN) और घर में छिड़काव (IRS) पर है (हालाँकि भारत की सीरम इंस्टीट्यूट वैश्विक स्तर पर R21/Matrix-M का उत्पादन करती है)। (2) NCVBDC के अनुसार भारत के अधिकांश राज्यों में P. falciparum के लिए AS-SP और पूर्वोत्तर (North-East) राज्यों में SP प्रतिरोध के कारण Artemether–lumefantrine (ACT-AL) उपयोग किया जाता है।',
    sections: {
      causes: {
        intro: 'संक्रमित मच्छर के काटने पर परजीवी लिवर में पहुँचते हैं, बढ़ते हैं और फिर लाल रक्त कोशिकाओं को तोड़ते हैं, जिससे बुखार-कँपकँपी होती है:',
        points: [
          {
            title: 'संक्रमित मादा एनोफिलीज़ मच्छर का काटना',
            text: 'फैलने का मुख्य कारण। जब मच्छर किसी मलेरिया मरीज का खून चूसता है तो वह संक्रमित हो जाता है।'
          },
          {
            title: 'संक्रमित खून का संपर्क',
            text: 'दुर्लभ मामलों में असुरक्षित ब्लड ट्रांसफ्यूज़न या संक्रमित सुई साझा करने से।'
          },
          {
            title: 'माँ से शिशु को',
            text: 'संक्रमित गर्भवती महिला से जन्म से पहले या जन्म के समय शिशु को फैल सकता है।'
          }
        ]
      },
      symptoms: {
        intro: 'मच्छर के काटने के कुछ दिनों या हफ्तों बाद लक्षण दिख सकते हैं:',
        points: [
          { title: 'ठंड और कँपकँपी के साथ बुखार', text: 'अक्सर तेज़ पसीने के साथ बुखार चढ़ता-उतरता है।' },
          { title: 'सिरदर्द और शरीर दर्द', text: 'सिर, जोड़ों व मांसपेशियों में दर्द और थकान।' },
          { title: 'जी मिचलाना, उल्टी या दस्त', text: 'बुखार के साथ पेट से जुड़े लक्षण हो सकते हैं।' },
          { title: 'भूख न लगना और पेट में असहजता', text: 'कमज़ोरी और खाने की इच्छा न होना।' }
        ]
      },
      diagnosis: {
        intro: 'इलाज शुरू करने से पहले खून की जाँच से मलेरिया की पुष्टि करना ज़रूरी है:',
        points: [
          {
            title: 'ब्लड स्मीयर माइक्रोस्कोपी',
            text: 'मोटी स्लाइड (Thick film) से परजीवी का पता चलता है और पतली स्लाइड (Thin film) से प्रकार और मात्रा पहचानी जाती है।'
          },
          {
            title: 'रैपिड डायग्नोस्टिक टेस्ट (RDT)',
            text: 'उँगली से खून की एक बूँद लेकर कुछ मिनटों में रिपोर्ट देता है — ग्रामीण स्वास्थ्य केंद्रों के लिए बेहद उपयोगी।'
          },
          {
            title: 'मॉलिक्यूलर टेस्ट (PCR)',
            text: 'परजीवी के आनुवंशिक पदार्थ की जाँच (हर सामान्य मामले में ज़रूरी नहीं)।'
          },
          {
            title: 'गंभीर बीमारी में अन्य जाँच',
            text: 'CBC, ब्लड शुगर, किडनी/लिवर कार्य और इलेक्ट्रोलाइट्स की जाँच।'
          }
        ]
      },
      prevention: {
        intro: 'मच्छरों के काटने और पनपने से बचाव ही सबसे प्रभावी उपाय है:',
        points: [
          {
            title: 'कीटनाशक मच्छरदानी (LLIN) का उपयोग',
            text: 'मलेरिया प्रभावित इलाकों में हर रात मच्छरदानी में सोएँ, खासकर बच्चे व गर्भवती महिलाएँ।'
          },
          {
            title: 'मच्छर काटने से बचें',
            text: 'उपयुक्त मच्छर-रोधी क्रीम लगाएँ, पूरी बाजू के कपड़े पहनें और खिड़की-दरवाज़ों पर जाली लगवाएँ।'
          },
          {
            title: 'घरों में छिड़काव (IRS) में सहयोग करें',
            text: 'सरकारी स्वास्थ्य टीम द्वारा किए जाने वाले मच्छर-रोधी छिड़काव में साथ दें।'
          },
          {
            title: 'रुका हुआ पानी हटाएँ',
            text: 'कूलर, टायर, गमले, ड्रम और घर के आसपास के गड्ढों में पानी जमा न होने दें।'
          },
          {
            title: 'बुखार में तुरंत जाँच व पूरा इलाज',
            text: 'मलेरिया क्षेत्र की यात्रा के दौरान या बाद में बुखार आने पर तुरंत जाँच कराएँ और दवा का पूरा कोर्स लें।'
          },
          {
            title: 'यात्रा के लिए बचाव दवा',
            text: 'केवल योग्य डॉक्टर की सलाह पर ही लें।'
          }
        ]
      },
      vaccination: {
        statusBadge: 'WHO द्वारा बच्चों के लिए 2 टीके अनुशंसित हैं',
        intro: 'WHO मध्यम से अधिक P. falciparum प्रसार वाले क्षेत्रों (मुख्य रूप से अफ्रीका) में बच्चों के लिए दो टीकों की सलाह देता है:',
        points: [
          {
            title: 'RTS,S/AS01 (Mosquirix)',
            text: '2021 में अनुशंसित पहला मलेरिया टीका। लगभग 5 माह की उम्र से 4 खुराक (अधिक जोखिम में 5वीं खुराक पर विचार)।'
          },
          {
            title: 'R21/Matrix-M',
            text: 'अक्टूबर 2023 में WHO द्वारा अनुशंसित। बच्चों के लिए 4 खुराक की अनुसूची (अधिक जोखिम में 5वीं खुराक संभव)।'
          },
          {
            title: 'भारत में स्थिति (NCVBDC)',
            text: 'ये टीके अभी भारत के नियमित टीकाकरण कार्यक्रम (UIP) में शामिल नहीं हैं क्योंकि भारत में P. falciparum और P. vivax दोनों हैं। ये टीके मच्छरदानी, सफाई या इलाज का विकल्प नहीं हैं और न ही मौजूदा संक्रमण का इलाज करते हैं।'
          }
        ]
      },
      treatment: {
        intro: 'दवा का चयन परजीवी के प्रकार, गंभीरता, स्थानीय प्रतिरोध, गर्भावस्था और G6PD स्थिति पर निर्भर करता है:',
        points: [
          {
            title: 'साधारण P. falciparum मलेरिया',
            text: 'WHO-अनुशंसित ACT दवाइयाँ: भारत के अधिकांश राज्यों में AS-SP और पूर्वोत्तर राज्यों में Artemether–lumefantrine (ACT-AL)। अन्य उदाहरण: आर्टेसुनेट-एमोडियाक्विन, आर्टेसुनेट-मेफ्लोक्विन, DHA-पाइपराक्विन आदि। केवल एकल ओरल आर्टेमिसिनिन कभी नहीं लेनी चाहिए।'
          },
          {
            title: 'साधारण P. vivax / P. ovale मलेरिया',
            text: 'क्लोरोक्विन (जहाँ प्रभावी हो) या प्रतिरोध होने पर ACT। लिवर में छिपे परजीवियों से दोबारा होने वाले मलेरिया को रोकने के लिए G6PD जाँच के बाद प्रिमाक्विन (या योग्य मरीजों में टैफेनोक्विन) दी जाती है।'
          },
          {
            title: 'गंभीर मलेरिया (सभी प्रकार — आपातकाल)',
            text: 'अस्पताल में तुरंत IV/IM आर्टेसुनेट दिया जाता है (विकल्प: IM आर्टीमेथर या क्विनिन), और सुधार होने पर पूरा ओरल ACT कोर्स।'
          },
          {
            title: 'दूरस्थ क्षेत्रों में प्रारंभिक सहायता',
            text: 'अस्पताल से दूर योग्य छोटे बच्चों में गंभीर मलेरिया के संदेह पर रेक्टल आर्टेसुनेट देकर तुरंत अस्पताल भेजा जा सकता है।'
          },
          {
            title: 'गर्भावस्था में सावधानी',
            text: 'WHO पहली तिमाही में साधारण P. falciparum के लिए आर्टीमेथर-ल्यूमेफैंट्रीन की सलाह देता है। गर्भावस्था में प्रिमाक्विन और टैफेनोक्विन का उपयोग नहीं किया जाता।'
          }
        ],
        table: {
          headers: ['स्थिति', 'WHO / NCVBDC तरीका', 'मुख्य सुरक्षा नियम'],
          rows: [
            ['साधारण P. falciparum', 'ACT (भारत में AS-SP; पूर्वोत्तर में AL)', 'केवल ओरल आर्टेमिसिनिन कभी न लें'],
            ['साधारण P. vivax / P. ovale', 'क्लोरोक्विन (या ACT) + रिलैप्स रोकथाम', 'G6PD जाँच करें; गर्भावस्था में प्रिमाक्विन वर्जित'],
            ['गंभीर मलेरिया', 'अस्पताल में IV/IM आर्टेसुनेट', 'आपातकाल — बाद में पूरा ओरल ACT कोर्स'],
            ['दूरस्थ क्षेत्रों में (योग्य बच्चे)', 'रेक्टल आर्टेसुनेट', 'सिर्फ अस्पताल पहुँचने से पहले का उपाय']
          ]
        },
        safetyNote:
          'यह जानकारी केवल शिक्षा के लिए है। अपने मन से मलेरिया की दवा न लें — गलत या अधूरा इलाज जानलेवा हो सकता है और दवा-प्रतिरोध बढ़ाता है।'
      }
    },
    references: [
      'दिया गया एनएसएस संदर्भ: Malaria_Disease_Information_Final.pdf',
      'WHO मलेरिया दिशानिर्देश व R21/Matrix-M अनुशंसा (अक्टूबर 2023)',
      'भारत सरकार — राष्ट्रीय वेक्टर जनित रोग नियंत्रण केंद्र (NCVBDC)'
    ]
  },

  mr: {
    name: 'मलेरिया (हिवताप)',
    shortIntro: 'मादी अ‍ॅनोफिलीस डासाच्या चाव्याने पसरणारा परजीवी आजार; प्रत्येक तापात रक्ततपासणी आवश्यक आहे, वेळेत उपचाराने तो पूर्ण बरा होतो.',
    definition:
      'मलेरिया (हिवताप) हा गंभीर पण प्रतिबंध करता येणारा व पूर्ण बरा होणारा आजार असून तो “प्लाझमोडियम (Plasmodium)” परजीवीमुळे होतो. हा प्रामुख्याने संक्रमित मादी अ‍ॅनोफिलीस डास चावल्यामुळे पसरतो. तो सामान्य संपर्काने पसरत नाही. मानवात 5 प्रकार आढळतात: P. falciparum (सर्वात गंभीर), P. vivax (भारतात सामान्य व पुन्हा होऊ शकतो), P. malariae, P. ovale आणि P. knowlesi.',
    keyFact:
      'केवळ लक्षणांवरून मलेरिया आणि इतर ताप (जसे डेंग्यू किंवा व्हायरल) वेगळा ओळखता येत नाही. ताप आल्यास लगेच रक्ततपासणी करा — लवकर निदान व पूर्ण उपचार जीव वाचवतो.',
    emergencyWarning:
      'गंभीर मलेरिया ही तातडीची वैद्यकीय स्थिती आहे. तापासोबत गोंधळ किंवा तीव्र गुंगी, झटके येणे, श्वास घ्यायला त्रास, तीव्र अशक्तपणा, कावीळ (डोळे/त्वचा पिवळसर होणे), गडद किंवा रक्ताळलेली लघवी, असामान्य रक्तस्त्राव किंवा गंभीर रक्तक्षय (अ‍ॅनिमिया) असल्यास त्वरित रुग्णालयात जा.',
    guidelineNote:
      'भारत (NCVBDC) संदर्भ (पडताळलेली माहिती): दिलेल्या PDF मध्ये WHO-मान्यताप्राप्त लसी (RTS,S/AS01 व R21/Matrix-M) आणि जागतिक उपचारांची अचूक माहिती आहे. भारतासाठी दोन महत्त्वाच्या बाबी: (1) भारताच्या नियमित लसीकरण कार्यक्रमात (UIP) सध्या मलेरियाची लस समाविष्ट नाही — भारतात लवकर तपासणी, पूर्ण उपचार, कीटकनाशक मच्छरदाणी (LLIN) व घरांत फवारणी (IRS) यावर भर दिला जातो (मात्र भारतातील सिरम इन्स्टिट्यूट जागतिक स्तरावर R21/Matrix-M चे उत्पादन करते). (2) NCVBDC नुसार भारतातील बहुतांश राज्यांत P. falciparum साठी AS-SP आणि ईशान्य (North-East) राज्यांत SP प्रतिकारामुळे Artemether–lumefantrine (ACT-AL) वापरले जाते.',
    sections: {
      causes: {
        intro: 'संक्रमित डास चावल्यावर परजीवी यकृतात जातात, वाढतात आणि लाल रक्तपेशी फोडतात; त्यामुळे थंडी-ताप येतो:',
        points: [
          {
            title: 'संक्रमित मादी अ‍ॅनोफिलीस डासाचा चावा',
            text: 'प्रसार होण्याचा मुख्य मार्ग. मलेरिया असलेल्या व्यक्तीचे रक्त शोषल्यावर डास संक्रमित होतो.'
          },
          {
            title: 'संक्रमित रक्ताचा संपर्क',
            text: 'क्वचितच असुरक्षित रक्त संक्रमणाने किंवा अस्वच्छ सुई वापरल्याने.'
          },
          {
            title: 'आईकडून बाळाला',
            text: 'संक्रमित गरोदर महिलेकडून बाळाला जन्मापूर्वी किंवा जन्मावेळी होऊ शकतो.'
          }
        ]
      },
      symptoms: {
        intro: 'डास चावल्यानंतर काही दिवसांत किंवा आठवड्यांत लक्षणे दिसू शकतात:',
        points: [
          { title: 'थंडी वाजून व घामासह येणारा ताप', text: 'अनेकदा ठराविक वेळेने ताप चढ-उतार होतो.' },
          { title: 'डोकेदुखी आणि अंगदुखी', text: 'डोके, सांधे व स्नायूंमध्ये दुखणे आणि थकवा.' },
          { title: 'मळमळ, उलट्या किंवा जुलाब', text: 'तापासोबत पोटाचे त्रास होऊ शकतात.' },
          { title: 'भूक न लागणे व पोटात अस्वस्थता', text: 'अशक्तपणा व जेवणाची इच्छा नसणे.' }
        ]
      },
      diagnosis: {
        intro: 'उपचार सुरू करण्यापूर्वी रक्ततपासणीने मलेरियाची खात्री करणे अत्यंत आवश्यक आहे:',
        points: [
          {
            title: 'ब्लड स्मीयर मायक्रोस्कोपी',
            text: 'जाड स्लाईडवरून परजीवी ओळखतात आणि पातळ स्लाईडवरून त्याचा प्रकार व प्रमाण समजते.'
          },
          {
            title: 'रॅपिड डायग्नोस्टिक टेस्ट (RDT)',
            text: 'बोटावरील एका रक्ताच्या थेंबाने काही मिनिटांत निकाल मिळतो — ग्रामीण भागात अत्यंत उपयुक्त.'
          },
          {
            title: 'मॉलिक्युलर टेस्ट (PCR)',
            text: 'परजीवीचा नेमका प्रकार किंवा कमी प्रमाणातील संसर्ग तपासण्यासाठी (नियमित सोप्या प्रकरणांत गरजेचे नाही).'
          },
          {
            title: 'गंभीर स्थितीतील इतर तपासण्या',
            text: 'CBC, ब्लड शुगर, किडनी/यकृत कार्य आणि इलेक्ट्रोलाइट्स.'
          }
        ]
      },
      prevention: {
        intro: 'डास चावण्यापासून आणि त्यांची पैदास थांबवणे हा सर्वोत्तम उपाय आहे:',
        points: [
          {
            title: 'कीटकनाशक मच्छरदाणी (LLIN) वापरा',
            text: 'मलेरियाच्या भागात दररोज रात्री मच्छरदाणीखाली झोपा, विशेषतः लहान मुले व गरोदर महिला.'
          },
          {
            title: 'डास चावण्यापासून संरक्षण',
            text: 'योग्य मच्छर-प्रतिबंधक लावा, पूर्ण बाह्यांचे कपडे घाला आणि खिडक्या-दारांना जाळ्या बसवा.'
          },
          {
            title: 'घरांत फवारणीला (IRS) सहकार्य करा',
            text: 'सार्वजनिक आरोग्य पथकांद्वारे केल्या जाणाऱ्या फवारणीस सहकार्य करा.'
          },
          {
            title: 'साचलेले पाणी काढून टाका',
            text: 'कूलर, टायर, कुंड्या, ड्रम व घराभोवतीचे डबके यामध्ये पाणी साचू देऊ नका.'
          },
          {
            title: 'तापात लवकर तपासणी व पूर्ण उपचार',
            text: 'मलेरिया भागात प्रवास केल्यावर ताप आल्यास त्वरित तपासणी करा आणि पूर्ण औषध घ्या.'
          },
          {
            title: 'प्रवासातील प्रतिबंधक औषधे',
            text: 'फक्त पात्र डॉक्टरांच्या सल्ल्यानेच घ्या.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'WHO ने मुलांसाठी 2 लसींची शिफारस केली आहे',
        intro: 'WHO मध्यम ते उच्च P. falciparum प्रसार असलेल्या भागात (प्रामुख्याने आफ्रिका) मुलांसाठी दोन लसी सुचवते:',
        points: [
          {
            title: 'RTS,S/AS01 (Mosquirix)',
            text: '2021 मध्ये शिफारस केलेली पहिली मलेरिया लस. सुमारे 5 महिन्यांच्या वयापासून 4 डोस (अति जोखमीच्या भागात 5वा डोस विचारात).'
          },
          {
            title: 'R21/Matrix-M',
            text: 'ऑक्टोबर 2023 मध्ये WHO मान्यताप्राप्त. मुलांसाठी 4 डोसची योजना (उच्च जोखमीच्या भागात 5वा डोस शक्य).'
          },
          {
            title: 'भारतातील स्थिती (NCVBDC)',
            text: 'भारतात P. falciparum व P. vivax दोन्ही असल्याने या लसी सध्या भारताच्या नियमित लसीकरण कार्यक्रमात (UIP) नाहीत. या लसी मच्छरदाणी, तपासणी किंवा उपचारांना पर्याय नाहीत आणि चालू संसर्गावर उपचार करत नाहीत.'
          }
        ]
      },
      treatment: {
        intro: 'औषधांची निवड परजीवीचा प्रकार, तीव्रता, स्थानिक प्रतिकार, गर्भधारणा व G6PD स्थितीनुसार केली जाते:',
        points: [
          {
            title: 'साधा P. falciparum मलेरिया',
            text: 'WHO-मान्यताप्राप्त ACT औषधे: भारतातील बहुतांश राज्यांत AS-SP तर ईशान्य राज्यांत Artemether–lumefantrine (ACT-AL). इतर उदाहरणे: आर्टेसुनेट-अ‍ॅमोडियाक्विन, आर्टेसुनेट-मेफ्लोक्विन, DHA-पायपेराक्विन इ. एकटे ओरल आर्टेमिसिनिन कधीही वापरू नये.'
          },
          {
            title: 'साधा P. vivax / P. ovale मलेरिया',
            text: 'क्लोरोक्विन (प्रभावी असलेल्या ठिकाणी) किंवा प्रतिकार असल्यास ACT. यकृतात लपलेल्या परजीवींमुळे पुन्हा होणारा ताप टाळण्यासाठी G6PD चाचणीनंतर प्रिमाक्विन (किंवा योग्य रुग्णांत टॅफेनोक्विन) दिली जाते.'
          },
          {
            title: 'गंभीर मलेरिया (सर्व प्रकार — आपत्कालीन)',
            text: 'रुग्णालयात तातडीने IV/IM आर्टेसुनेट (पर्याय: IM आर्टीमेथर किंवा क्विनाइन) दिले जाते; त्यानंतर पूर्ण ओरल ACT कोर्स केला जातो.'
          },
          {
            title: 'दुर्गम भागातील प्राथमिक मदत',
            text: 'रुग्णालयापासून दूर असलेल्या पात्र लहान मुलांसाठी रेक्टल आर्टेसुनेट देऊन त्वरित रुग्णालयात नेले जाते.'
          },
          {
            title: 'गर्भधारणेतील काळजी',
            text: 'पहिल्या तिमाहीत साध्या P. falciparum साठी WHO आर्टीमेथर-ल्युमेफॅन्ट्रीन सुचवते. गर्भधारणेमध्ये प्रिमाक्विन व टॅफेनोक्विन वापरली जात नाहीत.'
          }
        ],
        table: {
          headers: ['परिस्थिती', 'WHO / NCVBDC पद्धत', 'महत्त्वाची सुरक्षा टीप'],
          rows: [
            ['साधा P. falciparum', 'ACT (भारतात AS-SP; ईशान्येस AL)', 'एकटे ओरल आर्टेमिसिनिन कधीही घेऊ नका'],
            ['साधा P. vivax / P. ovale', 'क्लोरोक्विन (किंवा ACT) + पुनर्लागण प्रतिबंध', 'G6PD तपासा; गर्भधारणेत प्रिमाक्विन टाळा'],
            ['गंभीर मलेरिया', 'रुग्णालयात IV/IM आर्टेसुनेट', 'तातडीची स्थिती — नंतर पूर्ण ओरल ACT'],
            ['दुर्गम भाग (पात्र मुले)', 'रेक्टल आर्टेसुनेट', 'फक्त रुग्णालयात नेईपर्यंतचा तात्पुरता उपाय']
          ]
        },
        safetyNote:
          'ही उदाहरणे केवळ माहितीसाठी आहेत. मलेरियासाठी स्वतःहून औषधे घेऊ नका — चुकीच्या किंवा अपूर्ण उपचाराने आजार गंभीर होतो.'
      }
    },
    references: [
      'दिलेला एनएसएस संदर्भ: Malaria_Disease_Information_Final.pdf',
      'WHO मलेरिया मार्गदर्शिका व R21/Matrix-M शिफारस (ऑक्टोबर 2023)',
      'भारत सरकार — राष्ट्रीय कीटकजन्य रोग नियंत्रण केंद्र (NCVBDC)'
    ]
  }
};
