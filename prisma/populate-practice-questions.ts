import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Populating practice questions for all lessons...')

  // Practice questions for each concept
  const practiceQuestions = [
    // Integers & Operations - Lesson 1: Dubai Temperature Challenges
    {
      conceptId: 'cmdsf3im2000ay8lg3lcg5d3u', // Integers
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'Which of the following represents the temperature in Jebel Jais during winter?',
          questionAr: 'أي مما يلي يمثل درجة الحرارة في جبل جيس خلال الشتاء؟',
          answer: 'C',
          explanationEn: 'Jebel Jais is a mountainous area in the UAE where temperatures can drop below freezing, making -2°C a realistic winter temperature.',
          explanationAr: 'جبل جيس هي منطقة جبلية في الإمارات حيث يمكن أن تنخفض درجات الحرارة تحت التجمد، مما يجعل -2°م درجة حرارة شتاء واقعية.',
          difficulty: 2,
          options: [
            { optionEn: 'A) 35°C', optionAr: 'أ) 35°م', isCorrect: false },
            { optionEn: 'B) 15°C', optionAr: 'ب) 15°م', isCorrect: false },
            { optionEn: 'C) -2°C', optionAr: 'ج) -2°م', isCorrect: true },
            { optionEn: 'D) 45°C', optionAr: 'د) 45°م', isCorrect: false }
          ]
        },
        {
          type: 'TRUE_FALSE',
          questionEn: 'Zero is considered an integer.',
          questionAr: 'الصفر يعتبر عددًا صحيحًا.',
          answer: 'true',
          explanationEn: 'Zero is indeed an integer. It is a whole number that is neither positive nor negative.',
          explanationAr: 'الصفر هو بالفعل عدد صحيح. هو عدد صحيح ليس موجبًا ولا سالبًا.',
          difficulty: 1
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'If Dubai temperature is 35°C and Jebel Jais is 20°C cooler, what is the temperature in Jebel Jais?',
          questionAr: 'إذا كانت درجة حرارة دبي 35°م وجبل جيس أبرد بـ 20°م، فما هي درجة الحرارة في جبل جيس؟',
          answer: '15',
          explanationEn: '35°C - 20°C = 15°C. Jebel Jais would be 15°C.',
          explanationAr: '35°م - 20°م = 15°م. جبل جيس سيكون 15°م.',
          difficulty: 2
        }
      ]
    },
    {
      conceptId: 'cmdsf3im20008y8lge2k4xy81', // Adding Integers
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'A tourist in Dubai starts with AED 100, spends AED 45 on lunch, then receives AED 25 as a gift. How much money does the tourist have now?',
          questionAr: 'يبدأ سائح في دبي بـ 100 درهم إماراتي، ينفق 45 درهمًا على الغداء، ثم يستلم 25 درهمًا كهدية. كم من المال لدى السائح الآن؟',
          answer: 'B',
          explanationEn: '100 + (-45) + 25 = 80. The tourist has AED 80 remaining.',
          explanationAr: '100 + (-45) + 25 = 80. لدى السائح 80 درهم إماراتي متبقية.',
          difficulty: 2,
          options: [
            { optionEn: 'A) AED 45', optionAr: 'أ) 45 درهم إماراتي', isCorrect: false },
            { optionEn: 'B) AED 80', optionAr: 'ب) 80 درهم إماراتي', isCorrect: true },
            { optionEn: 'C) AED 120', optionAr: 'ج) 120 درهم إماراتي', isCorrect: false },
            { optionEn: 'D) AED 170', optionAr: 'د) 170 درهم إماراتي', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'Calculate: -8 + 15 = ?',
          questionAr: 'احسب: -8 + 15 = ؟',
          answer: '7',
          explanationEn: 'When adding integers with different signs, subtract the smaller absolute value from the larger one and keep the sign of the larger number. 15 - 8 = 7.',
          explanationAr: 'عند جمع الأعداد الصحيحة بإشارات مختلفة، اطرح القيمة المطلقة الأصغر من الأكبر واحتفظ بإشارة العدد الأكبر. 15 - 8 = 7.',
          difficulty: 2
        }
      ]
    },
    // Integers & Operations - Lesson 2: UAE Business Scenarios
    {
      conceptId: 'cmdsf3im20006y8lgmj6p9k84', // Subtracting Integers
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'A UAE business had monthly revenue of AED 50,000 and expenses of AED 32,000. What was their profit?',
          questionAr: 'كان لدى شركة إماراتية إيرادات شهرية قدرها 50,000 درهم إماراتي ومصاريف قدرها 32,000 درهم إماراتي. ما كان ربحها؟',
          answer: 'A',
          explanationEn: 'Profit = Revenue - Expenses = 50,000 - 32,000 = AED 18,000.',
          explanationAr: 'الربح = الإيرادات - المصاريف = 50,000 - 32,000 = 18,000 درهم إماراتي.',
          difficulty: 2,
          options: [
            { optionEn: 'A) AED 18,000', optionAr: 'أ) 18,000 درهم إماراتي', isCorrect: true },
            { optionEn: 'B) AED 22,000', optionAr: 'ب) 22,000 درهم إماراتي', isCorrect: false },
            { optionEn: 'C) AED 32,000', optionAr: 'ج) 32,000 درهم إماراتي', isCorrect: false },
            { optionEn: 'D) AED 50,000', optionAr: 'د) 50,000 درهم إماراتي', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'An Abu Dhabi company\'s stock price changed from AED 12 to AED 15. What was the change in price?',
          questionAr: 'تغير سعر سهم شركة أبوظبي من 12 درهم إماراتي إلى 15 درهم إماراتي. ما كان التغير في السعر؟',
          answer: '3',
          explanationEn: 'Change = New Price - Old Price = 15 - 12 = AED 3 increase.',
          explanationAr: 'التغير = السعر الجديد - السعر القديم = 15 - 12 = زيادة 3 دراهم إماراتية.',
          difficulty: 1
        }
      ]
    },
    // Fractions & Decimals - Lesson 3: UAE Market Math
    {
      conceptId: 'cmdsf3im20007y8lg8i1k5bnr', // Proper Fractions
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'In a traditional Emirati majlis, 3 out of 4 cushions are occupied by guests. What fraction represents the occupied cushions?',
          questionAr: 'في مجلس إماراتي تقليدي، 3 من 4 وسائد مشغولة بالضيوف. أي كسر يمثل الوسائد المشغولة؟',
          answer: 'B',
          explanationEn: '3 out of 4 equal parts is represented as the fraction 3/4.',
          explanationAr: '3 أجزاء من 4 أجزاء متساوية تمثل بالكسر 3/4.',
          difficulty: 1,
          options: [
            { optionEn: 'A) 1/3', optionAr: 'أ) 1/3', isCorrect: false },
            { optionEn: 'B) 3/4', optionAr: 'ب) 3/4', isCorrect: true },
            { optionEn: 'C) 4/3', optionAr: 'ج) 4/3', isCorrect: false },
            { optionEn: 'D) 1/4', optionAr: 'د) 1/4', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'A gold chain weighs 3/4 of a tola (11.664 grams). What is the weight in grams?',
          questionAr: 'سلسلة ذهبية تزن 3/4 التولة (11.664 جرام). ما هو الوزن بالجرام؟',
          answer: '8.748',
          explanationEn: 'Weight = (3/4) × 11.664 = 8.748 grams.',
          explanationAr: 'الوزن = (3/4) × 11.664 = 8.748 جرام.',
          difficulty: 3
        }
      ]
    },
    {
      conceptId: 'cmdsf3im2000by8lgl7xlel0p', // Decimal Place Value
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'In the number 4.678, which digit is in the hundredths place?',
          questionAr: 'في العدد 4.678، أي رقم يقع في خانة المئات؟',
          answer: 'B',
          explanationEn: 'In 4.678, the digits are: 4 (ones), 6 (tenths), 7 (hundredths), 8 (thousandths). So 7 is in the hundredths place.',
          explanationAr: 'في 4.678، الأرقام هي: 4 (آحاد)، 6 (أعشار)، 7 (مئات)، 8 (آلاف). لذا 7 في خانة المئات.',
          difficulty: 2,
          options: [
            { optionEn: 'A) 4', optionAr: 'أ) 4', isCorrect: false },
            { optionEn: 'B) 7', optionAr: 'ب) 7', isCorrect: true },
            { optionEn: 'C) 6', optionAr: 'ج) 6', isCorrect: false },
            { optionEn: 'D) 8', optionAr: 'د) 8', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'If fuel costs AED 2.345 per liter, how much would 10 liters cost?',
          questionAr: 'إذا كان الوقود يكلف 2.345 درهم إماراتي للتر، فكم سيكلف 10 لترات؟',
          answer: '23.45',
          explanationEn: 'Cost = 2.345 × 10 = AED 23.45.',
          explanationAr: 'التكلفة = 2.345 × 10 = 23.45 درهم إماراتي.',
          difficulty: 2
        }
      ]
    },
    // Fractions & Decimals - Lesson 4: Traditional Recipe Scaling
    {
      conceptId: 'cmdsf3im20009y8lggbl0w6o6', // Understanding Percentages
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'What is 35% as a decimal?',
          questionAr: 'ما هو 35% كعدد عشري؟',
          answer: 'C',
          explanationEn: 'To convert percentage to decimal, divide by 100. 35% = 35/100 = 0.35.',
          explanationAr: 'لتحويل النسبة المئوية إلى عدد عشري، اقسم على 100. 35% = 35/100 = 0.35.',
          difficulty: 1,
          options: [
            { optionEn: 'A) 3.5', optionAr: 'أ) 3.5', isCorrect: false },
            { optionEn: 'B) 0.035', optionAr: 'ب) 0.035', isCorrect: false },
            { optionEn: 'C) 0.35', optionAr: 'ج) 0.35', isCorrect: true },
            { optionEn: 'D) 35', optionAr: 'د) 35', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'A phone costs AED 2,000 in Dubai. With 5% VAT, what is the total cost?',
          questionAr: 'هاتف يكلف 2,000 درهم إماراتي في دبي. مع ضريبة القيمة المضافة 5%، ما هي التكلفة الإجمالية؟',
          answer: '2100',
          explanationEn: 'VAT amount = 2,000 × 0.05 = AED 100. Total cost = 2,000 + 100 = AED 2,100.',
          explanationAr: 'مبلغ الضريبة = 2,000 × 0.05 = 100 درهم إماراتي. التكلفة الإجمالية = 2,000 + 100 = 2,100 درهم إماراتي.',
          difficulty: 2
        }
      ]
    },
    // Algebra & Expressions - Lesson 5: Dubai Taxi Fare Calculation
    {
      conceptId: 'cmdsf3im8000fy8lg8b0nxrqu', // Variables
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'In the expression 4x - 7, what is the variable?',
          questionAr: 'في التعبير 4س - 7، ما هو المتغير؟',
          answer: 'B',
          explanationEn: 'In the expression 4x - 7, x is the variable because it represents an unknown quantity that can change.',
          explanationAr: 'في التعبير 4س - 7، س هو المتغير لأنه يمثل كمية غير معروفة يمكن أن تتغير.',
          difficulty: 1,
          options: [
            { optionEn: 'A) 4', optionAr: 'أ) 4', isCorrect: false },
            { optionEn: 'B) x', optionAr: 'ب) س', isCorrect: true },
            { optionEn: 'C) 7', optionAr: 'ج) 7', isCorrect: false },
            { optionEn: 'D) 4x', optionAr: 'د) 4س', isCorrect: false }
          ]
        },
        {
          type: 'TEXT_ANSWER',
          questionEn: 'Write an expression for the total cost of x taxi rides at AED 15 each.',
          questionAr: 'اكتب تعبيرًا عن التكلفة الإجمالية لـ x رحلة سيارة أجرة بتكلفة 15 درهم إماراتي لكل منها.',
          answer: '15x',
          explanationEn: 'Total cost = Price per ride × Number of rides = 15 × x = 15x.',
          explanationAr: 'التكلفة الإجمالية = السعر لكل رحلة × عدد الرحلات = 15 × س = 15س.',
          difficulty: 2
        }
      ]
    },
    {
      conceptId: 'cmdsf3im8000ey8lgd7w1j4pk', // One-Step Equations
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'Solve for x: x + 8 = 15',
          questionAr: 'حل من أجل س: س + 8 = 15',
          answer: 'A',
          explanationEn: 'To solve x + 8 = 15, subtract 8 from both sides: x = 15 - 8 = 7.',
          explanationAr: 'لحل س + 8 = 15، اطرح 8 من الطرفين: س = 15 - 8 = 7.',
          difficulty: 1,
          options: [
            { optionEn: 'A) 7', optionAr: 'أ) 7', isCorrect: true },
            { optionEn: 'B) 8', optionAr: 'ب) 8', isCorrect: false },
            { optionEn: 'C) 15', optionAr: 'ج) 15', isCorrect: false },
            { optionEn: 'D) 23', optionAr: 'د) 23', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'A Dubai taxi charges AED 3 base fare plus AED 2 per kilometer. If the total fare was AED 25, how many kilometers were traveled?',
          questionAr: 'تتقاضى سيارة أجرة في دبي 3 دراهم أجر أساسي بالإضافة إلى 2 درهم لكل كيلومتر. إذا كان الأجر الإجمالي 25 درهمًا، فكم كيلومتر تم قطعه؟',
          answer: '11',
          explanationEn: 'Equation: 3 + 2x = 25. Subtract 3: 2x = 22. Divide by 2: x = 11 kilometers.',
          explanationAr: 'المعادلة: 3 + 2س = 25. اطرح 3: 2س = 22. اقسم على 2: س = 11 كيلومتر.',
          difficulty: 3
        }
      ]
    },
    // Geometry & Measurement - Lesson 6: Islamic Geometric Art
    {
      conceptId: 'cmdsg14qs0002y83d8ahf8xf4', // Geometric Shapes
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'How many sides does a hexagon have?',
          questionAr: 'كم عدد أضلاع السداسي؟',
          answer: 'C',
          explanationEn: 'A hexagon is a polygon with 6 sides. This shape is commonly found in Islamic geometric patterns.',
          explanationAr: 'السداسي هو مضلع له 6 أضلاع. هذا الشكل شائع في الأنماط الهندسية الإسلامية.',
          difficulty: 1,
          options: [
            { optionEn: 'A) 4', optionAr: 'أ) 4', isCorrect: false },
            { optionEn: 'B) 5', optionAr: 'ب) 5', isCorrect: false },
            { optionEn: 'C) 6', optionAr: 'ج) 6', isCorrect: true },
            { optionEn: 'D) 8', optionAr: 'د) 8', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'If each side of a square tile in Sheikh Zayed Grand Mosque is 30 cm, what is the perimeter of one tile?',
          questionAr: 'إذا كان كل ضلع من بلاطة مربعة في جامع الشيخ زايد الكبير 30 سم، فما هو محيط البلاطة الواحدة؟',
          answer: '120',
          explanationEn: 'Perimeter = 4 × side length = 4 × 30 = 120 cm.',
          explanationAr: 'المحيط = 4 × طول الضلع = 4 × 30 = 120 سم.',
          difficulty: 2
        }
      ]
    },
    {
      conceptId: 'cmdsg14qs0003y83d5afl6qfc', // Symmetry
      exercises: [
        {
          type: 'TRUE_FALSE',
          questionEn: 'A circle has infinite lines of symmetry.',
          questionAr: 'للدائرة خطوط تماثل لا نهائية.',
          answer: 'true',
          explanationEn: 'A circle has infinite lines of symmetry because any line passing through the center divides it into two equal halves.',
          explanationAr: 'للدائرة خطوط تماثل لا نهائية لأن أي خط يمر بالمركز يقسمها إلى نصفين متساويين.',
          difficulty: 2
        },
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'How many lines of symmetry does a square have?',
          questionAr: 'كم عدد خطوط التماثل للمربع؟',
          answer: 'C',
          explanationEn: 'A square has 4 lines of symmetry: 2 diagonals and 2 lines through the midpoints of opposite sides.',
          explanationAr: 'للمربع 4 خطوط تماثل: قطران وخطان عبر منتصفات الأضلاع المقابلة.',
          difficulty: 2,
          options: [
            { optionEn: 'A) 1', optionAr: 'أ) 1', isCorrect: false },
            { optionEn: 'B) 2', optionAr: 'ب) 2', isCorrect: false },
            { optionEn: 'C) 4', optionAr: 'ج) 4', isCorrect: true },
            { optionEn: 'D) 8', optionAr: 'د) 8', isCorrect: false }
          ]
        }
      ]
    },
    // Geometry & Measurement - Lesson 7: Burj Khalifa Measurements
    {
      conceptId: 'cmdsg14r20007y83dbwqzeriw', // Area and Perimeter
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'The base of Burj Khalifa is approximately a square with sides of 80 meters. What is the area of the base?',
          questionAr: 'قاعدة برج خليفة هي مربع تقريبًا بأضلاع طولها 80 مترًا. ما هي مساحة القاعدة؟',
          answer: 'B',
          explanationEn: 'Area of square = side × side = 80 × 80 = 6,400 square meters.',
          explanationAr: 'مساحة المربع = ضلع × ضلع = 80 × 80 = 6,400 متر مربع.',
          difficulty: 2,
          options: [
            { optionEn: 'A) 160 m²', optionAr: 'أ) 160 م²', isCorrect: false },
            { optionEn: 'B) 6,400 m²', optionAr: 'ب) 6,400 م²', isCorrect: true },
            { optionEn: 'C) 8,000 m²', optionAr: 'ج) 8,000 م²', isCorrect: false },
            { optionEn: 'D) 12,800 m²', optionAr: 'د) 12,800 م²', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'A rectangular swimming pool in Dubai Marina is 25 meters long and 12 meters wide. What is the perimeter?',
          questionAr: 'حمام سباحة مستطيل في دبي مارينا طوله 25 مترًا وعرضه 12 مترًا. ما هو المحيط؟',
          answer: '74',
          explanationEn: 'Perimeter = 2 × (length + width) = 2 × (25 + 12) = 2 × 37 = 74 meters.',
          explanationAr: 'المحيط = 2 × (الطول + العرض) = 2 × (25 + 12) = 2 × 37 = 74 مترًا.',
          difficulty: 2
        }
      ]
    },
    {
      conceptId: 'cmdsg14r20006y83dth6owe9y', // Volume
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'A water tank in an Al Ain farm can hold 5,000 liters of water. How many cubic meters is this?',
          questionAr: 'خزان ماء في مزرعة في العين يمكنه استيعاب 5,000 لتر من الماء. كم متر مكعب هذا؟',
          answer: 'B',
          explanationEn: '1 cubic meter = 1,000 liters. Therefore, 5,000 liters = 5,000 ÷ 1,000 = 5 cubic meters.',
          explanationAr: '1 متر مكعب = 1,000 لتر. لذلك، 5,000 لتر = 5,000 ÷ 1,000 = 5 أمتار مكعبة.',
          difficulty: 2,
          options: [
            { optionEn: 'A) 0.5 m³', optionAr: 'أ) 0.5 م³', isCorrect: false },
            { optionEn: 'B) 5 m³', optionAr: 'ب) 5 م³', isCorrect: true },
            { optionEn: 'C) 50 m³', optionAr: 'ج) 50 م³', isCorrect: false },
            { optionEn: 'D) 500 m³', optionAr: 'د) 500 م³', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'A swimming pool is 25m long, 12m wide, and 1.8m deep. What is the volume in cubic meters?',
          questionAr: 'حمام سباحة طوله 25م وعرضه 12م وعمقه 1.8م. ما هو الحجم بالمتر المكعب؟',
          answer: '540',
          explanationEn: 'Volume = length × width × depth = 25 × 12 × 1.8 = 540 cubic meters.',
          explanationAr: 'الحجم = الطول × العرض × العمق = 25 × 12 × 1.8 = 540 متر مكعب.',
          difficulty: 3
        }
      ]
    },
    // Data & Statistics - Lesson 8: UAE Population Analysis
    {
      conceptId: 'cmdsg153g000dy83dcxx5z3sx', // Mean and Median
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'The population of three UAE emirates are: Dubai (3.5 million), Abu Dhabi (2.9 million), and Sharjah (1.4 million). What is the mean population?',
          questionAr: 'سكان ثلاث إمارات إماراتية هي: دبي (3.5 مليون)، أبوظبي (2.9 مليون)، والشارقة (1.4 مليون). ما هو متوسط السكان؟',
          answer: 'C',
          explanationEn: 'Mean = (3.5 + 2.9 + 1.4) ÷ 3 = 7.8 ÷ 3 = 2.6 million.',
          explanationAr: 'المتوسط = (3.5 + 2.9 + 1.4) ÷ 3 = 7.8 ÷ 3 = 2.6 مليون.',
          difficulty: 2,
          options: [
            { optionEn: 'A) 1.4 million', optionAr: 'أ) 1.4 مليون', isCorrect: false },
            { optionEn: 'B) 2.9 million', optionAr: 'ب) 2.9 مليون', isCorrect: false },
            { optionEn: 'C) 2.6 million', optionAr: 'ج) 2.6 مليون', isCorrect: true },
            { optionEn: 'D) 3.5 million', optionAr: 'د) 3.5 مليون', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'Find the median of these UAE city populations: 2.1 million, 3.5 million, 1.8 million, 2.9 million, 1.4 million.',
          questionAr: 'ابحث عن وسيط هذه سكان المدن الإماراتية: 2.1 مليون، 3.5 مليون، 1.8 مليون، 2.9 مليون، 1.4 مليون.',
          answer: '2.1',
          explanationEn: 'Ordered: 1.4, 1.8, 2.1, 2.9, 3.5. Median is the middle value: 2.1 million.',
          explanationAr: 'مرتبة: 1.4، 1.8، 2.1، 2.9، 3.5. الوسيط هو القيمة الوسطى: 2.1 مليون.',
          difficulty: 3
        }
      ]
    },
    {
      conceptId: 'cmdsg153g000by83dbnrv2mgs', // Data Representation
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'Which type of chart is best for showing the population distribution across UAE emirates?',
          questionAr: 'أي نوع من المخططات هو الأفضل لإظهار توزيع السكان عبر إمارات الإمارات؟',
          answer: 'A',
          explanationEn: 'A pie chart is best for showing parts of a whole, making it ideal for showing population distribution across emirates.',
          explanationAr: 'المخطط الدائري هو الأفضل لإظهار أجزاء من الكل، مما يجعله مثاليًا لإظهار توزيع السكان عبر الإمارات.',
          difficulty: 1,
          options: [
            { optionEn: 'A) Pie chart', optionAr: 'أ) مخطط دائري', isCorrect: true },
            { optionEn: 'B) Line graph', optionAr: 'ب) مخطط خطي', isCorrect: false },
            { optionEn: 'C) Scatter plot', optionAr: 'ج) مخطط مبعثر', isCorrect: false },
            { optionEn: 'D) Histogram', optionAr: 'د) مدرج تكراري', isCorrect: false }
          ]
        },
        {
          type: 'TRUE_FALSE',
          questionEn: 'A bar chart can be used to compare the populations of different UAE cities.',
          questionAr: 'يمكن استخدام المخطط الشريطي لمقارنة سكان مدن الإمارات المختلفة.',
          answer: 'true',
          explanationEn: 'Bar charts are excellent for comparing values across different categories, like city populations.',
          explanationAr: 'المخططات الشريطية ممتازة لمقارنة القيم عبر فئات مختلفة، مثل سكان المدن.',
          difficulty: 1
        }
      ]
    },
    // Data & Statistics - Lesson 9: Dubai Tourism Statistics
    {
      conceptId: 'cmdsg153g000cy83dbhgozbso', // Percentage Change
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'Dubai had 14 million visitors in 2022 and 16 million in 2023. What was the percentage increase?',
          questionAr: 'كان لدى دبي 14 مليون زائر في 2022 و16 مليون في 2023. ما كانت نسبة الزيادة المئوية؟',
          answer: 'B',
          explanationEn: 'Percentage change = ((New - Old) ÷ Old) × 100 = ((16 - 14) ÷ 14) × 100 = (2 ÷ 14) × 100 ≈ 14.29%.',
          explanationAr: 'التغير المئوي = ((الجديد - القديم) ÷ القديم) × 100 = ((16 - 14) ÷ 14) × 100 = (2 ÷ 14) × 100 ≈ 14.29%.',
          difficulty: 3,
          options: [
            { optionEn: 'A) 12.5%', optionAr: 'أ) 12.5%', isCorrect: false },
            { optionEn: 'B) 14.29%', optionAr: 'ب) 14.29%', isCorrect: true },
            { optionEn: 'C) 16%', optionAr: 'ج) 16%', isCorrect: false },
            { optionEn: 'D) 20%', optionAr: 'د) 20%', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'If hotel occupancy in Abu Dhabi increased from 75% to 84%, what was the percentage increase?',
          questionAr: 'إذا زادت نسبة الإشغال الفندقي في أبوظبي من 75% إلى 84%، فما كانت نسبة الزيادة المئوية؟',
          answer: '12',
          explanationEn: 'Percentage increase = ((84 - 75) ÷ 75) × 100 = (9 ÷ 75) × 100 = 12%.',
          explanationAr: 'نسبة الزيادة المئوية = ((84 - 75) ÷ 75) × 100 = (9 ÷ 75) × 100 = 12%.',
          difficulty: 2
        }
      ]
    },
    // Probability - Lesson 10: Camel Racing Probabilities
    {
      conceptId: 'cmdsg158b000iy83d37ugwy08', // Basic Probability
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'In a camel race with 8 equally skilled camels, what is the probability that a specific camel wins?',
          questionAr: 'في سباق هجن مع 8 جمال ذات مهارات متساوية، ما هي احتمالية فوز جمل معين؟',
          answer: 'B',
          explanationEn: 'Probability = Number of favorable outcomes ÷ Total number of outcomes = 1 ÷ 8 = 0.125 or 12.5%.',
          explanationAr: 'الاحتمال = عدد النتائج المواتية ÷ العدد الإجمالي للنتائج = 1 ÷ 8 = 0.125 أو 12.5%.',
          difficulty: 2,
          options: [
            { optionEn: 'A) 1/4', optionAr: 'أ) 1/4', isCorrect: false },
            { optionEn: 'B) 1/8', optionAr: 'ب) 1/8', isCorrect: true },
            { optionEn: 'C) 1/16', optionAr: 'ج) 1/16', isCorrect: false },
            { optionEn: 'D) 8%', optionAr: 'د) 8%', isCorrect: false }
          ]
        },
        {
          type: 'NUMERICAL_ANSWER',
          questionEn: 'A standard die has 6 faces. What is the probability of rolling an even number?',
          questionAr: 'النرد القياسي له 6 وجوه. ما هي احتمالية رمي عدد زوجي؟',
          answer: '0.5',
          explanationEn: 'Even numbers: 2, 4, 6 (3 outcomes). Total outcomes: 6. Probability = 3/6 = 0.5 or 50%.',
          explanationAr: 'الأعداد الزوجية: 2، 4، 6 (3 نتائج). إجمالي النتائج: 6. الاحتمال = 3/6 = 0.5 أو 50%.',
          difficulty: 1
        }
      ]
    },
    {
      conceptId: 'cmdsg158b000gy83d6mmq7p56', // Independent Events
      exercises: [
        {
          type: 'TRUE_FALSE',
          questionEn: 'Rolling a die and flipping a coin are independent events.',
          questionAr: 'رمي النرد وقلب العملة هما حدثان مستقلان.',
          answer: 'true',
          explanationEn: 'Independent events are those where the outcome of one does not affect the outcome of the other.',
          explanationAr: 'الأحداث المستقلة هي تلك التي لا يؤثر نتيجة أحدها على نتيجة الآخر.',
          difficulty: 1
        },
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'If the probability of rain in Dubai tomorrow is 0.3 and the probability of a camel race being held is 0.8, and these are independent, what is the probability of both happening?',
          questionAr: 'إذا كانت احتمالية هطول المطر في دبي غدًا 0.3 واحتمالية إقامة سباق هجن 0.8، وهذه مستقلة، فما هي احتمالية حدوث كليهما؟',
          answer: 'C',
          explanationEn: 'For independent events: P(A and B) = P(A) × P(B) = 0.3 × 0.8 = 0.24 or 24%.',
          explanationAr: 'للأحداث المستقلة: P(A و B) = P(A) × P(B) = 0.3 × 0.8 = 0.24 أو 24%.',
          difficulty: 3,
          options: [
            { optionEn: 'A) 0.11', optionAr: 'أ) 0.11', isCorrect: false },
            { optionEn: 'B) 0.24', optionAr: 'ب) 0.24', isCorrect: true },
            { optionEn: 'C) 0.3', optionAr: 'ج) 0.3', isCorrect: false },
            { optionEn: 'D) 1.1', optionAr: 'د) 1.1', isCorrect: false }
          ]
        }
      ]
    },
    // Probability - Lesson 11: UAE Weather Patterns
    {
      conceptId: 'cmdsg158b000jy83drb828efd', // Theoretical vs Experimental Probability
      exercises: [
        {
          type: 'MULTIPLE_CHOICE',
          questionEn: 'The theoretical probability of rain in Dubai during July is 0.1. If it rained 3 out of 30 days in July, what is the experimental probability?',
          questionAr: 'الاحتمال النظري لهطول المطر في دبي خلال يوليو هو 0.1. إذا أمطرت 3 من 30 يومًا في يوليو، فما هو الاحتمال التجريبي؟',
          answer: 'A',
          explanationEn: 'Experimental probability = Number of times event occurred ÷ Total number of trials = 3 ÷ 30 = 0.1.',
          explanationAr: 'الاحتمال التجريبي = عدد مرات حدوث الحدث ÷ العدد الإجمالي للمحاولات = 3 ÷ 30 = 0.1.',
          difficulty: 2,
          options: [
            { optionEn: 'A) 0.1', optionAr: 'أ) 0.1', isCorrect: true },
            { optionEn: 'B) 0.3', optionAr: 'ب) 0.3', isCorrect: false },
            { optionEn: 'C) 0.03', optionAr: 'ج) 0.03', isCorrect: false },
            { optionEn: 'D) 0.01', optionAr: 'د) 0.01', isCorrect: false }
          ]
        },
        {
          type: 'TRUE_FALSE',
          questionEn: 'Theoretical probability is always equal to experimental probability.',
          questionAr: 'الاحتمال النظري يساوي دائمًا الاحتمال التجريبي.',
          answer: 'false',
          explanationEn: 'Theoretical and experimental probabilities can differ, especially with small sample sizes.',
          explanationAr: 'الاحتمالات النظرية والتجريبية يمكن أن تختلف، خاصة مع أحجام العينات الصغيرة.',
          difficulty: 1
        }
      ]
    }
  ]

  // Create exercises for each concept
  for (const { conceptId, exercises } of practiceQuestions) {
    for (const exercise of exercises) {
      const { options, ...exerciseData } = exercise
      
      // Create the exercise
      const createdExercise = await prisma.exercise.create({
        data: {
          conceptId,
          type: exercise.type as any,
          questionEn: exercise.questionEn,
          questionAr: exercise.questionAr,
          answer: exercise.answer,
          explanationEn: exercise.explanationEn,
          explanationAr: exercise.explanationAr,
          difficulty: exercise.difficulty,
          order: 1, // Will be updated later
          isActive: true
        }
      })

      // Create options for multiple choice questions
      if (options && exercise.type === 'MULTIPLE_CHOICE') {
        for (const option of options) {
          await prisma.exerciseOption.create({
            data: {
              exerciseId: createdExercise.id,
              optionEn: option.optionEn,
              optionAr: option.optionAr,
              isCorrect: option.isCorrect,
              order: options.indexOf(option) + 1
            }
          })
        }
      }
    }
  }

  console.log('Practice questions populated successfully!')
  console.log(`Created ${practiceQuestions.reduce((total, item) => total + item.exercises.length, 0)} total exercises`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })