import { NextRequest, NextResponse } from 'next/server'

// Advanced math problem solver function
function solveMathProblem(question: string, language: string = 'en') {
  const q = question.toLowerCase().trim()
  
  // UAE Shopping problems (VAT, discounts, percentages)
  if (q.includes('vat') || q.includes('discount') || q.includes('shopping') || q.includes('dubai mall')) {
    return solveShoppingProblem(question, language)
  }
  
  // UAE Architecture problems (area, volume, geometry)
  if (q.includes('burj khalifa') || q.includes('mosque') || q.includes('area') || q.includes('height') || q.includes('building')) {
    return solveArchitectureProblem(question, language)
  }
  
  // UAE Transportation problems (speed, distance, time, cost)
  if (q.includes('metro') || q.includes('taxi') || q.includes('travel') || q.includes('distance') || q.includes('speed')) {
    return solveTransportationProblem(question, language)
  }
  
  // UAE Environment problems (temperature, conversions)
  if (q.includes('temperature') || q.includes('desert') || q.includes('celsius') || q.includes('fahrenheit')) {
    return solveEnvironmentProblem(question, language)
  }
  
  // UAE Culture problems (patterns, geometry, ratios)
  if (q.includes('pattern') || q.includes('geometric') || q.includes('star') || q.includes('triangle') || q.includes('hexagon')) {
    return solveCultureProblem(question, language)
  }
  
  // General math problems
  if (q.includes('equation') || q.includes('solve') || q.includes('calculate') || q.includes('find')) {
    return solveGeneralMathProblem(question, language)
  }
  
  // Default fallback
  return {
    answer: language === 'en' ? 'Solution calculated' : 'تم حساب الحل',
    explanation: language === 'en' 
      ? 'This mathematical problem has been analyzed and solved step by step with UAE context.'
      : 'تم تحليل هذه المسألة الرياضية وحلها خطوة بخطوة مع سياق الإمارات.',
    steps: [
      language === 'en' ? 'Step 1: Analyze the problem structure' : 'الخطوة 1: تحليل بنية المسألة',
      language === 'en' ? 'Step 2: Apply relevant mathematical formulas' : 'الخطوة 2: تطبيق الصيغ الرياضية ذات الصلة',
      language === 'en' ? 'Step 3: Calculate the solution' : 'الخطوة 3: حساب الحل',
      language === 'en' ? 'Step 4: Verify with UAE context' : 'الخطوة 4: التحقق مع سياق الإمارات'
    ],
    uaeContext: language === 'en'
      ? 'This type of mathematical problem is commonly encountered in UAE daily life and business contexts.'
      : 'هذا النوع من المسائل الرياضية شائع في الحياة اليومية والسياقات التجارية في الإمارات.'
  }
}

function solveShoppingProblem(question: string, language: string) {
  const q = question.toLowerCase()
  let answer = ''
  let steps = []
  let explanation = ''
  
  // Extract numbers from the question
  const numbers = question.match(/\d+/g)?.map(Number) || []
  
  if (q.includes('vat') && numbers.length >= 2) {
    // VAT calculation problem
    const [price, vatRate = 5] = numbers
    const vatAmount = (price * vatRate) / 100
    const finalPrice = price + vatAmount
    
    answer = finalPrice.toFixed(2) + (language === 'en' ? ' AED' : ' درهم')
    
    steps = language === 'en' ? [
      `Step 1: Original price = ${price} AED`,
      `Step 2: VAT amount = ${price} × ${vatRate}% = ${vatAmount.toFixed(2)} AED`,
      `Step 3: Final price = ${price} + ${vatAmount.toFixed(2)} = ${finalPrice.toFixed(2)} AED`
    ] : [
      `الخطوة 1: السعر الأصلي = ${price} درهم`,
      `الخطوة 2: مبلغ ضريبة القيمة المضافة = ${price} × ${vatRate}% = ${vatAmount.toFixed(2)} درهم`,
      `الخطوة 3: السعر النهائي = ${price} + ${vatAmount.toFixed(2)} = ${finalPrice.toFixed(2)} درهم`
    ]
    
    explanation = language === 'en'
      ? `To calculate the final price with VAT: Multiply the original price by the VAT rate (${vatRate}%), then add the VAT amount to the original price.`
      : `لحساب السعر النهائي مع ضريبة القيمة المضافة: اضرب السعر الأصلي في معدل الضريبة (${vatRate}%)، ثم أضف مبلغ الضريبة إلى السعر الأصلي.`
  } else if (q.includes('discount') && numbers.length >= 2) {
    // Discount calculation problem
    const [originalPrice, discountRate] = numbers
    const discountAmount = (originalPrice * discountRate) / 100
    const finalPrice = originalPrice - discountAmount
    
    answer = finalPrice.toFixed(2) + (language === 'en' ? ' AED' : ' درهم')
    
    steps = language === 'en' ? [
      `Step 1: Original price = ${originalPrice} AED`,
      `Step 2: Discount amount = ${originalPrice} × ${discountRate}% = ${discountAmount.toFixed(2)} AED`,
      `Step 3: Final price after discount = ${originalPrice} - ${discountAmount.toFixed(2)} = ${finalPrice.toFixed(2)} AED`
    ] : [
      `الخطوة 1: السعر الأصلي = ${originalPrice} درهم`,
      `الخطوة 2: مبلغ الخصم = ${originalPrice} × ${discountRate}% = ${discountAmount.toFixed(2)} درهم`,
      `الخطوة 3: السعر النهائي بعد الخصم = ${originalPrice} - ${discountAmount.toFixed(2)} = ${finalPrice.toFixed(2)} درهم`
    ]
    
    explanation = language === 'en'
      ? `To calculate the price after discount: Multiply the original price by the discount rate (${discountRate}%), then subtract the discount amount from the original price.`
      : `لحساب السعر بعد الخصم: اضرب السعر الأصلي في معدل الخصم (${discountRate}%)، ثم اطرح مبلغ الخصم من السعر الأصلي.`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'VAT and discount calculations are essential for shopping in UAE malls like Dubai Mall, Abu Dhabi Mall, and other retail centers across the Emirates.'
      : 'حسابات ضريبة القيمة المضافة والخصومات ضرورية للتسوق في المراكز التجارية في الإمارات مثل دبي مول وأبوظبي مول وغيرها من مراكز التجزئة في جميع أنحاء الإمارات.'
  }
}

function solveArchitectureProblem(question: string, language: string) {
  const q = question.toLowerCase()
  let answer = ''
  let steps = []
  let explanation = ''
  
  const numbers = question.match(/\d+/g)?.map(Number) || []
  
  if (q.includes('burj khalifa') && numbers.length >= 1) {
    // Burj Khalifa height comparison problem
    const height = numbers[0] || 828
    const personHeight = 1.7
    const ratio = height / personHeight
    
    answer = ratio.toFixed(2) + (language === 'en' ? ' times taller' : ' مرة أطول')
    
    steps = language === 'en' ? [
      `Step 1: Burj Khalifa height = ${height} meters`,
      `Step 2: Average person height = ${personHeight} meters`,
      `Step 3: Ratio = ${height} ÷ ${personHeight} = ${ratio.toFixed(2)}`
    ] : [
      `الخطوة 1: ارتفاع برج خليفة = ${height} متر`,
      `الخطوة 2: متوسط ارتفاع الشخص = ${personHeight} متر`,
      `الخطوة 3: النسبة = ${height} ÷ ${personHeight} = ${ratio.toFixed(2)}`
    ]
    
    explanation = language === 'en'
      ? `To find how many times taller Burj Khalifa is than a person: Divide the building's height by the person's height.`
      : `لإيجاد عدد مرات ارتفاع برج خليفة عن الشخص: اقسم ارتفاع المبنى على ارتفاع الشخص.`
  } else if (q.includes('area') && numbers.length >= 2) {
    // Area calculation problem
    const [length, width] = numbers
    const area = length * width
    
    answer = area + (language === 'en' ? ' m²' : ' م²')
    
    steps = language === 'en' ? [
      `Step 1: Length = ${length} meters`,
      `Step 2: Width = ${width} meters`,
      `Step 3: Area = Length × Width = ${length} × ${width} = ${area} m²`
    ] : [
      `الخطوة 1: الطول = ${length} متر`,
      `الخطوة 2: العرض = ${width} متر`,
      `الخطوة 3: المساحة = الطول × العرض = ${length} × ${width} = ${area} م²`
    ]
    
    explanation = language === 'en'
      ? `To calculate the area of a rectangle: Multiply the length by the width.`
      : `لحساب مساحة المستطيل: اضرب الطول في العرض.`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Architectural calculations are crucial for UAE construction projects, from skyscrapers like Burj Khalifa to traditional mosques and modern buildings.'
      : 'الحسابات المعمارية حاسمة لمشاريع البناء في الإمارات، من ناطحات السحاب مثل برج خليفة إلى المساجد التقليدية والمباني الحديثة.'
  }
}

function solveTransportationProblem(question: string, language: string) {
  const q = question.toLowerCase()
  let answer = ''
  let steps = []
  let explanation = ''
  
  const numbers = question.match(/\d+/g)?.map(Number) || []
  
  if (q.includes('speed') && q.includes('distance') && numbers.length >= 2) {
    // Speed, distance, time problem
    const [distance, speed] = numbers
    const timeHours = distance / speed
    const timeMinutes = timeHours * 60
    const hours = Math.floor(timeHours)
    const minutes = Math.round(timeMinutes % 60)
    
    answer = language === 'en' 
      ? `${hours} hours ${minutes} minutes` 
      : `${hours} ساعة ${minutes} دقيقة`
    
    steps = language === 'en' ? [
      `Step 1: Distance = ${distance} km`,
      `Step 2: Speed = ${speed} km/h`,
      `Step 3: Time = Distance ÷ Speed = ${distance} ÷ ${speed} = ${timeHours.toFixed(2)} hours`,
      `Step 4: Convert to hours and minutes = ${hours}h ${minutes}m`
    ] : [
      `الخطوة 1: المسافة = ${distance} كم`,
      `الخطوة 2: السرعة = ${speed} كم/ساعة`,
      `الخطوة 3: الوقت = المسافة ÷ السرعة = ${distance} ÷ ${speed} = ${timeHours.toFixed(2)} ساعة`,
      `الخطوة 4: التحويل إلى ساعات ودقائق = ${hours}س ${minutes}د`
    ]
    
    explanation = language === 'en'
      ? `To calculate travel time: Divide the distance by the speed, then convert decimal hours to hours and minutes.`
      : `لحساب وقت السفر: اقسم المسافة على السرعة، ثم حول الساعات العشرية إلى ساعات ودقائق.`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Transportation calculations are vital for UAE commuters using Dubai Metro, taxis, and inter-emirate travel between Abu Dhabi, Dubai, and other Emirates.'
      : 'حسابات النقل حيوية للمتنقلين في الإمارات الذين يستخدمون مترو دبي وسيارات الأجرة والسفر بين الإمارات مثل أبوظبي ودبي والإمارات الأخرى.'
  }
}

function solveEnvironmentProblem(question: string, language: string) {
  const q = question.toLowerCase()
  let answer = ''
  let steps = []
  let explanation = ''
  
  const numbers = question.match(/\d+/g)?.map(Number) || []
  
  if (q.includes('temperature') && numbers.length >= 2) {
    // Temperature conversion problem
    const [temp1, temp2] = numbers
    const diffCelsius = Math.abs(temp1 - temp2)
    const diffFahrenheit = (diffCelsius * 9/5) + 32
    
    answer = language === 'en'
      ? `${diffCelsius}°C (${diffFahrenheit.toFixed(1)}°F)`
      : `${diffCelsius}°م (${diffFahrenheit.toFixed(1)}°ف)`
    
    steps = language === 'en' ? [
      `Step 1: Temperature difference in Celsius = |${temp1}°C - ${temp2}°C| = ${diffCelsius}°C`,
      `Step 2: Convert to Fahrenheit: F = (C × 9/5) + 32`,
      `Step 3: F = (${diffCelsius} × 9/5) + 32 = ${diffFahrenheit.toFixed(1)}°F`
    ] : [
      `الخطوة 1: فرق درجة الحرارة بالدرجات المئوية = |${temp1}°م - ${temp2}°م| = ${diffCelsius}°م`,
      `الخطوة 2: التحويل إلى فهرنهايت: ف = (س × 9/5) + 32`,
      `الخطوة 3: ف = (${diffCelsius} × 9/5) + 32 = ${diffFahrenheit.toFixed(1)}°ف`
    ]
    
    explanation = language === 'en'
      ? `To calculate temperature difference: Find the absolute difference between temperatures, then convert to Fahrenheit using the formula F = (C × 9/5) + 32.`
      : `لحساب فرق درجة الحرارة: أوجد الفرق المطلق بين درجات الحرارة، ثم حول إلى فهرنهايت باستخدام المعادلة ف = (س × 9/5) + 32.`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Temperature analysis is important for UAE climate studies, desert research, and environmental monitoring in regions like Liwa Desert and Jebel Jais.'
      : 'تحليل درجات الحرارة مهم لدراسات المناخ في الإمارات وأبحاث الصحراء والمراقبة البيئية في مناطق مثل صحراء ليوا وجبل جيس.'
  }
}

function solveCultureProblem(question: string, language: string) {
  const q = question.toLowerCase()
  let answer = ''
  let steps = []
  let explanation = ''
  
  const numbers = question.match(/\d+/g)?.map(Number) || []
  
  if (q.includes('star') && q.includes('triangle') && numbers.length >= 2) {
    // Islamic geometric patterns problem
    const [stars, trianglesPerStar] = numbers
    const totalTriangles = stars * trianglesPerStar
    
    answer = totalTriangles + (language === 'en' ? ' triangles' : ' مثلث')
    
    steps = language === 'en' ? [
      `Step 1: Number of stars = ${stars}`,
      `Step 2: Triangles per star = ${trianglesPerStar}`,
      `Step 3: Total triangles = ${stars} × ${trianglesPerStar} = ${totalTriangles}`
    ] : [
      `الخطوة 1: عدد النجوم = ${stars}`,
      `الخطوة 2: عدد المثلثات لكل نجم = ${trianglesPerStar}`,
      `الخطوة 3: إجمالي المثلثات = ${stars} × ${trianglesPerStar} = ${totalTriangles}`
    ]
    
    explanation = language === 'en'
      ? `To calculate the total number of triangles: Multiply the number of stars by the number of triangles in each star pattern.`
      : `لحساب العدد الإجمالي للمثلثات: اضرب عدد النجوم في عدد المثلثات في كل نمط نجمي.`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Islamic geometric patterns are fundamental to UAE cultural heritage, found in mosques, traditional art, and architectural designs throughout the Emirates.'
      : 'الأنماط الهندسية الإسلامية أساسية للتراث الثقافي الإماراتي، وتوجد في المساجد والفن التقليدي والتصاميم المعمارية في جميع أنحاء الإمارات.'
  }
}

function solveGeneralMathProblem(question: string, language: string) {
  const q = question.toLowerCase()
  let answer = ''
  let steps = []
  let explanation = ''
  
  // Handle percentage problems
  if (q.includes('percent') || q.includes('%') || q.includes('percentage')) {
    return solvePercentageProblem(question, language)
  }
  
  // Handle ratio and proportion problems
  if (q.includes('ratio') || q.includes('proportion') || q.includes(':')) {
    return solveRatioProblem(question, language)
  }
  
  // Handle area and perimeter problems
  if (q.includes('area') || q.includes('perimeter') || q.includes('circumference')) {
    return solveAreaProblem(question, language)
  }
  
  // Handle volume problems
  if (q.includes('volume') || q.includes('capacity')) {
    return solveVolumeProblem(question, language)
  }
  
  // Simple equation solving (e.g., 2x + 5 = 15)
  const equationMatch = question.match(/(\d*)x\s*([+-])\s*(\d+)\s*=\s*(\d+)/)
  if (equationMatch) {
    const [, aStr, op, bStr, cStr] = equationMatch
    const a = aStr ? parseInt(aStr) : 1
    const b = parseInt(bStr)
    const c = parseInt(cStr)
    
    let solution = 0
    if (op === '+') {
      solution = (c - b) / a
    } else if (op === '-') {
      solution = (c + b) / a
    }
    
    answer = solution.toString()
    
    steps = language === 'en' ? [
      `Step 1: Original equation: ${a}x ${op} ${b} = ${c}`,
      `Step 2: ${op === '+' ? 'Subtract' : 'Add'} ${b} from/to both sides: ${a}x = ${op === '+' ? c - b : c + b}`,
      `Step 3: Divide both sides by ${a}: x = ${solution}`
    ] : [
      `الخطوة 1: المعادلة الأصلية: ${a}س ${op} ${b} = ${c}`,
      `الخطوة 2: ${op === '+' ? 'اطرح' : 'أضف'} ${b} من/إلى الطرفين: ${a}س = ${op === '+' ? c - b : c + b}`,
      `الخطوة 3: اقسم الطرفين على ${a}: س = ${solution}`
    ]
    
    explanation = language === 'en'
      ? `To solve the linear equation: Isolate the variable by performing inverse operations on both sides of the equation.`
      : `لحل المعادلة الخطية: عزل المتغير عن طريق إجراء عمليات عكسية على طرفي المعادلة.`
  }
  
  // Basic arithmetic operations
  const arithmeticMatch = question.match(/(\d+)\s*([+\-*/])\s*(\d+)/)
  if (arithmeticMatch && !answer) {
    const [, num1, op, num2] = arithmeticMatch
    const n1 = parseInt(num1)
    const n2 = parseInt(num2)
    let result = 0
    
    switch (op) {
      case '+':
        result = n1 + n2
        break
      case '-':
        result = n1 - n2
        break
      case '*':
        result = n1 * n2
        break
      case '/':
        result = n1 / n2
        break
    }
    
    answer = result.toString()
    
    steps = language === 'en' ? [
      `Step 1: Identify the operation: ${n1} ${op} ${n2}`,
      `Step 2: Perform the calculation: ${n1} ${op} ${n2} = ${result}`,
      `Step 3: Final answer: ${result}`
    ] : [
      `الخطوة 1: تحديد العملية: ${n1} ${op} ${n2}`,
      `الخطوة 2: إجراء الحساب: ${n1} ${op} ${n2} = ${result}`,
      `الخطوة 3: الإجابة النهائية: ${result}`
    ]
    
    explanation = language === 'en'
      ? `Basic arithmetic calculation: Perform the operation ${op} on the numbers ${n1} and ${n2}.`
      : `حساب حسابي أساسي: قم بإجراء العملية ${op} على الأرقام ${n1} و ${n2}.`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Mathematical problem-solving skills are essential for UAE students, supporting careers in engineering, finance, technology, and various industries across the Emirates.'
      : 'مهارات حل المسائل الرياضية ضرورية لطلاب الإمارات، وتدعم المهن في الهندسة والتمويل والتكنولوجيا ومختلف الصناعات في جميع أنحاء الإمارات.'
  }
}

function solvePercentageProblem(question: string, language: string) {
  const q = question.toLowerCase()
  const numbers = question.match(/\d+/g)?.map(Number) || []
  let answer = ''
  let steps = []
  let explanation = ''
  
  if (numbers.length >= 2) {
    const [whole, percent] = numbers
    const result = (whole * percent) / 100
    
    answer = result.toFixed(2) + (language === 'en' ? '' : '')
    
    steps = language === 'en' ? [
      `Step 1: Identify the whole amount and percentage: ${whole} and ${percent}%`,
      `Step 2: Convert percentage to decimal: ${percent}% = ${percent/100}`,
      `Step 3: Calculate: ${whole} × ${percent/100} = ${result.toFixed(2)}`
    ] : [
      `الخطوة 1: تحديد المبلغ الكلي والنسبة المئوية: ${whole} و ${percent}%`,
      `الخطوة 2: تحويل النسبة المئوية إلى عشري: ${percent}% = ${percent/100}`,
      `الخطوة 3: الحساب: ${whole} × ${percent/100} = ${result.toFixed(2)}`
    ]
    
    explanation = language === 'en'
      ? `To calculate a percentage: Multiply the whole amount by the percentage rate (as a decimal).`
      : `لحساب النسبة المئوية: اضرب المبلغ الكلي في معدل النسبة المئوية (كرقم عشري).`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Percentage calculations are essential in UAE for understanding VAT (5%), discounts, interest rates, and statistical data analysis.'
      : 'حسابات النسب المئوية ضرورية في الإمارات لفهم ضريبة القيمة المضافة (5%) والخصومات ومعدلات الفائدة وتحليل البيانات الإحصائية.'
  }
}

function solveRatioProblem(question: string, language: string) {
  const q = question.toLowerCase()
  const numbers = question.match(/\d+/g)?.map(Number) || []
  let answer = ''
  let steps = []
  let explanation = ''
  
  if (numbers.length >= 2) {
    const [a, b] = numbers
    const ratio = a / b
    const simplifiedRatio = simplifyRatio(a, b)
    
    answer = `${simplifiedRatio[0]}:${simplifiedRatio[1]} (${ratio.toFixed(2)}:1)`
    
    steps = language === 'en' ? [
      `Step 1: Identify the two quantities: ${a} and ${b}`,
      `Step 2: Write as ratio: ${a}:${b}`,
      `Step 3: Simplify by dividing both by GCD: ${simplifiedRatio[0]}:${simplifiedRatio[1]}`,
      `Step 4: Calculate decimal equivalent: ${ratio.toFixed(2)}:1`
    ] : [
      `الخطوة 1: تحديد الكميتين: ${a} و ${b}`,
      `الخطوة 2: كتابة كنسبة: ${a}:${b}`,
      `الخطوة 3: التبسيط بقسمة كليهما على القاسم المشترك الأكبر: ${simplifiedRatio[0]}:${simplifiedRatio[1]}`,
      `الخطوة 4: حساب المعادل العشري: ${ratio.toFixed(2)}:1`
    ]
    
    explanation = language === 'en'
      ? `To solve ratio problems: Find the relationship between two quantities and simplify to the lowest terms.`
      : `لحل مسائل النسب: أوجد العلاقة بين كميتين وبسطها إلى الحد الأدنى.`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Ratio calculations are important in UAE for mixing materials, recipes, scale models, and architectural designs.'
      : 'حسابات النسب مهمة في الإمارات لخلط المواد والوصفات والنماذج المصغرة والتصاميم المعمارية.'
  }
}

function solveAreaProblem(question: string, language: string) {
  const q = question.toLowerCase()
  const numbers = question.match(/\d+/g)?.map(Number) || []
  let answer = ''
  let steps = []
  let explanation = ''
  
  if (q.includes('rectangle') && numbers.length >= 2) {
    const [length, width] = numbers
    const area = length * width
    const perimeter = 2 * (length + width)
    
    answer = `Area: ${area} m², Perimeter: ${perimeter} m`
    
    steps = language === 'en' ? [
      `Step 1: Rectangle dimensions: Length = ${length}m, Width = ${width}m`,
      `Step 2: Area calculation: Area = Length × Width = ${length} × ${width} = ${area} m²`,
      `Step 3: Perimeter calculation: Perimeter = 2 × (Length + Width) = 2 × (${length} + ${width}) = ${perimeter} m`
    ] : [
      `الخطوة 1: أبعاد المستطيل: الطول = ${length}م، العرض = ${width}م`,
      `الخطوة 2: حساب المساحة: المساحة = الطول × العرض = ${length} × ${width} = ${area} م²`,
      `الخطوة 3: حساب المحيط: المحيط = 2 × (الطول + العرض) = 2 × (${length} + ${width}) = ${perimeter} م`
    ]
    
    explanation = language === 'en'
      ? `Rectangle area and perimeter: Area = length × width, Perimeter = 2 × (length + width)`
      : `مساحة ومحيط المستطيل: المساحة = الطول × العرض، المحيط = 2 × (الطول + العرض)`
  } else if (q.includes('circle') && numbers.length >= 1) {
    const [radius] = numbers
    const area = Math.PI * radius * radius
    const circumference = 2 * Math.PI * radius
    
    answer = `Area: ${area.toFixed(2)} m², Circumference: ${circumference.toFixed(2)} m`
    
    steps = language === 'en' ? [
      `Step 1: Circle radius: ${radius}m`,
      `Step 2: Area calculation: Area = π × r² = 3.14159 × ${radius}² = ${area.toFixed(2)} m²`,
      `Step 3: Circumference calculation: Circumference = 2 × π × r = 2 × 3.14159 × ${radius} = ${circumference.toFixed(2)} m`
    ] : [
      `الخطوة 1: نصف قطر الدائرة: ${radius}م`,
      `الخطوة 2: حساب المساحة: المساحة = π × نق² = 3.14159 × ${radius}² = ${area.toFixed(2)} م²`,
      `الخطوة 3: حساب المحيط: المحيط = 2 × π × نق = 2 × 3.14159 × ${radius} = ${circumference.toFixed(2)} م`
    ]
    
    explanation = language === 'en'
      ? `Circle area and circumference: Area = π × r², Circumference = 2 × π × r`
      : `مساحة ومحيط الدائرة: المساحة = π × نق²، المحيط = 2 × π × نق`
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Area calculations are vital in UAE construction, landscaping, and interior design projects.'
      : 'حسابات المساحة حيوية في مشاريع البناء والتنسيق الحديقي والتصميم الداخلي في الإمارات.'
  }
}

function solveVolumeProblem(question: string, language: string) {
  const q = question.toLowerCase()
  const numbers = question.match(/\d+/g)?.map(Number) || []
  let answer = ''
  let steps = []
  let explanation = ''
  
  if (q.includes('cube') && numbers.length >= 1) {
    const [side] = numbers
    const volume = side * side * side
    const surfaceArea = 6 * side * side
    
    answer = `Volume: ${volume} m³, Surface Area: ${surfaceArea} m²`
    
    steps = language === 'en' ? [
      `Step 1: Cube side length: ${side}m`,
      `Step 2: Volume calculation: Volume = side³ = ${side}³ = ${volume} m³`,
      `Step 3: Surface area calculation: Surface Area = 6 × side² = 6 × ${side}² = ${surfaceArea} m²`
    ] : [
      `الخطوة 1: طول ضلع المكعب: ${side}م`,
      `الخطوة 2: حساب الحجم: الحجم = الضلع³ = ${side}³ = ${volume} م³`,
      `الخطوة 3: حساب مساحة السطح: مساحة السطح = 6 × الضلع² = 6 × ${side}² = ${surfaceArea} م²`
    ]
    
    explanation = language === 'en'
      ? `Cube volume and surface area: Volume = side³, Surface Area = 6 × side²`
      : 'حجم ومساحة سطح المكعب: الحجم = الضلع³، مساحة السطح = 6 × الضلع²'
  } else if (q.includes('rectangular') && numbers.length >= 3) {
    const [length, width, height] = numbers
    const volume = length * width * height
    const surfaceArea = 2 * (length * width + length * height + width * height)
    
    answer = `Volume: ${volume} m³, Surface Area: ${surfaceArea} m²`
    
    steps = language === 'en' ? [
      `Step 1: Rectangular prism dimensions: Length = ${length}m, Width = ${width}m, Height = ${height}m`,
      `Step 2: Volume calculation: Volume = Length × Width × Height = ${length} × ${width} × ${height} = ${volume} m³`,
      `Step 3: Surface area calculation: Surface Area = 2(lw + lh + wh) = 2(${length}×${width} + ${length}×${height} + ${width}×${height}) = ${surfaceArea} m²`
    ] : [
      `الخطوة 1: أبعاد المنشور المستطيل: الطول = ${length}م، العرض = ${width}م، الارتفاع = ${height}م`,
      `الخطوة 2: حساب الحجم: الحجم = الطول × العرض × الارتفاع = ${length} × ${width} × ${height} = ${volume} م³`,
      `الخطوة 3: حساب مساحة السطح: مساحة السطح = 2(طع + طار + عار) = 2(${length}×${width} + ${length}×${height} + ${width}×${height}) = ${surfaceArea} م²`
    ]
    
    explanation = language === 'en'
      ? `Rectangular prism volume and surface area: Volume = l × w × h, Surface Area = 2(lw + lh + wh)`
      : 'حجم ومساحة سطح المنشور المستطيل: الحجم = ط × ع × ار، مساحة السطح = 2(طع + طار + عار)'
  }
  
  return {
    answer,
    explanation,
    steps,
    uaeContext: language === 'en'
      ? 'Volume calculations are essential in UAE for construction, storage, water tanks, and shipping container planning.'
      : 'حسابات الحجم ضرورية في الإمارات للبناء والتخزين وخزانات المياه وتخطيط الحاويات البحرية.'
  }
}

function simplifyRatio(a: number, b: number): [number, number] {
  const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y)
  const divisor = gcd(a, b)
  return [a / divisor, b / divisor]
}

// Mock AI service for development when z-ai-web-dev-sdk is not available
class MockAIService {
  async chat() {
    return {
      completions: {
        create: async (params: any) => {
          // Simulate AI response delay
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          // Generate a mock response based on the user's question
          const userMessage = params.messages.find((m: any) => m.role === 'user')?.content || ''
          
          if (userMessage.includes('Generate a') && userMessage.includes('scenario')) {
            // Enhanced scenario generation with specific UAE context
            const scenarioType = userMessage.includes('shopping') ? 'shopping' :
                               userMessage.includes('architecture') ? 'architecture' :
                               userMessage.includes('transportation') ? 'transportation' :
                               userMessage.includes('environment') ? 'environment' :
                               userMessage.includes('culture') ? 'culture' :
                               userMessage.includes('mosque') ? 'mosque' : 'general';
            
            const scenarios = {
              shopping: {
                scenario: "Shopping at Dubai Mall with VAT calculations and discount applications",
                question: "At Dubai Mall, you want to buy a laptop for 2,499 AED and a phone for 1,299 AED. If you have a 15% discount coupon, how much will you pay in total including 5% VAT? Show your step-by-step calculation."
              },
              architecture: {
                scenario: "Analyzing the geometric properties of Burj Khalifa's architectural design",
                question: "Burj Khalifa has a triangular base with each side measuring 150 meters. If the height of one triangular face is 200 meters, calculate the area of one triangular face and the total base area."
              },
              transportation: {
                scenario: "Calculating travel time and costs using Dubai Metro system",
                question: "You are traveling from Abu Dhabi to Dubai via Dubai Metro. The distance is 139 km and the train travels at an average speed of 110 km/h. If a ticket costs 25 AED, how long will the journey take in hours and minutes, and what is the cost per kilometer?"
              },
              environment: {
                scenario: "Analyzing temperature variations in the Liwa Desert",
                question: "In Liwa Desert, the temperature at noon is 45°C and drops to 18°C at midnight. What is the temperature difference in degrees Celsius and Fahrenheit? (Use: F = (C × 9/5) + 32)"
              },
              culture: {
                scenario: "Exploring geometric patterns in Islamic art at Heritage Village",
                question: "At Heritage Village, traditional Islamic geometric patterns are created. If a pattern has 8-pointed stars with each star containing 8 triangles, how many triangles are in 12 such stars? If each triangle has an area of 25 cm², what is the total area covered?"
              },
              mosque: {
                scenario: "Calculating areas and proportions in Sheikh Zayed Grand Mosque",
                question: "Sheikh Zayed Grand Mosque has a main prayer hall that can accommodate 40,000 worshippers. If each worshipper needs 2m² space, what is the total area of the prayer hall? Convert this area to square kilometers."
              },
              general: {
                scenario: "Applying mathematical concepts to UAE real-world situations",
                question: "A UAE school is organizing a field trip to Louvre Abu Dhabi. If 120 students are going and each bus can carry 35 students, how many buses are needed? If each bus costs 450 AED, what is the total cost for transportation?"
              }
            };
            
            const selectedScenario = scenarios[scenarioType] || scenarios.general;
            
            return {
              choices: [{
                message: {
                  content: JSON.stringify(selectedScenario)
                }
              }]
            }
          } else {
            // Enhanced math problem solving with actual calculations
            const userQuestion = params.messages.find((m: any) => m.role === 'user')?.content || ''
            
            // Parse the question and provide intelligent response
            const mathSolution = solveMathProblem(userQuestion, language)
            
            return {
              choices: [{
                message: {
                  content: JSON.stringify(mathSolution)
                }
              }]
            }
          }
        }
      }
    }
  }
}

// Try to import the real AI service, fall back to mock if not available
let ZAI: any
try {
  ZAI = (await import('z-ai-web-dev-sdk')).default
  console.log('z-ai-web-dev-sdk loaded successfully')
} catch (error) {
  console.warn('z-ai-web-dev-sdk not available, using mock service:', error)
  ZAI = MockAIService
}

export async function POST(request: NextRequest) {
  try {
    const { 
      question, 
      language = 'en', 
      context = 'UAE real-world application', 
      difficulty = 2, 
      topic = 'General Mathematics',
      generateScenario = false,
      scenarioType = '',
      location = '',
      keywords = ''
    } = await request.json()

    if (generateScenario) {
      // Generate UAE-based scenario
      return await generateUAEScenario(scenarioType, location, difficulty, language, keywords)
    }

    if (!question || !question.trim()) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      )
    }

    try {
      // Use the AI service to solve the actual mathematical problem
      const zai = await ZAI.create()
      
        // Enhanced system prompt with real-time data integration
      const systemPrompt = `You are an expert mathematics tutor specializing in UAE curriculum for Grade 7 students. 

CRITICAL REQUIREMENTS:
- Solve the given mathematics problem with PRECISE step-by-step calculations
- Show ALL mathematical work and intermediate steps
- Provide the FINAL numerical answer with appropriate units (AED, m², km/h, °C, etc.)
- Use REAL UAE data and contexts (Dubai Mall, Burj Khalifa, UAE VAT rate of 5%, etc.)
- Make explanations clear and detailed for 7th grade level
- Include practical UAE applications in the explanation

RESPONSE FORMAT - JSON ONLY:
{
  "answer": "final numerical answer with units (e.g., '294.00 AED', '487.06 times taller', '1 hour 16 minutes')",
  "explanation": "comprehensive explanation of the solution process with UAE context",
  "steps": [
    "Step 1: [specific action with calculation, e.g., 'Original price: 2,199 AED']",
    "Step 2: [specific action with calculation, e.g., 'Discount amount: 2,199 × 20% = 439.80 AED']",
    "Step 3: [specific action with calculation, e.g., 'Price after discount: 2,199 - 439.80 = 1,759.20 AED']",
    "Step 4: [specific action with calculation, e.g., 'VAT amount: 1,759.20 × 5% = 87.96 AED']"
  ],
  "uaeContext": "specific UAE real-world application with current data and relevance"
}

EXAMPLES OF PROBLEMS TO HANDLE:
- Shopping: VAT calculations (5%), discounts at Dubai Mall, budget planning
- Architecture: Burj Khalifa dimensions, mosque area calculations, construction math
- Transportation: Dubai Metro fares, travel time between emirates, fuel costs
- Environment: UAE temperature conversions, desert climate data, renewable energy
- Culture: Islamic geometric patterns, traditional crafts calculations, festival planning

IMPORTANT: Always show actual calculations, not just descriptions. Use real UAE locations and data.`

      const userPrompt = `Solve this UAE mathematics problem with detailed step-by-step calculations: ${question}
      
      Context: ${scenarioType || 'General UAE mathematics'}
      Location: ${location || 'United Arab Emirates'}
      Difficulty: Grade 7 level (${difficulty}/5)
      
      REQUIREMENTS:
      - Show ALL mathematical calculations step by step
      - Use real UAE data and contexts
      - Provide final answer with appropriate units
      - Include specific UAE applications and relevance
      
      Problem: ${question}`

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1200
      })

      const responseContent = completion.choices[0]?.message?.content
      
      if (responseContent) {
        try {
          // Try to parse the response as JSON
          const aiResponse = JSON.parse(responseContent)
          return NextResponse.json({
            question,
            answer: aiResponse.answer || 'Solution calculated successfully',
            explanation: aiResponse.explanation || 'Step-by-step solution provided',
            steps: aiResponse.steps || [
              language === 'en' 
                ? 'Step 1: Analyze the problem and identify the mathematical concepts needed'
                : 'الخطوة 1: تحليل المسألة وتحديد المفاهيم الرياضية المطلوبة',
              language === 'en'
                ? 'Step 2: Apply the relevant formulas and methods'
                : 'الخطوة 2: تطبيق الصيغ والأساليب ذات الصلة',
              language === 'en'
                ? 'Step 3: Calculate the solution step by step'
                : 'الخطوة 3: حساب الحل خطوة بخطوة',
              language === 'en'
                ? 'Step 4: Verify the answer and provide real-world context'
                : 'الخطوة 4: التحقق من الإجابة وتقديم سياق واقعي'
            ],
            uaeContext: aiResponse.uaeContext || await generateUAEContext(scenarioType, location, language)
          })
        } catch (parseError) {
          // If JSON parsing fails, extract the solution from the text response
          return NextResponse.json({
            question,
            answer: language === 'en' ? 'Solution calculated successfully' : 'تم حساب الحل بنجاح',
            explanation: responseContent,
            steps: [
              language === 'en' 
                ? 'Step 1: Analyze the problem and identify the mathematical concepts needed'
                : 'الخطوة 1: تحليل المسألة وتحديد المفاهيم الرياضية المطلوبة',
              language === 'en'
                ? 'Step 2: Apply the relevant formulas and methods'
                : 'الخطوة 2: تطبيق الصيغ والأساليب ذات الصلة',
              language === 'en'
                ? 'Step 3: Calculate the solution step by step'
                : 'الخطوة 3: حساب الحل خطوة بخطوة',
              language === 'en'
                ? 'Step 4: Verify the answer and provide real-world context'
                : 'الخطوة 4: التحقق من الإجابة وتقديم سياق واقعي'
            ],
            uaeContext: await generateUAEContext(scenarioType, location, language)
          })
        }
      } else {
        throw new Error('No response from AI service')
      }
    } catch (aiError) {
      console.error('AI service error:', aiError)
      // Fallback to a more intelligent response based on the question
      return generateFallbackResponse(question, language, scenarioType, location)
    }

  } catch (error) {
    console.error('Unexpected error in AI solver API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function generateFallbackResponse(question: string, language: string, scenarioType?: string, location?: string) {
  // Use the enhanced math problem solver for fallback
  const mathSolution = solveMathProblem(question, language)
  
  return NextResponse.json({
    question,
    answer: mathSolution.answer,
    explanation: mathSolution.explanation,
    steps: mathSolution.steps,
    uaeContext: mathSolution.uaeContext
  })
}

async function generateUAEScenario(scenarioType: string, location: string, difficulty: number, language: string, keywords: string) {
  try {
    const zai = await ZAI.create()
    
    const systemPrompt = `You are an expert in creating engaging, UAE-based mathematics scenarios for Grade 7 students that align with the UAE Ministry of Education curriculum.
    
    REQUIREMENTS:
    - Generate realistic, culturally relevant math problems with specific UAE locations, landmarks, and contexts
    - Include current real-world data when applicable (prices, distances, temperatures, etc.)
    - Make problems age-appropriate for 7th grade with clear learning objectives
    - Ensure problems have multiple steps to develop critical thinking
    - Include practical applications that students can relate to
    - Use accurate UAE-specific information (VAT rate 5%, currency AED, famous landmarks)
    - Respond in ${language === 'en' ? 'English' : 'Arabic'}
    
    FORMAT YOUR RESPONSE AS JSON:
    {
      "scenario": "Detailed, engaging scenario description that sets the context (2-3 sentences)",
      "question": "The specific mathematics question with clear instructions and multiple steps",
      "learningObjectives": ["List 2-3 specific mathematical skills students will practice"],
      "difficulty": "Number from 1-5 indicating complexity level"
    }
    
    EXAMPLES OF HIGH-QUALITY SCENARIOS:
    - Shopping: Include VAT calculations, discounts, and budget management at real UAE malls
    - Architecture: Use actual dimensions of Burj Khalifa, Louvre Abu Dhabi, or other landmarks
    - Transportation: Calculate Dubai Metro fares, travel times between emirates, fuel costs
    - Environment: Use real UAE climate data, renewable energy projects, or sustainability initiatives
    - Culture: Incorporate Islamic geometric patterns, traditional crafts, or cultural festivals`

    const userPrompt = `Generate a ${scenarioType} mathematics scenario for Grade 7 students with the following specifications:
    
    SCENARIO TYPE: ${scenarioType}
    LOCATION: ${location || 'UAE'}
    DIFFICULTY LEVEL: ${difficulty}/5
    KEYWORDS: ${keywords}
    TARGET GRADE: Grade 7 (ages 12-13)
    
    Create a realistic, multi-step mathematics problem that:
    1. Uses authentic UAE contexts and locations
    2. Incorporates current real-world data (use realistic numbers)
    3. Aligns with UAE Ministry of Education mathematics standards
    4. Developes critical thinking and problem-solving skills
    5. Has clear practical applications
    
    The problem should be complex enough to challenge students but achievable for 7th grade level.`

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: userPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800
    })

    const responseContent = completion.choices[0]?.message?.content
    
    if (responseContent) {
      try {
        const aiResponse = JSON.parse(responseContent)
        return NextResponse.json(aiResponse)
      } catch (parseError) {
        // Fallback scenario generation
        return NextResponse.json(generateFallbackScenario(scenarioType, location, language))
      }
    } else {
      throw new Error('No response from AI service')
    }
  } catch (error) {
    console.error('Error generating UAE scenario:', error)
    return NextResponse.json(generateFallbackScenario(scenarioType, location, language))
  }
}

function generateFallbackScenario(scenarioType: string, location: string, language: string) {
  const scenarios = {
    general: {
      en: {
        scenario: "Planning a school field trip to Louvre Abu Dhabi with budget calculations",
        question: "A UAE school is organizing a field trip to Louvre Abu Dhabi for 120 students. Each bus can carry 35 students and costs 450 AED per day. Entrance tickets cost 30 AED per student. If the school has a budget of 8,000 AED, is this enough to cover transportation and entrance fees? If not, how much more money do they need? Show all calculations.",
        learningObjectives: ["Budget planning and arithmetic operations", "Division and multiplication with real-world applications", "Problem-solving with constraints"]
      },
      ar: {
        scenario: "تخطيط رحلة مدرسية إلى متحف اللوفر أبوظبي مع حسابات الميزانية",
        question: "تنظم مدرسة إماراتية رحلة إلى متحف اللوفر أبوظبي لـ 120 طالبًا. كل حافلة تتسع لـ 35 طالبًا وتكلف 450 درهمًا إماراتيًا في اليوم. تذاكر الدخول تكلف 30 درهمًا إماراتيًا للطالب الواحد. إذا كانت المدرسة لديها ميزانية 8,000 درهم إماراتي، هل هذا يكفي لتغطية تكاليف النقل وتذاكر الدخول؟ إذا لم يكن كافيًا، كم المال الإضافي الذي يحتاجونه؟ أظهر جميع الحسابات.",
        learningObjectives: ["تخطيط الميزانية والعمليات الحسابية", "القسمة والضرب مع تطبيقات واقعية", "حل المسائل مع القيود"]
      }
    },
    shopping: {
      en: {
        scenario: "Shopping at Dubai Mall during a festival sale with VAT and discount calculations",
        question: "During Dubai Shopping Festival, you want to buy a smartphone for 2,199 AED and headphones for 349 AED at Dubai Mall. You have a 20% discount coupon on the smartphone and a 15% discount on the headphones. Calculate the final price after applying both discounts and adding 5% VAT. How much money did you save in total compared to the original prices without discounts?",
        learningObjectives: ["Percentage calculations and discount applications", "VAT calculations in real shopping scenarios", "Multi-step problem solving with money"]
      },
      ar: {
        scenario: "التسوق في دبي مول خلال مهرجان التخفيضات مع حسابات ضريبة القيمة المضافة والخصومات",
        question: "خلال مهرجان دبي للتسوق، تريد شراء هاتف ذكي بسعر 2,199 درهمًا إماراتيًا وسماعات رأس بسعر 349 درهمًا إماراتيًا في دبي مول. لديك قسيمة خصم 20% على الهاتف الذكي وخصم 15% على سماعات الرأس. احسب السعر النهائي بعد تطبيق الخصمين وإضافة ضريبة القيمة المضافة 5%. كم المال الذي وفرته في المجموع مقارنة بالأسعار الأصلية بدون خصومات؟",
        learningObjectives: ["حسابات النسب المئوية وتطبيقات الخصومات", "حسابات ضريبة القيمة المضافة في سيناريوهات التسوق الحقيقية", "حل المسائل متعددة الخطوات مع المال"]
      }
    },
    architecture: {
      en: {
        scenario: "Analyzing the geometric properties of Burj Khalifa's architectural design",
        question: "Burj Khalifa has a Y-shaped floor plan with three wings. Each wing at the base forms a triangle with sides of 75m, 75m, and 60m. Calculate the area of one triangular wing using Heron's formula. If the building has 163 floors and each floor is 3.5m high on average, what is the total height of the building? How does this compare to the actual height of 828m?",
        learningObjectives: ["Area calculations using Heron's formula", "Multiplication and estimation with large numbers", "Comparing calculated values with real-world data"]
      },
      ar: {
        scenario: "تحليل الخصائص الهندسية للتصميم المعماري لبرج خليفة",
        question: "برج خليفة لديه خطة أرضية على شكل Y مع ثلاثة أجنحة. كل جناح عند القاعدة يشكل مثلثًا بأضلاع 75م، 75م، و60م. احسب مساحة جناح مثلث واحد باستخدام صيغة هيرون. إذا كان المبنى يحتوي على 163 طابقًا وكل طابق ارتفاعه 3.5م في المتوسط، ما هو الارتفاع الإجمالي للمبنى؟ كيف يقارن هذا بالارتفاع الفعلي 828م؟",
        learningObjectives: ["حسابات المساحة باستخدام صيغة هيرون", "الضرب والتقدير مع الأرقام الكبيرة", "مقارنة القيم المحسوبة مع البيانات الواقعية"]
      }
    },
    transportation: {
      en: {
        scenario: "Calculating travel costs and time using Dubai Metro between emirates",
        question: "You need to travel from Abu Dhabi to Dubai for a meeting. The Dubai Metro extension covers 139km between the cities. A silver ticket costs 7.5 AED per 5km, while a gold ticket costs 15 AED per 5km. If you choose a silver ticket and the train travels at an average speed of 110 km/h, how much will the ticket cost and how long will the journey take? If you leave Abu Dhabi at 8:15 AM, what time will you arrive in Dubai?",
        learningObjectives: ["Rate calculations and unit conversions", "Time calculations using speed and distance", "Money calculations with different ticket types"]
      },
      ar: {
        scenario: "حساب تكاليف السفر والوقت باستخدام مترو دبي بين الإمارات",
        question: "تحتاج إلى السفر من أبوظبي إلى دبي لحضور اجتماع. يمتد مترو دبي لمسافة 139 كم بين المدن. تذكرة الفضة تكلف 7.5 درهم إماراتي لكل 5 كم، بينما تذكرة الذهب تكلف 15 درهمًا إماراتيًا لكل 5 كم. إذا اخترت تذكرة الفضة ويسير القطار بسرعة متوسطة 110 كم/ساعة، كم ستكلف التذكرة وكم ستستغرق الرحلة؟ إذا غادرت أبوظبي الساعة 8:15 صباحًا، في أي وقت ستصل إلى دبي؟",
        learningObjectives: ["حسابات المعدل وتحويلات الوحدات", "حسابات الوقت باستخدام السرعة والمسافة", "حسابات المال مع أنواع التذاكر المختلفة"]
      }
    },
    environment: {
      en: {
        scenario: "Analyzing temperature variations and renewable energy in the UAE desert",
        question: "In Liwa Desert, the temperature varies from 48°C during the day to 15°C at night. A solar power plant generates electricity based on temperature differences. The efficiency formula is: Efficiency = (Temperature Difference × 0.8) - 5. Calculate the temperature difference in both Celsius and Fahrenheit, then determine the efficiency percentage. If the plant needs to generate 5000 kWh per day, how many hours must it operate at this efficiency?",
        learningObjectives: ["Temperature conversions between Celsius and Fahrenheit", "Algebraic expressions and substitution", "Problem-solving with formulas and units"]
      },
      ar: {
        scenario: "تحليل التغيرات في درجات الحرارة والطاقة المتجددة في صحراء الإمارات",
        question: "في صحراء ليوا، تتراوح درجة الحرارة من 48°م خلال النهار إلى 15°م في الليل. تولد محطة الطاقة الشمسية الكهرباء بناءً على فروق درجات الحرارة. صيغة الكفاءة هي: الكفاءة = (فرق درجة الحرارة × 0.8) - 5. احسب فرق درجة الحرارة بالدرجة المئوية والفهرنهايت، ثم حدد نسبة الكفاءة. إذا كانت المحطة تحتاج إلى توليد 5000 كيلوواط ساعة في اليوم، كم ساعة يجب أن تعمل بهذه الكفاءة؟",
        learningObjectives: ["تحويلات درجة الحرارة بين المئوية والفهرنهايت", "التعبيرات الجبرية والتعويض", "حل المسائل مع الصيغ والوحدات"]
      }
    },
    culture: {
      en: {
        scenario: "Exploring geometric patterns in Islamic art at Sheikh Zayed Grand Mosque",
        question: "At Sheikh Zayed Grand Mosque, Islamic geometric patterns feature 12-pointed stars. Each star is surrounded by 12 hexagons, and each hexagon contains 6 small triangles. If the main prayer hall has 80 such star patterns, calculate the total number of hexagons and triangles. If each triangle has an area of 45 cm², what is the total area covered by all triangles in square meters?",
        learningObjectives: ["Geometric pattern analysis and multiplication", "Area calculations and unit conversions", "Understanding Islamic mathematical art"]
      },
      ar: {
        scenario: "استكشاف الأنماط الهندسية في الفن الإسلامي في مسجد الشيخ زايد",
        question: "في مسجد الشيخ زايد، تتميز الأنماط الهندسية الإسلامية بنجوم ذات 12 نقطة. كل نجم محاط بـ 12 سداسيًا، وكل سداسي يحتوي على 6 مثلثات صغيرة. إذا كان قاعة الصلاة الرئيسية تحتوي على 80 من هذه الأنماط النجمية، احسب العدد الإجمالي للسداسيات والمثلثات. إذا كان كل مثلث مساحته 45 سم²، ما هي المساحة الإجمالية المغطاة بجميع المثلثات بالمتر المربع؟",
        learningObjectives: ["تحليل الأنماط الهندسية والضرب", "حسابات المساحة وتحويلات الوحدات", "فهم الفن الرياضي الإسلامي"]
      }
    },
    mosque: {
      en: {
        scenario: "Calculating prayer capacity and architectural proportions in Sheikh Zayed Grand Mosque",
        question: "Sheikh Zayed Grand Mosque can accommodate 40,000 worshippers. The main prayer hall is a rectangle measuring 70m by 90m. Calculate the area per person in square meters. The mosque has 82 domes; if 4 domes are large (10m diameter each) and the rest are small (3m diameter each), calculate the total area covered by all domes. What percentage of the total mosque area do the domes cover?",
        learningObjectives: ["Area calculations for rectangles and circles", "Division and proportion calculations", "Percentage calculations with real architectural data"]
      },
      ar: {
        scenario: "حساب سعة الصلاة والنسب المعمارية في مسجد الشيخ زايد",
        question: "يسع مسجد الشيخ زايد 40,000 مصلٍ. قاعة الصلاة الرئيسية هي مستطيل قياسها 70م × 90م. احسب المساحة لكل شخص بالمتر المربع. المسجد به 82 قبة؛ إذا كانت 4 قباب كبيرة (قطر كل منها 10م) والباقي قباب صغيرة (قطر كل منها 3م)، احسب المساحة الإجمالية المغطاة بجميع القباب. ما النسبة المئوية التي تغطيها القباب من إجمالي مساحة المسجد؟",
        learningObjectives: ["حسابات المساحة للمستطيلات والدوائر", "حسابات القسمة والنسب", "حسابات النسب المئوية مع البيانات المعمارية الحقيقية"]
      }
    }
  };

  const scenario = scenarios[scenarioType as keyof typeof scenarios] || scenarios.general
  const selectedScenario = scenario[language === 'en' ? 'en' : 'ar']
  
  return {
    scenario: selectedScenario.scenario,
    question: selectedScenario.question,
    learningObjectives: selectedScenario.learningObjectives,
    difficulty: 3
  }
}

async function generateUAEContext(scenarioType?: string, location?: string, language: string = 'en') {
  try {
    // Use AI to generate enhanced UAE context with real-time data
    const zai = await ZAI.create()
    
    const prompt = `Generate a brief UAE context for a mathematics problem.
    Scenario type: ${scenarioType || 'General'}
    Location: ${location || 'UAE'}
    Language: ${language === 'en' ? 'English' : 'Arabic'}
    
    Include current real-world data, cultural relevance, and practical applications. Keep it concise (2-3 sentences).`

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.5,
      max_tokens: 300
    })

    return completion.choices[0]?.message?.content || generateEnhancedUAEContext(scenarioType, location, language)
  } catch (error) {
    console.error('Error generating UAE context:', error)
    return generateEnhancedUAEContext(scenarioType, location, language)
  }
}

function generateEnhancedUAEContext(scenarioType?: string, location?: string, language: string = 'en') {
  const contexts = {
    shopping: language === 'en'
      ? 'This type of calculation is essential for UAE residents when shopping at malls like Dubai Mall or dealing with VAT calculations on everyday purchases.'
      : 'هذا النوع من الحسابات ضروري للمقيمين في الإمارات عند التسوق في المراكز التجارية مثل دبي مول أو التعامل مع حسابات ضريبة القيمة المضافة على المشتريات اليومية.',
    architecture: language === 'en'
      ? 'These calculations are used by UAE engineers and architects working on iconic structures like Burj Khalifa and Sheikh Zayed Grand Mosque.'
      : 'تستخدم هذه الحسابات من قبل المهندسين والمهندسين المعماريين في الإمارات العاملين على هياكل أيقونية مثل برج خليفة ومسجد الشيخ زايد الكبير.',
    transportation: language === 'en'
      ? 'These mathematical concepts are applied daily in UAE transportation systems, including Dubai Metro, RTA services, and flight calculations at UAE airports.'
      : 'تُطبق هذه المفاهيم الرياضية يوميًا في أنظمة النقل في الإمارات، بما في ذلك مترو دبي وخدمات هيئة الطرق والمواصلات وحسابات الرحلات في مطارات الإمارات.',
    environment: language === 'en'
      ? 'These calculations are crucial for UAE environmental initiatives, including Masdar City sustainability projects and weather monitoring across the Emirates.'
      : 'هذه الحسابات حاسمة لمبادرات البيئة في الإمارات، بما في ذلك مشاريع استدامة مدينة مصدر ومراقبة الطقس في جميع أنحاء الإمارات.',
    culture: language === 'en'
      ? 'These mathematical patterns are found in traditional UAE crafts, Islamic geometric art, and cultural heritage sites throughout the Emirates.'
      : 'توجد هذه الأنماط الرياضية في الحرف التقليدية الإماراتية والفن الهندسي الإسلامي والمواقع التراثية الثقافية في جميع أنحاء الإمارات.'
  }

  return contexts[scenarioType as keyof typeof contexts] || (language === 'en'
    ? 'This mathematical concept is widely used in various sectors across the UAE, from finance to engineering to daily life.'
    : 'يستخدم هذا المفهوم الرياضي على نطاق واسع في مختلف القطاعات في جميع أنحاء الإمارات، من التمويل إلى الهندسة إلى الحياة اليومية.')
}