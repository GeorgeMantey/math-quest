'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, BookOpen, Target, Clock, CheckCircle, Calculator } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import InteractivePractice from '@/components/InteractivePractice'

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

// Sample practice questions for each concept type
const getPracticeQuestions = (conceptTitle: string) => {
  const questionsMap: Record<string, any[]> = {
    'Integers': [
      {
        id: 'int1',
        type: 'multiple-choice' as const,
        questionEn: 'Which of the following is the correct order of these integers from smallest to largest? -3, 1, -5, 0',
        questionAr: 'ما هو الترتيب الصحيح لهذه الأعداد الصحيحة من الأصغر إلى الأكبر؟ -3، 1، -5، 0',
        options: [
          { id: 'a', textEn: '-5, -3, 0, 1', textAr: '-5، -3، 0، 1', correct: true },
          { id: 'b', textEn: '-3, -5, 0, 1', textAr: '-3، -5، 0، 1', correct: false },
          { id: 'c', textEn: '0, -3, -5, 1', textAr: '0، -3، -5، 1', correct: false },
          { id: 'd', textEn: '1, 0, -3, -5', textAr: '1، 0، -3، -5', correct: false }
        ],
        correctAnswer: 'a',
        explanationEn: 'When ordering integers from smallest to largest, negative numbers come first, with larger negative numbers being smaller. -5 is smaller than -3, then 0, then positive 1.',
        explanationAr: 'عند ترتيب الأعداد الصحيحة من الأصغر إلى الأكبر، تأتي الأعداد السالبة أولاً، حيث أن الأعداد السالبة الأكبر تكون أصغر. -5 أصغر من -3، ثم 0، ثم 1 الموجب.',
        uaeContextEn: 'In UAE, temperatures can show this ordering. In winter, Jebel Jais might show -5°C, while Dubai shows -3°C, coastal areas 0°C, and desert areas 1°C.',
        uaeContextAr: 'في الإمارات، يمكن لدرجات الحرارة أن تظهر هذا الترتيب. في الشتاء، قد يظهر جبل جيس -5°م، بينما تظهر دبي -3°م، والمناطق الساحلية 0°م، والمناطق الصحراوية 1°م.',
        difficulty: 'easy' as const
      },
      {
        id: 'int2',
        type: 'input' as const,
        questionEn: 'A diver in the UAE dives to a depth of -15 meters, then rises 8 meters. What is their new depth?',
        questionAr: 'غواص في الإمارات يغوص إلى عمق -15 متر، ثم يرتفع 8 أمتار. ما هو عمقه الجديد؟',
        correctAnswer: '-7',
        explanationEn: 'Starting at -15 meters and rising 8 meters: -15 + 8 = -7 meters. The diver is still 7 meters below sea level.',
        explanationAr: 'البدء من -15 متر والارتفاع 8 أمتار: -15 + 8 = -7 متر. الغواص لا يزال 7 أمتار تحت مستوى سطح البحر.',
        uaeContextEn: 'UAE has world-class diving sites in the Persian Gulf where divers explore coral reefs and marine life at various depths.',
        uaeContextAr: 'تمتلك الإمارات مواقع غوص عالمية المستوى في الخليج العربي حيث يستكشف الغواصون الشعاب المرجانية والحياة البحرية على أعماق مختلفة.',
        difficulty: 'medium' as const
      }
    ],
    'Adding Integers': [
      {
        id: 'add1',
        type: 'multiple-choice' as const,
        questionEn: 'In Abu Dhabi, the temperature changes from -5°C in the morning to +12°C in the afternoon. What is the total temperature change?',
        questionAr: 'في أبوظبي، تتغير درجة الحرارة من -5°م في الصباح إلى +12°م بعد الظهر. ما هو إجمالي تغير درجة الحرارة؟',
        options: [
          { id: 'a', textEn: '7°C', textAr: '7°م', correct: false },
          { id: 'b', textEn: '12°C', textAr: '12°م', correct: false },
          { id: 'c', textEn: '17°C', textAr: '17°م', correct: true },
          { id: 'd', textEn: '19°C', textAr: '19°م', correct: false }
        ],
        correctAnswer: 'c',
        explanationEn: 'To find the temperature change: 12 - (-5) = 12 + 5 = 17°C. The temperature increased by 17 degrees.',
        explanationAr: 'لإيجاد تغير درجة الحرارة: 12 - (-5) = 12 + 5 = 17°م. زادت درجة الحرارة بمقدار 17 درجة.',
        uaeContextEn: 'Abu Dhabi experiences significant temperature variations between day and night, especially in winter months.',
        uaeContextAr: 'تشهد أبوظبي تباينات كبيرة في درجات الحرارة بين الليل والنهار، خاصة في أشهر الشتاء.',
        difficulty: 'easy' as const
      },
      {
        id: 'add2',
        type: 'input' as const,
        questionEn: 'A Dubai resident has AED 250 in their bank account. They make a purchase of AED 180 and then receive a refund of AED 75. What is their final balance?',
        questionAr: 'مقيم في دبي لديه 250 درهم إماراتي في حسابه البنكي. يقوم بشراء بقيمة 180 درهم إماراتي ثم يسترد مبلغ 75 درهم إماراتي. ما هو رصيده النهائي؟',
        correctAnswer: '145',
        explanationEn: 'Starting with AED 250: 250 - 180 = 70, then 70 + 75 = AED 145. The final balance is AED 145.',
        explanationAr: 'البدء بـ 250 درهم إماراتي: 250 - 180 = 70، ثم 70 + 75 = 145 درهم إماراتي. الرصيد النهائي هو 145 درهم إماراتي.',
        uaeContextEn: 'Dubai\'s modern banking system makes it easy to track transactions and manage personal finances.',
        uaeContextAr: 'يجعل النظام المصرفي الحديث في دبي من السهل تتبع المعاملات وإدارة الشؤون المالية الشخصية.',
        difficulty: 'medium' as const
      }
    ],
    'Multiplying Integers': [
      {
        id: 'mul1',
        type: 'true-false' as const,
        questionEn: 'True or False: The product of two negative integers is always positive.',
        questionAr: 'صحيح أو خطأ: حاصل ضرب عددين صحيحين سالبين دائماً موجب.',
        correctAnswer: 'true',
        explanationEn: 'True. When multiplying two negative integers, the result is always positive. For example: (-3) × (-4) = 12.',
        explanationAr: 'صحيح. عند ضرب عددين صحيحين سالبين، تكون النتيجة دائماً موجبة. على سبيل المثال: (-3) × (-4) = 12.',
        uaeContextEn: 'This principle applies in UAE business calculations, such as calculating profit recovery from losses.',
        uaeContextAr: 'ينطبق هذا المبدأ في الحسابات التجارية في الإمارات، مثل حساب استرداد الربح من الخسائر.',
        difficulty: 'easy' as const
      },
      {
        id: 'mul2',
        type: 'multiple-choice' as const,
        questionEn: 'A UAE construction company builds 5 floors per month. If they worked for -3 months (meaning they lost time due to delays), how many floors were actually built?',
        questionAr: 'تبني شركة بناء إماراتية 5 طوابق شهرياً. إذا عملت لمدة -3 أشهر (مما يعني أنها فقدت وقتاً بسبب التأخير)، فكم طابقاً تم بناؤه فعلياً؟',
        options: [
          { id: 'a', textEn: '15 floors', textAr: '15 طابقاً', correct: false },
          { id: 'b', textEn: '-15 floors', textAr: '-15 طابقاً', correct: true },
          { id: 'c', textEn: '2 floors', textAr: 'طابقان', correct: false },
          { id: 'd', textEn: '8 floors', textAr: '8 طوابق', correct: false }
        ],
        correctAnswer: 'b',
        explanationEn: '5 × (-3) = -15 floors. The negative result indicates a loss or deficit in construction progress.',
        explanationAr: '5 × (-3) = -15 طابقاً. النتيجة السالبة تشير إلى خسارة أو عجز في تقدم البناء.',
        uaeContextEn: 'Construction delays are common in UAE due to weather conditions, especially during summer months.',
        uaeContextAr: 'تأخيرات البناء شائعة في الإمارات بسبب الظروف الجوية، خاصة خلال أشهر الصيف.',
        difficulty: 'medium' as const
      }
    ],
    'Number Line': [
      {
        id: 'nl1',
        type: 'true-false' as const,
        questionEn: 'True or False: The number -2 is to the left of -1 on a number line.',
        questionAr: 'صحيح أو خطأ: العدد -2 هو إلى يسار -1 على خط الأعداد.',
        correctAnswer: 'true',
        explanationEn: 'True. On a number line, numbers decrease as you move left. -2 is less than -1, so it appears to the left of -1.',
        explanationAr: 'صحيح. على خط الأعداد، تتناقص الأعداد كلما تحركت يسارًا. -2 أقل من -1، لذا يظهر إلى يسار -1.',
        uaeContextEn: 'Think of the UAE coastline: moving west from Abu Dhabi (0) towards Saudi Arabia represents negative numbers getting smaller.',
        uaeContextAr: 'تخيل ساحل الإمارات: التحرك غربًا من أبوظبي (0) نحو المملكة العربية السعودية يمثل الأعداد السالبة وهي تصغر.',
        difficulty: 'easy' as const
      }
    ],
    'Fractions': [
      {
        id: 'frac1',
        type: 'multiple-choice' as const,
        questionEn: 'In a traditional Emirati majlis, 3/4 of the people are men. If there are 32 people total, how many are men?',
        questionAr: 'في مجلس إماراتي تقليدي، 3/4 الناس رجال. إذا كان هناك 32 شخصًا إجمالاً، فكم عدد الرجال؟',
        options: [
          { id: 'a', textEn: '8 men', textAr: '8 رجال', correct: false },
          { id: 'b', textEn: '16 men', textAr: '16 رجال', correct: false },
          { id: 'c', textEn: '24 men', textAr: '24 رجال', correct: true },
          { id: 'd', textEn: '28 men', textAr: '28 رجال', correct: false }
        ],
        correctAnswer: 'c',
        explanationEn: 'To find 3/4 of 32: 32 ÷ 4 = 8, then 8 × 3 = 24. So there are 24 men in the majlis.',
        explanationAr: 'لإيجاد 3/4 من 32: 32 ÷ 4 = 8، ثم 8 × 3 = 24. إذن هناك 24 رجلاً في المجلس.',
        uaeContextEn: 'The majlis is an important part of Emirati culture where community members gather for discussions and decision-making.',
        uaeContextAr: 'المجلس هو جزء مهم من الثقافة الإماراتية حيث يجتمع أفراد المجتمع للمناقشات واتخاذ القرارات.',
        difficulty: 'medium' as const
      }
    ],
    'Variables and Expressions': [
      {
        id: 'var1',
        type: 'input' as const,
        questionEn: 'In Dubai, a taxi charges AED 3 base fare plus AED 2 per kilometer. Write an expression for the cost of a trip of d kilometers.',
        questionAr: 'في دبي، يفرض سيارة الأجرة رسوم أساسية قدرها 3 دراهم إماراتية بالإضافة إلى 2 درهم لكل كيلومتر. اكتب تعبيرًا لتكلفة رحلة مسافتها d كيلومتر.',
        correctAnswer: '3 + 2d',
        explanationEn: 'The expression is 3 + 2d, where 3 is the base fare and 2d represents AED 2 times the distance d in kilometers.',
        explanationAr: 'التعبير هو 3 + 2d، حيث 3 هي الرسوم الأساسية و2d تمثل 2 درهم إماراتي مضروبة في المسافة d بالكيلومترات.',
        uaeContextEn: 'Dubai\'s taxi system is well-developed and uses similar pricing structures throughout the emirate.',
        uaeContextAr: 'نظام سيارات الأجرة في دبي متطور ويستخدم هياكل تسعير مماثلة في جميع أنحاء الإمارة.',
        difficulty: 'easy' as const
      }
    ],
    'Types of Angles': [
      {
        id: 'angle1',
        type: 'multiple-choice' as const,
        questionEn: 'In the Sheikh Zayed Grand Mosque, many architectural features use right angles. How many degrees are in a right angle?',
        questionAr: 'في جامع الشيخ زايد الكبير، تستخدم العديد من الميزات المعمارية الزوايا القائمة. كم درجة في الزاوية القائمة؟',
        options: [
          { id: 'a', textEn: '45°', textAr: '45°', correct: false },
          { id: 'b', textEn: '90°', textAr: '90°', correct: true },
          { id: 'c', textEn: '180°', textAr: '180°', correct: false },
          { id: 'd', textEn: '360°', textAr: '360°', correct: false }
        ],
        correctAnswer: 'b',
        explanationEn: 'A right angle always measures exactly 90 degrees. It\'s the angle you see in squares and rectangles.',
        explanationAr: 'الزاوية القائمة دائماً 90 درجة بالضبط. إنها الزاوية التي تراها في المربعات والمستطيلات.',
        uaeContextEn: 'The Sheikh Zayed Grand Mosque in Abu Dhabi features numerous right angles in its geometric patterns and architectural design.',
        uaeContextAr: 'يتميز جامع الشيخ زايد الكبير في أبوظبي بالعديد من الزوايا القائمة في أنماطه الهندسية وتصميمه المعماري.',
        difficulty: 'easy' as const
      }
    ],
    'Proper Fractions': [
      {
        id: 'prop1',
        type: 'multiple-choice' as const,
        questionEn: 'In a traditional Emirati recipe, 3/4 cup of saffron water is needed. What type of fraction is 3/4?',
        questionAr: 'في وصفة إماراتية تقليدية، يحتاج 3/4 كوب من ماء الزعفران. ما نوع الكسر 3/4؟',
        options: [
          { id: 'a', textEn: 'Improper fraction', textAr: 'كسر غير صحيح', correct: false },
          { id: 'b', textEn: 'Proper fraction', textAr: 'كسر صحيح', correct: true },
          { id: 'c', textEn: 'Mixed number', textAr: 'عدد كسري', correct: false },
          { id: 'd', textEn: 'Decimal', textAr: 'عدد عشري', correct: false }
        ],
        correctAnswer: 'b',
        explanationEn: 'A proper fraction has a numerator smaller than the denominator. In 3/4, 3 < 4, so it\'s proper.',
        explanationAr: 'الكسر الصحيح له بسط أصغر من المقام. في 3/4، 3 < 4، لذا هو كسر صحيح.',
        uaeContextEn: 'Traditional Emirati cooking often uses precise fractional measurements for spices and ingredients.',
        uaeContextAr: 'الطبخ الإماراتي التقليدي يستخدم غالباً قياسات كسرية دقيقة للتوابل والمكونات.',
        difficulty: 'easy' as const
      }
    ],
    'Variables': [
      {
        id: 'var1',
        type: 'multiple-choice' as const,
        questionEn: 'In Dubai, a taxi charges AED 3 base fare plus AED 2 per kilometer. Write an expression for the cost of a trip of d kilometers.',
        questionAr: 'في دبي، يفرض سيارة الأجرة رسوم أساسية قدرها 3 دراهم إماراتية بالإضافة إلى 2 درهم لكل كيلومتر. اكتب تعبيرًا لتكلفة رحلة مسافتها d كيلومتر.',
        options: [
          { id: 'a', textEn: '3d + 2', textAr: '3d + 2', correct: false },
          { id: 'b', textEn: '2d + 3', textAr: '2d + 3', correct: true },
          { id: 'c', textEn: '3 + d + 2', textAr: '3 + d + 2', correct: false },
          { id: 'd', textEn: '5d', textAr: '5d', correct: false }
        ],
        correctAnswer: 'b',
        explanationEn: 'The expression is 2d + 3, where 2d represents AED 2 times distance d, plus the AED 3 base fare.',
        explanationAr: 'التعبير هو 2d + 3، حيث 2d يمثل 2 درهم إماراتي مضروباً في المسافة d، بالإضافة إلى الرسوم الأساسية البالغة 3 دراهم إماراتية.',
        uaeContextEn: 'Dubai\'s taxi system is well-developed and uses similar pricing structures throughout the emirate.',
        uaeContextAr: 'نظام سيارات الأجرة في دبي متطور ويستخدم هياكل تسعير مماثلة في جميع أنحاء الإمارة.',
        difficulty: 'easy' as const
      }
    ],
    'Algebraic Expressions': [
      {
        id: 'alg1',
        type: 'input' as const,
        questionEn: 'An UAE student buys x notebooks for AED 5 each and y pens for AED 3 each. Write an expression for the total cost.',
        questionAr: 'يشتري طالب إماراتي x دفاتر بسعر 5 دراهم إماراتية لكل دفتر و y أقلام بسعر 3 دراهم إماراتية لكل قلم. اكتب تعبيرًا عن التكلفة الإجمالية.',
        correctAnswer: '5x + 3y',
        explanationEn: 'The total cost is 5x (cost of notebooks) plus 3y (cost of pens), so the expression is 5x + 3y.',
        explanationAr: 'التكلفة الإجمالية هي 5x (تكلفة الدفاتر) بالإضافة إلى 3y (تكلفة الأقلام)، لذا التعبير هو 5x + 3y.',
        uaeContextEn: 'UAE schools provide students with supplies, and understanding algebra helps in calculating costs.',
        uaeContextAr: 'توفر مدارس الإمارات الطلاب باللوازم، وفهم الجبر يساعد في حساب التكاليف.',
        difficulty: 'medium' as const
      }
    ],
    'One-Step Equations': [
      {
        id: 'one1',
        type: 'input' as const,
        questionEn: 'A UAE mobile phone plan costs AED 50 per month. If you paid AED 200 for x months, solve for x: 50x = 200',
        questionAr: 'خططة هاتف محمول إماراتية تكلف 50 درهماً إماراتياً شهرياً. إذا دفعت 200 درهم إماراتي لمدة x أشهر، حل من أجل x: 50x = 200',
        correctAnswer: '4',
        explanationEn: 'Divide both sides by 50: x = 200 ÷ 50 = 4. The plan covers 4 months.',
        explanationAr: 'اقسم الطرفين على 50: x = 200 ÷ 50 = 4. الخطوة تغطي 4 أشهر.',
        uaeContextEn: 'Mobile phone plans in UAE are typically monthly, and understanding equations helps in budgeting.',
        uaeContextAr: 'خطط الهواتف المحمولة في الإمارات عادة شهرية، وفهم المعادلات يساعد في الميزانية.',
        difficulty: 'easy' as const
      }
    ],
    'Two-Step Equations': [
      {
        id: 'two1',
        type: 'multiple-choice' as const,
        questionEn: 'A UAE tourist attraction charges AED 15 entry plus AED 10 per activity. If you spent AED 65 total, how many activities did you do? Solve: 15 + 10x = 65',
        questionAr: 'تشهد وجهة سياحية إماراتية رسوم دخول قدرها 15 درهماً إماراتياً بالإضافة إلى 10 دراهم إماراتية لكل نشاط. إذا أنفقت 65 درهماً إماراتياً إجمالاً، كم نشاطاً قمت به؟ حل: 15 + 10x = 65',
        options: [
          { id: 'a', textEn: '3 activities', textAr: '3 أنشطة', correct: false },
          { id: 'b', textEn: '4 activities', textAr: '4 أنشطة', correct: false },
          { id: 'c', textEn: '5 activities', textAr: '5 أنشطة', correct: true },
          { id: 'd', textEn: '6 activities', textAr: '6 أنشطة', correct: false }
        ],
        correctAnswer: 'c',
        explanationEn: 'Subtract 15: 10x = 50, then divide by 10: x = 5. You did 5 activities.',
        explanationAr: 'اطرح 15: 10x = 50، ثم اقسم على 10: x = 5. قمت بـ 5 أنشطة.',
        uaeContextEn: 'UAE tourist attractions like Dubai Frame or Louvre Abu Dhabi often have entry fees plus additional activity costs.',
        uaeContextAr: 'تجذب الوجهات السياحية في الإمارات مثل إطار دبي أو لوفر أبوظبي غالباً رسوم دخول بالإضافة إلى تكاليف الأنشطة الإضافية.',
        difficulty: 'medium' as const
      }
    ],
    'Absolute Value': [
      {
        id: 'abs1',
        type: 'multiple-choice' as const,
        questionEn: 'What is the absolute value of -17?',
        questionAr: 'ما هي القيمة المطلقة لـ -17؟',
        options: [
          { id: 'a', textEn: '17', textAr: '17', correct: true },
          { id: 'b', textEn: '-17', textAr: '-17', correct: false },
          { id: 'c', textEn: '0', textAr: '0', correct: false },
          { id: 'd', textEn: '34', textAr: '34', correct: false }
        ],
        correctAnswer: 'a',
        explanationEn: 'The absolute value of a number is its distance from zero, so |-17| = 17.',
        explanationAr: 'القيمة المطلقة للعدد هي مسافته من الصفر، لذا |-17| = 17.',
        uaeContextEn: 'In UAE, distance calculations use absolute value. The distance from Dubai to Abu Dhabi is always positive, regardless of direction.',
        uaeContextAr: 'في الإمارات، تستخدم حسابات المسافة القيمة المطلقة. المسافة من دبي إلى أبوظبي دائماً موجبة، بغض النظر عن الاتجاه.',
        difficulty: 'easy' as const
      },
      {
        id: 'abs2',
        type: 'input' as const,
        questionEn: 'A UAE diver goes from sea level to -25 meters, then to -10 meters. What is the total distance traveled? (Use absolute value)',
        questionAr: 'غواص إماراتي ينتقل من مستوى سطح البحر إلى -25 متر، ثم إلى -10 متر. ما هي المسافة الإجمالية المقطوعة؟ (استخدم القيمة المطلقة)',
        correctAnswer: '35',
        explanationEn: 'Distance from 0 to -25 is |0 - (-25)| = 25 meters. Distance from -25 to -10 is |-25 - (-10)| = 15 meters. Total distance = 25 + 15 = 35 meters.',
        explanationAr: 'المسافة من 0 إلى -25 هي |0 - (-25)| = 25 متر. المسافة من -25 إلى -10 هي |-25 - (-10)| = 15 متر. المسافة الإجمالية = 25 + 15 = 35 متر.',
        uaeContextEn: 'UAE diving sites in the Persian Gulf require precise depth calculations using absolute values for safety.',
        uaeContextAr: 'تتطلب مواقع الغوص في الإمارات في الخليج العربي حسابات دقيقة للعمق باستخدام القيم المطلقة للسلامة.',
        difficulty: 'medium' as const
      }
    ],
    'Decimal Place Value': [
      {
        id: 'dec1',
        type: 'multiple-choice' as const,
        questionEn: 'In the number 3.742, which digit is in the hundredths place?',
        questionAr: 'في العدد 3.742، أي رقم يقع في خانة المئات؟',
        options: [
          { id: 'a', textEn: '3', textAr: '3', correct: false },
          { id: 'b', textEn: '7', textAr: '7', correct: false },
          { id: 'c', textEn: '4', textAr: '4', correct: true },
          { id: 'd', textEn: '2', textAr: '2', correct: false }
        ],
        correctAnswer: 'c',
        explanationEn: 'In 3.742, the 3 is ones, 7 is tenths, 4 is hundredths, and 2 is thousandths.',
        explanationAr: 'في 3.742، الرقم 3 هو الآحاد، و7 هو الأعشار، و4 هو المئات، و2 هو الآلاف.',
        uaeContextEn: 'UAE fuel prices like AED 2.345 per liter use decimal place value: 2 dirhams, 3 tenths (30 fils), 4 hundredths (4 fils), 5 thousandths.',
        uaeContextAr: 'أسعار الوقود في الإمارات مثل 2.345 درهم للتر تستخدم القيمة المكانية العشرية: 2 درهم، 3 أعشار (30 فلس)، 4 مئات (4 فلس)، 5 آلاف.',
        difficulty: 'easy' as const
      }
    ],
    'Converting Fractions to Decimals': [
      {
        id: 'conv1',
        type: 'input' as const,
        questionEn: 'Convert the fraction 3/4 to a decimal.',
        questionAr: 'حوّل الكسر 3/4 إلى عدد عشري.',
        correctAnswer: '0.75',
        explanationEn: 'To convert 3/4 to decimal, divide 3 by 4: 3 ÷ 4 = 0.75.',
        explanationAr: 'لتحويل 3/4 إلى عدد عشري، اقسم 3 على 4: 3 ÷ 4 = 0.75.',
        uaeContextEn: 'In UAE construction, 3/4 meter equals 0.75 meters for precise measurements of materials.',
        uaeContextAr: 'في البناء في الإمارات، 3/4 متر يساوي 0.75 متر للقياسات الدقيقة للمواد.',
        difficulty: 'easy' as const
      },
      {
        id: 'conv2',
        type: 'multiple-choice' as const,
        questionEn: 'Which fraction equals 0.6?',
        questionAr: 'أي كسر يساوي 0.6؟',
        options: [
          { id: 'a', textEn: '1/2', textAr: '1/2', correct: false },
          { id: 'b', textEn: '3/5', textAr: '3/5', correct: true },
          { id: 'c', textEn: '2/3', textAr: '2/3', correct: false },
          { id: 'd', textEn: '3/4', textAr: '3/4', correct: false }
        ],
        correctAnswer: 'b',
        explanationEn: '3/5 = 3 ÷ 5 = 0.6. You can also think of 0.6 as 6/10, which simplifies to 3/5.',
        explanationAr: '3/5 = 3 ÷ 5 = 0.6. يمكنك أيضاً التفكير في 0.6 كـ 6/10، الذي يبسط إلى 3/5.',
        uaeContextEn: 'UAE weather forecasts often show 0.6 (60%) chance of rain, which is the same as 3/5 probability.',
        uaeContextAr: 'توقعات الطقس في الإمارات تظهر غالباً 0.6 (60%) احتمال هطول الأمطار، وهو نفسه احتمال 3/5.',
        difficulty: 'medium' as const
      }
    ],
    'Understanding Percentages': [
      {
        id: 'pct1',
        type: 'multiple-choice' as const,
        questionEn: 'What is 25% as a decimal?',
        questionAr: 'ما هو 25% كعدد عشري؟',
        options: [
          { id: 'a', textEn: '0.025', textAr: '0.025', correct: false },
          { id: 'b', textEn: '0.25', textAr: '0.25', correct: true },
          { id: 'c', textEn: '2.5', textAr: '2.5', correct: false },
          { id: 'd', textEn: '25', textAr: '25', correct: false }
        ],
        correctAnswer: 'b',
        explanationEn: 'To convert percentage to decimal, divide by 100. 25% = 25/100 = 0.25.',
        explanationAr: 'لتحويل النسبة المئوية إلى عدد عشري، اقسم على 100. 25% = 25/100 = 0.25.',
        uaeContextEn: 'UAE VAT is 5%, which as a decimal is 0.05. For every AED 100 spent, AED 5 goes to tax.',
        uaeContextAr: 'ضريبة القيمة المضافة في الإمارات هي 5%، والتي كعدد عشري هي 0.05. لكل 100 درهم يتم إنفاقها، تذهب 5 دراهم للضريبة.',
        difficulty: 'easy' as const
      },
      {
        id: 'pct2',
        type: 'input' as const,
        questionEn: 'A UAE restaurant bill is AED 200. If you want to leave a 15% tip, how much is the tip?',
        questionAr: 'فاتورة مطعم إماراتي هي 200 درهم. إذا كنت تريد ترك إكرامية بنسبة 15%، كم مقدار الإكرامية؟',
        correctAnswer: '30',
        explanationEn: '15% of AED 200 = 0.15 × 200 = AED 30.',
        explanationAr: '15% من 200 درهم = 0.15 × 200 = 30 درهم.',
        uaeContextEn: 'Tipping customs in UAE restaurants typically range from 10-15% for good service.',
        uaeContextAr: 'عادات الإكرامية في مطاعم الإمارات تتراوح عادة من 10-15% للخدمة الجيدة.',
        difficulty: 'medium' as const
      }
    ],
    'Calculating Discounts': [
      {
        id: 'disc1',
        type: 'multiple-choice' as const,
        questionEn: 'A smartphone costs AED 1200 in Dubai. If there is a 20% discount, what is the final price?',
        questionAr: 'هاتف ذكي يكلف 1200 درهم في دبي. إذا كان هناك خصم 20%، ما هو السعر النهائي؟',
        options: [
          { id: 'a', textEn: 'AED 240', textAr: '240 درهم', correct: false },
          { id: 'b', textEn: 'AED 960', textAr: '960 درهم', correct: true },
          { id: 'c', textEn: 'AED 1000', textAr: '1000 درهم', correct: false },
          { id: 'd', textEn: 'AED 1180', textAr: '1180 درهم', correct: false }
        ],
        correctAnswer: 'b',
        explanationEn: 'Discount amount = 20% of AED 1200 = 0.20 × 1200 = AED 240. Final price = 1200 - 240 = AED 960.',
        explanationAr: 'مبلغ الخصم = 20% من 1200 درهم = 0.20 × 1200 = 240 درهم. السعر النهائي = 1200 - 240 = 960 درهم.',
        uaeContextEn: 'During Dubai Shopping Festival, discounts of 20-75% are common on electronics and other items.',
        uaeContextAr: 'خلال مهرجان دبي للتسوق، خصومات 20-75% شائعة على الإلكترونيات والعناصر الأخرى.',
        difficulty: 'medium' as const
      }
    ],
    'Word Problem Strategies': [
      {
        id: 'word1',
        type: 'input' as const,
        questionEn: 'A UAE car rental charges AED 150 per day plus AED 0.5 per km. If the total cost for one day is AED 200, how many km were driven?',
        questionAr: 'تأجير سيارات في الإمارات يتقاضى 150 درهماً يومياً بالإضافة إلى 0.5 درهم للكم. إذا كانت التكلفة الإجمالية ليوم واحد 200 درهم، كم كم تم قطعها؟',
        correctAnswer: '100',
        explanationEn: 'Let x = km driven. Equation: 150 + 0.5x = 200. Subtract 150: 0.5x = 50. Divide by 0.5: x = 100 km.',
        explanationAr: 'ليكن س = الكم المقطوعة. المعادلة: 150 + 0.5س = 200. اطرح 150: 0.5س = 50. اقسم على 0.5: س = 100 كم.',
        uaeContextEn: 'Car rentals are popular in UAE for tourists exploring different emirates. Understanding these equations helps in budget planning.',
        uaeContextAr: 'تأجير السيارات شائع في الإمارات للسياح المستكشفين لإمارات مختلفة. فهم هذه المعادلات يساعد في تخطيط الميزانية.',
        difficulty: 'medium' as const
      }
    ],
    'Triangle Classification': [
      {
        id: 'tri1',
        type: 'multiple-choice' as const,
        questionEn: 'A triangle with all sides equal is called:',
        questionAr: 'مثلث جميع أضلاعه متساوية يسمى:',
        options: [
          { id: 'a', textEn: 'Equilateral', textAr: 'متساوي الأضلاع', correct: true },
          { id: 'b', textEn: 'Isosceles', textAr: 'متساوي الساقين', correct: false },
          { id: 'c', textEn: 'Scalene', textAr: 'مختلف الأضلاع', correct: false },
          { id: 'd', textEn: 'Right', textAr: 'قائم', correct: false }
        ],
        correctAnswer: 'a',
        explanationEn: 'An equilateral triangle has all three sides equal and all three angles equal to 60 degrees.',
        explanationAr: 'المثلث متساوي الأضلاع لديه جميع الأضلاع الثلاثة متساوية وجميع الزوايا الثلاث متساوية 60 درجة.',
        uaeContextEn: 'The triangular panels in the Louvre Abu Dhabi roof demonstrate equilateral triangles in modern UAE architecture.',
        uaeContextAr: 'الألواح المثلثية في سقف متحف اللوفر أبوظبي تظهر المثلثات متساوية الأضلاع في العمارة الإماراتية الحديثة.',
        difficulty: 'easy' as const
      },
      {
        id: 'tri2',
        type: 'true-false' as const,
        questionEn: 'True or False: A right triangle can also be isosceles.',
        questionAr: 'صحيح أو خطأ: المثلث القائم يمكن أن يكون أيضاً متساوي الساقين.',
        correctAnswer: 'true',
        explanationEn: 'True. A right triangle can be isosceles if it has two equal sides and one 90-degree angle. The other two angles would each be 45 degrees.',
        explanationAr: 'صحيح. يمكن للمثلث القائم أن يكون متساوي الساقين إذا كان لديه ضلعان متساويان وزاوية واحدة 90 درجة. الزاويتان الأخريان ستكون كل منهما 45 درجة.',
        uaeContextEn: 'Some traditional Emirati architectural designs use right isosceles triangles in roof structures and decorative elements.',
        uaeContextAr: 'بعض التصاميم المعمارية الإماراتية التقليدية تستخدم المثلثات القائمة متساوية الساقين في هياكل الأسطح والعناصر الزخرفية.',
        difficulty: 'medium' as const
      }
    ],
    'Area of Rectangles': [
      {
        id: 'area1',
        type: 'input' as const,
        questionEn: 'A UAE parking space is 5 meters long and 2.5 meters wide. What is its area?',
        questionAr: 'مساحة وقوف سيارات في الإمارات طولها 5 أمتار وعرضها 2.5 متر. ما هي مساحتها؟',
        correctAnswer: '12.5',
        explanationEn: 'Area of rectangle = length × width = 5 × 2.5 = 12.5 square meters.',
        explanationAr: 'مساحة المستطيل = الطول × العرض = 5 × 2.5 = 12.5 متر مربع.',
        uaeContextEn: 'Standard parking spaces in UAE malls and buildings follow specific area requirements for safety and convenience.',
        uaeContextAr: 'مساحات الوقوف القياسية في مراكز التسوق والمباني في الإمارات تتبع متطلبات مساحة محددة للسلامة والراحة.',
        difficulty: 'easy' as const
      },
      {
        id: 'area2',
        type: 'multiple-choice' as const,
        questionEn: 'A rectangular garden in a UAE villa has an area of 60 square meters. If the width is 5 meters, what is the length?',
        questionAr: 'حديقة مستطيلة في فيلا إماراتية مساحتها 60 متر مربع. إذا كان العرض 5 أمتار، ما هو الطول؟',
        options: [
          { id: 'a', textEn: '10 meters', textAr: '10 أمتار', correct: false },
          { id: 'b', textEn: '12 meters', textAr: '12 أمتار', correct: true },
          { id: 'c', textEn: '15 meters', textAr: '15 أمتار', correct: false },
          { id: 'd', textEn: '30 meters', textAr: '30 أمتار', correct: false }
        ],
        correctAnswer: 'b',
        explanationEn: 'Area = length × width, so length = Area ÷ width = 60 ÷ 5 = 12 meters.',
        explanationAr: 'المساحة = الطول × العرض، لذا الطول = المساحة ÷ العرض = 60 ÷ 5 = 12 متر.',
        uaeContextEn: 'UAE villa gardens often use rectangular layouts for efficient use of space and easy maintenance.',
        uaeContextAr: 'حدائق الفيلا في الإمارات تستخدم غالباً تخطيطات مستطيلة للاستخدام الفعال للمساحة والصيانة السهلة.',
        difficulty: 'medium' as const
      }
    ],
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
    const fetchLesson = async () => {
      try {
        const lessonId = params.id as string
        
        if (!lessonId) {
          throw new Error('No lesson ID provided')
        }

        const response = await fetch(`/api/lessons/${lessonId}`)
        
        if (!response.ok) {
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

    if (params.id) {
      fetchLesson()
    }
  }, [params.id])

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
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  {language === 'en' ? 'Go Back' : 'العودة'}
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
                {language === 'en' ? 'Go Home' : 'العودة للرئيسية'}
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
            {language === 'en' ? 'Back' : 'العودة'}
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                {language === 'en' ? lesson.titleEn : lesson.titleAr}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Lesson Details' : 'تفاصيل الدرس'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Lesson Overview */}
        <Card className="mb-8 border-0 shadow-lg">
          <div className="h-2 bg-gradient-to-r from-blue-500 to-blue-600"></div>
          <CardHeader>
            <CardTitle className="text-2xl">
              {language === 'en' ? lesson.titleEn : lesson.titleAr}
            </CardTitle>
            <CardDescription className="text-base">
              {language === 'en' ? lesson.descriptionEn : lesson.descriptionAr}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {lesson.objectives?.length || 0}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Objectives' : 'الأهداف'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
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
            </div>
            
            <div className="flex items-center justify-between">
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
              <InteractivePractice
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
      </div>
    </div>
  )
}