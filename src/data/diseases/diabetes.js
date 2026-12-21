export const diabetesData = {
  slug: 'diabetes',
  iconKey: 'droplet',
  theme: 'blue',
  en: {
    name: 'Type 2 Diabetes Mellitus',
    shortIntro: 'A long-term condition causing high blood sugar that can be managed with healthy habits and medical care.',
    definition:
      'Type 2 Diabetes Mellitus is a long-term condition where sugar (glucose) builds up in the blood. Normally, a hormone called insulin helps sugar move from the blood into body cells for energy. In Type 2 diabetes, the body does not use insulin well (insulin resistance), and over time the pancreas may not make enough insulin. This leads to persistently high blood sugar (chronic hyperglycemia).',
    keyFact:
      'There is no permanent universal cure yet, but with healthy food, regular activity, check-ups, and doctor-guided medicines, Type 2 diabetes can be controlled well — and in some people, blood sugar can return to normal range (remission).',
    emergencyWarning:
      'Seek urgent medical care if a person with diabetes has extreme drowsiness, confusion, persistent vomiting, stomach pain, rapid deep breathing, fruity-smelling breath, severe weakness, very high blood sugar, or signs of very low blood sugar (shakiness, heavy sweating, dizziness, fainting).',
    guidelineNote:
      'Updated Guideline Note: Your reference PDF lists HbA1c "above 6.4%" as diabetes — WHO, ADA, and ICMR define diabetes as HbA1c ≥ 6.5%. For prediabetes fasting sugar, ICMR/ADA use 100–125 mg/dL, while WHO uses 110–125 mg/dL. The PDF also mentions the Oral Glucose Tolerance Test (OGTT) without stating its cutoff — the authoritative 2-hour cutoff for diabetes is ≥ 200 mg/dL. A random blood sugar ≥ 200 mg/dL confirms diabetes when accompanied by classic symptoms.',
    sections: {
      causes: {
        intro: 'Type 2 diabetes develops from a mix of body factors, family history, and daily lifestyle:',
        points: [
          {
            title: 'Insulin Resistance',
            text: 'Body cells respond poorly to insulin, so less sugar enters the cells for energy and more stays in the blood.'
          },
          {
            title: 'Family History (Genetics)',
            text: 'Having parents or close relatives with diabetes increases your risk.'
          },
          {
            title: 'Excess Body Weight',
            text: 'Carrying extra fat, especially around the stomach (abdominal fat), makes insulin work less effectively.'
          },
          {
            title: 'Low Physical Activity',
            text: 'Sitting for long hours without regular walking or exercise raises insulin resistance.'
          },
          {
            title: 'Unhealthy Diet',
            text: 'Eating too many refined foods (white flour/maida, sweets, sugary drinks, excess white rice portions) raises blood sugar strain.'
          },
          {
            title: 'Age & Related Conditions',
            text: 'Risk increases with age, high blood pressure, abnormal blood fats (cholesterol/triglycerides), and tobacco or alcohol use.'
          }
        ]
      },
      symptoms: {
        intro: 'Symptoms often develop slowly. Some people have NO clear symptoms at first, which is why regular screening is important:',
        points: [
          { title: 'Increased Thirst (Polydipsia)', text: 'Feeling very thirsty again and again.' },
          { title: 'Frequent Urination (Polyuria)', text: 'Passing urine more often, including waking up at night.' },
          { title: 'Increased Hunger (Polyphagia)', text: 'Feeling hungry soon after eating.' },
          { title: 'Constant Tiredness (Fatigue)', text: 'Ongoing weakness or low energy.' },
          { title: 'Blurred Vision', text: 'Temporary or continuing difficulty seeing clearly.' },
          { title: 'Slow Wound Healing', text: 'Small cuts, sores, or foot injuries take longer to heal.' },
          { title: 'Repeated Infections', text: 'More frequent skin, gum, or urinary infections.' }
        ]
      },
      diagnosis: {
        intro: 'Simple blood tests can detect diabetes or prediabetes early. Unless classic severe symptoms are present, doctors usually confirm an abnormal test on another day:',
        points: [
          {
            title: 'Fasting Blood Sugar Test',
            text: 'Taken after 8–12 hours without food (water is allowed). Checks baseline blood sugar.'
          },
          {
            title: 'Random Blood Sugar Test',
            text: 'Can be done at any time of day regardless of meals. A level of 200 mg/dL or higher with classic symptoms indicates diabetes.'
          },
          {
            title: 'Oral Glucose Tolerance Test (OGTT)',
            text: 'Measures blood sugar before and 2 hours after drinking a measured 75 g glucose liquid.'
          },
          {
            title: 'HbA1c Test',
            text: 'Shows your average blood sugar level over the past 2 to 3 months.'
          }
        ],
        table: {
          headers: ['Test', 'Normal', 'Prediabetes', 'Diabetes'],
          rows: [
            ['Fasting Blood Sugar', 'Under 100 mg/dL', '100–125 mg/dL (WHO: 110–125)', '126 mg/dL or higher'],
            ['HbA1c (2–3 month average)', 'Below 5.7%', '5.7% – 6.4%', '6.5% or higher'],
            ['2-Hour OGTT (75 g glucose)', 'Below 140 mg/dL', '140–199 mg/dL', '200 mg/dL or higher'],
            ['Random Blood Sugar', 'Below 140 mg/dL*', '140–199 mg/dL*', '200 mg/dL or higher (with symptoms)']
          ]
        }
      },
      prevention: {
        intro: 'Type 2 diabetes can often be prevented or delayed with simple, steady lifestyle habits:',
        points: [
          {
            title: 'Eat Balanced, High-Fibre Meals',
            text: 'Include vegetables, whole grains (jowar, bajra, ragi, oats, whole wheat), pulses/dal, and fresh fruits in suitable portions.'
          },
          {
            title: 'Cut Down Sugar & Bad Fats',
            text: 'Limit sugary drinks, sweets, refined carbohydrates, saturated/trans fats, and fried snacks. Avoid excess salt, especially if blood pressure is high.'
          },
          {
            title: 'Stay Physically Active',
            text: 'Walk briskly or exercise regularly every day. Physical activity helps insulin work better and helps control weight and blood fats (triglycerides).'
          },
          {
            title: 'Maintain a Healthy Weight',
            text: 'Losing even modest excess belly weight reduces diabetes risk.'
          },
          {
            title: 'Drink Water, Avoid Tobacco & Alcohol',
            text: 'Choose clean water as your main drink. Quit smoking, chewing tobacco, and alcohol.'
          },
          {
            title: 'Get Regular Check-Ups',
            text: 'Periodic blood sugar testing catches prediabetes or diabetes early, before complications start.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'No vaccine prevents Type 2 Diabetes',
        intro: 'Important clarification about vaccines and diabetes:',
        points: [
          {
            title: 'No Vaccine for Diabetes',
            text: 'Currently, there is NO vaccine that prevents or cures Type 2 Diabetes Mellitus.'
          },
          {
            title: 'Recommended Preventive Vaccines (Verified Guidance)',
            text: 'Because diabetes can lower immunity against certain infections, doctors often advise staying up to date on routine adult vaccines such as Influenza (flu), Pneumococcal, Hepatitis B, and Tetanus as recommended by your healthcare provider.'
          }
        ]
      },
      treatment: {
        intro: 'Treatment focuses on keeping blood sugar, blood pressure, and cholesterol safely controlled to protect the heart, kidneys, eyes, and nerves:',
        points: [
          {
            title: 'Healthy Lifestyle Foundation',
            text: 'Balanced eating, daily physical activity, and healthy weight management remain essential even when taking medicines.'
          },
          {
            title: 'Medicines (Doctor-Selected Classes)',
            text: 'Doctors may prescribe oral or injectable medicines based on individual health needs. Common medicine groups include Biguanides (such as metformin), Sulfonylureas, Meglitinides, DPP-4 inhibitors, SGLT2 inhibitors, GLP-1 receptor agonists, and Insulin when required.'
          },
          {
            title: 'Regular Monitoring',
            text: 'Checking blood sugar and periodic HbA1c helps your doctor adjust care safely. Regular eye, kidney, and foot checks are also important.'
          }
        ],
        safetyNote:
          'This list is for awareness only — NOT a prescription. Never start, stop, or share diabetes medicines without a qualified doctor’s advice.'
      }
    },
    references: [
      'Supplied NSS Reference: Diabetes.pdf (Type 2 Diabetes Mellitus overview)',
      'World Health Organization (WHO) — Diabetes Fact Sheet & Diagnostic Criteria',
      'Indian Council of Medical Research (ICMR) — Guidelines for Management of Type 2 Diabetes'
    ]
  },

  hi: {
    name: 'टाइप 2 मधुमेह (डायबिटीज / शुगर)',
    shortIntro: 'एक लंबे समय तक रहने वाली बीमारी जिसमें खून में शुगर बढ़ जाती है; सही खानपान और डॉक्टर के इलाज से इसे नियंत्रित रखा जा सकता है।',
    definition:
      'टाइप 2 डायबिटीज (मधुमेह) एक ऐसी बीमारी है जिसमें खून में शुगर (ग्लूकोज़) की मात्रा सामान्य से ज़्यादा रहती है। सामान्य स्थिति में “इंसुलिन” नामक हार्मोन शुगर को शरीर की कोशिकाओं में पहुँचाकर ऊर्जा बनाता है। टाइप 2 डायबिटीज में शरीर इंसुलिन का सही उपयोग नहीं कर पाता (इंसुलिन रेजिस्टेंस) और धीरे-धीरे पैंक्रियाज पर्याप्त इंसुलिन बनाना भी कम कर देता है, जिससे खून में शुगर लगातार बढ़ी रहती है।',
    keyFact:
      'अभी टाइप 2 डायबिटीज को हमेशा के लिए जड़ से खत्म करने वाला कोई एक निश्चित इलाज नहीं है, लेकिन संतुलित भोजन, नियमित व्यायाम, जाँच और डॉक्टर की सलाह से दवाइयों द्वारा इसे अच्छी तरह नियंत्रित किया जा सकता है। कुछ लोगों में जीवनशैली बदलने से शुगर सामान्य स्तर (रिमिशन) पर भी आ सकती है।',
    emergencyWarning:
      'यदि डायबिटीज के मरीज को बहुत ज़्यादा नींद आना, भ्रम, लगातार उल्टी, पेट दर्द, तेज़ व गहरी साँस चलना, मुँह से फलों जैसी गंध आना, अत्यधिक कमज़ोरी, या शुगर बहुत कम होने के लक्षण (काँपना, पसीना आना, चक्कर, बेहोशी) दिखें तो तुरंत अस्पताल ले जाएँ।',
    guidelineNote:
      'अद्यतन दिशा-निर्देश नोट: संदर्भ PDF में HbA1c “6.4% से अधिक” लिखा है — WHO, ADA और ICMR के अनुसार डायबिटीज की सीमा HbA1c ≥ 6.5% है। प्री-डायबिटीज के लिए फास्टिंग शुगर ICMR/ADA में 100–125 mg/dL और WHO में 110–125 mg/dL मानी जाती है। PDF में OGTT टेस्ट की सीमा नहीं दी गई थी — 2 घंटे बाद ≥ 200 mg/dL को डायबिटीज माना जाता है। रैंडम शुगर ≥ 200 mg/dL तब डायबिटीज दर्शाती है जब स्पष्ट लक्षण भी मौजूद हों।',
    sections: {
      causes: {
        intro: 'टाइप 2 डायबिटीज शरीर की कार्यप्रणाली, परिवार के इतिहास और जीवनशैली के कारण होती है:',
        points: [
          {
            title: 'इंसुलिन रेजिस्टेंस',
            text: 'शरीर की कोशिकाएँ इंसुलिन पर ठीक से प्रतिक्रिया नहीं करतीं, जिससे शुगर खून में जमा होने लगती है।'
          },
          {
            title: 'पारिवारिक इतिहास',
            text: 'माता-पिता या करीबी रिश्तेदारों को डायबिटीज होने पर जोखिम बढ़ जाता है।'
          },
          {
            title: 'बढ़ा हुआ वज़न (खासकर पेट की चर्बी)',
            text: 'पेट के आसपास अतिरिक्त चर्बी होने से इंसुलिन का असर कम हो जाता है।'
          },
          {
            title: 'शारीरिक गतिविधि की कमी',
            text: 'रोज़ टहलने या व्यायाम न करने से शुगर का स्तर बढ़ सकता है।'
          },
          {
            title: 'असंतुलित खानपान',
            text: 'अधिक मैदा, मीठे पेय, मिठाई और बिना रेशे वाले भोजन का अधिक सेवन खतरा बढ़ाता है।'
          },
          {
            title: 'उम्र और अन्य समस्याएँ',
            text: 'बढ़ती उम्र, हाई ब्लड प्रेशर, बढ़ा हुआ कोलेस्ट्रॉल/ट्राइग्लिसराइड और तंबाकू-शराब से भी जोखिम बढ़ता है।'
          }
        ]
      },
      symptoms: {
        intro: 'लक्षण धीरे-धीरे दिखते हैं। कई लोगों को शुरुआत में कोई स्पष्ट लक्षण महसूस नहीं होते, इसलिए समय पर जाँच ज़रूरी है:',
        points: [
          { title: 'बहुत प्यास लगना (Polydipsia)', text: 'बार-बार और अधिक प्यास लगना।' },
          { title: 'बार-बार पेशाब आना (Polyuria)', text: 'खासकर रात में भी बार-बार पेशाब के लिए उठना।' },
          { title: 'ज़्यादा भूख लगना (Polyphagia)', text: 'खाना खाने के बाद भी जल्दी भूख लगना।' },
          { title: 'लगातार थकान', text: 'कमज़ोरी और ऊर्जा की कमी महसूस होना।' },
          { title: 'धुँधला दिखना', text: 'आँखों की रोशनी में अस्थायी या लगातार धुँधलापन।' },
          { title: 'घाव धीरे भरना', text: 'छोटी चोट या पैर के घाव भरने में अधिक समय लगना।' },
          { title: 'बार-बार संक्रमण होना', text: 'त्वचा, मसूड़ों या पेशाब में बार-बार इंफेक्शन होना।' }
        ]
      },
      diagnosis: {
        intro: 'सरल खून की जाँच से डायबिटीज और प्री-डायबिटीज का पता जल्दी चल सकता है। गंभीर लक्षण न होने पर डॉक्टर दूसरी बार भी जाँच कराकर पुष्टि करते हैं:',
        points: [
          {
            title: 'फास्टिंग ब्लड शुगर (खाली पेट जाँच)',
            text: '8–12 घंटे कुछ खाए बिना (सिर्फ पानी पीकर) की जाने वाली जाँच।'
          },
          {
            title: 'रैंडम ब्लड शुगर',
            text: 'दिन के किसी भी समय की जा सकती है। लक्षणों के साथ 200 mg/dL या अधिक होना डायबिटीज का संकेत है।'
          },
          {
            title: 'ग्लूकोज़ टॉलरेंस टेस्ट (OGTT)',
            text: '75 ग्राम ग्लूकोज़ का घोल पीने से पहले और 2 घंटे बाद शुगर मापी जाती है।'
          },
          {
            title: 'HbA1c टेस्ट',
            text: 'पिछले 2 से 3 महीनों के औसत ब्लड शुगर स्तर की जानकारी देता है।'
          }
        ],
        table: {
          headers: ['जाँच का नाम', 'सामान्य', 'प्री-डायबिटीज', 'डायबिटीज'],
          rows: [
            ['फास्टिंग ब्लड शुगर', '100 mg/dL से कम', '100–125 mg/dL (WHO: 110–125)', '126 mg/dL या अधिक'],
            ['HbA1c (2–3 माह औसत)', '5.7% से कम', '5.7% – 6.4%', '6.5% या अधिक'],
            ['2 घंटे OGTT', '140 mg/dL से कम', '140–199 mg/dL', '200 mg/dL या अधिक'],
            ['रैंडम ब्लड शुगर', '140 mg/dL से कम*', '140–199 mg/dL*', '200 mg/dL या अधिक (लक्षणों सहित)']
          ]
        }
      },
      prevention: {
        intro: 'सही आदतों से टाइप 2 डायबिटीज से बचाव या इसमें देरी की जा सकती है:',
        points: [
          {
            title: 'रेशेदार और संतुलित भोजन',
            text: 'सब्ज़ियाँ, साबुत अनाज (ज्वार, बाजरा, रागी, गेहूँ, ओट्स), दालें और मौसमी फल संतुलित मात्रा में खाएँ।'
          },
          {
            title: 'चीनी, मैदा और खराब वसा कम करें',
            text: 'मिठाइयाँ, मीठे पेय, तला-भुना खाना और ट्रांस/सैचुरेटेड फैट कम करें। हाई BP होने पर अतिरिक्त नमक से बचें।'
          },
          {
            title: 'नियमित शारीरिक गतिविधि',
            text: 'रोज़ तेज़ चलें या व्यायाम करें। इससे इंसुलिन बेहतर काम करता है और वज़न व कोलेस्ट्रॉल नियंत्रित रहता है।'
          },
          {
            title: 'स्वस्थ वज़न बनाए रखें',
            text: 'पेट की अतिरिक्त चर्बी कम करने से डायबिटीज का खतरा घटता है।'
          },
          {
            title: 'पानी पिएँ, तंबाकू व शराब छोड़ें',
            text: 'प्यास लगने पर साफ पानी पिएँ। धूम्रपान, गुटखा/तंबाकू और शराब से दूर रहें।'
          },
          {
            title: 'नियमित जाँच कराएँ',
            text: 'समय-समय पर ब्लड शुगर की जाँच से बीमारी को शुरुआती चरण में पकड़ा जा सकता है।'
          }
        ]
      },
      vaccination: {
        statusBadge: 'टाइप 2 डायबिटीज रोकने के लिए कोई टीका नहीं है',
        intro: 'टीकाकरण और डायबिटीज से जुड़ी ज़रूरी जानकारी:',
        points: [
          {
            title: 'डायबिटीज का कोई टीका नहीं',
            text: 'वर्तमान में टाइप 2 डायबिटीज को रोकने या ठीक करने वाला कोई भी टीका (वैक्सीन) उपलब्ध नहीं है।'
          },
          {
            title: 'बचाव के लिए सहायक टीके (सत्यापित जानकारी)',
            text: 'डायबिटीज के मरीजों में कुछ संक्रमणों का खतरा बढ़ सकता है। इसलिए डॉक्टर की सलाह से इन्फ्लुएंजा (फ्लू), न्यूमोकोकल, हेपेटाइटिस-B और टिटनेस जैसे सामान्य सुरक्षा टीके लगवाए जा सकते हैं।'
          }
        ]
      },
      treatment: {
        intro: 'इलाज का उद्देश्य शुगर, ब्लड प्रेशर और कोलेस्ट्रॉल को सुरक्षित रखना है ताकि दिल, किडनी, आँखें और नसें सुरक्षित रहें:',
        points: [
          {
            title: 'स्वस्थ जीवनशैली सबसे ज़रूरी',
            text: 'दवाइयों के साथ भी संतुलित आहार, रोज़ की गतिविधि और वज़न नियंत्रण जारी रखना ज़रूरी है।'
          },
          {
            title: 'डॉक्टर द्वारा दी जाने वाली दवाइयों के समूह',
            text: 'जरूरत के अनुसार डॉक्टर गोलियाँ या इंजेक्शन लिखते हैं। प्रमुख समूह हैं: बाइगुआनाइड्स (जैसे मेटफॉर्मिन), सल्फोनिलयूरिया, मेग्लिटिनाइड्स, DPP-4 इन्हिबिटर, SGLT2 इन्हिबिटर, GLP-1 रिसेप्टर एगोनिस्ट और जरूरत पड़ने पर इंसुलिन।'
          },
          {
            title: 'नियमित निगरानी',
            text: 'ब्लड शुगर और HbA1c की समय-समय पर जाँच कराएँ। आँख, किडनी और पैरों की नियमित देखभाल भी जरूरी है।'
          }
        ],
        safetyNote:
          'यह जानकारी केवल जागरूकता के लिए है, किसी मरीज का नुस्खा नहीं। डॉक्टर की सलाह के बिना कोई दवा शुरू, बंद या किसी और के साथ साझा न करें।'
      }
    },
    references: [
      'दिया गया एनएसएस संदर्भ: Diabetes.pdf (टाइप 2 डायबिटीज ओवरव्यू)',
      'विश्व स्वास्थ्य संगठन (WHO) — डायबिटीज फैक्ट शीट व निदान मानक',
      'भारतीय आयुर्विज्ञान अनुसंधान परिषद (ICMR) — टाइप 2 डायबिटीज दिशानिर्देश'
    ]
  },

  mr: {
    name: 'टाइप 2 मधुमेह (डायबिटीज / साखर)',
    shortIntro: 'दीर्घकाळ राहणारा आजार ज्यात रक्तातील साखर वाढते; योग्य आहार, व्यायाम आणि डॉक्टरांच्या उपचारांनी तो नियंत्रणात ठेवता येतो.',
    definition:
      'टाइप 2 मधुमेह हा दीर्घकालीन आजार असून त्यात रक्तातील साखरेचे (ग्लुकोज) प्रमाण वाढते. सामान्यतः “इन्सुलिन” हे हार्मोन साखरेला पेशींमध्ये नेऊन ऊर्जा तयार करण्यास मदत करते. टाइप 2 मधुमेहात शरीर इन्सुलिनचा नीट वापर करत नाही (इन्सुलिन रेझिस्टन्स) आणि हळूहळू स्वादुपिंड (पॅन्क्रियाज) पुरेसे इन्सुलिन तयार करू शकत नाही. त्यामुळे रक्तात साखर सातत्याने जास्त राहते.',
    keyFact:
      'टाइप 2 मधुमेह कायमचा बरा करणारा निश्चित इलाज सध्या उपलब्ध नाही; पण संतुलित आहार, नियमित व्यायाम, तपासण्या आणि डॉक्टरांच्या मार्गदर्शनाखालील औषधांनी तो उत्तम नियंत्रणात राहतो. काही जणांमध्ये जीवनशैलीत बदलामुळे साखर सामान्य पातळीवर (रिमिशन) येऊ शकते.',
    emergencyWarning:
      'मधुमेहाच्या रुग्णाला खूप गुंगी येणे, गोंधळ, सतत उलट्या, पोटदुखी, जलद व खोल श्वास लागणे, तोंडाला फळांसारखा वास येणे, तीव्र अशक्तपणा, किंवा साखर खूप कमी झाल्याची लक्षणे (थकवा, घाम फुटणे, थरकाप, चक्कर, बेशुद्ध होणे) दिसल्यास त्वरित रुग्णालयात न्या.',
    guidelineNote:
      'अद्ययावत मार्गदर्शक नोंद: दिलेल्या PDF मध्ये HbA1c “6.4% पेक्षा जास्त” असे लिहिले आहे — WHO, ADA आणि ICMR नुसार मधुमेहाची सीमा HbA1c ≥ 6.5% आहे. प्री-डायबिटीजसाठी उपाशीपोटी साखर ICMR/ADA नुसार 100–125 mg/dL तर WHO नुसार 110–125 mg/dL आहे. PDF मध्ये OGTT ची मर्यादा दिलेली नव्हती — 2 तासांनी ≥ 200 mg/dL म्हणजे मधुमेह मानला जातो. रँडम साखर ≥ 200 mg/dL ही स्पष्ट लक्षणांसह असल्यास मधुमेह दर्शवते.',
    sections: {
      causes: {
        intro: 'टाइप 2 मधुमेह अनुवंशिकता, शरीराची स्थिती आणि दैनंदिन जीवनशैलीच्या एकत्रित कारणांमुळे होतो:',
        points: [
          {
            title: 'इन्सुलिन रेझिस्टन्स',
            text: 'शरीराच्या पेशी इन्सुलिनला नीट प्रतिसाद देत नाहीत, त्यामुळे साखर रक्तातच साचते.'
          },
          {
            title: 'कौटुंबिक इतिहास (अनुवंशिकता)',
            text: 'आई-वडील किंवा जवळच्या नातेवाईकांना मधुमेह असल्यास धोका वाढतो.'
          },
          {
            title: 'जास्त वजन (विशेषतः पोटावरील चरबी)',
            text: 'पोटाभोवती अतिरिक्त चरबी असल्यास इन्सुलिनची कार्यक्षमता कमी होते.'
          },
          {
            title: 'शारीरिक हालचालींचा अभाव',
            text: 'नियमित चालणे किंवा व्यायाम न केल्यास साखर वाढण्याचा धोका असतो.'
          },
          {
            title: 'अयोग्य आहार',
            text: 'मैदा, गोड पदार्थ, साखरेची पेये आणि तंतूमय पदार्थ कमी असलेला आहार धोका वाढवतो.'
          },
          {
            title: 'वय व इतर आजार',
            text: 'वाढते वय, उच्च रक्तदाब, वाढलेले कोलेस्ट्रॉल/ट्रायग्लिसराइड्स आणि तंबाखू-मद्यपान यामुळेही धोका वाढतो.'
          }
        ]
      },
      symptoms: {
        intro: 'लक्षणे हळूहळू दिसतात. काहींना सुरुवातीला कोणतेही स्पष्ट लक्षण जाणवत नाही, त्यामुळे नियमित तपासणी महत्त्वाची आहे:',
        points: [
          { title: 'जास्त तहान लागणे (Polydipsia)', text: 'वारंवार आणि अधिक तहान लागणे.' },
          { title: 'वारंवार लघवी होणे (Polyuria)', text: 'दिवसा व रात्रीही वारंवार लघवीला जावे लागणे.' },
          { title: 'जास्त भूक लागणे (Polyphagia)', text: 'जेवल्यानंतरही लवकर भूक लागणे.' },
          { title: 'सतत थकवा येणे', text: 'अशक्तपणा आणि ऊर्जा कमी वाटणे.' },
          { title: 'धूसर दिसणे', text: 'दृष्टी तात्पुरती किंवा सतत अस्पष्ट होणे.' },
          { title: 'जखमा उशिरा बऱ्या होणे', text: 'लहान जखम किंवा पायावरील फोड बरे होण्यास जास्त वेळ लागतो.' },
          { title: 'वारंवार संसर्ग होणे', text: 'त्वचा, हिरड्या किंवा लघवीचे वारंवार इन्फेक्शन होणे.' }
        ]
      },
      diagnosis: {
        intro: 'साध्या रक्ततपासण्यांनी मधुमेह किंवा प्री-डायबिटीज लवकर ओळखता येतो. तीव्र लक्षणे नसल्यास डॉक्टर दुसऱ्या दिवशी पुन्हा तपासणी करून खात्री करतात:',
        points: [
          {
            title: 'फास्टिंग ब्लड शुगर (उपाशीपोटी तपासणी)',
            text: '8–12 तास काही न खाता (फक्त पाणी पिऊन) केलेली रक्तातील साखरेची तपासणी.'
          },
          {
            title: 'रँडम ब्लड शुगर',
            text: 'दिवसा कधीही करता येते. लक्षणांसह 200 mg/dL किंवा अधिक असल्यास मधुमेह सूचित होतो.'
          },
          {
            title: 'ओरल ग्लुकोज टॉलरन्स टेस्ट (OGTT)',
            text: '75 ग्रॅम ग्लुकोजचे द्रावण पिण्यापूर्वी आणि 2 तासांनी साखर मोजली जाते.'
          },
          {
            title: 'HbA1c तपासणी',
            text: 'मागील 2 ते 3 महिन्यांतील रक्तातील साखरेची सरासरी दर्शवते.'
          }
        ],
        table: {
          headers: ['तपासणी', 'सामान्य', 'प्री-डायबिटीज', 'मधुमेह'],
          rows: [
            ['फास्टिंग ब्लड शुगर', '100 mg/dL पेक्षा कमी', '100–125 mg/dL (WHO: 110–125)', '126 mg/dL किंवा जास्त'],
            ['HbA1c (2–3 महिने सरासरी)', '5.7% पेक्षा कमी', '5.7% – 6.4%', '6.5% किंवा जास्त'],
            ['2 तास OGTT', '140 mg/dL पेक्षा कमी', '140–199 mg/dL', '200 mg/dL किंवा जास्त'],
            ['रँडम ब्लड शुगर', '140 mg/dL पेक्षा कमी*', '140–199 mg/dL*', '200 mg/dL किंवा जास्त (लक्षणांसह)']
          ]
        }
      },
      prevention: {
        intro: 'चांगल्या सवयींमुळे टाइप 2 मधुमेह टाळता येतो किंवा लांबवता येतो:',
        points: [
          {
            title: 'तंतूमय व संतुलित आहार',
            text: 'भाज्या, संपूर्ण धान्ये (ज्वारी, बाजरी, नाचणी, गहू, ओट्स), डाळी आणि ताजी फळे योग्य प्रमाणात घ्या.'
          },
          {
            title: 'साखर आणि अयोग्य स्निग्ध पदार्थ कमी करा',
            text: 'गोड पेये, मिठाई, मैदा, तळलेले अन्न आणि सॅच्युरेटेड/ट्रान्स फॅट टाळा. उच्च रक्तदाब असल्यास मीठ कमी घ्या.'
          },
          {
            title: 'नियमित शारीरिक व्यायाम',
            text: 'दररोज झपझप चाला किंवा व्यायाम करा. यामुळे इन्सुलिन चांगले काम करते व वजन आणि ट्रायग्लिसराइड्स नियंत्रित राहतात.'
          },
          {
            title: 'योग्य वजन राखा',
            text: 'पोटावरील अतिरिक्त वजन कमी केल्याने मधुमेहाचा धोका घटतो.'
          },
          {
            title: 'पाणी प्या, तंबाखू व मद्यपान टाळा',
            text: 'मुख्य पेय म्हणून स्वच्छ पाणी प्या. धूम्रपान, तंबाखू आणि दारू पूर्णपणे सोडा.'
          },
          {
            title: 'नियमित तपासणी करा',
            text: 'वेळोवेळी साखरेची तपासणी केल्यास आजार सुरुवातीलाच ओळखता येतो.'
          }
        ]
      },
      vaccination: {
        statusBadge: 'टाइप 2 मधुमेहावर कोणतीही लस नाही',
        intro: 'लसीकरण आणि मधुमेहाबाबत महत्त्वाची माहिती:',
        points: [
          {
            title: 'मधुमेह टाळण्यासाठी लस नाही',
            text: 'सध्या टाइप 2 मधुमेह रोखण्यासाठी किंवा बरा करण्यासाठी कोणतीही लस उपलब्ध नाही.'
          },
          {
            title: 'संसर्गापासून बचावासाठी पूरक लसी (पडताळलेली माहिती)',
            text: 'मधुमेह असलेल्या व्यक्तींमध्ये काही संसर्गाचा धोका अधिक असू शकतो. म्हणून डॉक्टरांच्या सल्ल्याने फ्लू (इन्फ्लुएंझा), न्यूमोकोकल, हेपॅटायटीस-B आणि टिटॅनस यांसारख्या नियमित लसी घेण्याचा सल्ला दिला जातो.'
          }
        ]
      },
      treatment: {
        intro: 'उपचाराचा उद्देश हृदय, मूत्रपिंड, डोळे आणि नसा यांचे संरक्षण करण्यासाठी साखर, रक्तदाब आणि कोलेस्ट्रॉल नियंत्रणात ठेवणे हा असतो:',
        points: [
          {
            title: 'निरोगी जीवनशैली हा पाया',
            text: 'औषधे घेत असतानाही संतुलित आहार, रोजचा व्यायाम आणि वजन नियंत्रण अत्यंत आवश्यक आहे.'
          },
          {
            title: 'डॉक्टरांकडून दिली जाणारी औषधांचे गट',
            text: 'गरजेनुसार डॉक्टर गोळ्या किंवा इंजेक्शन देतात. सामान्य गट: बायगुआनाइड्स (उदा. मेटफॉर्मिन), सल्फोनिलयुरिया, मेग्लिटिनाइड्स, DPP-4 इन्हिबिटर्स, SGLT2 इन्हिबिटर्स, GLP-1 रिसेप्टर अ‍ॅगोनिस्ट्स आणि आवश्यकतेनुसार इन्सुलिन.'
          },
          {
            title: 'नियमित देखरेख',
            text: 'वेळोवेळी ब्लड शुगर आणि HbA1c तपासा. डोळे, किडनी व पायांची नियमित तपासणीही गरजेची आहे.'
          }
        ],
        safetyNote:
          'ही यादी फक्त माहितीसाठी आहे — वैद्यकीय प्रिस्क्रिप्शन नाही. डॉक्टरांच्या सल्ल्याशिवाय कोणतेही औषध सुरू, बंद किंवा बदलू नका.'
      }
    },
    references: [
      'दिलेला एनएसएस संदर्भ: Diabetes.pdf (टाइप 2 मधुमेह माहिती)',
      'जागतिक आरोग्य संघटना (WHO) — मधुमेह फॅक्ट शीट व निदान मानके',
      'भारतीय वैद्यकीय संशोधन परिषद (ICMR) — टाइप 2 मधुमेह मार्गदर्शक तत्त्वे'
    ]
  }
};
