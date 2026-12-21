export const hypertensionData = {
  slug: 'hypertension',
  iconKey: 'heart-pulse',
  theme: 'rose',
  en: {
    name: 'Hypertension (High Blood Pressure)',
    shortIntro: 'Often called a “silent killer” because it shows no symptoms; regular BP checks and simple habits protect your heart, brain, and kidneys.',
    definition:
      'Hypertension (high blood pressure) is a long-term condition where the force of blood pushing against artery walls stays persistently too high. It is often called a “silent killer” because most people feel completely normal for years even while high blood pressure quietly strains the heart, brain, kidneys, and eyes.',
    keyFact:
      'You cannot feel high blood pressure — the only way to know is to measure it. Normal blood pressure is below 120/80 mmHg. Under WHO and Government of India guidelines, hypertension is diagnosed at 140/90 mmHg or higher across repeated readings.',
    emergencyWarning:
      'If blood pressure is above 180/120 mmHg OR if someone has chest pain/tightness, sudden severe headache, trouble breathing, vision changes, sudden confusion, weakness or numbness on one side of the face/arm/leg, or slurred speech, seek EMERGENCY hospital care immediately (dial 108 / 112).',
    guidelineNote:
      'IMPORTANT DISCREPANCY & TYPO FLAG: Your reference PDF mixes guidelines and contains two typos on Page 1 — it writes Elevated diastolic as “more than 80–89” (should be < 80 mmHg) and Stage 2 diastolic as “100 mmHg or higher” (Page 3 correctly says ≥ 90 mmHg). Also, the PDF uses the American ACC/AHA cutoff (≥ 130/80 mmHg). However, the World Health Organization (WHO), India MoHFW, and Indian Guidelines on Hypertension (IGH) define hypertension in adults as ≥ 140/90 mmHg (measured on two separate visits), with a stricter control target of < 130/80 mmHg for high-risk patients (diabetes, kidney disease, or heart disease). Also, PDF Page 4 has a spelling typo “Chlorthalldone” (correct spelling: Chlorthalidone) and lists US brand names — generic names are preferred.',
    sections: {
      causes: {
        intro: 'High blood pressure develops gradually due to daily habits, aging, and inherited factors:',
        points: [
          {
            title: 'High Salt (Sodium) Intake',
            text: 'Too much salt, pickles, papad, salted snacks, and packaged foods cause the body to hold extra water, raising blood pressure.'
          },
          {
            title: 'Physical Inactivity',
            text: 'A sedentary lifestyle makes the heart work harder and makes blood vessels stiffer.'
          },
          {
            title: 'Excess Weight & Obesity',
            text: 'Extra body weight forces the heart to pump more blood, putting extra strain on artery walls.'
          },
          {
            title: 'Age & Family History',
            text: 'Arteries naturally stiffen with age. A family history of high blood pressure also increases risk.'
          },
          {
            title: 'Tobacco & Alcohol',
            text: 'Tobacco causes sudden spikes in blood pressure and damages artery linings; regular alcohol raises blood pressure over time.'
          },
          {
            title: 'Chronic Stress',
            text: 'Ongoing stress releases hormones (adrenaline and cortisol) that narrow blood vessels.'
          }
        ]
      },
      symptoms: {
        intro: 'Most people with high blood pressure have NO symptoms at all. When blood pressure rises dangerously high, warning signs may appear:',
        points: [
          { title: 'Severe Headache', text: 'Often sudden and unexplained (especially at very high BP levels).' },
          { title: 'Chest Pain or Tightness', text: 'Pressure, squeezing, or discomfort in the chest.' },
          { title: 'Dizziness or Unsteadiness', text: 'Lightheadedness or feeling off balance.' },
          { title: 'Difficulty Breathing', text: 'Shortness of breath even without heavy effort.' },
          { title: 'Abnormal Heart Rhythm', text: 'Racing, pounding, or irregular heartbeat.' },
          { title: 'Sudden Confusion or Anxiety', text: 'Trouble concentrating or sudden behavioural changes.' }
        ]
      },
      diagnosis: {
        intro: 'Hypertension is diagnosed safely using a calibrated blood pressure machine — usually confirmed across at least two separate clinic visits:',
        points: [
          {
            title: 'Blood Pressure Measurement',
            text: 'Sit quietly for 5 minutes with feet flat on the floor and arm supported at heart level. Two readings (systolic top number / diastolic bottom number in mmHg) confirm your level.'
          },
          {
            title: 'Electrocardiogram (ECG)',
            text: 'Records the heart’s electrical activity to check for irregular rhythms or heart strain.'
          },
          {
            title: 'Echocardiogram',
            text: 'Uses ultrasound waves to see if the heart muscle has thickened or if valves are affected.'
          },
          {
            title: 'Additional Routine Checks (Verified Guidance)',
            text: 'Doctors may also order basic urine tests, kidney function, blood sugar, and cholesterol tests to check organs affected by high BP.'
          }
        ],
        table: {
          headers: ['Category', 'WHO / India (MoHFW & IGH)', 'ACC / AHA (US — shown in PDF)'],
          rows: [
            ['Normal', 'Below 120 / below 80 mmHg', 'Below 120 / below 80 mmHg'],
            ['Elevated / High-Normal', '120–139 / 80–89 mmHg', '120–129 / below 80 mmHg'],
            ['Hypertension (Diagnosis)', '140 / 90 mmHg or higher', 'Stage 1: 130–139 / 80–89; Stage 2: ≥ 140 / ≥ 90'],
            ['Hypertensive Crisis (Emergency)', 'Above 180 / above 120 mmHg', 'Above 180 / above 120 mmHg']
          ]
        }
      },
      prevention: {
        intro: 'Uncontrolled hypertension damages the heart (heart attack, heart failure), brain (stroke, memory loss), kidneys (chronic kidney disease), and eyes (vision loss). Healthy daily habits strongly reduce risk:',
        points: [
          {
            title: 'Reduce Salt Intake',
            text: 'Avoid excess table salt, pickles, papad, instant mixes, and packaged/processed foods.'
          },
          {
            title: 'Eat a Balanced Diet',
            text: 'Fill meals with fresh fruits, vegetables, whole grains, pulses, and low-fat dairy.'
          },
          {
            title: 'Exercise Regularly',
            text: 'Aim for at least 30 minutes of moderate activity (like brisk walking) on most days of the week.'
          },
          {
            title: 'Healthy Weight & Quit Tobacco',
            text: 'Maintain a healthy body weight. Stop smoking and chewing tobacco completely. Limit alcohol and excess caffeine.'
          },
          {
            title: 'Manage Stress & Sleep Well',
            text: 'Practice yoga, deep breathing, meditation, or calm walking, and get regular adequate sleep.'
          },
          {
            title: 'Check Blood Pressure Regularly',
            text: 'Especially important for adults over 30 or anyone with a family history of hypertension.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'No vaccine prevents Hypertension',
        intro: 'Clear information about vaccines and high blood pressure:',
        points: [
          {
            title: 'No Vaccine for High Blood Pressure',
            text: 'Hypertension is a non-communicable cardiovascular condition — NOT caused by a germ — so there is NO vaccine that prevents or cures it.'
          },
          {
            title: 'General Heart-Protection Note',
            text: 'People living with hypertension or heart disease may be advised by doctors to take routine preventive vaccines (such as Influenza) to reduce strain from serious infections.'
          }
        ]
      },
      treatment: {
        intro: 'Hypertension treatment combines daily lifestyle habits, regular BP monitoring, and doctor-prescribed medicines when needed. Most patients target BP below 140/90 mmHg (or below 130/80 mmHg if they have diabetes, kidney disease, or heart disease):',
        points: [
          {
            title: 'Lifestyle Changes (Always Essential)',
            text: 'Low-salt balanced diet, healthy weight, regular physical activity, stress care, and quitting tobacco and alcohol.'
          },
          {
            title: 'Common Medicine Classes (Generic Examples)',
            text: 'ACE inhibitors (enalapril, lisinopril, ramipril), ARBs (losartan, valsartan, irbesartan), Calcium channel blockers (amlodipine, diltiazem, verapamil), Thiazide-type diuretics (hydrochlorothiazide, chlorthalidone), and Loop diuretics (furosemide — usually used for fluid overload/specific heart or kidney conditions, not routine first-line BP).'
          },
          {
            title: 'Continuous Monitoring & Follow-Up',
            text: 'Take prescribed medicines EVERY DAY at the same time — do not stop them just because your BP looks normal on the machine.'
          }
        ],
        safetyNote:
          'Medicine names above are educational examples only, NOT a prescription. Never start, stop, or adjust blood pressure pills on your own — stopping suddenly can cause dangerous BP spikes.'
      }
    },
    references: [
      'Supplied NSS Reference: Hypertension.pdf (typos flagged & corrected)',
      'World Health Organization (WHO) — Guideline for Pharmacological Treatment of Hypertension',
      'India MoHFW / ICMR Standard Treatment Workflow & Indian Guidelines on Hypertension (IGH)'
    ]
  },

  hi: {
    name: 'उच्च रक्तचाप (हाई ब्लड प्रेशर)',
    shortIntro: 'इसे “साइलेंट किलर” कहा जाता है क्योंकि अक्सर कोई लक्षण नहीं दिखते; नियमित जाँच और सही आदतों से दिल, दिमाग व किडनी सुरक्षित रहते हैं।',
    definition:
      'उच्च रक्तचाप (हाइपरटेंशन) एक लंबे समय तक रहने वाली स्थिति है, जिसमें रक्त नलिकाओं की दीवारों पर खून का दबाव लगातार सामान्य से अधिक रहता है। इसे “साइलेंट किलर” इसलिए कहा जाता है क्योंकि अधिकांश लोगों को वर्षों तक कोई परेशानी महसूस नहीं होती, जबकि अंदर ही अंदर यह दिल, दिमाग, किडनी और आँखों को नुकसान पहुँचाता रहता है।',
    keyFact:
      'हाई ब्लड प्रेशर को महसूस नहीं किया जा सकता — इसे जानने का एकमात्र तरीका BP मशीन से जाँच है। सामान्य BP 120/80 mmHg से कम होता है। WHO और भारत सरकार के दिशा-निर्देशों के अनुसार 140/90 mmHg या अधिक BP को हाई ब्लड प्रेशर माना जाता है।',
    emergencyWarning:
      'यदि BP 180/120 mmHg से अधिक हो या सीने में दर्द/दबाव, अचानक तेज़ सिरदर्द, साँस लेने में तकलीफ, दिखाई देने में बदलाव, अचानक भ्रम, चेहरे/हाथ/पैर के एक तरफ कमज़ोरी या सुन्नपन, या बोलने में लड़खड़ाहट हो तो तुरंत आपातकालीन अस्पताल जाएँ (108 / 112 पर कॉल करें)।',
    guidelineNote:
      'महत्वपूर्ण सुधार और अंतर नोट: संदर्भ PDF के पेज 1 में दो प्रिंटिंग गलतियाँ थीं — Elevated डायस्टोलिक को “80–89 से अधिक” (सही: < 80 mmHg) और Stage 2 डायस्टोलिक को “100 mmHg या अधिक” (पेज 3 पर सही: ≥ 90 mmHg) लिखा गया था। साथ ही PDF में अमेरिकी (ACC/AHA) मानक ≥ 130/80 mmHg दिया है। परंतु विश्व स्वास्थ्य संगठन (WHO), भारत सरकार (MoHFW) और इंडियन गाइडलाइंस (IGH) वयस्कों में 140/90 mmHg या अधिक (दो अलग जांचों पर) को हाई BP मानते हैं। डायबिटीज, किडनी या दिल के मरीजों के लिए लक्ष्य < 130/80 mmHg रखा जाता है। PDF पेज 4 में “Chlorthalldone” की वर्तनी भी गलत थी (सही नाम: Chlorthalidone)।',
    sections: {
      causes: {
        intro: 'हाई ब्लड प्रेशर धीरे-धीरे इन कारणों से बढ़ता है:',
        points: [
          {
            title: 'अधिक नमक का सेवन',
            text: 'ज़्यादा नमक, अचार, पापड़, नमकीन और पैकेट बंद खाने से शरीर में पानी रुकता है और BP बढ़ता है।'
          },
          {
            title: 'शारीरिक गतिविधि की कमी',
            text: 'ज़्यादा देर बैठे रहने से दिल पर बोझ बढ़ता है और रक्त नलिकाएँ सख्त होती हैं।'
          },
          {
            title: 'मोटापा / अधिक वज़न',
            text: 'ज़्यादा वज़न होने पर पूरे शरीर में खून पहुँचाने के लिए दिल को अधिक मेहनत करनी पड़ती है।'
          },
          {
            title: 'उम्र और पारिवारिक इतिहास',
            text: 'उम्र बढ़ने के साथ नसें कम लचीली हो जाती हैं। परिवार में किसी को हाई BP हो तो जोखिम अधिक होता है।'
          },
          {
            title: 'तंबाकू और शराब',
            text: 'धूम्रपान/तंबाकू तुरंत BP बढ़ाता है और नसों को नुकसान पहुँचाता है। अधिक शराब लंबे समय में BP बढ़ाती है।'
          },
          {
            title: 'लगातार मानसिक तनाव',
            text: 'तनाव से शरीर में ऐसे हार्मोन निकलते हैं जो रक्त नलिकाओं को सिकोड़ देते हैं।'
          }
        ]
      },
      symptoms: {
        intro: 'ज़्यादातर लोगों में कोई लक्षण नहीं होते। BP बहुत अधिक बढ़ने पर ये संकेत दिख सकते हैं:',
        points: [
          { title: 'अचानक तेज़ सिरदर्द', text: 'अस्पष्ट और गंभीर सिरदर्द।' },
          { title: 'सीने में दर्द या दबाव', text: 'सीने में भारीपन, जकड़न या दर्द।' },
          { title: 'चक्कर आना', text: 'सिर घूमना या संतुलन बिगड़ने जैसा लगना।' },
          { title: 'साँस फूलना', text: 'बिना भारी काम के भी साँस लेने में तकलीफ।' },
          { title: 'अनियमित दिल की धड़कन', text: 'धड़कन बहुत तेज़, ज़ोर से या अनियमित चलना।' },
          { title: 'अचानक भ्रम या घबराहट', text: 'ध्यान लगाने में अचानक परेशानी होना।' }
        ]
      },
      diagnosis: {
        intro: 'सही निदान के लिए आमतौर पर दो अलग-अलग मुलाकातों पर शांत अवस्था में BP मापा जाता है:',
        points: [
          {
            title: 'ब्लड प्रेशर मापन',
            text: '5 मिनट शांत बैठकर, पैर ज़मीन पर रखकर और बाँह को दिल के स्तर पर टिकाकर BP मापा जाता है।'
          },
          {
            title: 'ईसीजी (ECG)',
            text: 'दिल की विद्युत गतिविधि की जाँच, जिससे अनियमित धड़कन या दिल पर तनाव का पता चलता है।'
          },
          {
            title: 'इकोकार्डियोग्राम (Echo)',
            text: 'अल्ट्रासाउंड के ज़रिए दिल की मांसपेशियों और वाल्व की स्थिति देखी जाती है।'
          },
          {
            title: 'अन्य सामान्य जाँच (सत्यापित जानकारी)',
            text: 'डॉक्टर पेशाब, किडनी कार्य, ब्लड शुगर और कोलेस्ट्रॉल की जाँच भी करा सकते हैं।'
          }
        ],
        table: {
          headers: ['श्रेणी', 'WHO / भारत (MoHFW व IGH)', 'ACC / AHA (अमेरिकी — PDF में)'],
          rows: [
            ['सामान्य', '120 / 80 mmHg से कम', '120 / 80 mmHg से कम'],
            ['बढ़ा हुआ / हाई-नॉर्मल', '120–139 / 80–89 mmHg', '120–129 / 80 से कम mmHg'],
            ['हाई BP (निदान)', '140 / 90 mmHg या अधिक', 'Stage 1: 130–139 / 80–89; Stage 2: ≥ 140 / ≥ 90'],
            ['आपातकालीन (Crisis)', '180 / 120 mmHg से अधिक', '180 / 120 mmHg से अधिक']
          ]
        }
      },
      prevention: {
        intro: 'अनियंत्रित BP से हार्ट अटैक, हार्ट फेल्योर, स्ट्रोक (लकवा), किडनी खराब होना और आँखों की रोशनी कम होने का खतरा रहता है। इन उपायों से बचाव करें:',
        points: [
          {
            title: 'नमक कम करें',
            text: 'ऊपर से नमक, अचार, पापड़, और पैकेट बंद तले खाने से बचें।'
          },
          {
            title: 'संतुलित भोजन लें',
            text: 'फल, हरी सब्ज़ियाँ, साबुत अनाज, दालें और कम वसा वाला दूध-दही खाएँ।'
          },
          {
            title: 'नियमित व्यायाम',
            text: 'सप्ताह के अधिकतर दिनों में कम से कम 30 मिनट तेज़ चलना या हल्का व्यायाम करें।'
          },
          {
            title: 'सही वज़न व तंबाकू से दूरी',
            text: 'वज़न नियंत्रित रखें। धूम्रपान और गुटखा/तंबाकू पूरी तरह छोड़ें। शराब व अत्यधिक चाय-कॉफी सीमित रखें।'
          },
          {
            title: 'तनाव प्रबंधन और अच्छी नींद',
            text: 'योग, गहरी साँस, ध्यान और नियमित पूरी नींद लें।'
          },
          {
            title: 'नियमित BP जाँच',
            text: '30 वर्ष से ऊपर के लोग या जिनके परिवार में हाई BP हो, वे नियमित रूप से BP चेक कराएँ।'
          }
        ]
      },
      vaccination: {
        statusBadge: 'हाई ब्लड प्रेशर के लिए कोई टीका नहीं है',
        intro: 'टीकाकरण और ब्लड प्रेशर के बारे में स्पष्ट जानकारी:',
        points: [
          {
            title: 'कोई टीका उपलब्ध नहीं',
            text: 'हाई ब्लड प्रेशर किसी बैक्टीरिया या वायरस से नहीं होता, इसलिए इसे रोकने या ठीक करने वाला कोई टीका नहीं है।'
          },
          {
            title: 'सामान्य सुरक्षा सलाह',
            text: 'दिल व BP के मरीजों को गंभीर संक्रमण के खतरे से बचने के लिए डॉक्टर सामान्य फ्लू (इन्फ्लुएंजा) आदि टीके लगवाने की सलाह दे सकते हैं।'
          }
        ]
      },
      treatment: {
        intro: 'इलाज में जीवनशैली में बदलाव, नियमित BP निगरानी और डॉक्टर द्वारा दी गई दवाइयाँ शामिल हैं। अधिकांश लोगों के लिए लक्ष्य < 140/90 mmHg है (डायबिटीज, किडनी या दिल की बीमारी में < 130/80 mmHg):',
        points: [
          {
            title: 'जीवनशैली में बदलाव',
            text: 'कम नमक वाला भोजन, वज़न नियंत्रण, रोज़ व्यायाम और तंबाकू-शराब छोड़ना।'
          },
          {
            title: 'सामान्य दवाइयों के समूह (जेनेरिक नाम)',
            text: 'ACE इन्हिबिटर (एनालाप्रिल, लिसिनोप्रिल, रैमिप्रिल), ARB (लोसार्टन, वाल्सार्टन, इरबेसार्टन), कैल्शियम चैनल ब्लॉकर (एम्लोडिपाइन, डिल्टियाज़ेम, वेरापामिल), थियाज़ाइड डाइयूरेटिक (हाइड्रोक्लोरोथियाज़ाइड, क्लोरथैलिडोन), और कुछ विशेष मामलों में लूप डाइयूरेटिक (फ्यूरोसेमाइड)।'
          },
          {
            title: 'नियमित दवा और फॉलो-अप',
            text: 'दवा रोज़ समय पर लें। मशीन में BP सामान्य दिखने पर अपने मन से दवा बिल्कुल बंद न करें।'
          }
        ],
        safetyNote:
          'ऊपर दिए गए दवाइयों के नाम केवल शिक्षा के लिए हैं। अपने मन से दवा शुरू, बंद या खुराक न बदलें — अचानक बंद करने से BP खतरनाक स्तर तक बढ़ सकता है।'
      }
    },
    references: [
      'दिया गया एनएसएस संदर्भ: Hypertension.pdf (गलतियाँ सुधारी व चिह्नित)',
      'विश्व स्वास्थ्य संगठन (WHO) — हाइपरटेंशन उपचार दिशानिर्देश',
      'स्वास्थ्य एवं परिवार कल्याण मंत्रालय (भारत) / ICMR एवं IGH दिशानिर्देश'
    ]
  },

  mr: {
    name: 'उच्च रक्तदाब (हाय ब्लड प्रेशर)',
    shortIntro: 'याला “सायलेंट किलर” म्हणतात कारण बहुधा लक्षणे दिसत नाहीत; नियमित BP तपासणी आणि चांगल्या सवयी हृदय, मेंदू व किडनीचे रक्षण करतात.',
    definition:
      'उच्च रक्तदाब (हायपरटेन्शन) हा दीर्घकालीन आजार असून त्यात रक्तवाहिन्यांच्या भिंतींवर रक्ताचा दाब सतत सामान्यपेक्षा जास्त राहतो. बहुतेक रुग्णांना वर्षानुवर्षे कोणताही त्रास जाणवत नाही, पण आतून हृदय, मेंदू, किडनी व डोळ्यांना इजा होऊ शकते; म्हणूनच याला “सायलेंट किलर” म्हणतात.',
    keyFact:
      'उच्च रक्तदाब जाणवून येत नाही — तो समजण्याचा एकमेव मार्ग म्हणजे BP मशीनने मोजणे. सामान्य BP 120/80 mmHg पेक्षा कमी असतो. WHO आणि भारत सरकारच्या मार्गदर्शनानुसार 140/90 mmHg किंवा अधिक BP म्हणजे उच्च रक्तदाब.',
    emergencyWarning:
      'BP 180/120 mmHg पेक्षा जास्त असल्यास किंवा छातीत दुखणे/दडपण, अचानक तीव्र डोकेदुखी, श्वास घ्यायला त्रास, दृष्टीत अचानक बदल, गोंधळ, चेहरा/हात/पायाच्या एका बाजूला कमजोरी किंवा बधीरपणा, किंवा बोलताना अडखळणे असे दिसल्यास तातडीने रुग्णालयात जा (108 / 112 वर कॉल करा).',
    guidelineNote:
      'महत्त्वाची दुरुस्ती व फरक नोंद: दिलेल्या PDF च्या पान 1 वर दोन छपाईच्या चुका होत्या — Elevated डायस्टोलिक “80–89 पेक्षा जास्त” (योग्य: < 80 mmHg) आणि Stage 2 डायस्टोलिक “100 mmHg किंवा अधिक” (पान 3 वर योग्य: ≥ 90 mmHg) असे लिहिले होते. तसेच PDF मध्ये अमेरिकन (ACC/AHA) निकष ≥ 130/80 mmHg दिला आहे. परंतु जागतिक आरोग्य संघटना (WHO), भारत सरकार (MoHFW) व भारतीय मार्गदर्शिका (IGH) प्रौढांमध्ये 140/90 mmHg किंवा अधिक (दोन स्वतंत्र भेटींवर) हा उच्च रक्तदाब मानतात. मधुमेह, किडनी किंवा हृदयविकाराच्या रुग्णांसाठी < 130/80 mmHg हे लक्ष्य ठेवले जाते. PDF पान 4 वरील “Chlorthalldone” चे योग्य स्पेलिंग Chlorthalidone आहे.',
    sections: {
      causes: {
        intro: 'हाय ब्लड प्रेशर हळूहळू या कारणांमुळे वाढतो:',
        points: [
          {
            title: 'जास्त मीठ खाणे',
            text: 'अतिरिक्त मीठ, लोणचे, पापड, खारट पदार्थ आणि पॅकेज्ड अन्नामुळे शरीरात पाणी साठून BP वाढतो.'
          },
          {
            title: 'शारीरिक हालचालींचा अभाव',
            text: 'सतत बसून राहिल्याने हृदयावर ताण वाढतो व रक्तवाहिन्या ताठ होतात.'
          },
          {
            title: 'जास्त वजन / लठ्ठपणा',
            text: 'अतिरिक्त वजनासाठी हृदयाला जास्त रक्त पंप करावे लागते.'
          },
          {
            title: 'वय व कौटुंबिक इतिहास',
            text: 'वय वाढल्यास रक्तवाहिन्यांचा लवचिकपणा कमी होतो. घरात इतर कोणाला हाय BP असल्यास धोका जास्त असतो.'
          },
          {
            title: 'तंबाखू आणि मद्यपान',
            text: 'तंबाखू/धूम्रपानाने BP झटक्याने वाढतो व रक्तवाहिन्या खराब होतात. जास्त दारूने दीर्घकाळात BP वाढतो.'
          },
          {
            title: 'सततचा ताणतणाव',
            text: 'दीर्घकालीन तणावामुळे रक्तवाहिन्या आकुंचन पावतात.'
          }
        ]
      },
      symptoms: {
        intro: 'अनेक लोकांना कोणतेही लक्षण नसते. BP धोकादायक पातळीवर गेल्यास खालील लक्षणे दिसू शकतात:',
        points: [
          { title: 'तीव्र डोकेदुखी', text: 'अचानक आणि तीव्र डोके दुखणे.' },
          { title: 'छातीत दुखणे किंवा दडपण', text: 'छातीत जडपणा, दाब किंवा वेदना.' },
          { title: 'चक्कर येणे', text: 'डोके गरगरणे किंवा तोल गेल्यासारखे वाटणे.' },
          { title: 'श्वास घेण्यास त्रास', text: 'थोडे श्रम करून किंवा विश्रांती असतानाही धाप लागणे.' },
          { title: 'असमान हृदयाचे ठोके', text: 'हृदयाचे ठोके खूप जलद, जोरात किंवा अनियमित पडणे.' },
          { title: 'अचानक गोंधळ किंवा अस्वस्थता', text: 'लक्ष केंद्रित करण्यात अडचण येणे.' }
        ]
      },
      diagnosis: {
        intro: 'उच्च रक्तदाबाचे निदान साधारणपणे दोन वेगवेगळ्या भेटींवर शांत अवस्थेत BP मोजून केले जाते:',
        points: [
          {
            title: 'रक्तदाब मोजणे',
            text: '5 मिनिटे शांत बसून, पाय जमिनीवर ठेवून व हात हृदयाच्या पातळीवर ठेवून BP मोजला जातो.'
          },
          {
            title: 'ईसीजी (ECG)',
            text: 'हृदयाचे ठोके अनियमित आहेत का किंवा हृदयावर ताण आहे का हे तपासण्यासाठी.'
          },
          {
            title: 'इकोकार्डियोग्राम (Echo)',
            text: 'अल्ट्रासाउंडद्वारे हृदयाचे स्नायू व झडपांची (वाल्व) स्थिती पाहण्यासाठी.'
          },
          {
            title: 'इतर सामान्य तपासण्या (पडताळलेली माहिती)',
            text: 'डॉक्टर लघवी, किडनी कार्य, ब्लड शुगर आणि कोलेस्ट्रॉलच्या तपासण्याही सांगू शकतात.'
          }
        ],
        table: {
          headers: ['प्रकार', 'WHO / भारत (MoHFW व IGH)', 'ACC / AHA (अमेरिकन — PDF मध्ये)'],
          rows: [
            ['सामान्य', '120 / 80 mmHg पेक्षा कमी', '120 / 80 mmHg पेक्षा कमी'],
            ['वाढलेला / हाय-नॉर्मल', '120–139 / 80–89 mmHg', '120–129 / 80 पेक्षा कमी mmHg'],
            ['उच्च रक्तदाब (निदान)', '140 / 90 mmHg किंवा जास्त', 'Stage 1: 130–139 / 80–89; Stage 2: ≥ 140 / ≥ 90'],
            ['तातडीची स्थिती (Crisis)', '180 / 120 mmHg पेक्षा जास्त', '180 / 120 mmHg पेक्षा जास्त']
          ]
        }
      },
      prevention: {
        intro: 'अनियंत्रित BP मुळे हृदयविकाराचा झटका, हार्ट फेल्युअर, पक्षाघात (स्ट्रोक), किडनी निकामी होणे व दृष्टीदोष होऊ शकतो. या सवयींनी बचाव करा:',
        points: [
          {
            title: 'मीठ कमी करा',
            text: 'वरचे मीठ, लोणचे, पापड आणि प्रक्रिया केलेले/पॅकेज्ड अन्न टाळा.'
          },
          {
            title: 'संतुलित आहार घ्या',
            text: 'ताजी फळे, भाज्या, संपूर्ण धान्ये, डाळी आणि कमी चरबीचे दुग्धजन्य पदार्थ खा.'
          },
          {
            title: 'नियमित व्यायाम',
            text: 'आठवड्यातील बहुतांश दिवस किमान 30 मिनिटे झपझप चाला किंवा व्यायाम करा.'
          },
          {
            title: 'वजन नियंत्रण व व्यसनमुक्ती',
            text: 'योग्य वजन ठेवा. धूम्रपान व तंबाखू पूर्ण बंद करा. मद्यपान व जास्त कॅफिन मर्यादित ठेवा.'
          },
          {
            title: 'तणाव नियोजन व पुरेशी झोप',
            text: 'योग, दीर्घ श्वसन, ध्यान आणि नियमित शांत झोप घ्या.'
          },
          {
            title: 'नियमित BP तपासणी',
            text: '30 वर्षांवरील व्यक्ती किंवा कौटुंबिक इतिहास असलेल्यांनी वेळोवेळी BP तपासावा.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'उच्च रक्तदाबावर कोणतीही लस नाही',
        intro: 'लसीकरण व उच्च रक्तदाबाबद्दल स्पष्ट माहिती:',
        points: [
          {
            title: 'हाय BP साठी लस उपलब्ध नाही',
            text: 'उच्च रक्तदाब हा जंतूंमुळे होणारा आजार नाही; त्यामुळे त्यावर कोणतीही प्रतिबंधक लस नाही.'
          },
          {
            title: 'पूरक आरोग्य सल्ला',
            text: 'हृदय व BP च्या रुग्णांना गंभीर संसर्ग टाळण्यासाठी डॉक्टरांच्या सल्ल्याने फ्लूसारख्या नियमित लसी घेण्यास सांगितले जाऊ शकते.'
          }
        ]
      },
      treatment: {
        intro: 'उपचारात जीवनशैलीत बदल, नियमित BP तपासणी आणि डॉक्टरांची औषधे यांचा समावेश होतो. सामान्य लक्ष्य < 140/90 mmHg (मधुमेह, किडनी किंवा हृदयविकारात < 130/80 mmHg):',
        points: [
          {
            title: 'जीवनशैलीतील बदल',
            text: 'कमी मिठाचा आहार, वजन नियंत्रण, रोजचा व्यायाम आणि तंबाखू/दारू सोडणे.'
          },
          {
            title: 'सामान्य औषधांचे गट (जेनेरिक नावे)',
            text: 'ACE इन्हिबिटर्स (एनालाप्रिल, लिसिनोप्रिल, रॅमिप्रिल), ARBs (लोसार्टन, व्हॅलसार्टन, इर्बेसार्टन), कॅल्शियम चॅनेल ब्लॉकर्स (अ‍ॅम्लोडिपाइन, डिल्टियाझेम, व्हेरापामिल), थायाझाइड डाययुरेटिक्स (हायड्रोक्लोरोथायाझाइड, क्लोरथॅलिडोन) व काही विशिष्ट स्थितीत लूप डाययुरेटिक्स (फ्यूरोसेमाइड).'
          },
          {
            title: 'नियमित औषधे व पाठपुरावा',
            text: 'औषधे दररोज वेळेवर घ्या. BP सामान्य दिसल्यावर स्वतःहून गोळ्या अजिबात बंद करू नका.'
          }
        ],
        safetyNote:
          'वरील औषधांची नावे फक्त माहितीसाठी आहेत. डॉक्टरांच्या सल्ल्याशिवाय गोळ्या सुरू, बंद किंवा मात्रा बदलू नका — अचानक बंद केल्यास BP धोकादायक पातळीवर वाढू शकतो.'
      }
    },
    references: [
      'दिलेला एनएसएस संदर्भ: Hypertension.pdf (चुका दुरुस्त व चिन्हांकित)',
      'जागतिक आरोग्य संघटना (WHO) — उच्च रक्तदाब मार्गदर्शिका',
      'भारत सरकार (MoHFW) / ICMR आणि IGH मार्गदर्शक तत्त्वे'
    ]
  }
};
