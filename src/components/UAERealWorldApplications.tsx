'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { useLanguage } from '@/contexts/LanguageContext'
import { aiService } from '@/lib/ai-service'
import { Loader2, Calculator, MapPin, Building, Car, ShoppingBag, Thermometer, Droplets, Lightbulb, CheckCircle, AlertCircle, Filter } from 'lucide-react'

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
  topic: string
  difficulty: number
  icon: string
}

interface MathProblem {
  question: string
  answer: string
  explanation: string
  steps: string[]
}

const UAE_EXAMPLES: UAEExample[] = [
  {
    id: '1',
    titleEn: 'Dubai Mall Shopping',
    titleAr: 'التسوق في دبي مول',
    scenarioEn: 'Ahmed is shopping at Dubai Mall and wants to buy items with different prices.',
    scenarioAr: 'أحمد يتسوق في دبي مول ويريد شراء عناصر بأسعار مختلفة.',
    questionEn: 'Ahmed buys a laptop for 2,499 AED and a phone for 1,299 AED. If he has a 15% discount coupon, how much will he pay in total?',
    questionAr: 'يشتري أحمد جهاز كمبيوتر محمول بمبلغ 2,499 درهم إماراتي وهاتفًا بمبلغ 1,299 درهم إماراتي. إذا كان لديه قسيمة خصم 15%، فكم سيدفع في المجموع؟',
    solutionEn: 'Original total: 2,499 + 1,299 = 3,798 AED\nDiscount amount: 3,798 × 0.15 = 569.70 AED\nFinal price: 3,798 - 569.70 = 3,228.30 AED',
    solutionAr: 'المجموع الأصلي: 2,499 + 1,299 = 3,798 درهم إماراتي\nمبلغ الخصم: 3,798 × 0.15 = 569.70 درهم إماراتي\nالسعر النهائي: 3,798 - 569.70 = 3,228.30 درهم إماراتي',
    topic: 'Integers & Operations',
    difficulty: 2,
    icon: 'ShoppingBag'
  },
  {
    id: '2',
    titleEn: 'Burj Khalifa Height',
    titleAr: 'ارتفاع برج خليفة',
    scenarioEn: 'Burj Khalifa is the tallest building in the world at 828 meters.',
    scenarioAr: 'برج خليفة هو أطول مبنى في العالم بارتفاع 828 مترًا.',
    questionEn: 'If Burj Khalifa is 828 meters tall and a person is 1.7 meters tall, how many times taller is the building than the person? Express your answer as a decimal.',
    questionAr: 'إذا كان برج خليفة بارتفاع 828 متر وشخص بارتفاع 1.7 متر، فكم مرة يكون المبنى أطول من الشخص؟ عبر عن إجابتك كرقم عشري.',
    solutionEn: 'Height ratio = Building height ÷ Person height\nHeight ratio = 828 ÷ 1.7\nHeight ratio = 487.06\nThe building is 487.06 times taller than the person.',
    solutionAr: 'نسبة الارتفاع = ارتفاع المبنى ÷ ارتفاع الشخص\nنسبة الارتفاع = 828 ÷ 1.7\nنسبة الارتفاع = 487.06\nالمبنى أطول من الشخص بمقدار 487.06 مرة.',
    topic: 'Ratios & Proportions',
    difficulty: 3,
    icon: 'Building'
  },
  {
    id: '3',
    titleEn: 'Abu Dhabi to Dubai Travel',
    titleAr: 'السفر من أبوظبي إلى دبي',
    scenarioEn: 'Fatima travels from Abu Dhabi to Dubai for work.',
    scenarioAr: 'تسافر فاطمة من أبوظبي إلى دبي للعمل.',
    questionEn: 'The distance from Abu Dhabi to Dubai is 139 km. If Fatima drives at an average speed of 110 km/h, how long will her journey take in hours and minutes?',
    questionAr: 'المسافة من أبوظبي إلى دبي هي 139 كم. إذا كانت فاطمة تقود بسرعة متوسطة 110 كم/ساعة، فكم ستستغرق رحلتها بالساعات والدقائق؟',
    solutionEn: 'Time = Distance ÷ Speed\nTime = 139 km ÷ 110 km/h\nTime = 1.264 hours\nConvert to hours and minutes: 1 hour + 0.264 × 60 minutes = 1 hour 16 minutes',
    solutionAr: 'الوقت = المسافة ÷ السرعة\nالوقت = 139 كم ÷ 110 كم/ساعة\nالوقت = 1.264 ساعة\nالتحويل إلى ساعات ودقائق: 1 ساعة + 0.264 × 60 دقيقة = 1 ساعة 16 دقيقة',
    topic: 'Ratios & Proportions',
    difficulty: 2,
    icon: 'Car'
  },
  {
    id: '4',
    titleEn: 'Desert Temperature',
    titleAr: 'درجة حرارة الصحراء',
    scenarioEn: 'Temperature in the UAE desert varies greatly between day and night.',
    scenarioAr: 'تختلف درجة حرارة صحراء الإمارات بشكل كبير بين الليل والنهار.',
    questionEn: 'In the UAE desert, the temperature at noon is 45°C and drops to 18°C at midnight. What is the temperature difference in degrees Fahrenheit? (Use the formula: F = (C × 9/5) + 32)',
    questionAr: 'في صحراء الإمارات، تكون درجة الحرارة عند الظهر 45°م وتنخفض إلى 18°م عند منتصف الليل. ما هو فرق درجة الحرارة بالدرجات فهرنهايت؟ (استخدم المعادلة: ف = (س × 9/5) + 32)',
    solutionEn: 'Temperature difference in Celsius: 45°C - 18°C = 27°C\nConvert to Fahrenheit: F = (27 × 9/5) + 32\nF = 48.6 + 32 = 80.6°F\nThe temperature difference is 80.6°F',
    solutionAr: 'فرق درجة الحرارة بالدرجات المئوية: 45°م - 18°م = 27°م\nالتحويل إلى فهرنهايت: ف = (27 × 9/5) + 32\nف = 48.6 + 32 = 80.6°ف\nفرق درجة الحرارة هو 80.6°ف',
    topic: 'Geometry & Measurement',
    difficulty: 3,
    icon: 'Thermometer'
  },
  {
    id: '5',
    titleEn: 'Date Farm Water Usage',
    titleAr: 'استخدام الماء في مزارع التمر',
    scenarioEn: 'Date farms in Al Ain need careful water management.',
    scenarioAr: 'تحتاج مزارع التمر في العين إلى إدارة دقيقة للمياه.',
    questionEn: 'A date farm in Al Ain uses 75 liters of water per palm tree per day. If the farm has 120 palm trees, how much water is used in one week (7 days)?',
    questionAr: 'تستخدم مزرعة تمر في العين 75 لترًا من الماء لكل شجرة نخيل في اليوم. إذا كانت المزرعة تحتوي على 120 شجرة نخيل، فكم من الماء يستخدم في أسبوع واحد (7 أيام)؟',
    solutionEn: 'Water per day: 75 liters × 120 trees = 9,000 liters\nWater per week: 9,000 liters × 7 days = 63,000 liters\nTotal water used: 63,000 liters',
    solutionAr: 'الماء في اليوم: 75 لتر × 120 شجرة = 9,000 لتر\nالماء في الأسبوع: 9,000 لتر × 7 أيام = 63,000 لتر\nإجمالي الماء المستخدم: 63,000 لتر',
    topic: 'Data & Statistics',
    difficulty: 2,
    icon: 'Droplets'
  },
  {
    id: '6',
    titleEn: 'Dubai Metro Probability',
    titleAr: 'احتمالية مترو دبي',
    scenarioEn: 'Dubai Metro runs on a schedule with different train frequencies.',
    scenarioAr: 'يعمل مترو دبي وفق جدول زمني بترددات قطارات مختلفة.',
    questionEn: 'Dubai Metro Red Line trains arrive every 4 minutes during peak hours. If you arrive at the station at a random time, what is the probability you will wait less than 2 minutes for the next train?',
    questionAr: 'تصل قطارات الخط الأحمر لمترو دبي كل 4 دقائق خلال ساعات الذروة. إذا وصلت إلى المحطة في وقت عشوائي، ما هي احتمالية أن تنتظر أقل من دقيقتين للقطار التالي؟',
    solutionEn: 'Total possible waiting time: 4 minutes\nFavorable waiting time: 2 minutes\nProbability = Favorable time ÷ Total time\nProbability = 2 ÷ 4 = 0.5 or 50%\nThere is a 50% chance of waiting less than 2 minutes.',
    solutionAr: 'إجمالي وقت الانتظار الممكن: 4 دقائق\nوقت الانتظار المواتي: 2 دقيقة\nالاحتمالية = الوقت المواتي ÷ الوقت الإجمالي\nالاحتمالية = 2 ÷ 4 = 0.5 أو 50%\nهناك احتمالية 50% للانتظار أقل من دقيقتين.',
    topic: 'Probability',
    difficulty: 3,
    icon: 'Car'
  },
  {
    id: '7',
    titleEn: 'Sheikh Zayed Grand Mosque Geometry',
    titleAr: 'هندسة مسجد الشيخ زايد الكبير',
    scenarioEn: 'Sheikh Zayed Grand Mosque features stunning Islamic geometric patterns and precise architectural calculations.',
    scenarioAr: 'يتميز مسجد الشيخ زايد الكبير بأنماط هندسية إسلامية مذهلة وحسابات معمارية دقيقة.',
    questionEn: 'The main prayer hall of Sheikh Zayed Grand Mosque has a rectangular floor measuring 75 meters by 65 meters. The hall features 82 domes arranged in a specific geometric pattern. If each dome has a circular base with a diameter of 8 meters, calculate: a) The total area of the main prayer hall floor, b) The total area covered by dome bases, c) The percentage of the floor area not covered by domes.',
    questionAr: 'قاعة الصلاة الرئيسية في مسجد الشيخ زايد الكبير لها أرضية مستطيلة قياسها 75 مترًا × 65 مترًا. تتميز القاعة بـ 82 قبة مرتبة في نمط هندسي معين. إذا كان لكل قبة قاعدة دائرية قطرها 8 أمتار، احسب: أ) إجمالي مساحة أرضية قاعة الصلاة الرئيسية، ب) إجمالي المساحة المغطاة بقواعد القباب، ج) النسبة المئوية لمساحة الأرضية غير المغطاة بالقباب.',
    solutionEn: 'a) Area of rectangular floor:\n   Area = length × width\n   Area = 75 m × 65 m = 4,875 m²\n\nb) Area of one dome base:\n   Radius = diameter ÷ 2 = 8 m ÷ 2 = 4 m\n   Area = π × r² = 3.14159 × 4² = 3.14159 × 16 = 50.27 m²\n   Total dome area = 50.27 m² × 82 domes = 4,122.14 m²\n\nc) Uncovered area and percentage:\n   Uncovered area = Total area - Dome area\n   Uncovered area = 4,875 m² - 4,122.14 m² = 752.86 m²\n   Percentage uncovered = (752.86 ÷ 4,875) × 100 = 15.45%\n\nTherefore, 15.45% of the floor area remains uncovered by dome bases.',
    solutionAr: 'أ) مساحة الأرضية المستطيلة:\n   المساحة = الطول × العرض\n   المساحة = 75 م × 65 م = 4,875 م²\n\nب) مساحة قاعدة قبة واحدة:\n   نصف القطر = القطر ÷ 2 = 8 م ÷ 2 = 4 م\n   المساحة = π × نق² = 3.14159 × 4² = 3.14159 × 16 = 50.27 م²\n   إجمالي مساحة القباب = 50.27 م² × 82 قبة = 4,122.14 م²\n\nج) المساحة غير المغطاة والنسبة المئوية:\n   المساحة غير المغطاة = إجمالي المساحة - مساحة القباب\n   المساحة غير المغطاة = 4,875 م² - 4,122.14 م² = 752.86 م²\n   النسبة المئوية غير المغطاة = (752.86 ÷ 4,875) × 100 = 15.45%\n\nلذلك، 15.45% من مساحة الأرضية تبقى غير مغطاة بقواعد القباب.',
    topic: 'Geometry & Measurement',
    difficulty: 4,
    icon: 'Building'
  }
]

// Comprehensive math examples for students to follow
const MATH_EXAMPLES = {
  shopping: {
    titleEn: 'Shopping Math Example',
    titleAr: 'مثال رياضي للتسوق',
    descriptionEn: 'Learn how to calculate discounts, VAT, and total costs in UAE shopping scenarios.',
    descriptionAr: 'تعلم كيف تحسب الخصومات وضريبة القيمة المضافة والتكاليف الإجمالية في سيناريوهات التسوق في الإمارات.',
    example: {
      problemEn: 'Example: Mariam wants to buy a traditional Abaya for 350 AED at Dubai Mall. There is a 20% discount, and 5% VAT applies to the discounted price. What is the final amount Mariam pays?',
      problemAr: 'مثال: تريد مريم شراء عباءة تقليدية بمبلغ 350 درهم إماراتي في دبي مول. يوجد خصم 20%، وتطبق ضريبة القيمة المضافة 5% على السعر المخفض. ما هو المبلغ النهائي الذي تدفعه مريم؟',
      stepByStepEn: [
        'Step 1: Calculate the discount amount',
        'Discount = 20% of 350 AED = 0.20 × 350 = 70 AED',
        'Step 2: Find the discounted price',
        'Discounted price = Original price - Discount = 350 - 70 = 280 AED',
        'Step 3: Calculate VAT on the discounted price',
        'VAT = 5% of 280 AED = 0.05 × 280 = 14 AED',
        'Step 4: Calculate the final amount',
        'Final amount = Discounted price + VAT = 280 + 14 = 294 AED',
        'Answer: Mariam pays 294 AED'
      ],
      stepByStepAr: [
        'الخطوة 1: احسب مبلغ الخصم',
        'الخصم = 20% من 350 درهم = 0.20 × 350 = 70 درهم',
        'الخطوة 2: اوجد السعر المخفض',
        'السعر المخفض = السعر الأصلي - الخصم = 350 - 70 = 280 درهم',
        'الخطوة 3: احسب ضريبة القيمة المضافة على السعر المخفض',
        'ضريبة القيمة المضافة = 5% من 280 درهم = 0.05 × 280 = 14 درهم',
        'الخطوة 4: احسب المبلغ النهائي',
        'المبلغ النهائي = السعر المخفض + ضريبة القيمة المضافة = 280 + 14 = 294 درهم',
        'الإجابة: تدفع مريم 294 درهم إماراتي'
      ],
      practiceProblemEn: 'Try this: Ahmed buys a laptop for 2,200 AED with 15% discount and 5% VAT. What is the final cost?',
      practiceProblemAr: 'جرب هذا: يشتري أحمد جهاز كمبيوتر محمول بمبلغ 2,200 درهم إماراتي بخصم 15% وضريبة قيمة مضافة 5%. ما هي التكلفة النهائية؟'
    }
  },
  architecture: {
    titleEn: 'Architecture Math Example',
    titleAr: 'مثال رياضي للهندسة المعمارية',
    descriptionEn: 'Learn how to calculate areas, volumes, and ratios in UAE architectural projects.',
    descriptionAr: 'تعلم كيف تحسب المساحات والحجوم والنسب في المشاريع المعمارية الإماراتية.',
    example: {
      problemEn: 'Example: Burj Khalifa has a rectangular base measuring 180 meters by 180 meters. If the building occupies 85% of this base area, what is the actual floor area of the base?',
      problemAr: 'مثال: برج خليفة له قاعدة مستطيلة قياسها 180 مترًا × 180 مترًا. إذا كان المبنى يشغل 85% من مساحة القاعدة هذه، فما هي مساحة الأرضية الفعلية للقاعدة؟',
      stepByStepEn: [
        'Step 1: Calculate the total base area',
        'Total area = length × width = 180 m × 180 m = 32,400 m²',
        'Step 2: Calculate the occupied area (85% of total)',
        'Occupied area = 85% of 32,400 m² = 0.85 × 32,400 = 27,540 m²',
        'Step 3: Calculate the unoccupied area',
        'Unoccupied area = Total area - Occupied area = 32,400 - 27,540 = 4,860 m²',
        'Answer: The actual floor area of the base is 27,540 m²'
      ],
      stepByStepAr: [
        'الخطوة 1: احسب إجمالي مساحة القاعدة',
        'إجمالي المساحة = الطول × العرض = 180 م × 180 م = 32,400 م²',
        'الخطوة 2: احسب المساحة المشغولة (85% من الإجمالي)',
        'المساحة المشغولة = 85% من 32,400 م² = 0.85 × 32,400 = 27,540 م²',
        'الخطوة 3: احسب المساحة غير المشغولة',
        'المساحة غير المشغولة = إجمالي المساحة - المساحة المشغولة = 32,400 - 27,540 = 4,860 م²',
        'الإجابة: مساحة الأرضية الفعلية للقاعدة هي 27,540 م²'
      ],
      practiceProblemEn: 'Try this: A plaza in Abu Dhabi measures 120m × 90m. If 70% is used for landscaping, what area remains for other purposes?',
      practiceProblemAr: 'جرب هذا: ساحة في أبوظبي قياسها 120م × 90م. إذا تم استخدام 70% للتنسيق، فما المساحة المتبقية لأغراض أخرى؟'
    }
  },
  mosque: {
    titleEn: 'Islamic Architecture Math Example',
    titleAr: 'مثال رياضي للعمارة الإسلامية',
    descriptionEn: 'Learn how to calculate geometric patterns, areas, and proportions in Islamic architecture.',
    descriptionAr: 'تعلم كيف تحسب الأنماط الهندسية والمساحات والنسب في العمارة الإسلامية.',
    example: {
      problemEn: 'Example: A prayer hall in a UAE mosque has a rectangular floor measuring 50m by 30m. The hall is covered by 24 identical circular carpets, each with a diameter of 5m. Calculate: a) Total floor area, b) Total carpet area, c) Percentage of floor covered by carpets.',
      problemAr: 'مثال: قاعة صلاة في مسجد إماراتي لها أرضية مستطيلة قياسها 50م × 30م. تغطي القاعة 24 سجادة دائرية متطابقة، كل منها قطرها 5م. احسب: أ) إجمالي مساحة الأرضية، ب) إجمالي مساحة السجاد، ج) النسبة المئوية للأرضية المغطاة بالسجاد.',
      stepByStepEn: [
        'Step 1: Calculate total floor area',
        'Floor area = length × width = 50m × 30m = 1,500 m²',
        'Step 2: Calculate area of one carpet',
        'Radius = diameter ÷ 2 = 5m ÷ 2 = 2.5m',
        'Carpet area = π × r² = 3.14159 × (2.5)² = 3.14159 × 6.25 = 19.63 m²',
        'Step 3: Calculate total carpet area',
        'Total carpet area = 19.63 m² × 24 carpets = 471.12 m²',
        'Step 4: Calculate percentage covered',
        'Percentage covered = (Total carpet area ÷ Floor area) × 100',
        'Percentage covered = (471.12 ÷ 1,500) × 100 = 31.41%',
        'Answer: Floor area = 1,500 m², Carpet area = 471.12 m², Coverage = 31.41%'
      ],
      stepByStepAr: [
        'الخطوة 1: احسب إجمالي مساحة الأرضية',
        'مساحة الأرضية = الطول × العرض = 50م × 30م = 1,500 م²',
        'الخطوة 2: احسب مساحة سجادة واحدة',
        'نصف القطر = القطر ÷ 2 = 5م ÷ 2 = 2.5م',
        'مساحة السجادة = π × نق² = 3.14159 × (2.5)² = 3.14159 × 6.25 = 19.63 م²',
        'الخطوة 3: احسب إجمالي مساحة السجاد',
        'إجمالي مساحة السجاد = 19.63 م² × 24 سجادة = 471.12 م²',
        'الخطوة 4: احسب النسبة المئوية المغطاة',
        'النسبة المئوية المغطاة = (إجمالي مساحة السجاد ÷ مساحة الأرضية) × 100',
        'النسبة المئوية المغطاة = (471.12 ÷ 1,500) × 100 = 31.41%',
        'الإجابة: مساحة الأرضية = 1,500 م²، مساحة السجاد = 471.12 م²، التغطية = 31.41%'
      ],
      practiceProblemEn: 'Try this: A mosque courtyard is 40m × 35m with 16 fountains, each in a circular pool with diameter 3m. What percentage of the courtyard is covered by pools?',
      practiceProblemAr: 'جرب هذا: فناء مسجد 40م × 35م به 16 نافورة، كل منها في بركة دائرية قطرها 3م. ما النسبة المئوية للفناء المغطاة بالبرك؟'
    }
  },
  transportation: {
    titleEn: 'Transportation Math Example',
    titleAr: 'مثال رياضي للنقل',
    descriptionEn: 'Learn how to calculate speed, distance, time, and fuel costs in UAE transportation.',
    descriptionAr: 'تعلم كيف تحسب السرعة والمسافة والوقت وتكاليف الوقود في النقل الإماراتي.',
    example: {
      problemEn: 'Example: A taxi travels from Dubai International Airport to Downtown Dubai, a distance of 15 km. The journey takes 25 minutes including stops. Calculate the average speed in km/h and the fare if the rate is 3 AED per km with a 5 AED starting fee.',
      problemAr: 'مثال: تسافر سيارة أجرة من مطار دبي الدولي إلى وسط مدينة دبي، مسافة 15 كم. تستغرق الرحلة 25 دقيقة بما في ذلك التوقفات. احسب السرعة المتوسطة كم/ساعة والأجرة إذا كان المعدل 3 دراهم لكل كم مع رسوم بدء 5 دراهم.',
      stepByStepEn: [
        'Step 1: Convert time to hours',
        'Time = 25 minutes ÷ 60 = 0.417 hours',
        'Step 2: Calculate average speed',
        'Average speed = Distance ÷ Time = 15 km ÷ 0.417 hours = 36 km/h',
        'Step 3: Calculate distance fare',
        'Distance fare = 15 km × 3 AED/km = 45 AED',
        'Step 4: Calculate total fare',
        'Total fare = Starting fee + Distance fare = 5 AED + 45 AED = 50 AED',
        'Answer: Average speed = 36 km/h, Total fare = 50 AED'
      ],
      stepByStepAr: [
        'الخطوة 1: حول الوقت إلى ساعات',
        'الوقت = 25 دقيقة ÷ 60 = 0.417 ساعة',
        'الخطوة 2: احسب السرعة المتوسطة',
        'السرعة المتوسطة = المسافة ÷ الوقت = 15 كم ÷ 0.417 ساعة = 36 كم/ساعة',
        'الخطوة 3: احسب أجرة المسافة',
        'أجرة المسافة = 15 كم × 3 درهم/كم = 45 درهم',
        'الخطوة 4: احسب الأجرة الإجمالية',
        'الأجرة الإجمالية = رسوم البدء + أجرة المسافة = 5 درهم + 45 درهم = 50 درهم',
        'الإجابة: السرعة المتوسطة = 36 كم/ساعة، الأجرة الإجمالية = 50 درهم'
      ],
      practiceProblemEn: 'Try this: A bus travels 180 km from Abu Dhabi to Al Ain in 2.5 hours. If fuel costs 2.5 AED per liter and consumption is 8 km/liter, what is the fuel cost?',
      practiceProblemAr: 'جرب هذا: تسافر حافلة 180 كم من أبوظبي إلى العين في 2.5 ساعة. إذا كان الوقود يكلف 2.5 درهم للتر والاستهلاك 8 كم/لتر، ما هي تكلفة الوقود؟'
    }
  },
  environment: {
    titleEn: 'Environment Math Example',
    titleAr: 'مثال رياضي للبيئة',
    descriptionEn: 'Learn how to calculate temperature changes, water usage, and energy consumption in UAE environmental contexts.',
    descriptionAr: 'تعلم كيف تحسب تغيرات درجة الحرارة واستخدام المياه واستهلاك الطاقة في السياقات البيئية الإماراتية.',
    example: {
      problemEn: 'Example: In Liwa Desert, the temperature at 2 PM is 48°C and drops to 22°C at 2 AM. Calculate the temperature drop in both Celsius and Fahrenheit. Also find the average temperature over this period.',
      problemAr: 'مثال: في صحراء ليوا، تكون درجة الحرارة الساعة 2 ظهرًا 48°م وتنخفض إلى 22°م الساعة 2 صباحًا. احسب انخفاض درجة الحرارة بالدرجات المئوية وفهرنهايت. واكتسب متوسط درجة الحرارة خلال هذه الفترة.',
      stepByStepEn: [
        'Step 1: Calculate temperature drop in Celsius',
        'Drop in Celsius = 48°C - 22°C = 26°C',
        'Step 2: Convert drop to Fahrenheit',
        'F = (C × 9/5) + 32 = (26 × 9/5) + 32 = 46.8 + 32 = 78.8°F',
        'Step 3: Calculate average temperature in Celsius',
        'Average = (48°C + 22°C) ÷ 2 = 70°C ÷ 2 = 35°C',
        'Step 4: Convert average to Fahrenheit',
        'F = (35 × 9/5) + 32 = 63 + 32 = 95°F',
        'Answer: Temperature drop = 26°C (78.8°F), Average temperature = 35°C (95°F)'
      ],
      stepByStepAr: [
        'الخطوة 1: احسب انخفاض درجة الحرارة بالدرجات المئوية',
        'الانخفاض بالدرجات المئوية = 48°م - 22°م = 26°م',
        'الخطوة 2: حول الانخفاض إلى فهرنهايت',
        'ف = (س × 9/5) + 32 = (26 × 9/5) + 32 = 46.8 + 32 = 78.8°ف',
        'الخطوة 3: احسب متوسط درجة الحرارة بالدرجات المئوية',
        'المتوسط = (48°م + 22°م) ÷ 2 = 70°م ÷ 2 = 35°م',
        'الخطوة 4: حول المتوسط إلى فهرنهايت',
        'ف = (35 × 9/5) + 32 = 63 + 32 = 95°ف',
        'الإجابة: انخفاض درجة الحرارة = 26°م (78.8°ف)، متوسط درجة الحرارة = 35°م (95°ف)'
      ],
      practiceProblemEn: 'Try this: A solar panel produces 8.5 kWh on a sunny day and 3.2 kWh on a cloudy day. What is the average daily production over a week with 5 sunny and 2 cloudy days?',
      practiceProblemAr: 'جرب هذا: تنتج اللوح الشمسي 8.5 كيلوواط ساعة في يوم مشمس و3.2 كيلوواط ساعة في يوم غائم. ما هو متوسط الإنتاج اليومي على مدى أسبوع بـ 5 أيام مشمسة ويومين غائمين؟'
    }
  },
  culture: {
    titleEn: 'Culture Math Example',
    titleAr: 'مثال رياضي للثقافة',
    descriptionEn: 'Learn how to calculate patterns, sequences, and proportions in UAE cultural contexts.',
    descriptionAr: 'تعلم كيف تحسب الأنماط والمتتاليات والنسب في السياقات الثقافية الإماراتية.',
    example: {
      problemEn: 'Example: A traditional Emirati carpet has a geometric pattern with 6-pointed stars. Each star is surrounded by 6 hexagons. If the carpet has 15 stars in total, how many hexagons are there? What is the ratio of stars to hexagons?',
      problemAr: 'مثال: سجادة إماراتية تقليدية لها نمط هندسي بنجوم 6-pointed. كل نجم محاط بـ 6 سداسيات. إذا كان لدى السجادة 15 نجمًا إجمالاً، فكم عدد السداسيات الموجودة؟ ما هي نسبة النجوم إلى السداسيات؟',
      stepByStepEn: [
        'Step 1: Calculate total number of hexagons',
        'Each star has 6 hexagons around it',
        'Total hexagons = 15 stars × 6 hexagons/star = 90 hexagons',
        'Step 2: Calculate the ratio of stars to hexagons',
        'Ratio = Stars : Hexagons = 15 : 90',
        'Step 3: Simplify the ratio',
        'Divide both terms by 15: 15 ÷ 15 = 1, 90 ÷ 15 = 6',
        'Simplified ratio = 1 : 6',
        'Answer: There are 90 hexagons, ratio = 1 : 6'
      ],
      stepByStepAr: [
        'الخطوة 1: احسب العدد الإجمالي للسداسيات',
        'كل نجم محاط بـ 6 سداسيات',
        'إجمالي السداسيات = 15 نجمًا × 6 سداسيات/نجم = 90 سداسيًا',
        'الخطوة 2: احسب نسبة النجوم إلى السداسيات',
        'النسبة = النجوم : السداسيات = 15 : 90',
        'الخطوة 3: بسط النسبة',
        'اقسم كلا الحدين على 15: 15 ÷ 15 = 1، 90 ÷ 15 = 6',
        'النسبة المبسطة = 1 : 6',
        'الإجابة: يوجد 90 سداسيًا، النسبة = 1 : 6'
      ],
      practiceProblemEn: 'Try this: An Islamic pattern uses 8-pointed stars with 8 octagons around each star. If there are 12 stars, what is the total number of shapes and the ratio?',
      practiceProblemAr: 'جرب هذا: نمط إسلامي يستخدم نجوم 8-pointed مع 8 مثمنات حول كل نجم. إذا كان هناك 12 نجمًا، فما هو العدد الإجمالي للأشكال والنسبة؟'
    }
  }
}

const TOPICS = [
  'Integers & Operations',
  'Fractions & Decimals',
  'Ratios & Proportions',
  'Geometry & Measurement',
  'Data & Statistics',
  'Probability'
]

const UAE_SCENARIOS = [
  {
    id: 'shopping',
    titleEn: 'Shopping & Finance',
    titleAr: 'التسوق والتمويل',
    descriptionEn: 'Dubai Mall, Gold Souk, VAT calculations, budget management',
    descriptionAr: 'دبي مول، سوق الذهب، حسابات ضريبة القيمة المضافة، إدارة الميزانية',
    icon: 'ShoppingBag',
    color: 'from-blue-500 to-cyan-500',
    locations: ['Dubai Mall', 'Mall of the Emirates', 'Gold Souk', 'Global Village'],
    keywords: ['VAT', 'discount', 'budget', 'price', 'shopping', 'AED']
  },
  {
    id: 'architecture',
    titleEn: 'Architecture & Engineering',
    titleAr: 'الهندسة المعمارية والهندسة',
    descriptionEn: 'Burj Khalifa, mosques, geometric patterns, construction calculations',
    descriptionAr: 'برج خليفة، المساجد، الأنماط الهندسية، حسابات البناء',
    icon: 'Building',
    color: 'from-purple-500 to-pink-500',
    locations: ['Burj Khalifa', 'Sheikh Zayed Grand Mosque', 'Louvre Abu Dhabi', 'Burj Al Arab'],
    keywords: ['height', 'area', 'volume', 'geometry', 'architecture', 'construction']
  },
  {
    id: 'mosque',
    titleEn: 'Islamic Architecture',
    titleAr: 'العمارة الإسلامية',
    descriptionEn: 'Mosque geometry, Islamic patterns, architectural precision, cultural mathematics',
    descriptionAr: 'هندسة المساجد، الأنماط الإسلامية، الدقة المعمارية، الرياضيات الثقافية',
    icon: 'MapPin',
    color: 'from-emerald-500 to-teal-500',
    locations: ['Sheikh Zayed Grand Mosque', 'Jumeirah Mosque', 'Al Farooq Omar Bin Al Khattab Mosque', 'Grand Mosque Dubai'],
    keywords: ['mosque', 'Islamic', 'geometry', 'patterns', 'architecture', 'cultural', 'domes', 'minarets']
  },
  {
    id: 'transportation',
    titleEn: 'Transportation & Travel',
    titleAr: 'النقل والسفر',
    descriptionEn: 'Dubai Metro, taxi fares, flight distances, fuel calculations',
    descriptionAr: 'مترو دبي، أجور سيارات الأجرة، مسافات الطيران، حسابات الوقود',
    icon: 'Car',
    color: 'from-green-500 to-teal-500',
    locations: ['Dubai Metro', 'Abu Dhabi-Dubai Highway', 'Dubai International Airport', 'RTA'],
    keywords: ['speed', 'distance', 'time', 'fare', 'travel', 'transportation']
  },
  {
    id: 'environment',
    titleEn: 'Environment & Nature',
    titleAr: 'البيئة والطبيعة',
    descriptionEn: 'Desert temperature, water conservation, renewable energy, weather data',
    descriptionAr: 'درجة حرارة الصحراء، حفظ المياه، الطاقة المتجددة، بيانات الطقس',
    icon: 'Thermometer',
    color: 'from-orange-500 to-red-500',
    locations: ['Liwa Desert', 'Jebel Jais', 'Masdar City', 'Al Ain Oasis'],
    keywords: ['temperature', 'water', 'energy', 'weather', 'environment', 'conservation']
  },
  {
    id: 'culture',
    titleEn: 'Culture & Heritage',
    titleAr: 'الثقافة والتراث',
    descriptionEn: 'Islamic patterns, traditional crafts, cultural events, historical sites',
    descriptionAr: 'الأنماط الإسلامية، الحرف التقليدية، الأحداث الثقافية، المواقع التاريخية',
    icon: 'MapPin',
    color: 'from-amber-500 to-yellow-500',
    locations: ['Al Fahidi Historical District', 'Heritage Village', 'Qasr Al Hosn', 'Al Jahili Fort'],
    keywords: ['culture', 'heritage', 'tradition', 'history', 'art', 'crafts']
  }
]

const ICON_COMPONENTS = {
  ShoppingBag,
  Building,
  Car,
  Thermometer,
  Droplets,
  Lightbulb,
  Calculator,
  MapPin
}

export default function UAERealWorldApplications() {
  const { language, isRTL, t } = useLanguage()
  const [selectedTopic, setSelectedTopic] = useState<string>('all')
  const [generatedScenario, setGeneratedScenario] = useState<string>('')
  const [learningObjectives, setLearningObjectives] = useState<string[]>([])
  const [aiQuestion, setAiQuestion] = useState('')
  const [aiSolution, setAiSolution] = useState<MathProblem | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedDifficulty, setSelectedDifficulty] = useState('2')
  const [selectedScenario, setSelectedScenario] = useState<string>('general')
  const [selectedLocation, setSelectedLocation] = useState<string>('')
  const [isGeneratingScenario, setIsGeneratingScenario] = useState(false)
  const [isAutoSolving, setIsAutoSolving] = useState(false)
  
  // Refs for more reliable DOM manipulation
  const aiSolverButtonRef = useRef<HTMLButtonElement>(null)
  const aiSolverTabRef = useRef<HTMLButtonElement>(null)

  const filteredExamples = selectedTopic === 'all' 
    ? UAE_EXAMPLES 
    : UAE_EXAMPLES.filter(example => example.topic === selectedTopic)

  const getIconComponent = (iconName: string) => {
    const IconComponent = ICON_COMPONENTS[iconName as keyof typeof ICON_COMPONENTS]
    return IconComponent ? <IconComponent className="w-5 h-5" /> : <Calculator className="w-5 h-5" />
  }

  const generateAISolution = async () => {
    if (!aiQuestion.trim()) {
      console.log('No question provided - aiQuestion is empty:', aiQuestion)
      return
    }

    console.log('Generating AI solution for question:', aiQuestion)
    console.log('Additional context - scenario:', selectedScenario, 'location:', selectedLocation, 'difficulty:', selectedDifficulty)
    setIsGenerating(true)
    try {
      const response = await fetch('/api/ai-solve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: aiQuestion,
          language,
          context: 'UAE real-world application',
          scenario: selectedScenario,
          location: selectedLocation,
          difficulty: selectedDifficulty
        })
      })

      console.log('API response status:', response.status)
      
      if (response.ok) {
        const data = await response.json()
        console.log('API response data:', data)
        setAiSolution(data)
      } else {
        console.log('API response not ok, using fallback')
        const errorData = await response.text()
        console.log('Error response:', errorData)
        // Fallback to mock response
        setAiSolution({
          question: aiQuestion,
          answer: '42',
          explanation: 'This is a sample solution. In a real implementation, this would be generated by GLM 4.5 AI.',
          steps: ['Step 1: Analyze the problem', 'Step 2: Apply relevant mathematical concepts', 'Step 3: Calculate the solution', 'Step 4: Verify the answer']
        })
      }
    } catch (error) {
      console.error('Error generating AI solution:', error)
      setAiSolution({
        question: aiQuestion,
        answer: 'Unable to generate solution',
        explanation: 'There was an error generating the solution. Please try again.',
        steps: ['Error occurred during AI processing']
      })
    } finally {
      setIsGenerating(false)
      setIsAutoSolving(false) // Also turn off auto-solving state when done
    }
  }

  const generateUAEScenario = async () => {
    setIsGeneratingScenario(true)
    try {
      const scenario = UAE_SCENARIOS.find(s => s.id === selectedScenario)
      if (!scenario && selectedScenario !== 'general') return

      // Generate scenario-based problem using AI
      const response = await fetch('/api/ai-solve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          generateScenario: true,
          scenarioType: selectedScenario,
          location: selectedLocation,
          difficulty: selectedDifficulty,
          language,
          keywords: scenario ? scenario.keywords.join(', ') : 'general UAE mathematics'
        })
      })

      if (response.ok) {
        const data = await response.json()
        setGeneratedScenario(data.scenario)
        setAiQuestion(data.question)
        setLearningObjectives(data.learningObjectives || [])
      } else {
        // Fallback to predefined scenarios - now using enhanced format
        const fallbackScenarios = {
          general: {
            scenario: "Planning a school field trip to Louvre Abu Dhabi with budget calculations",
            question: "A UAE school is organizing a field trip to Louvre Abu Dhabi for 120 students. Each bus can carry 35 students and costs 450 AED per day. Entrance tickets cost 30 AED per student. If the school has a budget of 8,000 AED, is this enough to cover transportation and entrance fees? If not, how much more money do they need? Show all calculations.",
            learningObjectives: ["Budget planning and arithmetic operations", "Division and multiplication with real-world applications", "Problem-solving with constraints"]
          },
          shopping: {
            scenario: "Shopping at Dubai Mall during a festival sale with VAT and discount calculations",
            question: "During Dubai Shopping Festival, you want to buy a smartphone for 2,199 AED and headphones for 349 AED at Dubai Mall. You have a 20% discount coupon on the smartphone and a 15% discount on the headphones. Calculate the final price after applying both discounts and adding 5% VAT. How much money did you save in total compared to the original prices without discounts?",
            learningObjectives: ["Percentage calculations and discount applications", "VAT calculations in real shopping scenarios", "Multi-step problem solving with money"]
          },
          architecture: {
            scenario: "Analyzing the geometric properties of Burj Khalifa's architectural design",
            question: "Burj Khalifa has a Y-shaped floor plan with three wings. Each wing at the base forms a triangle with sides of 75m, 75m, and 60m. Calculate the area of one triangular wing using Heron's formula. If the building has 163 floors and each floor is 3.5m high on average, what is the total height of the building? How does this compare to the actual height of 828m?",
            learningObjectives: ["Area calculations using Heron's formula", "Multiplication and estimation with large numbers", "Comparing calculated values with real-world data"]
          },
          transportation: {
            scenario: "Calculating travel costs and time using Dubai Metro between emirates",
            question: "You need to travel from Abu Dhabi to Dubai for a meeting. The Dubai Metro extension covers 139km between the cities. A silver ticket costs 7.5 AED per 5km, while a gold ticket costs 15 AED per 5km. If you choose a silver ticket and the train travels at an average speed of 110 km/h, how much will the ticket cost and how long will the journey take? If you leave Abu Dhabi at 8:15 AM, what time will you arrive in Dubai?",
            learningObjectives: ["Rate calculations and unit conversions", "Time calculations using speed and distance", "Money calculations with different ticket types"]
          },
          environment: {
            scenario: "Analyzing temperature variations and renewable energy in the UAE desert",
            question: "In Liwa Desert, the temperature varies from 48°C during the day to 15°C at night. A solar power plant generates electricity based on temperature differences. The efficiency formula is: Efficiency = (Temperature Difference × 0.8) - 5. Calculate the temperature difference in both Celsius and Fahrenheit, then determine the efficiency percentage. If the plant needs to generate 5000 kWh per day, how many hours must it operate at this efficiency?",
            learningObjectives: ["Temperature conversions between Celsius and Fahrenheit", "Algebraic expressions and substitution", "Problem-solving with formulas and units"]
          },
          culture: {
            scenario: "Exploring geometric patterns in Islamic art at Sheikh Zayed Grand Mosque",
            question: "At Sheikh Zayed Grand Mosque, Islamic geometric patterns feature 12-pointed stars. Each star is surrounded by 12 hexagons, and each hexagon contains 6 small triangles. If the main prayer hall has 80 such star patterns, calculate the total number of hexagons and triangles. If each triangle has an area of 45 cm², what is the total area covered by all triangles in square meters?",
            learningObjectives: ["Geometric pattern analysis and multiplication", "Area calculations and unit conversions", "Understanding Islamic mathematical art"]
          },
          mosque: {
            scenario: "Calculating prayer capacity and architectural proportions in Sheikh Zayed Grand Mosque",
            question: "Sheikh Zayed Grand Mosque can accommodate 40,000 worshippers. The main prayer hall is a rectangle measuring 70m by 90m. Calculate the area per person in square meters. The mosque has 82 domes; if 4 domes are large (10m diameter each) and the rest are small (3m diameter each), calculate the total area covered by all domes. What percentage of the total mosque area do the domes cover?",
            learningObjectives: ["Area calculations for rectangles and circles", "Division and proportion calculations", "Percentage calculations with real architectural data"]
          }
        }
        
        const selectedScenario = fallbackScenarios[selectedScenario as keyof typeof fallbackScenarios] || fallbackScenarios.general
        setGeneratedScenario(selectedScenario.scenario)
        setAiQuestion(selectedScenario.question)
        setLearningObjectives(selectedScenario.learningObjectives || [])
      }
    } catch (error) {
      console.error('Error generating UAE scenario:', error)
      // Fallback to simple scenario
      setGeneratedScenario('Create a UAE-based math problem.')
      setAiQuestion('Create a UAE-based math problem.')
    } finally {
      setIsGeneratingScenario(false)
    }
  }

  return (
    <div className={`max-w-6xl mx-auto p-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg shadow-lg">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
              {t('uae.applications')}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              {t('uae.discover')}
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="examples" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="examples" className="flex items-center space-x-2">
            <Lightbulb className="w-4 h-4" />
            <span>{t('uae.examples')}</span>
          </TabsTrigger>
          <TabsTrigger value="scenario-generator" className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>{language === 'en' ? 'Scenario Generator' : 'مولد السيناريوهات'}</span>
          </TabsTrigger>
          <TabsTrigger 
            ref={aiSolverTabRef}
            value="ai-solver" 
            className="flex items-center space-x-2"
          >
            <Calculator className="w-4 h-4" />
            <span>{t('uae.aiSolver')}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="examples" className="space-y-6">
          {/* Topic Filter */}
          <Card className="border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-800 dark:to-slate-900">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Filter className="w-5 h-5" />
                <span>{t('uae.filterByTopic')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                <SelectTrigger className="w-full md:w-64">
                  <SelectValue placeholder={t('uae.selectTopic')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('uae.allTopics')}</SelectItem>
                  {TOPICS.map(topic => (
                    <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Examples Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExamples.map((example) => (
              <Card key={example.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-600"></div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg">
                        {getIconComponent(example.icon)}
                      </div>
                      <div>
                        <CardTitle className="text-lg font-bold">
                          {language === 'en' ? example.titleEn : example.titleAr}
                        </CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {example.topic}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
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
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-2 text-sm">
                      {t('uae.scenario')}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {language === 'en' ? example.scenarioEn : example.scenarioAr}
                    </p>
                  </div>

                  {/* Question */}
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-2 text-sm">
                      {t('uae.question')}
                    </h4>
                    <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                      {language === 'en' ? example.questionEn : example.questionAr}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-2 text-sm">
                      {t('uae.solution')}
                    </h4>
                    <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                      <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                        {language === 'en' ? example.solutionEn : example.solutionAr}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scenario-generator" className="space-y-6">
          {/* UAE Scenario Generator */}
          <Card className="border-0 shadow-lg bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-slate-800 dark:to-slate-900">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>{language === 'en' ? 'UAE Scenario Generator' : 'مولد السيناريوهات الإماراتية'}</span>
              </CardTitle>
              <CardDescription>
                {language === 'en' 
                  ? 'Create personalized UAE-based math problems with real-world context' 
                  : 'أنشئ مسائل رياضية مخصصة مستلهمة من الإمارات مع سياق واقعي'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Scenario Selection */}
              <div>
                <label className="block text-sm font-medium mb-3">
                  {language === 'en' ? 'Choose Scenario Type' : 'اختر نوع السيناريو'}
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {UAE_SCENARIOS.map((scenario) => {
                    const Icon = ICON_COMPONENTS[scenario.icon as keyof typeof ICON_COMPONENTS]
                    return (
                      <div
                        key={scenario.id}
                        onClick={() => setSelectedScenario(scenario.id)}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                          selectedScenario === scenario.id
                            ? `border-transparent bg-gradient-to-r ${scenario.color} text-white shadow-lg transform scale-105`
                            : 'border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <div className={`p-2 rounded-lg ${
                            selectedScenario === scenario.id 
                              ? 'bg-white/20' 
                              : `bg-gradient-to-r ${scenario.color} text-white`
                          }`}>
                            {Icon ? <Icon className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-semibold ${
                              selectedScenario === scenario.id ? 'text-white' : 'text-slate-800 dark:text-white'
                            }`}>
                              {language === 'en' ? scenario.titleEn : scenario.titleAr}
                            </h4>
                          </div>
                        </div>
                        <p className={`text-sm leading-relaxed ${
                          selectedScenario === scenario.id ? 'text-white/90' : 'text-slate-600 dark:text-slate-400'
                        }`}>
                          {language === 'en' ? scenario.descriptionEn : scenario.descriptionAr}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Location and Difficulty Selection */}
              {selectedScenario !== 'general' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'en' ? 'Select Location' : 'اختر الموقع'}
                    </label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger>
                        <SelectValue placeholder={language === 'en' ? 'Choose a location' : 'اختر موقعًا'} />
                      </SelectTrigger>
                      <SelectContent>
                        {UAE_SCENARIOS.find(s => s.id === selectedScenario)?.locations.map(location => (
                          <SelectItem key={location} value={location}>{location}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('uae.selectDifficulty')}
                    </label>
                    <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">{t('difficulty')} 1/5</SelectItem>
                        <SelectItem value="2">{t('difficulty')} 2/5</SelectItem>
                        <SelectItem value="3">{t('difficulty')} 3/5</SelectItem>
                        <SelectItem value="4">{t('difficulty')} 4/5</SelectItem>
                        <SelectItem value="5">{t('difficulty')} 5/5</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Math Examples Section */}
              {selectedScenario !== 'general' && MATH_EXAMPLES[selectedScenario as keyof typeof MATH_EXAMPLES] && (
                <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-900">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Lightbulb className="w-5 h-5 text-purple-600" />
                      <span>{language === 'en' ? 'Math Example to Follow' : 'مثال رياضي للاقتداء'}</span>
                    </CardTitle>
                    <CardDescription>
                      {language === 'en' 
                        ? 'Study this step-by-step example to understand the mathematical concepts' 
                        : 'ادرس هذا المثال التفصيلي خطوة بخطوة لفهم المفاهيم الرياضية'
                      }
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {(() => {
                      const mathExample = MATH_EXAMPLES[selectedScenario as keyof typeof MATH_EXAMPLES]
                      if (!mathExample) return null
                      
                      return (
                        <>
                          {/* Example Problem */}
                          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
                            <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
                              {language === 'en' ? 'Example Problem:' : 'المثال المشكلة:'}
                            </h4>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              {language === 'en' ? mathExample.example.problemEn : mathExample.example.problemAr}
                            </p>
                          </div>

                          {/* Step-by-Step Solution */}
                          <div>
                            <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-3">
                              {language === 'en' ? 'Step-by-Step Solution:' : 'الحل خطوة بخطوة:'}
                            </h4>
                            <div className="space-y-3">
                              {(language === 'en' ? mathExample.example.stepByStepEn : mathExample.example.stepByStepAr).map((step, index) => (
                                <div key={index} className="flex items-start space-x-3">
                                  <div className="flex-shrink-0 w-6 h-6 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                                    <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
                                      {index + 1}
                                    </span>
                                  </div>
                                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed flex-1">
                                    {step}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Practice Problem */}
                          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                            <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                              {language === 'en' ? 'Try This Yourself:' : 'جرب هذا بنفسك:'}
                            </h4>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
                              {language === 'en' ? mathExample.example.practiceProblemEn : mathExample.example.practiceProblemAr}
                            </p>
                          </div>
                        </>
                      )
                    })()}
                  </CardContent>
                </Card>
              )}

              {/* Generate Button */}
              <Button 
                onClick={generateUAEScenario}
                disabled={selectedScenario === 'general' || isGeneratingScenario}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
              >
                {isGeneratingScenario ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {language === 'en' ? 'Generating Scenario...' : 'جاري إنشاء السيناريو...'}
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4 mr-2" />
                    {language === 'en' ? 'Generate UAE Scenario' : 'إنشاء سيناريو إماراتي'}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Generated Scenario Display */}
          {generatedScenario && (
            <Card className="border-0 shadow-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-slate-800 dark:to-slate-900">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>{language === 'en' ? 'Generated Scenario' : 'السيناريو المُنشأ'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">
                    {language === 'en' ? 'Scenario Context' : 'سياق السيناريو'}
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {generatedScenario}
                  </p>
                </div>
                
                {learningObjectives.length > 0 && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
                      {language === 'en' ? 'Learning Objectives' : 'الأهداف التعليمية'}
                    </h4>
                    <ul className="list-disc list-inside space-y-1">
                      {learningObjectives.map((objective, index) => (
                        <li key={index} className="text-slate-700 dark:text-slate-300 text-sm">
                          {objective}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <h4 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-2">
                    {language === 'en' ? 'Mathematical Problem' : 'المسألة الرياضية'}
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {aiQuestion}
                  </p>
                </div>

                {/* AI Solution Display - appears directly below the problem when solved */}
                {aiSolution && aiSolution.question === aiQuestion && (
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800">
                    <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {language === 'en' ? 'AI Solution' : 'حل الذكاء الاصطناعي'}
                    </h4>
                    
                    {/* Answer */}
                    <div className="mb-3">
                      <h5 className="font-medium text-emerald-600 dark:text-emerald-300 mb-1">
                        {language === 'en' ? 'Answer:' : 'الإجابة:'}
                      </h5>
                      <p className="text-lg font-semibold text-slate-800 dark:text-white bg-emerald-100 dark:bg-emerald-900/30 px-3 py-2 rounded">
                        {aiSolution.answer}
                      </p>
                    </div>
                    
                    {/* Steps */}
                    <div className="mb-3">
                      <h5 className="font-medium text-emerald-600 dark:text-emerald-300 mb-2">
                        {language === 'en' ? 'Step-by-Step Solution:' : 'الحل خطوة بخطوة:'}
                      </h5>
                      <div className="space-y-2">
                        {aiSolution.steps.map((step, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="flex-shrink-0 w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-semibold">
                              {index + 1}
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed flex-1">
                              {step}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Explanation */}
                    <div>
                      <h5 className="font-medium text-emerald-600 dark:text-emerald-300 mb-1">
                        {language === 'en' ? 'Explanation:' : 'الشرح:'}
                      </h5>
                      <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                        {aiSolution.explanation}
                      </p>
                    </div>
                    
                    {/* UAE Context */}
                    {aiSolution.uaeContext && (
                      <div className="mt-3 pt-3 border-t border-emerald-200 dark:border-emerald-700">
                        <h5 className="font-medium text-emerald-600 dark:text-emerald-300 mb-1">
                          {language === 'en' ? 'UAE Context:' : 'السياق الإماراتي:'}
                        </h5>
                        <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed italic">
                          {aiSolution.uaeContext}
                        </p>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="flex justify-center space-x-4">
                  <Button
                    onClick={() => {
                      setGeneratedScenario('')
                      setAiQuestion('')
                      setLearningObjectives([])
                      setAiSolution(null) // Clear previous solution
                      setIsAutoSolving(false) // Reset auto-solving state
                    }}
                    variant="outline"
                    className="px-6 py-2"
                  >
                    {language === 'en' ? 'Generate Another' : 'إنشاء آخر'}
                  </Button>
                  <Button
                    onClick={async () => {
                      console.log('Solve in AI Solver clicked')
                      console.log('Current aiQuestion:', aiQuestion)
                      console.log('Current generatedScenario:', generatedScenario)
                      
                      if (!aiQuestion.trim()) {
                        console.error('No AI question available to solve')
                        return
                      }
                      
                      // Show progress indicator
                      setIsAutoSolving(true)
                      
                      try {
                        // Generate the solution directly using the same API as the AI solver
                        const response = await fetch('/api/ai-solve', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                          },
                          body: JSON.stringify({
                            question: aiQuestion,
                            language,
                            context: 'UAE real-world application',
                            scenario: generatedScenario,
                            difficulty: selectedDifficulty
                          })
                        })

                        console.log('API response status:', response.status)
                        
                        if (response.ok) {
                          const solutionData = await response.json()
                          console.log('Solution received:', solutionData)
                          
                          // Set the solution state to display it below the problem
                          setAiSolution({
                            question: aiQuestion,
                            answer: solutionData.answer || 'Solution calculated',
                            explanation: solutionData.explanation || 'Problem solved with UAE context.',
                            steps: solutionData.steps || ['Step 1: Analyzed the problem', 'Step 2: Applied mathematical concepts', 'Step 3: Calculated the solution'],
                            uaeContext: solutionData.uaeContext || 'This problem relates to real-world applications in the UAE.'
                          })
                        } else {
                          console.error('API response not OK:', response.status)
                          // Fallback solution
                          setAiSolution({
                            question: aiQuestion,
                            answer: '42',
                            explanation: 'This is a sample solution. In a real implementation, this would be generated by GLM 4.5 AI.',
                            steps: ['Step 1: Analyze the problem', 'Step 2: Apply relevant mathematical concepts', 'Step 3: Calculate the solution', 'Step 4: Verify the answer'],
                            uaeContext: 'This mathematical problem has been analyzed and solved step by step with UAE context.'
                          })
                        }
                      } catch (error) {
                        console.error('Error generating AI solution:', error)
                        setAiSolution({
                          question: aiQuestion,
                          answer: 'Unable to generate solution',
                          explanation: 'There was an error generating the solution. Please try again.',
                          steps: ['Error occurred during AI processing'],
                          uaeContext: 'Unable to generate UAE context due to processing error.'
                        })
                      } finally {
                        setIsAutoSolving(false)
                      }
                    }}
                    disabled={isAutoSolving || !aiQuestion.trim()}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isAutoSolving ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {language === 'en' ? 'Solving...' : 'يحل...'}
                      </>
                    ) : (
                      <>
                        <Calculator className="w-4 h-4 mr-2" />
                        {language === 'en' ? 'Solve in AI Solver' : 'حل في محلل الذكاء الاصطناعي'}
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="ai-solver" className="space-y-6">
          {/* Auto-solving progress indicator */}
          {isAutoSolving && (
            <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  <div>
                    <p className="font-medium text-blue-900 dark:text-blue-100">
                      {language === 'en' ? 'AI is solving your problem...' : 'الذكاء الاصطناعي يحل مسألتك...'}
                    </p>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      {language === 'en' ? 'Please wait while we generate a step-by-step solution' : 'يرجى الانتظار بينما نقوم بإنشاء حل خطوة بخطوة'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="w-5 h-5" />
                <span>{t('uae.aiSolver')}</span>
              </CardTitle>
              <CardDescription>
                {t('uae.aiSolverDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t('uae.selectDifficulty')}
                  </label>
                  <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">{t('difficulty')} 1/5</SelectItem>
                      <SelectItem value="2">{t('difficulty')} 2/5</SelectItem>
                      <SelectItem value="3">{t('difficulty')} 3/5</SelectItem>
                      <SelectItem value="4">{t('difficulty')} 4/5</SelectItem>
                      <SelectItem value="5">{t('difficulty')} 5/5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {language === 'en' ? 'UAE Context' : 'السياق الإماراتي'}
                  </label>
                  <Select value={selectedScenario} onValueChange={setSelectedScenario}>
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'en' ? 'Select context' : 'اختر السياق'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">{language === 'en' ? 'General' : 'عام'}</SelectItem>
                      {UAE_SCENARIOS.map(scenario => (
                        <SelectItem key={scenario.id} value={scenario.id}>
                          {language === 'en' ? scenario.titleEn : scenario.titleAr}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('uae.enterQuestion')}
                </label>
                <Textarea
                  placeholder={language === 'en' 
                    ? 'Enter your math problem related to UAE context...' 
                    : 'أدخل مسألتك الرياضية المتعلقة بسياق الإمارات...'
                  }
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>

              <Button 
                ref={aiSolverButtonRef}
                onClick={generateAISolution}
                disabled={!aiQuestion.trim() || isGenerating}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {t('uae.generating')}
                  </>
                ) : (
                  <>
                    <Calculator className="w-4 h-4 mr-2" />
                    {t('uae.solve')}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* AI Solution Result */}
          {aiSolution && (
            <div className="space-y-6">
              {/* Main Solution Card */}
              <Card className="border-0 shadow-xl bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500"></div>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-lg shadow-lg">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                        {t('uae.solution')}
                      </span>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        {language === 'en' ? 'Step-by-step mathematical solution' : 'حل رياضي خطوة بخطوة'}
                      </p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Question Section */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg"></div>
                    <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">Q</span>
                        </div>
                        <h4 className="font-semibold text-blue-800 dark:text-blue-300">
                          {t('uae.question')}
                        </h4>
                      </div>
                      <p className="text-slate-800 dark:text-slate-200 font-medium text-lg leading-relaxed">
                        {aiSolution.question}
                      </p>
                    </div>
                  </div>

                  {/* Answer Section */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-lg"></div>
                    <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-white">A</span>
                          </div>
                          <h4 className="font-semibold text-emerald-800 dark:text-emerald-300">
                            {t('uae.answer')}
                          </h4>
                        </div>
                        <div className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/50 rounded-full">
                          <span className="text-emerald-700 dark:text-emerald-300 font-mono text-xl font-bold">
                            {aiSolution.answer}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Steps Section */}
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center">
                        <span className="text-xs font-bold text-white">📋</span>
                      </div>
                      <h4 className="font-semibold text-purple-800 dark:text-purple-300 text-lg">
                        {t('uae.steps')}
                      </h4>
                    </div>
                    <div className="grid gap-3">
                      {aiSolution.steps.map((step, index) => (
                        <div key={index} className="group relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          <div className="relative flex items-start space-x-3 p-3 rounded-lg border border-purple-200 dark:border-purple-800 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm">
                            <div className="flex-shrink-0">
                              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-md">
                                <span className="text-sm font-bold text-white">
                                  {index + 1}
                                </span>
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
                                {step}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Explanation Section */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-lg"></div>
                    <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-5 rounded-lg border border-amber-200 dark:border-amber-800">
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="w-5 h-5 bg-amber-500 rounded-lg flex items-center justify-center">
                          <span className="text-xs font-bold text-white">💡</span>
                        </div>
                        <h4 className="font-semibold text-amber-800 dark:text-amber-300">
                          {t('uae.explanation')}
                        </h4>
                      </div>
                      <div className="bg-gradient-to-r from-amber-50/50 to-orange-50/50 dark:from-amber-900/20 dark:to-orange-900/20 p-4 rounded-lg border-l-4 border-amber-500">
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm whitespace-pre-line">
                          {aiSolution.explanation}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* UAE Context Section */}
                  {aiSolution.uaeContext && (
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 rounded-lg"></div>
                      <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-5 rounded-lg border border-cyan-200 dark:border-cyan-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="w-5 h-5 bg-cyan-500 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-bold text-white">🇦🇪</span>
                          </div>
                          <h4 className="font-semibold text-cyan-800 dark:text-cyan-300">
                            {language === 'en' ? 'UAE Context' : 'السياق الإماراتي'}
                          </h4>
                        </div>
                        <div className="bg-gradient-to-r from-cyan-50/50 to-teal-50/50 dark:from-cyan-900/20 dark:to-teal-900/20 p-4 rounded-lg border-l-4 border-cyan-500">
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
                            {aiSolution.uaeContext}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-4">
                <Button
                  onClick={() => setAiSolution(null)}
                  variant="outline"
                  className="px-6 py-2 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {language === 'en' ? 'Solve Another Problem' : 'حل مسألة أخرى'}
                </Button>
                <Button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `${language === 'en' ? 'Question' : 'السؤال'}: ${aiSolution.question}\n${language === 'en' ? 'Answer' : 'الإجابة'}: ${aiSolution.answer}\n${language === 'en' ? 'Solution' : 'الحل'}:\n${aiSolution.explanation}`
                    )
                  }}
                  variant="outline"
                  className="px-6 py-2 border-blue-300 dark:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                >
                  {language === 'en' ? 'Copy Solution' : 'نسخ الحل'}
                </Button>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}