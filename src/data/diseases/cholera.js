export const choleraData = {
  slug: 'cholera',
  iconKey: 'waves',
  theme: 'teal',
  en: {
    name: 'Cholera',
    shortIntro: 'A fast-moving intestinal infection from unsafe water or food causing watery diarrhoea and rapid dehydration.',
    definition:
      'Cholera is an acute, fast-moving diarrhoeal infection caused by consuming food or water contaminated with the bacterium Vibrio cholerae. It can cause heavy watery diarrhoea and rapid loss of body fluids (dehydration). With quick rehydration, cholera is easily treatable.',
    keyFact:
      'Most people with mild cholera recover quickly with clean Oral Rehydration Solution (ORS). Starting ORS right away and reaching a health centre promptly saves lives.',
    emergencyWarning:
      'Severe dehydration from cholera is a medical emergency that can become life-threatening within hours. Rush to the nearest hospital immediately if there is continuous rice-water diarrhoea, repeated vomiting, extreme thirst, sunken eyes, dry mouth, very little or no urination, muscle cramps, dizziness, or weakness.',
    guidelineNote:
      'Updated Guideline Note: Your reference PDF lists Dukoral, Shanchol, Euvichol, Euvichol-Plus, and Euvichol-S. According to WHO updates, Sanofi discontinued Shanchol production in 2023 (creating global supply limits), and WHO prequalified a simplified vaccine called Euvichol-S in April 2024 to boost global supply. Also note: antibiotics are NOT for every patient or mass prevention — WHO advises reserving them for severe or hospitalized cases based on local antibiotic resistance patterns, and notes that zinc supplementation is specifically recommended for children alongside ORS.',
    sections: {
      causes: {
        intro: 'Cholera spreads through the faecal-oral route when water or food carries Vibrio cholerae bacteria:',
        points: [
          {
            title: 'Toxin-Producing Bacteria',
            text: 'Caused by certain strains of Vibrio cholerae that produce a toxin inside the intestine, pulling large amounts of water into the stool.'
          },
          {
            title: 'Contaminated Drinking Water',
            text: 'Drinking untreated, unboiled, or sewage-polluted water is the main way cholera spreads.'
          },
          {
            title: 'Contaminated Food',
            text: 'Eating unwashed fruits, raw vegetables washed in unsafe water, or undercooked seafood (such as shellfish) from polluted waters can transmit the bacteria.'
          },
          {
            title: 'Poor Sanitation & Hygiene',
            text: 'Lack of safe toilets, open defecation near water sources, and not washing hands with soap after using the toilet allow outbreaks to spread rapidly.'
          }
        ]
      },
      symptoms: {
        intro: 'Symptoms usually appear between 12 hours and 5 days after swallowing the bacteria:',
        points: [
          {
            title: 'Profuse Watery Diarrhoea',
            text: 'Sudden, painless, pale milky stools that often look like water used to rinse rice (“rice-water stools”).'
          },
          {
            title: 'Nausea & Vomiting',
            text: 'Frequent vomiting, especially in the early hours of illness.'
          },
          {
            title: 'Rapid Dehydration',
            text: 'Extreme thirst, dry mouth, sunken eyes, dry skin, and very little urine can develop within hours.'
          },
          {
            title: 'Shock & Muscle Cramps (Severe Cases)',
            text: 'Heavy loss of water and salts can cause painful muscle cramps, low blood pressure, rapid weak pulse, and kidney or organ failure if untreated.'
          }
        ]
      },
      diagnosis: {
        intro: 'During suspected cases or outbreaks, doctors check dehydration severity immediately and may confirm the bacteria with lab tests:',
        points: [
          {
            title: 'Stool Examination & Culture',
            text: 'Stool samples (or rectal swab / catheter / blotting-paper collection) can be tested by Gram staining, dark-field microscopy, and laboratory culture to confirm Vibrio cholerae.'
          },
          {
            title: 'Rapid Diagnostic Test (RDT)',
            text: 'A quick dipstick test (Vibrio cholerae dipstick) may be used during outbreaks to detect cholera rapidly in the field.'
          },
          {
            title: 'Serological / Slide Agglutination Test',
            text: 'Used by laboratories to identify the specific strain of cholera bacteria.'
          }
        ]
      },
      prevention: {
        intro: 'Cholera is strongly preventable through safe water, sanitation, and hygiene (WASH) combined with community action:',
        points: [
          {
            title: 'Safe Drinking Water',
            text: 'Drink only boiled, filtered, chlorinated, or safe treated water. Store drinking water in clean, covered containers.'
          },
          {
            title: 'Food Hygiene',
            text: 'Eat freshly cooked, hot food. Cook seafood and meat thoroughly. Wash fruits and vegetables with safe water; avoid raw or uncovered street food during outbreaks.'
          },
          {
            title: 'Handwashing with Soap',
            text: 'Always wash hands with soap and clean water after using the toilet, after cleaning a child, and before preparing or eating food.'
          },
          {
            title: 'Proper Sanitation',
            text: 'Use safe toilets and proper sewage disposal so human waste never contaminates wells, ponds, or drinking-water pipes.'
          },
          {
            title: 'Community Health Measures',
            text: 'Health surveillance, community awareness, quick access to ORS/treatment centres, and targeted oral cholera vaccine campaigns help stop outbreaks.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'WHO-recommended Oral Cholera Vaccines (OCV) exist',
        intro: 'Oral Cholera Vaccines are given by mouth to help protect people in high-risk areas or outbreaks. Vaccines work best alongside safe water and hygiene — they do not replace clean water:',
        points: [
          {
            title: 'Currently Pre-qualified / Widely Used Vaccines',
            text: 'WHO recommends Oral Cholera Vaccines (OCV) including Euvichol, Euvichol-Plus, Euvichol-S (prequalified in April 2024 to expand global supply), and Dukoral. Euvichol-Plus and Euvichol-S are given to people aged 1 year and above.'
          },
          {
            title: 'Note on Shanchol',
            text: 'Shanchol is listed in older documents and was historically widely used in India, though its manufacturer discontinued production in 2023. Check current local availability with government health authorities.'
          },
          {
            title: 'Part of a Combined Strategy',
            text: 'Even after vaccination, continue drinking safe water, washing hands, and practicing food hygiene.'
          }
        ]
      },
      treatment: {
        intro: 'Rehydration (replacing lost water and salts) is the single most important treatment for cholera. Treatment should start immediately:',
        points: [
          {
            title: 'Oral Rehydration Solution (ORS)',
            text: 'Replaces lost water and essential salts (electrolytes). Most mild and moderate cases are safely treated with frequent sips of ORS.'
          },
          {
            title: 'Intravenous (IV) Fluids',
            text: 'Severe dehydration requires urgent hospital IV fluids (such as Ringer’s lactate) to restore circulation quickly.'
          },
          {
            title: 'Zinc Supplements (Especially in Children)',
            text: 'Zinc given alongside ORS helps reduce the duration and severity of diarrhoeal illness in children.'
          },
          {
            title: 'Antibiotics (Only in Moderate to Severe Cases)',
            text: 'Doctors may prescribe suitable antibiotics — such as azithromycin (often preferred, including for children and pregnant women), doxycycline, or tetracycline — depending on local resistance patterns, to shorten illness and reduce stool output. (Ciprofloxacin is used less often in areas with reduced susceptibility.)'
          }
        ],
        safetyNote:
          'Antibiotics are NOT needed for every patient and should NEVER be taken for community-wide prevention or without a qualified doctor’s prescription. Do not stop giving fluids/ORS on the way to the hospital.'
      }
    },
    references: [
      'Supplied NSS Reference: cholera.pdf',
      'World Health Organization (WHO) — Cholera Fact Sheet & OCV Position',
      'Global Task Force on Cholera Control (GTFCC) — Treatment & Antibiotic Guidance',
      'WHO Prequalification Update: Euvichol-S (April 2024)'
    ]
  },

  hi: {
    name: 'हैजा (कॉलरा)',
    shortIntro: 'दूषित पानी या खाने से तेज़ी से फैलने वाला दस्त का संक्रमण, जिससे शरीर में पानी की भारी कमी हो सकती है।',
    definition:
      'हैजा (कॉलरा) एक तेज़ी से फैलने वाला आंतों का संक्रमण है, जो “विब्रियो कॉलरा (Vibrio cholerae)” नामक बैक्टीरिया से दूषित पानी पीने या खाना खाने से होता है। इससे अचानक बहुत पतले दस्त और शरीर में पानी की गंभीर कमी (डिहाइड्रेशन) हो जाती है। समय पर ओआरएस (ORS) और इलाज मिलने से यह आसानी से ठीक हो सकता है।',
    keyFact:
      'ज़्यादातर हल्के मामलों में तुरंत ओआरएस (ORS) का घोल देने से मरीज जल्दी ठीक हो जाते हैं। दस्त शुरू होते ही ORS शुरू करें और बिना देरी स्वास्थ्य केंद्र जाएँ।',
    emergencyWarning:
      'हैजे से शरीर में पानी की गंभीर कमी कुछ ही घंटों में जानलेवा हो सकती है। यदि चावल के धोवन जैसे लगातार दस्त, बार-बार उल्टी, बहुत अधिक प्यास, आँखें धँसना, मुँह सूखना, पेशाब बहुत कम या बंद होना, मांसपेशियों में ऐंठन, चक्कर या भारी कमज़ोरी हो तो तुरंत अस्पताल ले जाएँ।',
    guidelineNote:
      'अद्यतन दिशा-निर्देश नोट: आपकी संदर्भ PDF में Dukoral, Shanchol, Euvichol, Euvichol-Plus और Euvichol-S का उल्लेख है। WHO अपडेट के अनुसार, Shanchol का उत्पादन 2023 में बंद किया गया था और वैश्विक आपूर्ति बढ़ाने के लिए अप्रैल 2024 में नया टीका “Euvichol-S” WHO द्वारा प्रमाणित किया गया। साथ ही, एंटीबायोटिक हर मरीज को या पूरे गाँव में बचाव के लिए नहीं दिए जाते — इन्हें केवल गंभीर मामलों में डॉक्टर स्थानीय प्रतिरोध (resistance) देखकर देते हैं। जिंक की खुराक खासकर बच्चों के लिए ORS के साथ दी जाती है।',
    sections: {
      causes: {
        intro: 'हैजा तब फैलता है जब विब्रियो कॉलरा बैक्टीरिया दूषित पानी या भोजन के रास्ते शरीर में पहुँचता है:',
        points: [
          {
            title: 'विषाक्त (टॉक्सिन) बनाने वाले बैक्टीरिया',
            text: 'विब्रियो कॉलरा के कुछ प्रकार आंत में एक टॉक्सिन बनाते हैं जिससे शरीर का पानी तेजी से दस्त के रूप में निकलता है।'
          },
          {
            title: 'दूषित पीने का पानी',
            text: 'बिना उबाला, बिना साफ किया हुआ या गंदे नाले/मल से प्रदूषित पानी पीना हैजा फैलने का मुख्य कारण है।'
          },
          {
            title: 'दूषित भोजन',
            text: 'बिना धोए फल, गंदे पानी से धुली कच्ची सब्ज़ियाँ या दूषित पानी का अधपका सी-फूड खाने से संक्रमण हो सकता है।'
          },
          {
            title: 'स्वच्छता की कमी',
            text: 'खुले में शौच, जल स्रोतों के पास गंदगी और शौच के बाद साबुन से हाथ न धोने से बीमारी तेजी से फैलती है।'
          }
        ]
      },
      symptoms: {
        intro: 'संक्रमण के 12 घंटे से 5 दिन के भीतर लक्षण दिखाई दे सकते हैं:',
        points: [
          {
            title: 'पानी जैसे बहुत पतले दस्त',
            text: 'अचानक बार-बार हल्के सफेद/दूधिया दस्त, जो अक्सर “चावल धोए हुए पानी” जैसे दिखते हैं।'
          },
          {
            title: 'जी मिचलाना और उल्टी',
            text: 'शुरुआती घंटों में बार-बार उल्टी होना आम है।'
          },
          {
            title: 'पानी की तेज़ कमी (डिहाइड्रेशन)',
            text: 'तेज़ प्यास, मुँह सूखना, आँखें अंदर धँसना, रूखी त्वचा और पेशाब बहुत कम होना।'
          },
          {
            title: 'शॉक और ऐंठन (गंभीर मामले)',
            text: 'नमक व पानी की भारी कमी से हाथ-पैर में ऐंठन, ब्लड प्रेशर बहुत कम होना और समय पर इलाज न हो तो अंग खराब होने का खतरा।'
          }
        ]
      },
      diagnosis: {
        intro: 'प्रकोप या संदेह होने पर डॉक्टर तुरंत डिहाइड्रेशन की गंभीरता देखते हैं और पुष्टि के लिए ये जाँच कराते हैं:',
        points: [
          {
            title: 'मल (स्टूल) जाँच और कल्चर',
            text: 'मल का नमूना (या रेक्टल स्वैब/कैथेटर/ब्लॉटिंग पेपर से) लेकर ग्राम स्टेनिंग, डार्क-फील्ड माइक्रोस्कोपी और कल्चर द्वारा बैक्टीरिया की पुष्टि।'
          },
          {
            title: 'रैपिड डायग्नोस्टिक टेस्ट (RDT)',
            text: 'हैजा फैलने (आउटब्रेक) के समय तुरंत पहचान के लिए डिप्स्टिक टेस्ट का उपयोग किया जा सकता है।'
          },
          {
            title: 'सीरोलॉजिकल (स्लाइड एग्लूटिनेशन) टेस्ट',
            text: 'प्रयोगशाला में बैक्टीरिया के सटीक प्रकार की पहचान के लिए।'
          }
        ]
      },
      prevention: {
        intro: 'साफ पानी, स्वच्छता और अच्छी आदतों (WASH) से हैजे से प्रभावी बचाव संभव है:',
        points: [
          {
            title: 'साफ और सुरक्षित पीने का पानी',
            text: 'हमेशा उबला, फ़िल्टर या क्लोरीन से साफ किया पानी ही पिएँ और उसे साफ ढके बर्तन में रखें।'
          },
          {
            title: 'भोजन की स्वच्छता',
            text: 'ताज़ा और अच्छी तरह पका खाना खाएँ। फल-सब्ज़ियाँ साफ पानी से धोएँ और प्रकोप के दौरान कच्चे/खुले खाने से बचें।'
          },
          {
            title: 'साबुन से हाथ धोएँ',
            text: 'शौच के बाद, बच्चे को साफ करने के बाद और खाना बनाने या खाने से पहले साबुन और साफ पानी से हाथ ज़रूर धोएँ।'
          },
          {
            title: 'शौचालय और साफ-सफाई',
            text: 'पक्के शौचालय का उपयोग करें ताकि मल-मूत्र कुएँ, तालाब या पीने के पानी की पाइपलाइन में न मिले।'
          },
          {
            title: 'सामुदायिक स्वास्थ्य उपाय',
            text: 'निगरानी, जन-जागरूकता, समय पर ORS व इलाज की सुविधा और जोखिम वाले क्षेत्रों में ओरल कॉलरा टीका अभियान।'
          }
        ]
      },
      vaccination: {
        statusBadge: 'WHO द्वारा अनुशंसित ओरल कॉलरा टीके (OCV) उपलब्ध हैं',
        intro: 'ओरल कॉलरा वैक्सीन (मुँह से ली जाने वाली दवा/टीका) अधिक जोखिम वाले इलाकों में बचाव के लिए दी जाती है। यह साफ पानी का विकल्प नहीं है:',
        points: [
          {
            title: 'WHO-अनुशंसित मुख्य टीके',
            text: 'Euvichol, Euvichol-Plus, Euvichol-S (अप्रैल 2024 में WHO द्वारा प्रमाणित) और Dukoral। Euvichol-Plus और Euvichol-S 1 वर्ष और उससे अधिक उम्र के लोगों को दिए जा सकते हैं।'
          },
          {
            title: 'Shanchol के बारे में सूचना',
            text: 'पुरानी सामग्री और भारत के पुराने अभियानों में Shanchol का नाम है, लेकिन इसका उत्पादन 2023 में बंद हुआ था। स्थानीय उपलब्धता के लिए सरकारी स्वास्थ्य केंद्र से पूछें।'
          },
          {
            title: 'बचाव का संपूर्ण तरीका',
            text: 'टीका लेने के बाद भी साफ पानी पीना, हाथ धोना और साफ खाना खाना जारी रखें।'
          }
        ]
      },
      treatment: {
        intro: 'हैजे के इलाज में सबसे महत्वपूर्ण काम शरीर में खोए हुए पानी और नमक को तुरंत वापस पूरा करना (रिहाइड्रेशन) है:',
        points: [
          {
            title: 'ओआरएस (ORS) का घोल',
            text: 'खोए पानी और नमक (इलेक्ट्रोलाइट्स) की भरपाई के लिए सबसे ज़रूरी। अधिकांश हल्के व मध्यम मामले ORS से ठीक होते हैं।'
          },
          {
            title: 'नस में चढ़ाए जाने वाले तरल (IV Fluids)',
            text: 'गंभीर डिहाइड्रेशन में अस्पताल में तुरंत रिंगर लैक्टेट (Ringer’s lactate) जैसे IV ड्रिप चढ़ाए जाते हैं।'
          },
          {
            title: 'जिंक सप्लीमेंट (खासकर बच्चों में)',
            text: 'बच्चों में ORS के साथ जिंक देने से दस्त की अवधि और गंभीरता कम होती है।'
          },
          {
            title: 'एंटीबायोटिक (केवल मध्यम से गंभीर मामलों में)',
            text: 'इलाज की अवधि कम करने के लिए डॉक्टर स्थानीय असर को देखते हुए एज़िथ्रोमाइसिन (अक्सर बच्चों व गर्भवती महिलाओं में उपयुक्त), डॉक्सीसाइक्लिन या टेट्रासाइक्लिन जैसी दवा दे सकते हैं। (प्रतिरोध बढ़ने के कारण सिप्रोफ्लोक्सासिन का उपयोग अब कम किया जाता है।)'
          }
        ],
        safetyNote:
          'हर मरीज को एंटीबायोटिक की ज़रूरत नहीं होती। इसे डॉक्टर की सलाह के बिना कभी न लें और न ही बचाव के नाम पर पूरे परिवार को खिलाएँ। अस्पताल जाते समय भी ORS पिलाना जारी रखें।'
      }
    },
    references: [
      'दिया गया एनएसएस संदर्भ: cholera.pdf',
      'विश्व स्वास्थ्य संगठन (WHO) — कॉलरा फैक्ट शीट एवं OCV स्थिति',
      'Global Task Force on Cholera Control (GTFCC) — उपचार दिशानिर्देश',
      'WHO प्रमाणन अपडेट: Euvichol-S (अप्रैल 2024)'
    ]
  },

  mr: {
    name: 'कॉलरा (पटकी)',
    shortIntro: 'अस्वच्छ पाणी किंवा अन्नामुळे वेगाने पसरणारे जुलाबाचे इन्फेक्शन, ज्यामुळे शरीरातील पाणी झपाट्याने कमी होते.',
    definition:
      'कॉलरा हा “व्हिब्रिओ कॉलरा (Vibrio cholerae)” या जिवाणूने दूषित झालेले पाणी किंवा अन्न घेतल्यास होणारा वेगवान आतड्यांचा संसर्ग आहे. यामुळे खूप पातळ जुलाब होतात आणि शरीरातील पाणी व क्षार वेगाने कमी होतात (डिहायड्रेशन). वेळेवर ओआरएस (ORS) व उपचार मिळाल्यास कॉलरा पूर्ण बरा होतो.',
    keyFact:
      'सौम्य कॉलराचे बहुतांश रुग्ण वेळेवर ओआरएस (ORS) दिल्यास बरे होतात. जुलाब सुरू होताच ORS देणे सुरू करा आणि त्वरित आरोग्य केंद्राशी संपर्क साधा.',
    emergencyWarning:
      'कॉलऱ्यामुळे होणारी पाण्याची तीव्र कमतरता काही तासांतच जीवघेणी ठरू शकते. तांदळाच्या धुवणासारखे सतत जुलाब, वारंवार उलट्या, प्रचंड तहान, डोळे खोल जाणे, तोंड कोरडे पडणे, लघवी खूप कमी किंवा बंद होणे, स्नायूंमध्ये गोळे येणे, चक्कर किंवा अतिअशक्तपणा असल्यास त्वरित रुग्णालयात न्या.',
    guidelineNote:
      'अद्ययावत मार्गदर्शक नोंद: दिलेल्या PDF मध्ये Dukoral, Shanchol, Euvichol, Euvichol-Plus आणि Euvichol-S यांची नावे आहेत. WHO अपडेटनुसार, Shanchol चे उत्पादन 2023 मध्ये बंद झाले आणि जागतिक पुरवठा वाढवण्यासाठी एप्रिल 2024 मध्ये “Euvichol-S” ला WHO मान्यता मिळाली. तसेच, अँटीबायोटिक्स प्रत्येक रुग्णाला किंवा प्रतिबंधासाठी दिले जात नाहीत — ते फक्त गंभीर रुग्णांना डॉक्टरांच्या सल्ल्यानेच दिले जातात. झिंकची मात्रा विशेषतः मुलांसाठी ORS सोबत वापरली जाते.',
    sections: {
      causes: {
        intro: 'कॉलराचे जिवाणू दूषित पाणी किंवा अन्नातून तोंडावाटे शरीरात गेल्यास हा आजार होतो:',
        points: [
          {
            title: 'विष (टॉक्सिन) तयार करणारे जिवाणू',
            text: 'व्हिब्रिओ कॉलरा जिवाणू आतड्यात विष तयार करतात, ज्यामुळे शरीरातील भरपूर पाणी जुलाबावाटे बाहेर पडते.'
          },
          {
            title: 'दूषित पिण्याचे पाणी',
            text: 'न उकळलेले, अस्वच्छ किंवा सांडपाण्याने प्रदूषित झालेले पाणी पिणे हे मुख्य कारण आहे.'
          },
          {
            title: 'दूषित अन्न',
            text: 'न धुतलेली फळे, अस्वच्छ पाण्याने धुतलेल्या कच्च्या भाज्या किंवा दूषित पाण्यातील अर्धवट शिजवलेले सी-फूड.'
          },
          {
            title: 'स्वच्छतेचा अभाव',
            text: 'उघड्यावर शौचास जाणे, पाण्याच्या स्रोताजवळ अस्वच्छता आणि शौचानंतर साबणाने हात न धुणे यामुळे साथ झपाट्याने पसरते.'
          }
        ]
      },
      symptoms: {
        intro: 'संसर्ग झाल्यानंतर 12 तासांपासून ते 5 दिवसांच्या आत लक्षणे दिसतात:',
        points: [
          {
            title: 'पाण्यासारखे खूप पातळ जुलाब',
            text: 'फिक्कट पांढुरके/दूधासारखे, अनेकदा “तांदळाच्या धुवणासारखे” अचानक होणारे जुलाब.'
          },
          {
            title: 'मळमळ आणि उलट्या',
            text: 'आजाराच्या सुरुवातीच्या तासांत वारंवार उलट्या होतात.'
          },
          {
            title: 'शरीरातील पाण्याची तीव्र कमतरता (डिहायड्रेशन)',
            text: 'अती तहान, तोंड कोरडे पडणे, डोळे खोल जाणे आणि लघवी खूप कमी होणे.'
          },
          {
            title: 'शॉक व गोळे येणे (गंभीर स्थिती)',
            text: 'पाणी व क्षार खूप कमी झाल्यामुळे स्नायूंमध्ये गोळे येणे, रक्तदाब घसरणे आणि वेळेत उपचार न झाल्यास अवयव निकामी होण्याचा धोका.'
          }
        ]
      },
      diagnosis: {
        intro: 'साथीच्या काळात डॉक्टर त्वरित पाण्याच्या कमतरतेची तपासणी करतात आणि खात्रीसाठी खालील चाचण्या करतात:',
        points: [
          {
            title: 'शौच (स्टूल) तपासणी व कल्चर',
            text: 'शौचाचा नमुना (किंवा रेक्टल स्वॅब / कॅथेटर / ब्लॉटिंग पेपर पद्धतीने) घेऊन ग्राम स्टेनिंग, डार्क-फील्ड मायक्रोस्कोपी आणि कल्चर केले जाते.'
          },
          {
            title: 'रॅपिड डायग्नोस्टिक टेस्ट (RDT)',
            text: 'साथ पसरल्यास झटपट ओळखीसाठी डिप्स्टिक चाचणी वापरली जाऊ शकते.'
          },
          {
            title: 'सिरोलॉजिकल (स्लाईड अ‍ॅग्लुटिनेशन) टेस्ट',
            text: 'प्रयोगशाळेत जिवाणूचा नेमका प्रकार ओळखण्यासाठी.'
          }
        ]
      },
      prevention: {
        intro: 'स्वच्छ पाणी, स्वच्छता आणि आरोग्यदायी सवयींनी (WASH) कॉलरा सहज टाळता येतो:',
        points: [
          {
            title: 'सुरक्षित पिण्याचे पाणी',
            text: 'उकळलेले, गाळलेले किंवा क्लोरीनयुक्त स्वच्छ पाणी प्या आणि झाकलेल्या स्वच्छ भांड्यात साठवा.'
          },
          {
            title: 'अन्न स्वच्छता',
            text: 'ताजे व पूर्ण शिजवलेले अन्न खा. फळे व भाज्या स्वच्छ पाण्याने धुवा; साथीच्या काळात कच्चे किंवा उघड्यावरील अन्न टाळा.'
          },
          {
            title: 'साबणाने हात धुवा',
            text: 'शौचालयाचा वापर केल्यावर आणि जेवण बनवण्यापूर्वी किंवा खाण्यापूर्वी साबणाने व स्वच्छ पाण्याने हात धुवा.'
          },
          {
            title: 'स्वच्छता व शौचालये',
            text: 'योग्य शौचालयाचा वापर करा, जेणेकरून मैला विहिरी, तलाव किंवा पिण्याच्या पाण्यात मिसळणार नाही.'
          },
          {
            title: 'सार्वजनिक आरोग्य उपाय',
            text: 'देखरेख, जनजागृती, वेळेवर ORS/उपचारांची उपलब्धता आणि उच्च-जोखमीच्या भागात तोंडावाटे कॉलरा लसीकरण मोहीम.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'WHO ने मान्यता दिलेल्या तोंडावाटे लसी (OCV) उपलब्ध आहेत',
        intro: 'उच्च-जोखमीच्या भागात तोंडावाटे घेतली जाणारी कॉलरा लस (OCV) दिली जाते. लस ही स्वच्छ पाण्याला पर्याय नाही:',
        points: [
          {
            title: 'प्रमुख WHO-मान्यताप्राप्त लसी',
            text: 'Euvichol, Euvichol-Plus, Euvichol-S (एप्रिल 2024 मध्ये मान्यताप्राप्त) आणि Dukoral. Euvichol-Plus आणि Euvichol-S 1 वर्ष व त्यापुढील वयाच्या व्यक्तींना देता येतात.'
          },
          {
            title: 'Shanchol विषयी टीप',
            text: 'जुन्या संदर्भ साहित्यात Shanchol चा उल्लेख आहे, परंतु त्याचे उत्पादन 2023 मध्ये बंद झाले होते. सध्याच्या उपलब्धतेबाबत सरकारी आरोग्य केंद्राशी संपर्क साधा.'
          },
          {
            title: 'एकत्रित काळजी',
            text: 'लस घेतल्यानंतरही उकळलेले/स्वच्छ पाणी, हात धुणे आणि अन्न स्वच्छता कायम पाळा.'
          }
        ]
      },
      treatment: {
        intro: 'कॉलऱ्याच्या उपचारात शरीरातून गेलेले पाणी व क्षार तातडीने भरून काढणे (रिहायड्रेशन) हे सर्वात महत्त्वाचे असते:',
        points: [
          {
            title: 'ओआरएस (ORS) चे द्रावण',
            text: 'कमी झालेले पाणी आणि क्षार भरून काढण्यासाठी. बहुतेक सौम्य रुग्ण ORS ने बरे होतात.'
          },
          {
            title: 'सलाइन (IV Fluids)',
            text: 'तीव्र डिहायड्रेशनमध्ये रुग्णालयात त्वरित रिंगर लॅक्टेट (Ringer’s lactate) सारखी सलाइन द्यावी लागते.'
          },
          {
            title: 'झिंक (विशेषतः लहान मुलांसाठी)',
            text: 'ORS सोबत झिंक दिल्यास मुलांमधील जुलाबाचा कालावधी आणि तीव्रता कमी होते.'
          },
          {
            title: 'अँटीबायोटिक्स (फक्त मध्यम ते गंभीर रुग्णांसाठी)',
            text: 'डॉक्टर स्थानिक परिणामकारकतेनुसार अ‍ॅझिथ्रोमाइसिन (विशेषतः मुले व गरोदर महिलांसाठी प्राधान्याने), डॉक्सिसायक्लिन किंवा टेट्रासायक्लिन देऊ शकतात. (प्रतिरोधामुळे सिप्रोफ्लोक्सासिन आता कमी वापरले जाते.)'
          }
        ],
        safetyNote:
          'प्रत्येक रुग्णाला अँटीबायोटिकची गरज नसते. डॉक्टरांच्या प्रिस्क्रिप्शनशिवाय कधीही औषध घेऊ नका आणि रुग्णालयात जातानाही ORS देणे थांबवू नका.'
      }
    },
    references: [
      'दिलेला एनएसएस संदर्भ: cholera.pdf',
      'जागतिक आरोग्य संघटना (WHO) — कॉलरा फॅक्ट शीट व OCV माहिती',
      'Global Task Force on Cholera Control (GTFCC) — उपचार मार्गदर्शिका',
      'WHO मान्यता अपडेट: Euvichol-S (एप्रिल 2024)'
    ]
  }
};
