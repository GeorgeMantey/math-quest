'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useLanguage } from '@/contexts/LanguageContext'
import { Calculator, Building, Car, ShoppingBag, Thermometer, Droplets, MapPin, TrendingUp, Globe } from 'lucide-react'

interface UAEExample {
  id: string
  titleEn: string
  titleAr: string
  scenarioEn: string
  scenarioAr: string
  questionEn: string
  questionAr: string
  solutionEn: string
  solutionAr: string
  difficulty: number
  icon: string
  realWorldConnectionEn: string
  realWorldConnectionAr: string
}

const TOPIC_EXAMPLES: Record<string, UAEExample[]> = {
  'Integers & Operations': [
    {
      id: 'int-1',
      titleEn: 'Dubai Mall Shopping Budget',
      titleAr: 'ميزانية التسوق في دبي مول',
      scenarioEn: 'Fatima has 500 AED to spend at Dubai Mall. She wants to buy several items and needs to calculate her remaining budget.',
      scenarioAr: 'لدى فاطمة 500 درهم إماراتي لتنفقها في دبي مول. تريد شراء عدة عناصر وتحتاج إلى حساب ميزانيتها المتبقية.',
      questionEn: 'Fatima buys a book for 85 AED, a game for 120 AED, and headphones for 175 AED. If she has a 10% discount on the game, how much money does she have left from her 500 AED budget?',
      questionAr: 'تشتري فاطمة كتابًا بمبلغ 85 درهم إماراتي، ولعبة بمبلغ 120 درهم إماراتي، وسماعات رأس بمبلغ 175 درهم إماراتي. إذا كان لديها خصم 10% على اللعبة، فكم من المال تبقى لها من ميزانيتها البالغة 500 درهم إماراتي؟',
      solutionEn: 'Step 1: Calculate game discount: 120 × 0.10 = 12 AED\nStep 2: Game price after discount: 120 - 12 = 108 AED\nStep 3: Total cost: 85 + 108 + 175 = 368 AED\nStep 4: Remaining money: 500 - 368 = 132 AED\nAnswer: Fatima has 132 AED left.',
      solutionAr: 'الخطوة 1: حساب خصم اللعبة: 120 × 0.10 = 12 درهم إماراتي\nالخطوة 2: سعر اللعبة بعد الخصم: 120 - 12 = 108 درهم إماراتي\nالخطوة 3: التكلفة الإجمالية: 85 + 108 + 175 = 368 درهم إماراتي\nالخطوة 4: المال المتبقي: 500 - 368 = 132 درهم إماراتي\nالإجابة: لدى فاطمة 132 درهم إماراتي متبقية.',
      difficulty: 2,
      icon: 'ShoppingBag',
      realWorldConnectionEn: 'This type of calculation is essential for budgeting and financial literacy, skills needed for everyday shopping and financial planning in the UAE.',
      realWorldConnectionAr: 'هذا النوع من الحسابات ضروري للميزانية والمعرفة المالية، وهي المهارات المطلوبة للتسوق اليومي والتخطيط المالي في الإمارات.'
    },
    {
      id: 'int-2',
      titleEn: 'Abu Dhabi Temperature Changes',
      titleAr: 'تغيرات درجة حرارة أبوظبي',
      scenarioEn: 'Temperature in Abu Dhabi can vary significantly throughout the day and between seasons.',
      scenarioAr: 'يمكن أن تختلف درجة الحرارة في أبوظبي بشكل كبير طوال اليوم وبين الفصول.',
      questionEn: 'In Abu Dhabi, the temperature at 6 AM was 18°C. By noon, it rose to 35°C. By 9 PM, it dropped to 24°C. What was the total temperature change from 6 AM to 9 PM? Express your answer as an integer.',
      questionAr: 'في أبوظبي، كانت درجة الحرارة الساعة 6 صباحًا 18°م. وبحلول الظهر، ارتفعت إلى 35°م. وبحلول الساعة 9 مساءً، انخفضت إلى 24°م. ما هو إجمالي تغير درجة الحرارة من الساعة 6 صباحًا إلى الساعة 9 مساءً؟ عبر عن إجابتك كعدد صحيح.',
      solutionEn: 'Step 1: Temperature change from 6 AM to noon: 35 - 18 = +17°C\nStep 2: Temperature change from noon to 9 PM: 24 - 35 = -11°C\nStep 3: Total change: +17 + (-11) = +6°C\nAnswer: The total temperature change was +6°C.',
      solutionAr: 'الخطوة 1: تغير درجة الحرارة من 6 صباحًا إلى الظهر: 35 - 18 = +17°م\nالخطوة 2: تغير درجة الحرارة من الظهر إلى 9 مساءً: 24 - 35 = -11°م\nالخطوة 3: التغيير الإجمالي: +17 + (-11) = +6°م\nالإجابة: كان إجمالي تغير درجة الحرارة +6°م.',
      difficulty: 3,
      icon: 'Thermometer',
      realWorldConnectionEn: 'Understanding temperature changes is important for weather forecasting, agriculture, and daily life planning in the UAE climate.',
      realWorldConnectionAr: 'فهم تغيرات درجة الحرارة مهم للتنبؤات الجوية والزراعة والتخطيط للحياة اليومية في مناخ الإمارات.'
    }
  ],
  'Fractions & Decimals': [
    {
      id: 'frac-1',
      titleEn: 'Sharjah Gold Souk Purchase',
      titleAr: 'شراء من سوق الذهب الشارقة',
      scenarioEn: 'A tourist wants to buy gold jewelry at the Sharjah Gold Souk and needs to calculate weights and prices.',
      scenarioAr: 'يريد سائح شراء مجوهرات ذهبية في سوق الذهب الشارقة ويحتاج إلى حساب الأوزان والأسعار.',
      questionEn: 'A gold chain weighs 3/4 of a tola (11.664 grams). If the price of gold is 250 AED per gram, what is the total cost of the gold chain? Round your answer to the nearest dirham.',
      questionAr: 'سلسلة ذهبية تزن 3/4 التولة (11.664 جرام). إذا كان سعر الذهب 250 درهم إماراتي للجرام، فما هي التكلفة الإجمالية لسلسلة الذهب؟ قرب إجابتك إلى أقرب درهم.',
      solutionEn: 'Step 1: Convert fraction to decimal: 3/4 = 0.75\nStep 2: Calculate weight in grams: 0.75 × 11.664 = 8.748 grams\nStep 3: Calculate total cost: 8.748 × 250 = 2,187 AED\nAnswer: The gold chain costs 2,187 AED.',
      solutionAr: 'الخطوة 1: تحويل الكسر إلى عشري: 3/4 = 0.75\nالخطوة 2: حساب الوزن بالجرام: 0.75 × 11.664 = 8.748 جرام\nالخطوة 3: حساب التكلفة الإجمالية: 8.748 × 250 = 2,187 درهم إماراتي\nالإجابة: تكلفة سلسلة الذهب 2,187 درهم إماراتي.',
      difficulty: 3,
      icon: 'ShoppingBag',
      realWorldConnectionEn: 'Gold trading is an important part of UAE culture and economy. Understanding fractions and decimals is crucial for accurate pricing.',
      realWorldConnectionAr: 'تجارة الذهب جزء مهم من ثقافة واقتصاد الإمارات. فهم الكسور والأرقام العشرية أمر حاسم للتسعير الدقيق.'
    },
    {
      id: 'frac-2',
      titleEn: 'Dubai Metro Fare Calculation',
      titleAr: 'حساب أجرة مترو دبي',
      scenarioEn: 'The Dubai Metro uses a zone-based fare system where passengers pay based on distance traveled.',
      scenarioAr: 'يستخدم مترو دبي نظام أجرة قائم على المناطق حيث يدفع الركاب بناءً على المسافة المقطوعة.',
      questionEn: 'A Dubai Metro ticket costs 3 AED for zones 1-2, 5.50 AED for zones 1-3, and 7.50 AED for zones 1-5. If a passenger travels 2/5 of the distance from zone 1 to zone 5, what fraction of the full fare (7.50 AED) should they pay? Express your answer as a decimal.',
      questionAr: 'تذكرة مترو دبي تكلف 3 درهم إماراتي للمناطق 1-2، و5.50 درهم إماراتي للمناطق 1-3، و7.50 درهم إماراتي للمناطق 1-5. إذا سافر راكب مسافة 2/5 من المنطقة 1 إلى المنطقة 5، فما جزء من الأجرة الكاملة (7.50 درهم إماراتي) يجب أن يدفعه؟ عبر عن إجابتك كرقم عشري.',
      solutionEn: 'Step 1: Convert fraction to decimal: 2/5 = 0.4\nStep 2: Calculate proportional fare: 0.4 × 7.50 = 3.00 AED\nStep 3: Express as decimal: 3.00\nAnswer: The passenger should pay 3.00 AED, which is 0.4 of the full fare.',
      solutionAr: 'الخطوة 1: تحويل الكسر إلى عشري: 2/5 = 0.4\nالخطوة 2: حساب الأجرة التناسبية: 0.4 × 7.50 = 3.00 درهم إماراتي\nالخطوة 3: التعبير كرقم عشري: 3.00\nالإجابة: يجب على الراكب أن يدفع 3.00 درهم إماراتي، وهو 0.4 من الأجرة الكاملة.',
      difficulty: 2,
      icon: 'Car',
      realWorldConnectionEn: 'Public transportation in the UAE uses mathematical calculations for fare structures, making fractions and decimals practical for daily commuting.',
      realWorldConnectionAr: 'تستخدم النقل العام في الإمارات الحسابات الرياضية لهياكل الأجرة، مما يجعل الكسور والأرقام العشرية عملية للتنقل اليومي.'
    }
  ],
  'Ratios & Proportions': [
    {
      id: 'ratio-1',
      titleEn: 'Burj Khalifa Scale Model',
      titleAr: 'نموذج مصغر لبرج خليفة',
      scenarioEn: 'An architect is creating a scale model of Burj Khalifa for a museum exhibition.',
      scenarioAr: 'المهندس المعماري ينشئ نموذجًا مصغرًا لبرج خليفة لمعرض متحف.',
      questionEn: 'Burj Khalifa is 828 meters tall. If a scale model is built at a ratio of 1:500, what is the height of the model in centimeters?',
      questionAr: 'برج خليفة بارتفاع 828 متر. إذا تم بناء نموذج مصغر بنسبة 1:500، فما هو ارتفاع النموذج بالسنتيمترات؟',
      solutionEn: 'Step 1: Set up the proportion: 1/500 = model height/828\nStep 2: Cross-multiply: 500 × model height = 1 × 828\nStep 3: Solve: model height = 828 ÷ 500 = 1.656 meters\nStep 4: Convert to centimeters: 1.656 × 100 = 165.6 cm\nAnswer: The model height is 165.6 cm.',
      solutionAr: 'الخطوة 1: إعداد النسبة: 1/500 = ارتفاع النموذج/828\nالخطوة 2: الضرب التبادلي: 500 × ارتفاع النموذج = 1 × 828\nالخطوة 3: الحل: ارتفاع النموذج = 828 ÷ 500 = 1.656 متر\nالخطوة 4: التحويل إلى سنتيمترات: 1.656 × 100 = 165.6 سم\nالإجابة: ارتفاع النموذج 165.6 سم.',
      difficulty: 3,
      icon: 'Building',
      realWorldConnectionEn: 'Scale models and proportions are used in UAE architecture and engineering for planning and visualization of major projects.',
      realWorldConnectionAr: 'تستخدم النماذج المصغرة والنسب في الهندسة المعمارية والهندسية في الإمارات للتخطيط والتصور للمشاريع الكبرى.'
    },
    {
      id: 'ratio-2',
      titleEn: 'UAE Population Growth',
      titleAr: 'نمو سكان الإمارات',
      scenarioEn: 'The UAE has experienced rapid population growth over the past decades.',
      scenarioAr: 'شهدت الإمارات نموًا سكانيًا سريعًا على مدى العقود الماضية.',
      questionEn: 'In 2000, the UAE population was 3 million. By 2020, it grew to 9.9 million. What is the ratio of the 2020 population to the 2000 population? Express your answer in simplest form.',
      questionAr: 'في عام 2000، كان عدد سكان الإمارات 3 ملايين. وبحلول عام 2020، نما إلى 9.9 ملايين. ما هي نسبة سكان 2020 إلى سكان 2000؟ عبر عن إجابتك في أبسط صورة.',
      solutionEn: 'Step 1: Write the ratio: 9.9 million : 3 million\nStep 2: Simplify by dividing both by 0.3: 33 : 10\nStep 3: Check if it can be simplified further (33 and 10 have no common factors)\nAnswer: The ratio is 33:10.',
      solutionAr: 'الخطوة 1: كتابة النسبة: 9.9 مليون : 3 ملايين\nالخطوة 2: التبسيط بقسمة الطرفين على 0.3: 33 : 10\nالخطوة 3: التحقق مما إذا كان يمكن تبسيطها أكثر (33 و 10 ليس لهما عوامل مشتركة)\nالإجابة: النسبة هي 33:10.',
      difficulty: 2,
      icon: 'TrendingUp',
      realWorldConnectionEn: 'Understanding population ratios helps in urban planning, resource allocation, and economic development in the rapidly growing UAE.',
      realWorldConnectionAr: 'فهم نسب السكان يساعد في التخطيط الحضري وتخصيص الموارد والتنمية الاقتصادية في الإمارات سريعة النمو.'
    }
  ],
  'Geometry & Measurement': [
    {
      id: 'geo-1',
      titleEn: 'Sheikh Zayed Grand Mosque Area',
      titleAr: 'مساحة جامع الشيخ زايد الكبير',
      scenarioEn: 'The Sheikh Zayed Grand Mosque in Abu Dhabi is known for its impressive architecture and large prayer hall.',
      scenarioAr: 'جامع الشيخ زايد الكبير في أبوظبي معروف بهندسته المعمارية المثيرة وصالة الصلاة الكبيرة.',
      questionEn: 'The main prayer hall of Sheikh Zayed Grand Mosque is rectangular with dimensions 74 meters by 74 meters. What is the area of the prayer hall in square meters? If each worshipper needs approximately 2 square meters, how many worshippers can fit in the hall?',
      questionAr: 'صالة الصلاة الرئيسية في جامع الشيخ زايد الكبير مستطيلة بأبعاد 74 مترًا × 74 مترًا. ما هي مساحة صالة الصلاة بالمتر المربع؟ إذا احتاج كل مصلٍ إلى حوالي 2 متر مربع، فكم عدد المصلين الذين يمكن أن يتسعوا في الصالة؟',
      solutionEn: 'Step 1: Calculate area: 74 × 74 = 5,476 square meters\nStep 2: Calculate number of worshippers: 5,476 ÷ 2 = 2,738\nAnswer: The area is 5,476 m² and it can accommodate 2,738 worshippers.',
      solutionAr: 'الخطوة 1: حساب المساحة: 74 × 74 = 5,476 متر مربع\nالخطوة 2: حساب عدد المصلين: 5,476 ÷ 2 = 2,738\nالإجابة: المساحة 5,476 م² ويمكنها استيعاب 2,738 مصليًا.',
      difficulty: 2,
      icon: 'Building',
      realWorldConnectionEn: 'Geometry and measurement are essential in UAE architecture for designing functional and beautiful spaces like mosques, palaces, and modern buildings.',
      realWorldConnectionAr: 'الهندسة والقياس ضرورية في الهندسة المعمارية الإماراتية لتصميم مساحات وظيفية وجميلة مثل المساجد والقصور والمباني الحديثة.'
    },
    {
      id: 'geo-2',
      titleEn: 'Dubai Marina Pool Volume',
      titleAr: 'حجم حمام السباحة في دبي مارينا',
      scenarioEn: 'A residential building in Dubai Marina has a swimming pool that needs regular maintenance.',
      scenarioAr: 'مبنى سكني في دبي مارينا به حمام سباحة يحتاج إلى صيانة منتظمة.',
      questionEn: 'The swimming pool is rectangular with dimensions 25 meters by 12 meters and has a constant depth of 1.8 meters. What is the volume of water needed to fill the pool in cubic meters? If water costs 3.50 AED per cubic meter, what is the total cost to fill the pool?',
      questionAr: 'حمام السباحة مستطيل بأبعاد 25 مترًا × 12 مترًا وله عمق ثابت 1.8 متر. ما هو حجم الماء المطلوب لملء حمام السباحة بالمتر المكعب؟ إذا كان الماء يكلف 3.50 درهم إماراتي للمتر المكعب، فما هي التكلفة الإجمالية لملء حمام السباحة؟',
      solutionEn: 'Step 1: Calculate volume: 25 × 12 × 1.8 = 540 cubic meters\nStep 2: Calculate cost: 540 × 3.50 = 1,890 AED\nAnswer: The volume is 540 m³ and the cost is 1,890 AED.',
      solutionAr: 'الخطوة 1: حساب الحجم: 25 × 12 × 1.8 = 540 متر مكعب\nالخطوة 2: حساب التكلفة: 540 × 3.50 = 1,890 درهم إماراتي\nالإجابة: الحجم 540 م³ والتكلفة 1,890 درهم إماراتي.',
      difficulty: 3,
      icon: 'Droplets',
      realWorldConnectionEn: 'Volume calculations are important for water management in UAE buildings, pools, and landscaping projects.',
      realWorldConnectionAr: 'حسابات الحجم مهمة لإدارة المياه في مباني الإمارات وحمامات السباحة ومشاريع تنسيق المواقع.'
    }
  ],
  'Data & Statistics': [
    {
      id: 'data-1',
      titleEn: 'Dubai Tourism Statistics',
      titleAr: 'إحصائيات السياحة في دبي',
      scenarioEn: 'Dubai Tourism Board collects data on visitors from different countries each year.',
      scenarioAr: 'جذب سياحة دبي يجمع بيانات عن الزوار من مختلف البلدان كل عام.',
      questionEn: 'In 2023, Dubai received 16 million visitors. The top 3 source countries were: India (2.5 million), Saudi Arabia (1.8 million), and UK (1.2 million). What percentage of total visitors came from these three countries combined? Round your answer to the nearest whole number.',
      questionAr: 'في عام 2023، استقبلت دبي 16 مليون زائر. كانت أهم 3 دول مصدر: الهند (2.5 مليون)، والمملكة العربية السعودية (1.8 مليون)، والمملكة المتحدة (1.2 مليون). ما نسبة إجمالي الزوار الذين جاءوا من هذه الدول الثلاث مجتمعة؟ قرب إجابتك إلى أقرب عدد صحيح.',
      solutionEn: 'Step 1: Total visitors from top 3 countries: 2.5 + 1.8 + 1.2 = 5.5 million\nStep 2: Calculate percentage: (5.5 ÷ 16) × 100 = 34.375%\nStep 3: Round to nearest whole number: 34%\nAnswer: 34% of visitors came from the top 3 countries.',
      solutionAr: 'الخطوة 1: إجمالي الزوار من أهم 3 دول: 2.5 + 1.8 + 1.2 = 5.5 مليون\nالخطوة 2: حساب النسبة المئوية: (5.5 ÷ 16) × 100 = 34.375%\nالخطوة 3: التقريب إلى أقرب عدد صحيح: 34%\nالإجابة: 34% من الزوار جاءوا من أهم 3 دول.',
      difficulty: 2,
      icon: 'TrendingUp',
      realWorldConnectionEn: 'Data analysis helps UAE tourism authorities make informed decisions about marketing, infrastructure, and services.',
      realWorldConnectionAr: 'تحليل البيانات يساعد سلطات السياحة في الإمارات على اتخاذ قرارات مستنيرة حول التسويق والبنية التحتية والخدمات.'
    },
    {
      id: 'data-2',
      titleEn: 'UAE Weather Data Analysis',
      titleAr: 'تحليل بيانات طقس الإمارات',
      scenarioEn: 'The UAE National Center of Meteorology collects temperature data throughout the year.',
      scenarioAr: 'المركز الوطني للأرصاد الجوية في الإمارات يجمع بيانات درجة الحرارة على مدار العام.',
      questionEn: 'The average monthly temperatures in Dubai for summer months (June, July, August) are: 36°C, 38°C, and 39°C. What is the mean temperature for these three months? What is the range of temperatures?',
      questionAr: 'متوسطات درجات الحرارة الشهرية في دبي لأشهر الصيف (يونيو، يوليو، أغسطس) هي: 36°م، 38°م، و39°م. ما هو متوسط درجة الحرارة لهذه الأشهر الثلاثة؟ ما هو مدى درجات الحرارة؟',
      solutionEn: 'Step 1: Calculate mean: (36 + 38 + 39) ÷ 3 = 113 ÷ 3 = 37.67°C\nStep 2: Calculate range: 39 - 36 = 3°C\nAnswer: Mean temperature is 37.67°C and range is 3°C.',
      solutionAr: 'الخطوة 1: حساب المتوسط: (36 + 38 + 39) ÷ 3 = 113 ÷ 3 = 37.67°م\nالخطوة 2: حساب المدى: 39 - 36 = 3°م\nالإجابة: متوسط درجة الحرارة 37.67°م والمدى 3°م.',
      difficulty: 2,
      icon: 'Thermometer',
      realWorldConnectionEn: 'Statistical analysis of weather data is crucial for climate studies, agriculture, and urban planning in the UAE.',
      realWorldConnectionAr: 'التحليل الإحصائي لبيانات الطقس حاسم لدراسات المناخ والزراعة والتخطيط الحضري في الإمارات.'
    }
  ],
  'Probability': [
    {
      id: 'prob-1',
      titleEn: 'Dubai Shopping Festival Raffle',
      titleAr: 'سحب على جوائز مهرجان دبي للتسوق',
      scenarioEn: 'During Dubai Shopping Festival, shoppers can enter raffle draws to win prizes.',
      scenarioAr: 'خلال مهرجان دبي للتسوق، يمكن للمتسوقين الدخول في سحوبات على جوائز.',
      questionEn: 'In a raffle draw, there are 1,000 tickets sold. Only 50 tickets are winning tickets. If you buy 3 tickets, what is the probability that at least one of your tickets is a winner? Express your answer as a percentage rounded to one decimal place.',
      questionAr: 'في سحب على جوائز، تم بيع 1,000 تذكرة. فقط 50 تذكرة هي تذاكر فائزة. إذا اشتريت 3 تذاكر، فما هي احتمالية أن يكون على الأقل واحدة من تذاكرك فائزة؟ عبر عن إجابتك كنسبة مئوية مقربة لأقرب منزلة عشرية واحدة.',
      solutionEn: 'Step 1: Probability of not winning with one ticket: (1000-50)/1000 = 950/1000 = 0.95\nStep 2: Probability of not winning with 3 tickets: 0.95³ = 0.857375\nStep 3: Probability of winning at least once: 1 - 0.857375 = 0.142625\nStep 4: Convert to percentage: 0.142625 × 100 = 14.3%\nAnswer: The probability is 14.3%.',
      solutionAr: 'الخطوة 1: احتمالية عدم الفوز بتذكرة واحدة: (1000-50)/1000 = 950/1000 = 0.95\nالخطوة 2: احتمالية عدم الفوز بـ 3 تذاكر: 0.95³ = 0.857375\nالخطوة 3: احتمالية الفوز مرة واحدة على الأقل: 1 - 0.857375 = 0.142625\nالخطوة 4: التحويل إلى نسبة مئوية: 0.142625 × 100 = 14.3%\nالإجابة: الاحتمالية هي 14.3%.',
      difficulty: 4,
      icon: 'ShoppingBag',
      realWorldConnectionEn: 'Probability calculations are used in UAE marketing campaigns, lotteries, and risk assessment for businesses.',
      realWorldConnectionAr: 'تستخدم حسابات الاحتمالية في الحملات التسويقية في الإمارات واليانصيب وتقييم المخاطر للشركات.'
    },
    {
      id: 'prob-2',
      titleEn: 'Abu Dhabi Traffic Lights',
      titleAr: 'إشارات المرور في أبوظبي',
      scenarioEn: 'Traffic lights in Abu Dhabi follow specific timing patterns for different directions.',
      scenarioAr: 'إشارات المرور في أبوظبي تتبع أنماط توقيت محددة لاتجاهات مختلفة.',
      questionEn: 'At a particular intersection in Abu Dhabi, the traffic light stays green for east-west traffic for 45 seconds and red for 75 seconds. If you arrive at the intersection at a random time, what is the probability that you will have to wait more than 30 seconds for a green light?',
      questionAr: 'في تقاطع معين في أبوظبي، تبقى إشارة المرور خضراء لحركة المرور الشرق-غرب لمدة 45 ثانية وحمراء لمدة 75 ثانية. إذا وصلت إلى التقاطع في وقت عشوائي، فما هي احتمالية أن تضطر إلى الانتظار أكثر من 30 ثانية للحصول على ضوء أخضر؟',
      solutionEn: 'Step 1: Total cycle time: 45 + 75 = 120 seconds\nStep 2: Time when you wait more than 30 seconds: 75 - 30 = 45 seconds\nStep 3: Probability: 45/120 = 0.375\nStep 4: Convert to percentage: 0.375 × 100 = 37.5%\nAnswer: The probability is 37.5%.',
      solutionAr: 'الخطوة 1: إجمالي وقت الدورة: 45 + 75 = 120 ثانية\nالخطوة 2: الوقت عندما تنتظر أكثر من 30 ثانية: 75 - 30 = 45 ثانية\nالخطوة 3: الاحتمالية: 45/120 = 0.375\nالخطوة 4: التحويل إلى نسبة مئوية: 0.375 × 100 = 37.5%\nالإجابة: الاحتمالية هي 37.5%.',
      difficulty: 3,
      icon: 'Car',
      realWorldConnectionEn: 'Probability is used in traffic engineering to optimize signal timing and reduce congestion in UAE cities.',
      realWorldConnectionAr: 'تستخدم الاحتمالات في هندسة المرور لتحسين توقيت الإشارات وتقليل الازدحام في مدن الإمارات.'
    }
  ]
}

const ICON_COMPONENTS = {
  ShoppingBag,
  Building,
  Car,
  Thermometer,
  Droplets,
  MapPin,
  TrendingUp,
  Calculator,
  Globe
}

interface UAEExamplesProps {
  topic: string
}

export default function UAEExamples({ topic }: UAEExamplesProps) {
  const { language, isRTL, t } = useLanguage()
  
  const examples = TOPIC_EXAMPLES[topic] || []

  const getIconComponent = (iconName: string) => {
    const IconComponent = ICON_COMPONENTS[iconName as keyof typeof ICON_COMPONENTS]
    return IconComponent ? <IconComponent className="w-5 h-5" /> : <Calculator className="w-5 h-5" />
  }

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    if (difficulty <= 3) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }

  if (examples.length === 0) {
    return (
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <MapPin className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-400">
              {language === 'en' ? 'No UAE examples available' : 'لا توجد أمثلة إماراتية متاحة'}
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              {language === 'en' 
                ? 'UAE examples for this topic will be available soon.'
                : 'ستكون الأمثلة الإماراتية لهذا الموضوع متاحة قريبًا.'
              }
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg shadow-lg">
          <MapPin className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            {t('uae.realWorldApplications')}
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            {t('uae.discover')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {examples.map((example, index) => (
          <Card key={example.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-600"></div>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg">
                    {getIconComponent(example.icon)}
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold">
                      {language === 'en' ? example.titleEn : example.titleAr}
                    </CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {t('uae.example')} {index + 1}
                      </Badge>
                      <Badge variant="outline" className={`text-xs ${getDifficultyColor(example.difficulty)}`}>
                        {t('difficulty')} {example.difficulty}/5
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Scenario */}
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white mb-2 text-sm flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{t('uae.scenario')}</span>
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {language === 'en' ? example.scenarioEn : example.scenarioAr}
                </p>
              </div>

              {/* Question */}
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white mb-2 text-sm flex items-center space-x-2">
                  <Calculator className="w-4 h-4" />
                  <span>{t('uae.question')}</span>
                </h4>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                  {language === 'en' ? example.questionEn : example.questionAr}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white mb-2 text-sm flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>{t('uae.solution')}</span>
                </h4>
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line font-mono">
                    {language === 'en' ? example.solutionEn : example.solutionAr}
                  </p>
                </div>
              </div>

              {/* Real-World Connection */}
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white mb-2 text-sm flex items-center space-x-2">
                  <Building className="w-4 h-4" />
                  <span>{t('uae.realWorldConnection')}</span>
                </h4>
                <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg">
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                    {language === 'en' ? example.realWorldConnectionEn : example.realWorldConnectionAr}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}