'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, BookOpen, Target, Clock, CheckCircle, Calculator } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import EnhancedInteractivePractice from '@/components/EnhancedInteractivePractice'
import UAEHandsOnActivity from '@/components/UAEHandsOnActivity'
import SpecializedMathTools from '@/components/SpecializedMathTools'
import MathExpressionWorkspace from '@/components/MathExpressionWorkspace'
import StepByStepExpressionBuilder from '@/components/StepByStepExpressionBuilder'
import GeometryTools from '@/components/GeometryTools'
import GeometryToolsSimple from '@/components/GeometryToolsSimple'
import DataAnalysisTools from '@/components/DataAnalysisTools'
import DataAnalysisToolsSimple from '@/components/DataAnalysisToolsSimple'
import { uaeHandsOnActivities } from '@/data/uaeHandsOnActivities'

interface Lesson {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  duration: number
  objectives: Array<{
    id: string
    objectiveEn: string
    objectiveAr: string
    order: number
  }>
  concepts: Array<{
    id: string
    titleEn: string
    titleAr: string
    definitionEn: string
    definitionAr: string
    exampleEn: string
    exampleAr: string
    uaeExampleEn: string
    uaeExampleAr: string
    order: number
  }>
}

// Database-driven practice questions - Auto-generated on 2025-07-31T10:25:32.882Z
const getPracticeQuestions = (conceptTitle: string) => {
  const questionsMap: Record<string, any[]> = {
  "Integers": [
    {
      "id": "cmdqxn44j000lw7lltj8zqhdv",
      "type": "multiple_choice",
      "questionEn": "Which of the following is NOT an integer?",
      "questionAr": "أي مما يلي ليس عددًا صحيحًا؟",
      "correctAnswer": "C",
      "explanationEn": "Integers are whole numbers without fractions or decimals. 3.5 has a decimal part, so it is not an integer.",
      "explanationAr": "الأعداد الصحيحة هي أعداد صحيحة بدون كسور أو أجزاء عشرية. 3.5 به جزء عشري، لذا ليس عددًا صحيحًا.",
      "difficulty": "easy",
      "uaeContextEn": "In UAE, temperature can show integers. Dubai might have 35°C (positive integer) while mountainous areas like Jebel Jais might show -2°C (negative integer) in winter.",
      "uaeContextAr": "في الإمارات، يمكن أن تظهر درجة الحرارة أعدادًا صحيحة. قد تكون دبي 35°م (عدد صحيح موجب) بينما قد تظهر المناطق الجبلية مثل جبل جيس -2°م (عدد صحيح سالب) في الشتاء.",
      "options": [
        {
          "id": "cmdqxn49m000xw7lla1v43qet",
          "textEn": "D) 15",
          "textAr": "د) 15",
          "correct": false
        },
        {
          "id": "cmdqxn49l000uw7llz3qvnt4q",
          "textEn": "A) -7",
          "textAr": "أ) -7",
          "correct": false
        },
        {
          "id": "cmdqxn49l000sw7ll1mh87k7z",
          "textEn": "B) 0",
          "textAr": "ب) 0",
          "correct": false
        },
        {
          "id": "cmdqxn49m000yw7llrawwqsga",
          "textEn": "C) 3.5",
          "textAr": "ج) 3.5",
          "correct": true
        }
      ]
    },
    {
      "id": "cmdqxn44j000pw7llocj8c9p1",
      "type": "true_false",
      "questionEn": "Zero is considered an integer.",
      "questionAr": "الصفر يعتبر عددًا صحيحًا.",
      "correctAnswer": "true",
      "explanationEn": "Zero is indeed an integer. It is a whole number that is neither positive nor negative.",
      "explanationAr": "الصفر هو بالفعل عدد صحيح. هو عدد صحيح ليس موجبًا ولا سالبًا.",
      "difficulty": "easy",
      "uaeContextEn": "In UAE, temperature can show integers. Dubai might have 35°C (positive integer) while mountainous areas like Jebel Jais might show -2°C (negative integer) in winter.",
      "uaeContextAr": "في الإمارات، يمكن أن تظهر درجة الحرارة أعدادًا صحيحة. قد تكون دبي 35°م (عدد صحيح موجب) بينما قد تظهر المناطق الجبلية مثل جبل جيس -2°م (عدد صحيح سالب) في الشتاء."
    }
  ],
  "Adding Integers": [
    {
      "id": "cmdqxn68a001jw7ll50p9quqx",
      "type": "numerical_answer",
      "questionEn": "Calculate: -8 + 15 = ?",
      "questionAr": "احسب: -8 + 15 = ؟",
      "correctAnswer": "7",
      "explanationEn": "When adding integers with different signs, subtract the smaller absolute value from the larger one and keep the sign of the larger number. 15 - 8 = 7, and since 15 is larger and positive, the answer is 7.",
      "explanationAr": "عند جمع الأعداد الصحيحة بإشارات مختلفة، اطرح القيمة المطلقة الأصغر من الأكبر واحتفظ بإشارة العدد الأكبر. 15 - 8 = 7، وبما أن 15 أكبر وموجب، الإجابة هي 7.",
      "uaeContextEn": "A Dubai mall visitor has AED 50, spends AED 30 on lunch, then receives AED 20 as gift: 50 + (-30) + 20 = 40. The visitor ends with AED 40.",
      "uaeContextAr": "زائر لمركز تجاري في دبي لديه 40 درهم إماراتي، ينفق 30 درهمًا على الغداء، ثم يستلم 20 درهمًا كهدايا: 50 + (-30) + 20 = 40. ينتهي الزائر بـ 40 درهمًا."
    },
    {
      "id": "step_by_step_integers_1",
      "type": "step_by_step",
      "questionEn": "Ahmed visits Dubai Mall. He starts with AED 100, spends AED 45 on lunch, then receives AED 25 as a gift from his aunt. How much money does he have now?",
      "questionAr": "يزور أحمد مركز دبي التجاري. يبدأ بـ 100 درهم إماراتي، ينفق 45 درهمًا على الغداء، ثم يستلم 25 درهمًا كهدية من عمته. كم من المال لديه الآن؟",
      "correctAnswer": "80",
      "explanationEn": "Starting with AED 100, subtract AED 45 spent: 100 + (-45) = 55. Then add AED 25 received: 55 + 25 = 80. Ahmed has AED 80 remaining.",
      "explanationAr": "البدء بـ 100 درهم، طرح 45 درهمًا منفقة: 100 + (-45) = 55. ثم إضافة 25 درهمًا مستلمة: 55 + 25 = 80. لدى أحمد 80 درهمًا متبقية.",
      "difficulty": "medium",
      "uaeContextEn": "This is a real-world scenario that UAE students encounter when shopping at malls like Dubai Mall or Mall of the Emirates.",
      "uaeContextAr": "هذا سيناريو واقعي يواجهه الطلاب الإماراتيون عند التسوق في المراكز التجارية مثل مركز دبي التجاري أو مركز الإمارات.",
      "steps": [
        {
          "step": 1,
          "instructionEn": "What operation represents spending AED 45?",
          "instructionAr": "ما العملية التي تمثل إنفاق 45 درهمًا؟",
          "hintEn": "Think: spending money means subtracting or adding a negative number",
          "hintAr": "فكر: إنفاق المال يعني الطرح أو إضافة عدد سالب",
          "answer": "-45"
        },
        {
          "step": 2,
          "instructionEn": "Calculate: 100 + (-45) = ?",
          "instructionAr": "احسب: 100 + (-45) = ؟",
          "hintEn": "Add the numbers and keep the sign of the larger number",
          "hintAr": "اجمع الأرقام واحتفظ بإشارة العدد الأكبر",
          "answer": "55"
        },
        {
          "step": 3,
          "instructionEn": "Now add the gift money: 55 + 25 = ?",
          "instructionAr": "الآن أضف مال الهدية: 55 + 25 = ؟",
          "hintEn": "Both numbers are positive, so just add them",
          "hintAr": "كلا الرقمين موجبان، لذا فقط اجمعهما",
          "answer": "80"
        }
      ]
    }
  ],
  "Proper Fractions": [
    {
      "id": "cmdqxn6xq002bw7ll3zcrmv0i",
      "type": "multiple_choice",
      "questionEn": "Which fraction represents 3 parts out of 8 equal parts?",
      "questionAr": "أي كسر يمثل 3 أجزاء من 8 أجزاء متساوية؟",
      "correctAnswer": "B",
      "explanationEn": "3 parts out of 8 equal parts is represented as the fraction 3/8.",
      "explanationAr": "3 أجزاء من 8 أجزاء متساوية تمثل بالكسر 3/8.",
      "difficulty": "easy",
      "uaeContextEn": "In a traditional Emirati majlis, if 3 out of 4 cushions are occupied by guests, we represent this as the fraction 3/4.",
      "uaeContextAr": "في المجلس الإماراتي التقليدي، إذا كانت 3 من 4 وسائد مشغولة بالضيوف، نعبّر عن هذا بالكسر 3/4.",
      "options": [
        {
          "id": "cmdqxn70t002ew7llgjwznh4u",
          "textEn": "B) 3/8",
          "textAr": "ب) 3/8",
          "correct": true
        },
        {
          "id": "cmdqxn70t002gw7ll98dnxwi5",
          "textEn": "A) 8/3",
          "textAr": "أ) 8/3",
          "correct": false
        },
        {
          "id": "cmdqxn70t002jw7ll6syndxux",
          "textEn": "D) 3/5",
          "textAr": "د) 3/5",
          "correct": false
        },
        {
          "id": "cmdqxn70t002lw7ll60wmqfx2",
          "textEn": "C) 8/3",
          "textAr": "ج) 8/3",
          "correct": false
        }
      ]
    }
  ],
  "Decimal Place Value": [
    {
      "id": "cmdqxq318000dw75jyqkqn8al",
      "type": "multiple_choice",
      "questionEn": "In the number 4.678, what digit is in the hundredths place?",
      "questionAr": "في العدد 4.678، أي رقم يقع في خانة المئات؟",
      "correctAnswer": "B",
      "explanationEn": "In 4.678, the digits are: 4 (ones), 6 (tenths), 7 (hundredths), 8 (thousandths). So 7 is in the hundredths place.",
      "explanationAr": "في 4.678، الأرقام هي: 4 (آحاد)، 6 (أعشار)، 7 (مئات)، 8 (آلاف). لذا 7 في خانة المئات.",
      "difficulty": "easy",
      "uaeContextEn": "When calculating UAE fuel prices, AED 2.345 per liter means 2 dirhams, 3 tenths (30 fils), 4 hundredths (4 fils), and 5 thousandths (0.5 fils).",
      "uaeContextAr": "عند حساب أسعار الوقود في الإمارات، 2.345 درهم إماراتي للتر يعني 2 درهم، و3 أعشار (30 فلس)، و4 مئات (4 فلس)، و5 آلاف (0.5 فلس).",
      "options": [
        {
          "id": "cmdqxq34w000gw75jaez5vw50",
          "textEn": "B) 7",
          "textAr": "ب) 7",
          "correct": true
        },
        {
          "id": "cmdqxq34w000jw75jweg4yedp",
          "textEn": "A) 6",
          "textAr": "أ) 6",
          "correct": false
        },
        {
          "id": "cmdqxq34w000iw75jwj4xdi0q",
          "textEn": "C) 8",
          "textAr": "ج) 8",
          "correct": false
        },
        {
          "id": "cmdqxq351000lw75jxyicfvzl",
          "textEn": "D) 4",
          "textAr": "د) 4",
          "correct": false
        }
      ]
    }
  ],
  "Understanding Percentages": [
    {
      "id": "cmdqxq3j5000zw75j1a0f1mqw",
      "type": "multiple_choice",
      "questionEn": "What is 35% as a decimal?",
      "questionAr": "ما هو 35% كعدد عشري؟",
      "correctAnswer": "C",
      "explanationEn": "To convert percentage to decimal, divide by 100. 35% = 35/100 = 0.35.",
      "explanationAr": "لتحويل النسبة المئوية إلى عدد عشري، اقسم على 100. 35% = 35/100 = 0.35.",
      "difficulty": "easy",
      "uaeContextEn": "UAE VAT (Value Added Tax) is 5%, meaning for every AED 100 spent, AED 5 goes to tax.",
      "uaeContextAr": "ضريبة القيمة المضافة في الإمارات هي 5%، مما يعني أن كل 100 درهم إماراتي يتم إنفاقها، يذهب 5 دراهم للضريبة.",
      "options": [
        {
          "id": "cmdqxq3mn0013w75jaa4pob83",
          "textEn": "B) 3.5",
          "textAr": "ب) 3.5",
          "correct": false
        },
        {
          "id": "cmdqxq3mn0015w75j8dgc8kg6",
          "textEn": "C) 0.35",
          "textAr": "ج) 0.35",
          "correct": true
        },
        {
          "id": "cmdqxq3mn0017w75jvzn52i9n",
          "textEn": "D) 35",
          "textAr": "د) 35",
          "correct": false
        },
        {
          "id": "cmdqxq3mn0016w75je1t4y9oz",
          "textEn": "A) 0.035",
          "textAr": "أ) 0.035",
          "correct": false
        }
      ]
    },
    {
      "id": "step_by_step_vat_1",
      "type": "step_by_step",
      "questionEn": "Fatima buys a phone in Dubai for AED 2,000. UAE VAT is 5%. Calculate the total amount she needs to pay including VAT.",
      "questionAr": "تشتري فاطمة هاتفًا في دبي بمبلغ 2,000 درهم إماراتي. ضريبة القيمة المضافة في الإمارات هي 5%. احسب المبلغ الإجمالي الذي تحتاج لدفعه شاملًا الضريبة.",
      "correctAnswer": "2100",
      "explanationEn": "VAT amount = 5% of AED 2,000 = 0.05 × 2,000 = AED 100. Total amount = AED 2,000 + AED 100 = AED 2,100.",
      "explanationAr": "مبلغ الضريبة = 5% من 2,000 درهم = 0.05 × 2,000 = 100 درهم. المبلغ الإجمالي = 2,000 درهم + 100 درهم = 2,100 درهم.",
      "difficulty": "medium",
      "uaeContextEn": "VAT calculation is an essential skill for UAE residents. All purchases include 5% VAT except for certain exempt items like education and healthcare.",
      "uaeContextAr": "حساب ضريبة القيمة المضافة مهارة أساسية للمقيمين في الإمارات. جميع المشتريات تشمل ضريبة 5% باستثناء بعض المواد المعفاة مثل التعليم والرعاية الصحية.",
      "steps": [
        {
          "step": 1,
          "instructionEn": "Convert 5% VAT to a decimal",
          "instructionAr": "حول ضريبة القيمة المضافة 5% إلى عدد عشري",
          "hintEn": "Divide the percentage by 100",
          "hintAr": "اقسم النسبة المئوية على 100",
          "answer": "0.05"
        },
        {
          "step": 2,
          "instructionEn": "Calculate the VAT amount: 0.05 × 2,000 = ?",
          "instructionAr": "احسب مبلغ الضريبة: 0.05 × 2,000 = ؟",
          "hintEn": "Multiply the decimal VAT rate by the price",
          "hintAr": "اضرب معدل الضريبة العشري في السعر",
          "answer": "100"
        },
        {
          "step": 3,
          "instructionEn": "Add VAT to the original price: 2,000 + 100 = ?",
          "instructionAr": "أضف الضريبة إلى السعر الأصلي: 2,000 + 100 = ؟",
          "hintEn": "Add the VAT amount to get the total cost",
          "hintAr": "أضف مبلغ الضريبة للحصول على التكلفة الإجمالية",
          "answer": "2100"
        }
      ]
    }
  ],
  "Variables": [
    {
      "id": "cmdqxq46d001rw75jlfm91vez",
      "type": "multiple_choice",
      "questionEn": "In the expression 4x - 7, what is the variable?",
      "questionAr": "في التعبير 4س - 7، ما هو المتغير؟",
      "correctAnswer": "B",
      "explanationEn": "In the expression 4x - 7, x is the variable because it represents an unknown quantity that can change.",
      "explanationAr": "في التعبير 4س - 7، س هو المتغير لأنه يمثل كمية غير معروفة يمكن أن تتغير.",
      "difficulty": "easy",
      "uaeContextEn": "In UAE taxi fares, if the base fare is AED 5 and cost per km is AED 2, the total cost can be expressed as: 5 + 2x, where x is the number of kilometers.",
      "uaeContextAr": "في أجور سيارات الأجرة في الإمارات، إذا كان الأجر الأساسي 5 دراهم والتكلفة لكل كم 2 درهم، يمكن التعبير عن التكلفة الإجمالية كـ: 5 + 2س، حيث س هو عدد الكيلومترات.",
      "options": [
        {
          "id": "cmdqxq49l001ww75jmr95ipvu",
          "textEn": "A) 4",
          "textAr": "أ) 4",
          "correct": false
        },
        {
          "id": "cmdqxq49l001yw75jv8yeyhkh",
          "textEn": "C) 7",
          "textAr": "ج) 7",
          "correct": false
        },
        {
          "id": "cmdqxq49l001zw75jgka0fl1g",
          "textEn": "D) 4x",
          "textAr": "د) 4س",
          "correct": false
        },
        {
          "id": "cmdqxq49l001vw75jyvvtk79o",
          "textEn": "B) x",
          "textAr": "ب) س",
          "correct": true
        }
      ]
    }
  ],
  "One-Step Equations": [
    {
      "id": "cmdqxtggu000dw7ol3zo8bkuj",
      "type": "numerical_answer",
      "questionEn": "Solve for x: x + 8 = 15",
      "questionAr": "حل من أجل س: س + 8 = 15",
      "correctAnswer": "7",
      "explanationEn": "To solve x + 8 = 15, subtract 8 from both sides: x = 15 - 8 = 7.",
      "explanationAr": "لحل س + 8 = 15، اطرح 8 من الطرفين: س = 15 - 8 = 7.",
      "difficulty": "easy",
      "uaeContextEn": "If a Dubai taxi charges AED 3 base fare plus AED 2 per km, and total cost is AED 25, the equation is: 3 + 2x = 25 → 2x = 22 → x = 11 km.",
      "uaeContextAr": "إذا كانت سيارة أجرة في دبي تتطلب 3 دراهم أجر أساسي بالإضافة إلى 2 درهم لكل كم، والتكلفة الإجمالية 25 درهمًا، تكون المعادلة: 3 + 2س = 25 → 2س = 22 → س = 11 كم."
    },
    {
      "id": "step_by_step_taxi_1",
      "type": "step_by_step",
      "questionEn": "A Dubai taxi charges AED 5 base fare plus AED 2 per kilometer. If Mariam paid AED 27 for her trip, how many kilometers did she travel?",
      "questionAr": "سيارة أجرة في دبي تتقاضى 5 دراهم أجر أساسي بالإضافة إلى 2 درهم لكل كيلومتر. إذا دفعت مريم 27 درهمًا لرحلتها، كم كيلومترًا سافرت؟",
      "correctAnswer": "11",
      "explanationEn": "Let x = kilometers traveled. Equation: 5 + 2x = 27. Subtract 5 from both sides: 2x = 22. Divide by 2: x = 11 km.",
      "explanationAr": "ليكن س = الكيلومترات المسافة. المعادلة: 5 + 2س = 27. اطرح 5 من الطرفين: 2س = 22. اقسم على 2: س = 11 كم.",
      "difficulty": "medium",
      "uaeContextEn": "Taxi fare calculation is a practical math skill used daily in UAE cities like Dubai and Abu Dhabi. Understanding linear equations helps in budgeting transportation costs.",
      "uaeContextAr": "حساب أجرة سيارة الأجرة مهارة رياضية عملية تستخدم يوميًا في مدن الإمارات مثل دبي وأبو ظبي. فهم المعادلات الخطية يساعد في ميزانية تكاليف النقل.",
      "steps": [
        {
          "step": 1,
          "instructionEn": "Write the equation for the taxi fare",
          "instructionAr": "اكتب المعادلة لأجرة سيارة الأجرة",
          "hintEn": "Base fare + (cost per km × km) = total cost",
          "hintAr": "الأجر الأساسي + (التكلفة لكل كم × كم) = التكلفة الإجمالية",
          "answer": "5 + 2x = 27"
        },
        {
          "step": 2,
          "instructionEn": "Subtract 5 from both sides to isolate the term with x",
          "instructionAr": "اطرح 5 من الطرفين لعزل الحد الذي يحتوي على س",
          "hintEn": "5 + 2x - 5 = 27 - 5",
          "hintAr": "5 + 2س - 5 = 27 - 5",
          "answer": "2x = 22"
        },
        {
          "step": 3,
          "instructionEn": "Divide both sides by 2 to solve for x",
          "instructionAr": "اقسم الطرفين على 2 لحل من أجل س",
          "hintEn": "2x ÷ 2 = 22 ÷ 2",
          "hintAr": "2س ÷ 2 = 22 ÷ 2",
          "answer": "11"
        }
      ]
    }
  ],
  "Word Problem Strategies": [
    {
      "id": "cmdqxtgwg000nw7olhi8oodda",
      "type": "numerical_answer",
      "questionEn": "A UAE car rental charges AED 100 per day plus AED 0.5 per km. If the total cost for one day is AED 175, how many km were driven?",
      "questionAr": "تأجير سيارات في الإمارات يتقاضى 100 درهم يوميًا بالإضافة إلى 0.5 درهم للكم. إذا كانت التكلفة الإجمالية ليوم واحد 175 درهمًا، كم كم تم قطعها؟",
      "correctAnswer": "150",
      "explanationEn": "Let x = km driven. Equation: 100 + 0.5x = 175 → 0.5x = 75 → x = 150 km.",
      "explanationAr": "ليكن س = الكم المقطوعة. المعادلة: 100 + 0.5س = 175 → 0.5س = 75 → س = 150 كم.",
      "difficulty": "medium",
      "uaeContextEn": "UAE mobile plan: AED 50 monthly fee plus AED 0.2 per minute. Total bill AED 76. Equation: 50 + 0.2x = 76 → x = 130 minutes.",
      "uaeContextAr": "باقة هاتف إماراتية: 50 درهمًا رسوم شهرية بالإضافة إلى 0.2 درهم للدقيقة. الفاتورة الإجمالية 76 درهمًا. المعادلة: 50 + 0.2س = 76 → س = 130 دقيقة."
    }
  ],
  "Types of Angles": [
    {
      "id": "cmdqxthce0017w7olmw7d8mv2",
      "type": "multiple_choice",
      "questionEn": "What type of angle measures exactly 90 degrees?",
      "questionAr": "ما نوع الزاوية التي تقيس بالضبط 90 درجة؟",
      "correctAnswer": "B",
      "explanationEn": "A right angle measures exactly 90 degrees. It forms a perfect corner.",
      "explanationAr": "الزاوية القائمة تقيس بالضبط 90 درجة. تشكل زاوية مثالية.",
      "difficulty": "easy",
      "uaeContextEn": "The Burj Khalifa has many right angles in its structure, while the Sheikh Zayed Grand Mosque features both acute and obtuse angles in its geometric patterns.",
      "uaeContextAr": "برج خليفة لديه العديد من الزوايا القائمة في هيكله، بينما يتميز مسجد الشيخ زايد الكبير بزوايا حادة ومنفرجة في أنماطه الهندسية.",
      "options": [
        {
          "id": "cmdqxthgi001aw7ol80j4wclr",
          "textEn": "B) Right angle",
          "textAr": "ب) زاوية قائمة",
          "correct": true
        },
        {
          "id": "cmdqxthgi001dw7olcdy2lq07",
          "textEn": "C) Obtuse angle",
          "textAr": "ج) زاوية منفرجة",
          "correct": false
        },
        {
          "id": "cmdqxthgn001gw7olfkrsods3",
          "textEn": "D) Straight angle",
          "textAr": "د) زاوية مستقيمة",
          "correct": false
        },
        {
          "id": "cmdqxthgi001cw7ol76cvu7hm",
          "textEn": "A) Acute angle",
          "textAr": "أ) زاوية حادة",
          "correct": false
        }
      ]
    }
  ],
  "Area of Rectangles": [
    {
      "id": "cmdqxtiit0021w7ol0hzc5vv2",
      "type": "numerical_answer",
      "questionEn": "A rectangular garden in Dubai is 12 meters long and 8 meters wide. What is its area?",
      "questionAr": "حديقة مستطيلة في دبي طولها 12 مترًا وعرضها 8 أمتار. ما هي مساحتها؟",
      "correctAnswer": "96",
      "explanationEn": "Area = length × width = 12 × 8 = 96 square meters.",
      "explanationAr": "المساحة = الطول × العرض = 12 × 8 = 96 متر مربع.",
      "difficulty": "easy",
      "uaeContextEn": "A standard UAE parking space is 2.5m wide and 5m long. Area = 2.5 × 5 = 12.5 square meters.",
      "uaeContextAr": "مساحة وقوف سيارات قياسية في الإمارات عرضها 2.5م وطولها 5م. المساحة = 2.5 × 5 = 12.5 متر مربع."
    }
  ],
  "Writing Ratios": [
    {
      "id": "cmdqxtj2r002fw7olevrx3w7c",
      "type": "multiple_choice",
      "questionEn": "In a UAE classroom, there are 15 girls and 10 boys. What is the ratio of girls to boys in simplest form?",
      "questionAr": "في فصل دراسي إماراتي، هناك 15 طالبة و10 طلاب. ما هي نسبة الطالبات إلى الطلاب بأبسط صورة؟",
      "correctAnswer": "C",
      "explanationEn": "The ratio is 15:10. Dividing both numbers by 5 gives 3:2, which is the simplest form.",
      "explanationAr": "النسبة هي 15:10. قسمة كلا الرقمين على 5 يعطي 3:2، وهي أبسط صورة.",
      "difficulty": "easy",
      "uaeContextEn": "In UAE schools, if the ratio of local to expatriate students is 2:3, this means for every 2 local students, there are 3 expatriate students.",
      "uaeContextAr": "في المدارس الإماراتية، إذا كانت نسبة الطلاب المحليين إلى الوافدين هي 2:3، هذا يعني أن لكل طالبين محليين، هناك 3 طلاب وافدين.",
      "options": [
        {
          "id": "cmdqxtj4i002hw7olpc85vu3f",
          "textEn": "B) 10:15",
          "textAr": "ب) 10:15",
          "correct": false
        },
        {
          "id": "cmdqxtj4j002nw7olastwvij3",
          "textEn": "D) 2:3",
          "textAr": "د) 2:3",
          "correct": false
        },
        {
          "id": "cmdqxtj4i002kw7ola5rdzkmt",
          "textEn": "C) 3:2",
          "textAr": "ج) 3:2",
          "correct": true
        },
        {
          "id": "cmdqxtj4i002lw7oluj7bljku",
          "textEn": "A) 15:10",
          "textAr": "أ) 15:10",
          "correct": false
        }
      ]
    }
  ],
  "Bar Graphs": [
    {
      "id": "cmdqxtjug0031w7olotl78x1y",
      "type": "multiple_choice",
      "questionEn": "In a bar graph showing UAE temperatures, if the bar for July reaches 42°C and the bar for January reaches 24°C, what is the difference in temperature?",
      "questionAr": "في مخطط شريطي يعرض درجات الحرارة في الإمارات، إذا كان الشريط لشهر يوليو يصل إلى 42°م والشريط لشهر يناير يصل إلى 24°م، ما هو فرق درجة الحرارة؟",
      "correctAnswer": "C",
      "explanationEn": "Difference = 42°C - 24°C = 18°C. The temperature difference between July and January is 18 degrees.",
      "explanationAr": "الفرق = 42°م - 24°م = 18°م. فرق درجة الحرارة بين يوليو ويناير هو 18 درجة.",
      "difficulty": "easy",
      "uaeContextEn": "Bar graphs are used to show UAE tourism statistics, comparing visitor numbers from different countries each year.",
      "uaeContextAr": "تستخدم المخططات الشريطية لإظهار إحصائيات السياحة في الإمارات، مقارنة أعداد الزوار من دول مختلفة كل عام.",
      "options": [
        {
          "id": "cmdqxtjw70039w7olq90sjwwm",
          "textEn": "D) 66°C",
          "textAr": "د) 66°م",
          "correct": false
        },
        {
          "id": "cmdqxtjw70036w7ol1qqtxjjv",
          "textEn": "A) 24°C",
          "textAr": "أ) 24°م",
          "correct": false
        },
        {
          "id": "cmdqxtjw70034w7oltt75r2my",
          "textEn": "B) 42°C",
          "textAr": "ب) 42°م",
          "correct": false
        },
        {
          "id": "cmdqxtjw70038w7olat1bmffz",
          "textEn": "C) 18°C",
          "textAr": "ج) 18°م",
          "correct": true
        }
      ]
    }
  ],
  "Volume of Rectangular Prisms": [
    {
      "id": "cmdr8lor5000es5r6qprd052o",
      "type": "numerical_answer",
      "questionEn": "A rectangular aquarium in a Dubai hotel is 2m long, 1.5m wide, and 1m high. What is its volume in cubic meters?",
      "questionAr": "حوض مائي مستطيل في فندق بدبي طوله 2م وعرضه 1.5م وارتفاعه 1م. ما هو حجمه بالمتر المكعب؟",
      "correctAnswer": "3",
      "explanationEn": "Volume = length × width × height = 2 × 1.5 × 1 = 3 cubic meters.",
      "explanationAr": "الحجم = الطول × العرض × الارتفاع = 2 × 1.5 × 1 = 3 متر مكعب.",
      "difficulty": "easy",
      "uaeContextEn": "A standard UAE shipping container is 12m long, 2.4m wide, and 2.6m high. Volume = 12 × 2.4 × 2.6 = 74.88 cubic meters.",
      "uaeContextAr": "حاوية شحن قياسية في الإمارات طولها 12م وعرضها 2.4م وارتفاعها 2.6م. الحجم = 12 × 2.4 × 2.6 = 74.88 متر مكعب."
    }
  ],
  "Solving Proportions": [
    {
      "id": "cmdr8lpg50013s5r6ak6sicqg",
      "type": "numerical_answer",
      "questionEn": "A UAE car travels 180 km in 2 hours. Using proportion, how far will it travel in 5 hours at the same speed?",
      "questionAr": "سيارة إماراتية تسافر 180 كم في ساعتين. باستخدام التناسب، كم ستسافر في 5 ساعات بنفس السرعة؟",
      "correctAnswer": "450",
      "explanationEn": "Set up proportion: 180/2 = x/5. Cross-multiply: 180 × 5 = 2 × x → 900 = 2x → x = 450 km.",
      "explanationAr": "أعد التناسب: 180/2 = س/5. اضرب تبادلياً: 180 × 5 = 2 × س → 900 = 2س → س = 450 كم.",
      "difficulty": "easy",
      "uaeContextEn": "In UAE cooking, if a recipe for 4 people requires 2 cups of rice, then for 6 people: 4/2 = 6/x → 4x = 12 → x = 3 cups of rice.",
      "uaeContextAr": "في الطبخ الإماراتي، إذا كانت وصفة لـ 4 أشخاص تتطلب كوبين من الأرز، فـ لـ 6 أشخاص: 4/2 = 6/س → 4س = 12 → س = 3 أكواب من الأرز."
    }
  ],
  "Basic Probability": [
    {
      "id": "cmdr8lq3o001ns5r64u900ctx",
      "type": "multiple_choice",
      "questionEn": "A bag contains 3 red, 5 blue, and 2 green marbles. What is the probability of randomly selecting a blue marble?",
      "questionAr": "كيس يحتوي على 3 حمراء و5 زرقاء و2 خضراء. ما هو احتمال اختيار زرقاء عشوائياً؟",
      "correctAnswer": "C",
      "explanationEn": "Total marbles = 3 + 5 + 2 = 10. Blue marbles = 5. P(blue) = 5 ÷ 10 = 0.5 or 50%.",
      "explanationAr": "إجمالي الكرات = 3 + 5 + 2 = 10. الكرات الزرقاء = 5. اح(زرقاء) = 5 ÷ 10 = 0.5 أو 50%.",
      "difficulty": "easy",
      "uaeContextEn": "In UAE weather forecasting, if it rains on average 15 days per year in Dubai, P(rain on any random day) = 15 ÷ 365 ≈ 0.041 or 4.1%.",
      "uaeContextAr": "في التنبؤات الجوية في الإمارات، إذا أمطرت في المتوسط 15 يوماً في السنة في دبي، اح(المطر في أي يوم عشوائي) = 15 ÷ 365 ≈ 0.041 أو 4.1%.",
      "options": [
        {
          "id": "cmdr8lq7p001ws5r602h4n9lq",
          "textEn": "B) 2/5",
          "textAr": "ب) 2/5",
          "correct": false
        },
        {
          "id": "cmdr8lq7p001xs5r6d0amj4qn",
          "textEn": "D) 3/5",
          "textAr": "د) 3/5",
          "correct": false
        },
        {
          "id": "cmdr8lq7p001vs5r6j2oz287b",
          "textEn": "A) 1/10",
          "textAr": "أ) 1/10",
          "correct": false
        },
        {
          "id": "cmdr8lq7p001us5r6dkaet1yx",
          "textEn": "C) 1/2",
          "textAr": "ج) 1/2",
          "correct": true
        }
      ]
    }
  ],
  "Number Line": [
    {
      "id": "cmdqxn44j000ow7ll66t3pqmf",
      "type": "multiple_choice",
      "questionEn": "On a number line, which number is greater than -3?",
      "questionAr": "على خط الأعداد، أي عدد أكبر من -3؟",
      "correctAnswer": "B",
      "explanationEn": "On a number line, -1 is to the right of -3, making it greater. Numbers increase as you move right.",
      "explanationAr": "على خط الأعداد، -1 على يمين -3، مما يجعله أكبر. الأعداد تزداد كلما تحركت يمينًا.",
      "difficulty": "easy",
      "uaeContextEn": "Think of the number line like the UAE coastline. Moving right (east) towards Oman is positive, moving left (west) towards Saudi Arabia is negative, with Abu Dhabi as zero.",
      "uaeContextAr": "تخيل خط الأعداد مثل ساحل الإمارات. التحرك يمينًا (شرقًا) نحو عمان موجب، والتحرك يسارًا (غربًا) نحو المملكة العربية السعودية سالب، مع أبوظبي كصفر.",
      "options": [
        {
          "id": "cmdqxn49m0011w7llpbadpchl",
          "textEn": "B) -1",
          "textAr": "ب) -1",
          "correct": true
        },
        {
          "id": "cmdqxn49m000zw7llmcwbyl6n",
          "textEn": "A) -5",
          "textAr": "أ) -5",
          "correct": false
        },
        {
          "id": "cmdqxn49s0015w7llhnjt2ytv",
          "textEn": "D) -6",
          "textAr": "د) -6",
          "correct": false
        },
        {
          "id": "cmdqxn49s0014w7lljh2xhfo2",
          "textEn": "C) -4",
          "textAr": "ج) -4",
          "correct": false
        }
      ]
    }
  ],
  "Multiplying Integers": [
    {
      "id": "cmdqxn68a001iw7ll7yoanvtf",
      "type": "multiple_choice",
      "questionEn": "What is (-6) × (-4)?",
      "questionAr": "ما هو (-6) × (-4)؟",
      "correctAnswer": "C",
      "explanationEn": "When multiplying two negative numbers, the result is positive. (-6) × (-4) = 24.",
      "explanationAr": "عند ضرب عددين سالبين، تكون النتيجة موجبة. (-6) × (-4) = 24.",
      "difficulty": "easy",
      "uaeContextEn": "A UAE business loses AED 200 daily for 5 days: -200 × 5 = -1000. Total loss is AED 1000.",
      "uaeContextAr": "عمل تجاري في الإمارات يخسر 200 درهم يوميًا لمدة 5 أيام: -200 × 5 = -1000. إجمالي الخسارة 1000 درهم.",
      "options": [
        {
          "id": "cmdqxn6ba001nw7ll3iacfh7h",
          "textEn": "B) -10",
          "textAr": "ب) -10",
          "correct": false
        },
        {
          "id": "cmdqxn6ba001pw7llxk65t9a1",
          "textEn": "C) 24",
          "textAr": "ج) 24",
          "correct": true
        },
        {
          "id": "cmdqxn6ba001rw7ll4rssejrh",
          "textEn": "D) 10",
          "textAr": "د) 10",
          "correct": false
        },
        {
          "id": "cmdqxn6ba001qw7llc49tgt9m",
          "textEn": "A) -24",
          "textAr": "أ) -24",
          "correct": false
        }
      ]
    }
  ],
  "Mixed Numbers": [
    {
      "id": "cmdqxn6xq002aw7ll8nbd7ylp",
      "type": "multiple_choice",
      "questionEn": "What is 7/3 as a mixed number?",
      "questionAr": "ما هو 7/3 كعدد كسري؟",
      "correctAnswer": "C",
      "explanationEn": "7/3 = 2 1/3 because 3 goes into 7 two times (6) with 1 left over.",
      "explanationAr": "7/3 = 2 1/3 لأن 3 يدخل في 7 مرتين (6) مع الباقي 1.",
      "difficulty": "easy",
      "uaeContextEn": "A UAE recipe might call for 2 1/2 cups of flour to make traditional luqaimat, representing 2 full cups plus half a cup.",
      "uaeContextAr": "وصفة إماراتية قد تتطلب 2 1/2 كوب من الدقيق لصنع اللقيمات، مما يمثل كوبين كاملين بالإضافة إلى نصف كوب.",
      "options": [
        {
          "id": "cmdqxn70t002qw7llrx4715e4",
          "textEn": "D) 1 2/3",
          "textAr": "د) 1 2/3",
          "correct": false
        },
        {
          "id": "cmdqxn70t002pw7llscq74gk1",
          "textEn": "B) 3 1/3",
          "textAr": "ب) 3 1/3",
          "correct": false
        },
        {
          "id": "cmdqxn70t002rw7llbjt9jprb",
          "textEn": "C) 2 1/3",
          "textAr": "ج) 2 1/3",
          "correct": true
        },
        {
          "id": "cmdqxn70t002mw7ll1rw9qyop",
          "textEn": "A) 2 2/3",
          "textAr": "أ) 2 2/3",
          "correct": false
        }
      ]
    }
  ],
  "Converting Fractions to Decimals": [
    {
      "id": "cmdqxq318000cw75jkuydw1u6",
      "type": "numerical_answer",
      "questionEn": "Convert 3/4 to a decimal.",
      "questionAr": "حوّل 3/4 إلى عدد عشري.",
      "correctAnswer": "0.75",
      "explanationEn": "To convert 3/4 to a decimal, divide 3 by 4: 3 ÷ 4 = 0.75.",
      "explanationAr": "لتحويل 3/4 إلى عدد عشري، اقسم 3 على 4: 3 ÷ 4 = 0.75.",
      "difficulty": "easy",
      "uaeContextEn": "In UAE construction, 1/2 meter equals 0.5 meters, and 3/4 meter equals 0.75 meters for precise measurements.",
      "uaeContextAr": "في البناء في الإمارات، 1/2 متر يساوي 0.5 متر، و3/4 متر يساوي 0.75 متر للقياسات الدقيقة."
    }
  ],
  "Calculating Discounts": [
    {
      "id": "cmdqxq3j5000yw75jka2p0d7n",
      "type": "numerical_answer",
      "questionEn": "A laptop costs AED 2000 in Abu Dhabi. If there is a 10% discount, what is the final price?",
      "questionAr": "جهاز كمبيوتر محمول يكلف 2000 درهم في أبوظبي. إذا كان هناك خصم 10%، ما هو السعر النهائي؟",
      "correctAnswer": "1800",
      "explanationEn": "Discount amount = 10% of AED 2000 = 0.10 × 2000 = AED 200. Final price = 2000 - 200 = AED 1800.",
      "explanationAr": "مبلغ الخصم = 10% من 2000 درهم = 0.10 × 2000 = 200 درهم. السعر النهائي = 2000 - 200 = 1800 درهمًا.",
      "difficulty": "medium",
      "uaeContextEn": "During Dubai Shopping Festival, a AED 500 smartphone with 15% discount saves AED 75, making the final price AED 425.",
      "uaeContextAr": "خلال مهرجان دبي للتسوق، هاتف ذكي بسعر 500 درهم بخصم 15% يوفر 75 درهمًا، مما يجعل السعر النهائي 425 درهمًا."
    }
  ],
  "Algebraic Expressions": [
    {
      "id": "cmdqxq46d001qw75jdc2a86qs",
      "type": "fill_in_blank",
      "questionEn": "Write an expression for \"5 more than twice a number x\"",
      "questionAr": "اكتب تعبيرًا عن \"5 أكثر من ضعف العدد س\"",
      "correctAnswer": "2x + 5",
      "explanationEn": "\"Twice a number x\" is 2x. \"5 more than\" means add 5. So the expression is 2x + 5.",
      "explanationAr": "\"ضعف العدد س\" هو 2س. \"5 أكثر من\" يعني أضف 5. لذا التعبير هو 2س + 5.",
      "difficulty": "easy",
      "uaeContextEn": "The cost of visiting multiple UAE attractions can be expressed as: 50x + 30y, where x is number of museums and y is number of parks.",
      "uaeContextAr": "تكلفة زيارة معالم سياحية متعددة في الإمارات يمكن التعبير عنها كـ: 50س + 30ص، حيث س هو عدد المتاحف وص هو عدد الحدائق."
    }
  ],
  "Two-Step Equations": [
    {
      "id": "cmdqxtggu000cw7ol0k6x3cud",
      "type": "numerical_answer",
      "questionEn": "Solve for x: 3x - 5 = 16",
      "questionAr": "حل من أجل س: 3س - 5 = 16",
      "correctAnswer": "7",
      "explanationEn": "First add 5 to both sides: 3x = 21. Then divide by 3: x = 7.",
      "explanationAr": "أولاً أضف 5 للطرفين: 3س = 21. ثم اقسم على 3: س = 7.",
      "difficulty": "easy",
      "uaeContextEn": "UAE Salik toll balance: If you start with AED 50, each trip deducts AED 4, and you have AED 18 left: 50 - 4x = 18 → -4x = -32 → x = 8 trips.",
      "uaeContextAr": "رصيد سالك الإمارات: إذا بدأت بـ 50 درهمًا، كل رحلة تخصم 4 دراهم، ولديك 18 درهمًا متبقية: 50 - 4س = 18 → -4س = -32 → س = 8 رحلات."
    }
  ],
  "Triangle Classification": [
    {
      "id": "cmdqxthce0016w7olr58rmckv",
      "type": "multiple_choice",
      "questionEn": "A triangle with all sides equal is called:",
      "questionAr": "مثلث جميع أضلاعه متساوية يسمى:",
      "correctAnswer": "A",
      "explanationEn": "An equilateral triangle has all three sides equal in length and all three angles equal to 60 degrees.",
      "explanationAr": "المثلث متساوي الأضلاع لديه جميع الأضلاع الثلاثة متساوية في الطول وجميع الزوايا الثلاث متساوية 60 درجة.",
      "difficulty": "easy",
      "uaeContextEn": "The triangular panels in the Louvre Abu Dhabi roof demonstrate different triangle classifications in modern UAE architecture.",
      "uaeContextAr": "الألواح المثلثية في سقف متحف اللوفر أبوظبي تظهر تصنيفات مختلفة للمثلثات في العمارة الإماراتية الحديثة.",
      "options": [
        {
          "id": "cmdqxthgn001hw7oloa1d0s95",
          "textEn": "A) Equilateral",
          "textAr": "أ) متساوي الأضلاع",
          "correct": true
        },
        {
          "id": "cmdqxthgo001jw7ol5ny0texg",
          "textEn": "D) Right",
          "textAr": "د) قائم",
          "correct": false
        },
        {
          "id": "cmdqxthgp001lw7olrsfrt4c6",
          "textEn": "C) Scalene",
          "textAr": "ج) مختلف الأضلاع",
          "correct": false
        },
        {
          "id": "cmdqxthgr001nw7ol3yc3p2ec",
          "textEn": "B) Isosceles",
          "textAr": "ب) متساوي الساقين",
          "correct": false
        }
      ]
    }
  ],
  "Area of Triangles": [
    {
      "id": "cmdqxtiit001zw7olsanrvorn",
      "type": "numerical_answer",
      "questionEn": "A triangular banner has a base of 10 meters and height of 6 meters. What is its area?",
      "questionAr": "راية مثلثة قاعدتها 10 أمتار وارتفاعها 6 أمتار. ما هي مساحتها؟",
      "correctAnswer": "30",
      "explanationEn": "Area = (base × height) ÷ 2 = (10 × 6) ÷ 2 = 30 square meters.",
      "explanationAr": "المساحة = (القاعدة × الارتفاع) ÷ 2 = (10 × 6) ÷ 2 = 30 متر مربع.",
      "difficulty": "easy",
      "uaeContextEn": "The triangular sails on traditional UAE dhows use the triangle area formula to determine the amount of canvas needed.",
      "uaeContextAr": "الشراعات المثلثية على المراكب الإماراتية التقليدية تستخدم صيغة مساحة المثلث لتحديد كمية القماش المطلوبة."
    }
  ],
  "Volume of Cylinders": [
    {
      "id": "cmdr8lor5000fs5r6t0d0061o",
      "type": "numerical_answer",
      "questionEn": "A cylindrical water tank in Abu Dhabi has a radius of 3 meters and height of 8 meters. Calculate its volume. (Use π = 3.14)",
      "questionAr": "خزان مياه أسطواني في أبوظبي نصف قطره 3 أمتار وارتفاعه 8 أمتار. احسب حجمه. (استخدم π = 3.14)",
      "correctAnswer": "226.08",
      "explanationEn": "Volume = πr²h = 3.14 × 3² × 8 = 3.14 × 9 × 8 = 226.08 cubic meters.",
      "explanationAr": "الحجم = π نق²ع = 3.14 × 3² × 8 = 3.14 × 9 × 8 = 226.08 متر مكعب.",
      "difficulty": "medium",
      "uaeContextEn": "Water storage tanks in UAE desalination plants are cylindrical. A tank with 5m radius and 10m height holds π × 5² × 10 = 785.4 cubic meters of water.",
      "uaeContextAr": "خزانات تخزين المياه في محطات تحلية المياه في الإمارات أسطوانية. خزان نصف قطره 5م وارتفاعه 10م يستوعب π × 5² × 10 = 785.4 متر مكعب من المياه."
    }
  ],
  "Scale Drawings": [
    {
      "id": "cmdr8lpg50011s5r6i22sl8uu",
      "type": "multiple_choice",
      "questionEn": "A map of Abu Dhabi has a scale of 1:50,000. If the distance between two locations on the map is 8cm, what is the actual distance?",
      "questionAr": "خريطة أبوظبي لها مقياس 1:50,000. إذا كانت المسافة بين موقعين على الخريطة 8سم، ما هي المسافة الفعلية؟",
      "correctAnswer": "B",
      "explanationEn": "Scale 1:50,000 means 1cm = 50,000cm = 500m. 8cm = 8 × 500m = 4,000m = 4km.",
      "explanationAr": "المقياس 1:50,000 يعني 1سم = 50,000سم = 500م. 8سم = 8 × 500م = 4,000م = 4كم.",
      "difficulty": "medium",
      "uaeContextEn": "Architectural models of Dubai skyscrapers often use a 1:500 scale, where 1cm represents 500cm or 5m of the actual building height.",
      "uaeContextAr": "النماذج المعمارية لناطحات سحاب دبي تستخدم غالباً مقياس 1:500، حيث 1سم يمثل 500سم أو 5م من ارتفاع المبنى الفعلي.",
      "options": [
        {
          "id": "cmdr8lpki0016s5r63888j7a7",
          "textEn": "B) 4 km",
          "textAr": "ب) 4 كم",
          "correct": true
        },
        {
          "id": "cmdr8lpki0019s5r6b929hyi6",
          "textEn": "A) 2 km",
          "textAr": "أ) 2 كم",
          "correct": false
        },
        {
          "id": "cmdr8lpkj001as5r6c5v2d4hy",
          "textEn": "C) 8 km",
          "textAr": "ج) 8 كم",
          "correct": false
        },
        {
          "id": "cmdr8lpkj001bs5r6r3x74ap1",
          "textEn": "D) 40 km",
          "textAr": "د) 40 كم",
          "correct": false
        }
      ]
    }
  ],
  "Experimental vs Theoretical Probability": [
    {
      "id": "cmdr8lq3o001ps5r6i9r37kz5",
      "type": "numerical_answer",
      "questionEn": "In a UAE camel race, if a camel wins 12 out of 20 races, what is the experimental probability of winning? (Answer as decimal)",
      "questionAr": "في سباق الجمال في الإمارات، إذا فصل جمل في 12 من أصل 20 سباقاً، ما هو الاحتمال التجريبي للفوز؟ (أجب كعدد عشري)",
      "correctAnswer": "0.6",
      "explanationEn": "Experimental probability = Number of wins ÷ Total races = 12 ÷ 20 = 0.6 or 60%.",
      "explanationAr": "الاحتمال التجريبي = عدد الفوز ÷ إجمالي السباقات = 12 ÷ 20 = 0.6 أو 60%.",
      "difficulty": "easy",
      "uaeContextEn": "UAE cricket teams analyze batting averages. If a player scores in 45 out of 100 matches, their experimental probability of scoring is 45%.",
      "uaeContextAr": "فرق الكريكيت في الإمارات تحلل متوسطات الضرب. إذا سجل لاعب في 45 من أصل 100 مباراة، احتمالهم التجريبي للتسجيل هو 45%."
    }
  ],
  "Surface Area": [
    {
      "id": "cmdr8lor5000hs5r6gomfvkxo",
      "type": "multiple_choice",
      "questionEn": "A gift box measures 10cm by 8cm by 6cm. What is its surface area?",
      "questionAr": "صندوق هدايا مقاساته 10سم × 8سم × 6سم. ما هي مساحة سطحه؟",
      "correctAnswer": "C",
      "explanationEn": "Surface area = 2(lw + lh + wh) = 2(10×8 + 10×6 + 8×6) = 2(80 + 60 + 48) = 2(188) = 376 square centimeters.",
      "explanationAr": "مساحة السطح = 2(طع + طار + عر) = 2(10×8 + 10×6 + 8×6) = 2(80 + 60 + 48) = 2(188) = 376 سنتيمتر مربع.",
      "difficulty": "medium",
      "uaeContextEn": "The Burj Khalifa has a massive surface area that requires special materials and cooling systems to manage the extreme UAE temperatures.",
      "uaeContextAr": "برج خليفة لديه مساحة سطح هائلة تتطلب مواد وأنظمة تبريد خاصة للتعامل مع درجات الحرارة القصوى في الإمارات.",
      "options": [
        {
          "id": "cmdr8low9000ls5r6joeyhpzu",
          "textEn": "C) 376 cm²",
          "textAr": "ج) 376 سم²",
          "correct": true
        },
        {
          "id": "cmdr8low9000ns5r62lulema6",
          "textEn": "A) 320 cm²",
          "textAr": "أ) 320 سم²",
          "correct": false
        },
        {
          "id": "cmdr8lowf000ps5r673dj87pf",
          "textEn": "D) 480 cm²",
          "textAr": "د) 480 سم²",
          "correct": false
        },
        {
          "id": "cmdr8low9000ms5r6lg8ttxke",
          "textEn": "B) 360 cm²",
          "textAr": "ب) 360 سم²",
          "correct": false
        }
      ]
    }
  ]
}
  
  return questionsMap[conceptTitle] || []
}

export default function LessonPageRoute() {
  const params = useParams()
  const router = useRouter()
  const { language } = useLanguage()
  const [lesson, setLesson] = useState<Lesson | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLesson = async (lessonId: string) => {
      try {
        if (!lessonId) {
          throw new Error('No lesson ID provided')
        }

        const response = await fetch(`/api/lessons/${lessonId}`)
        
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Lesson not found. Please check if the lesson exists.')
          }
          throw new Error(`Failed to fetch lesson: ${response.status}`)
        }
        
        const data = await response.json()
        setLesson(data)
      } catch (err) {
        console.error('Error fetching lesson:', err)
        const errorMessage = err instanceof Error ? err.message : 'An error occurred'
        setError(errorMessage)
      } finally {
        setLoading(false)
      }
    }

    // Handle the promise properly for Next.js 15
    const handleParams = async () => {
      const resolvedParams = await params
      const lessonId = Array.isArray(resolvedParams.id) ? resolvedParams.id[0] : resolvedParams.id
      if (lessonId) {
        fetchLesson(lessonId)
      }
    }
    
    handleParams()
  }, [params])

  const handleComplete = () => {
    alert(language === 'en' ? 'Lesson completed successfully!' : 'تم إكمال الدرس بنجاح!')
    router.push('/')
  }

  const handleBack = () => {
    router.back()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Loading...' : 'جاري التحميل...'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-red-600 text-4xl mb-4">⚠️</div>
              <h2 className="text-xl font-semibold text-red-600 dark:text-red-400">
                {language === 'en' ? 'Error' : 'خطأ'}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                {error}
              </p>
              <div className="space-x-2">
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {language === 'en' ? 'Retry' : 'إعادة المحاولة'}
                </button>
                <button
                  onClick={handleBack}
                  className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
                >
                  {language === 'en' ? 'Back' : 'رجوع'}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-slate-400 text-4xl mb-4">📚</div>
              <h2 className="text-xl font-semibold text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Lesson Not Found' : 'الدرس غير موجود'}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                {language === 'en' 
                  ? 'The requested lesson could not be found.'
                  : 'لم يتم العثور على الدرس المطلوب.'
                }
              </p>
              <button
                onClick={() => router.push('/')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {language === 'en' ? 'Go Home' : 'العودة للصفحة الرئيسية'}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-blue-100 dark:border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleBack}
            className="mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Back' : 'رجوع'}
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                {language === 'en' ? lesson.titleEn : lesson.titleAr}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Interactive Lesson' : 'درس تفاعلي'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Lesson Overview */}
        <Card className="mb-8 border-0 shadow-lg">
          <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          <CardHeader>
            <CardTitle className="text-2xl">
              {language === 'en' ? lesson.titleEn : lesson.titleAr}
            </CardTitle>
            <CardDescription className="text-base">
              {language === 'en' ? lesson.descriptionEn : lesson.descriptionAr}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {lesson.concepts?.length || 0}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Concepts' : 'المفاهيم'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {lesson.duration}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Minutes' : 'دقائق'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {lesson.objectives?.length || 0}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Objectives' : 'الأهداف'}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                <Clock className="w-4 h-4" />
                <span>{lesson.duration} {language === 'en' ? 'minutes' : 'دقيقة'}</span>
              </div>
              
              <Button 
                onClick={handleComplete}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {language === 'en' ? 'Mark Complete' : 'تحديد كمكتمل'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Learning Objectives */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-600" />
              <span>{language === 'en' ? 'Learning Objectives' : 'أهداف التعلم'}</span>
            </CardTitle>
            <CardDescription>
              {language === 'en' 
                ? 'By the end of this lesson, you will be able to:'
                : 'بنهاية هذا الدرس، ستكون قادرًا على:'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lesson.objectives?.sort((a, b) => a.order - b.order).map((objective, index) => (
                <div key={objective.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-sm font-bold text-white">
                      {index + 1}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed flex-1">
                    {language === 'en' ? objective.objectiveEn : objective.objectiveAr}
                  </p>
                </div>
              )) || (
                <p className="text-slate-500 italic">
                  {language === 'en' ? 'No objectives available' : 'لا توجد أهداف متاحة'}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Key Concepts with Interactive Practice */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center space-x-2">
            <Calculator className="w-6 h-6 text-green-600" />
            <span>{language === 'en' ? 'Key Concepts' : 'المفاهيم الرئيسية'}</span>
          </h2>
          
          {lesson.concepts?.sort((a, b) => a.order - b.order).map((concept, index) => (
            <div key={concept.id} className="space-y-4">
              {/* Concept Card */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                      <Calculator className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">
                        {language === 'en' ? concept.titleEn : concept.titleAr}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
                    {language === 'en' ? concept.definitionEn : concept.definitionAr}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                      <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                        <BookOpen className="w-4 h-4" />
                        <span>{language === 'en' ? 'Example:' : 'مثال:'}</span>
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {language === 'en' ? concept.exampleEn : concept.exampleAr}
                      </p>
                    </div>
                    
                    <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
                      <h4 className="font-semibold text-amber-800 dark:text-amber-300 mb-2 flex items-center space-x-2">
                        <BookOpen className="w-4 h-4" />
                        <span>{language === 'en' ? 'UAE Example:' : 'مثال من الإمارات:'}</span>
                      </h4>
                      <p className="text-amber-700 dark:text-amber-300 text-sm leading-relaxed">
                        {language === 'en' ? concept.uaeExampleEn : concept.uaeExampleAr}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interactive Practice */}
              <EnhancedInteractivePractice
                conceptId={concept.id}
                conceptTitleEn={concept.titleEn}
                conceptTitleAr={concept.titleAr}
                questions={getPracticeQuestions(concept.titleEn)}
              />
            </div>
          )) || (
            <Card className="border-0 shadow-lg">
              <CardContent className="py-12">
                <p className="text-slate-500 italic text-center">
                  {language === 'en' ? 'No concepts available' : 'لا توجد مفاهيم متاحة'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Specialized Mathematical Tools */}
        <div className="mt-12">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
              <Calculator className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-2xl font-bold">
              {language === 'en' ? 'Specialized Mathematical Tools' : 'أدوات رياضية متخصصة'}
            </h2>
          </div>
          
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {language === 'en' 
              ? 'Use these interactive tools to enhance your understanding and practice advanced mathematical concepts.'
              : 'استخدم هذه الأدوات التفاعلية لتعزيز فهمك وممارسة المفاهيم الرياضية المتقدمة.'
            }
          </p>

          <div className="space-y-6">
            {/* Variables and Expressions Tools */}
            {(lesson.titleEn.toLowerCase().includes('variable') || 
              lesson.titleEn.toLowerCase().includes('algebra') || 
              lesson.titleEn.toLowerCase().includes('expression')) && (
              <>
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Calculator className="w-5 h-5 text-blue-600" />
                      <span>{language === 'en' ? 'Expression Workspace' : 'مساحة عمل التعبيرات'}</span>
                    </CardTitle>
                    <CardDescription>
                      {language === 'en' 
                        ? 'Build and evaluate mathematical expressions with variables and operators'
                        : 'بناء وتقييم التعبيرات الرياضية مع المتغيرات والعوامل'
                      }
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <MathExpressionWorkspace />
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5 text-green-600" />
                      <span>{language === 'en' ? 'Step-by-Step Expression Builder' : 'منشئ التعبيرات خطوة بخطوة'}</span>
                    </CardTitle>
                    <CardDescription>
                      {language === 'en' 
                        ? 'Learn to build expressions through guided step-by-step lessons'
                        : 'تعلم بناء التعبيرات من خلال دروس موجهة خطوة بخطوة'
                      }
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <StepByStepExpressionBuilder />
                  </CardContent>
                </Card>
              </>
            )}

            {/* Geometry Tools */}
            {(lesson.titleEn.toLowerCase().includes('geometry') || 
              lesson.titleEn.toLowerCase().includes('area') || 
              lesson.titleEn.toLowerCase().includes('perimeter') || 
              lesson.titleEn.toLowerCase().includes('angle') || 
              lesson.titleEn.toLowerCase().includes('triangle') || 
              lesson.titleEn.toLowerCase().includes('rectangle') || 
              lesson.titleEn.toLowerCase().includes('circle') || 
              lesson.titleEn.toLowerCase().includes('volume') || 
              lesson.titleEn.toLowerCase().includes('surface')) && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="w-5 h-5 text-purple-600" />
                    <span>{language === 'en' ? 'Geometry Tools' : 'أدوات الهندسة'}</span>
                  </CardTitle>
                  <CardDescription>
                    {language === 'en' 
                      ? 'Interactive geometry tools for shapes, measurements, and calculations'
                      : 'أدوات هندسة تفاعلية للأشكال والقياسات والحسابات'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <GeometryToolsSimple />
                </CardContent>
              </Card>
            )}

            {/* Data Analysis Tools */}
            {(lesson.titleEn.toLowerCase().includes('data') || 
              lesson.titleEn.toLowerCase().includes('statistics') || 
              lesson.titleEn.toLowerCase().includes('graph') || 
              lesson.titleEn.toLowerCase().includes('chart') || 
              lesson.titleEn.toLowerCase().includes('probability') || 
              lesson.titleEn.toLowerCase().includes('analysis')) && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="w-5 h-5 text-orange-600" />
                    <span>{language === 'en' ? 'Data Analysis Tools' : 'أدوات تحليل البيانات'}</span>
                  </CardTitle>
                  <CardDescription>
                    {language === 'en' 
                      ? 'Interactive data visualization and statistical analysis tools'
                      : 'أدوات تفاعلية لتصور البيانات والتحليل الإحصائي'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DataAnalysisToolsSimple />
                </CardContent>
              </Card>
            )}

            {/* Default tools for other math lessons */}
            {!(
              lesson.titleEn.toLowerCase().includes('variable') || 
              lesson.titleEn.toLowerCase().includes('algebra') || 
              lesson.titleEn.toLowerCase().includes('expression') ||
              lesson.titleEn.toLowerCase().includes('geometry') || 
              lesson.titleEn.toLowerCase().includes('area') || 
              lesson.titleEn.toLowerCase().includes('perimeter') || 
              lesson.titleEn.toLowerCase().includes('angle') || 
              lesson.titleEn.toLowerCase().includes('triangle') || 
              lesson.titleEn.toLowerCase().includes('rectangle') || 
              lesson.titleEn.toLowerCase().includes('circle') || 
              lesson.titleEn.toLowerCase().includes('volume') || 
              lesson.titleEn.toLowerCase().includes('surface') ||
              lesson.titleEn.toLowerCase().includes('data') || 
              lesson.titleEn.toLowerCase().includes('statistics') || 
              lesson.titleEn.toLowerCase().includes('graph') || 
              lesson.titleEn.toLowerCase().includes('chart') || 
              lesson.titleEn.toLowerCase().includes('probability') || 
              lesson.titleEn.toLowerCase().includes('analysis')
            ) && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="w-5 h-5 text-blue-600" />
                    <span>{language === 'en' ? 'Mathematical Tools' : 'أدوات رياضية'}</span>
                  </CardTitle>
                  <CardDescription>
                    {language === 'en' 
                      ? 'General mathematical tools and calculators'
                      : 'أدوات رياضية وحاسبات عامة'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <SpecializedMathTools />
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* UAE Hands-On Activities Section */}
        <div className="mt-12">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-2xl font-bold">
              {language === 'en' ? 'UAE Hands-On Activities' : 'أنشطة عملية إماراتية'}
            </h2>
          </div>
          
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {language === 'en' 
              ? 'Apply your math skills to real-world UAE scenarios with these interactive hands-on activities.'
              : 'طبق مهاراتك الرياضية على سيناريوهات إماراتية واقعية مع هذه الأنشطة التفاعلية العملية.'
            }
          </p>

          <div className="space-y-6">
            {uaeHandsOnActivities.map((activity) => (
              <UAEHandsOnActivity
                key={activity.id}
                activity={activity}
                onComplete={(score, timeSpent) => {
                  console.log(`Activity completed with score ${score} in ${timeSpent} seconds`)
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}